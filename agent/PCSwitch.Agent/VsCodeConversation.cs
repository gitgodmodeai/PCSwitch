using System.Globalization;
using Microsoft.Data.Sqlite;

namespace PCSwitch.Agent;

/// <summary>
/// The conversation of a VS Code Copilot Chat session for the session details on the phone: the last few prompts and
/// replies, read from the Copilot Chat session store (globalStorage/github.copilot-chat/session-store.db) in read-only mode.
/// Only sessions the monitor currently sees are read, and only while Settings › VS Code Copilot sessions › "Show the
/// conversation on the phone" is on.
/// </summary>
public static class VsCodeConversation
{
    public const string Prefix = "vscode-copilot:";
    private const int MaxTurns = 20;
    private const int MaxChars = 4000;

    /// <summary>The answer to the phone's request for one session. With the setting off it carries no text at all.</summary>
    public static object ForPhone(bool enabled, IReadOnlyList<AgentSession> running, string id, string? dbPath = null)
    {
        if (!enabled) return new { enabled = false };
        var live = running.FirstOrDefault(s => s.Id == id && s.Tool == "vscode-copilot");
        if (live is null || !id.StartsWith(Prefix, StringComparison.Ordinal)) return new { enabled = true, messages = Array.Empty<ConversationMessage>(), steps = Array.Empty<ConversationStep>() };
        var sessionId = id[Prefix.Length..];
        var messages = Read(dbPath ?? StorePath(), sessionId);
        return new { enabled = true, messages, steps = Array.Empty<ConversationStep>() };
    }

    /// <summary>The Copilot Chat session store for this system, or null when there is none.</summary>
    public static string? StorePath()
    {
        string? user;
        if (OperatingSystem.IsWindows())
        {
            var appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            if (string.IsNullOrEmpty(appData)) return null;
            user = Path.Combine(appData, "Code", "User");
        }
        else
        {
            var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            user = OperatingSystem.IsMacOS()
                ? Path.Combine(home, "Library", "Application Support", "Code", "User")
                : Path.Combine(home, ".config", "Code", "User");
        }
        return Path.Combine(user, "globalStorage", "github.copilot-chat", "session-store.db");
    }

    /// <summary>The newest turns of one chat, oldest first: each prompt then its reply. Empty when the store is not readable.</summary>
    internal static ConversationMessage[] Read(string? dbPath, string sessionId)
    {
        if (string.IsNullOrEmpty(dbPath) || !File.Exists(dbPath)) return Array.Empty<ConversationMessage>();
        try
        {
            var cs = new SqliteConnectionStringBuilder { DataSource = dbPath, Mode = SqliteOpenMode.ReadOnly }.ToString();
            using var con = new SqliteConnection(cs);
            con.Open();
            using var cmd = con.CreateCommand();
            cmd.CommandText = "SELECT user_message, assistant_response, timestamp FROM turns WHERE session_id = $id ORDER BY turn_index DESC LIMIT $n";
            cmd.Parameters.AddWithValue("$id", sessionId);
            cmd.Parameters.AddWithValue("$n", MaxTurns);
            var rows = new List<(string? User, string? Reply, long At)>();
            using (var reader = cmd.ExecuteReader())
            {
                while (reader.Read())
                    rows.Add((reader.IsDBNull(0) ? null : reader.GetString(0), reader.IsDBNull(1) ? null : reader.GetString(1), ParseTime(reader.IsDBNull(2) ? null : reader.GetString(2))));
            }
            var list = new List<ConversationMessage>();
            foreach (var (user, reply, at) in Enumerable.Reverse(rows))
            {
                if (!string.IsNullOrWhiteSpace(user)) list.Add(new ConversationMessage("user", Clip(user), at));
                if (!string.IsNullOrWhiteSpace(reply)) list.Add(new ConversationMessage("assistant", Clip(reply), at));
            }
            return list.ToArray();
        }
        catch (Exception ex) when (ex is SqliteException or IOException or UnauthorizedAccessException or InvalidOperationException)
        {
            return Array.Empty<ConversationMessage>();
        }
    }

    private static string Clip(string text)
    {
        var t = text.Trim();
        return t.Length <= MaxChars ? t : t[..MaxChars] + "…";
    }

    private static long ParseTime(string? value) =>
        !string.IsNullOrEmpty(value) && DateTimeOffset.TryParse(value, CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out var at)
            ? at.ToUnixTimeMilliseconds() : 0;
}
