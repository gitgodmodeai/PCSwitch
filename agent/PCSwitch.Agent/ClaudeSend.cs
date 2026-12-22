using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text.Json;

namespace PCSwitch.Agent;

/// <summary>The phone's message to send into a Claude Code session: the request body.</summary>
public sealed record SendRequest(string? Id, string? Text);

/// <summary>
/// Sends a message from the phone into a running Claude Code session. The agent starts
/// <c>claude -p --resume &lt;session&gt; -- "&lt;text&gt;"</c> in the session's own folder, so the message continues that
/// conversation. Only a session the monitor sees as idle, only while Settings › Claude Code › "Send messages from the
/// phone" is on, and only one message at a time per session. The text is passed as a single argument (never through a
/// shell). Permission prompts that run during that turn still go to the phone through the Claude Code hook.
/// </summary>
public static class ClaudeSend
{
    public const int MaxChars = 2000;
    private static readonly TimeSpan TurnLimit = TimeSpan.FromMinutes(10);
    private static readonly ConcurrentDictionary<string, byte> Sending = new();

    /// <summary>Checks the request without starting anything. Status is the HTTP status to answer with.</summary>
    public static (int Status, string Message) Check(bool enabled, IReadOnlyList<AgentSession> running, SendRequest request)
    {
        if (!enabled) return (403, "Sending from the phone is off. Turn it on in Settings › Claude Code.");
        var text = request.Text?.Trim() ?? "";
        if (text.Length == 0) return (400, "The message is empty.");
        if (text.Length > MaxChars) return (400, $"The message is longer than {MaxChars} characters.");
        if (text.Contains('\0')) return (400, "The message contains a character that cannot be sent.");
        var session = running.FirstOrDefault(s => s.Id == request.Id && s.Tool == "claude");
        if (session is null) return (404, "That is not a running Claude Code session.");
        if (session.Status != "idle") return (409, "Claude is still working on the last message. Send when it is idle.");
        if (Sending.ContainsKey(session.Id["claude:".Length..])) return (409, "A message is already on its way to this session.");
        return (202, "Sent.");
    }

    /// <summary>Starts the turn in the background. Returns false when a message is already being sent to the session.</summary>
    public static bool Start(string sessionId, string text, string folder, string claudeExe, Action<string> log)
    {
        if (!Sending.TryAdd(sessionId, 0)) return false;
        _ = Task.Run(async () =>
        {
            try
            {
                var psi = new ProcessStartInfo(claudeExe)
                {
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardInput = true,
                    RedirectStandardOutput = true,
                    RedirectStandardError = true,
                    WorkingDirectory = Directory.Exists(folder) ? folder : Environment.CurrentDirectory,
                };
                psi.ArgumentList.Add("-p");
                psi.ArgumentList.Add("--resume");
                psi.ArgumentList.Add(sessionId);
                psi.ArgumentList.Add("--");
                psi.ArgumentList.Add(text);
                using var process = Process.Start(psi);
                if (process is null) { log("send to Claude Code: could not start claude"); return; }
                process.StandardInput.Close();
                var output = process.StandardOutput.ReadToEndAsync();
                var errors = process.StandardError.ReadToEndAsync();
                using var cts = new CancellationTokenSource(TurnLimit);
                try { await process.WaitForExitAsync(cts.Token); }
                catch (OperationCanceledException)
                {
                    try { process.Kill(entireProcessTree: true); } catch { }
                    log("send to Claude Code: the turn took longer than 10 minutes and was stopped");
                    return;
                }
                // the answer itself stays in the session's transcript; the log keeps only whether it worked
                await Task.WhenAll(output, errors);
                log(process.ExitCode == 0 ? "send to Claude Code: message delivered" : $"send to Claude Code: claude exited with code {process.ExitCode}");
            }
            catch (Exception ex) when (ex is IOException or InvalidOperationException or System.ComponentModel.Win32Exception)
            {
                log("send to Claude Code: " + ex.Message);
            }
            finally
            {
                Sending.TryRemove(sessionId, out _);
            }
        });
        return true;
    }

    /// <summary>The folder a Claude Code session ran in, read from the first records of its transcript (the "cwd" field).</summary>
    public static string? WorkingFolder(string transcriptPath)
    {
        try
        {
            using var reader = new StreamReader(transcriptPath);
            for (var i = 0; i < 200 && reader.ReadLine() is { } line; i++)
            {
                if (!line.Contains("\"cwd\"", StringComparison.Ordinal)) continue;
                try
                {
                    using var doc = JsonDocument.Parse(line);
                    if (doc.RootElement.TryGetProperty("cwd", out var cwd) && cwd.ValueKind == JsonValueKind.String
                        && !string.IsNullOrWhiteSpace(cwd.GetString()))
                        return cwd.GetString();
                }
                catch (JsonException) { }
            }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { }
        return null;
    }

    /// <summary>The claude program: the PATH's copy, or the usual per-user install.</summary>
    public static string ClaudeExe()
    {
        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var name = OperatingSystem.IsWindows() ? "claude.exe" : "claude";
        var usual = Path.Combine(home, ".local", "bin", name);
        return File.Exists(usual) ? usual : "claude";
    }
}
