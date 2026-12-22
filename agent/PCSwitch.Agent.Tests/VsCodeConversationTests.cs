using System.Text.Json;
using Microsoft.Data.Sqlite;
using PCSwitch.Agent;
using Xunit;

public sealed class VsCodeConversationTests : IDisposable
{
    private readonly string _dir = Path.Combine(Path.GetTempPath(), "pb-vscode-conv-" + Guid.NewGuid());
    private string Db => Path.Combine(_dir, "session-store.db");

    public VsCodeConversationTests()
    {
        Directory.CreateDirectory(_dir);
        using var con = new SqliteConnection("Data Source=" + Db);
        con.Open();
        using var cmd = con.CreateCommand();
        cmd.CommandText = """
            CREATE TABLE turns (id INTEGER PRIMARY KEY, session_id TEXT, turn_index INTEGER,
                user_message TEXT, assistant_response TEXT, timestamp TEXT);
            INSERT INTO turns (session_id, turn_index, user_message, assistant_response, timestamp) VALUES
                ('abc', 0, 'first question', 'first answer', '2026-12-16T10:00:00.000Z'),
                ('abc', 1, 'second question', 'second answer', '2026-12-16T10:05:00.000Z'),
                ('other', 0, 'someone else', 'their answer', '2026-12-16T10:06:00.000Z');
            """;
        cmd.ExecuteNonQuery();
    }

    public void Dispose()
    {
        try { Directory.Delete(_dir, recursive: true); } catch { }
    }

    private static AgentSession Live(string id) => new(
        Id: id, Tool: "vscode-copilot", Name: "appointo-abcd", Project: "appointo", Status: "idle",
        WaitingFor: null, Since: 0, StartedAt: 0);

    // the same camelCase names the agent's HTTP answer uses (ASP.NET's web defaults)
    private static readonly JsonSerializerOptions CamelCase = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    private static JsonElement Json(object o) => JsonSerializer.SerializeToElement(o, CamelCase);

    [Fact]
    public void OffMeansNoText()
    {
        var answer = Json(VsCodeConversation.ForPhone(false, [Live("vscode-copilot:abc")], "vscode-copilot:abc", Db));
        Assert.False(answer.GetProperty("enabled").GetBoolean());
        Assert.False(answer.TryGetProperty("messages", out _));
    }

    [Fact]
    public void ALiveSessionGivesItsTurnsInOrder()
    {
        var answer = Json(VsCodeConversation.ForPhone(true, [Live("vscode-copilot:abc")], "vscode-copilot:abc", Db));
        Assert.True(answer.GetProperty("enabled").GetBoolean());
        var messages = answer.GetProperty("messages").EnumerateArray().ToList();
        Assert.Equal(4, messages.Count);
        Assert.Equal("user", messages[0].GetProperty("role").GetString());
        Assert.Equal("first question", messages[0].GetProperty("text").GetString());
        Assert.Equal("assistant", messages[1].GetProperty("role").GetString());
        Assert.Equal("second answer", messages[3].GetProperty("text").GetString());
    }

    [Fact]
    public void ASessionThatIsNotRunningGivesNothing()
    {
        var answer = Json(VsCodeConversation.ForPhone(true, [], "vscode-copilot:abc", Db));
        Assert.Empty(answer.GetProperty("messages").EnumerateArray());
    }

    [Fact]
    public void AnIdOfAnotherToolIsNotRead()
    {
        var answer = Json(VsCodeConversation.ForPhone(true, [Live("claude:abc")], "claude:abc", Db));
        Assert.Empty(answer.GetProperty("messages").EnumerateArray());
    }

    [Fact]
    public void MissingStoreGivesNothing()
    {
        Assert.Empty(VsCodeConversation.Read(Path.Combine(_dir, "missing.db"), "abc"));
    }

    [Fact]
    public void LongRepliesAreCut()
    {
        using (var con = new SqliteConnection("Data Source=" + Db))
        {
            con.Open();
            using var cmd = con.CreateCommand();
            cmd.CommandText = "INSERT INTO turns (session_id, turn_index, user_message, assistant_response, timestamp) VALUES ('long', 0, 'q', $r, '2026-12-16T10:07:00.000Z')";
            cmd.Parameters.AddWithValue("$r", new string('x', 9000));
            cmd.ExecuteNonQuery();
        }
        var messages = VsCodeConversation.Read(Db, "long");
        Assert.Equal(2, messages.Length);
        Assert.True(messages[1].Text.Length <= 4001);
    }
}
