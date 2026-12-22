using System.Collections.Concurrent;
using System.Net.Http;
using System.Net.Http.Json;
using System.Text.Json;

namespace PCSwitch.Agent;

/// <summary>
/// Sends a phone message into a VS Code Copilot Chat session. The PCSwitch send extension (tools/vscode-send) runs in
/// VS Code, listens on 127.0.0.1 and writes its port and a random token to <c>vscode-send.json</c> in the PCSwitch
/// config folder. The agent posts the text there; the extension puts it in the chat box and submits it, so it shows in
/// VS Code as it is sent. Only a session the monitor sees as idle, only while "Send messages from the phone" is on, and
/// only one message at a time per session.
/// </summary>
public static class VsCodeSend
{
    public const string InfoFileName = "vscode-send.json";
    private static readonly TimeSpan Timeout = TimeSpan.FromSeconds(5);
    private static readonly ConcurrentDictionary<string, byte> Sending = new();
    private static readonly HttpClient Http = new() { Timeout = Timeout };

    /// <summary>Checks the request without sending anything. Status is the HTTP status to answer with.</summary>
    public static (int Status, string Message) Check(bool enabled, IReadOnlyList<AgentSession> running, SendRequest request)
    {
        if (!enabled) return (403, "Sending from the phone is off. Turn it on in Settings › VS Code Copilot.");
        var text = request.Text?.Trim() ?? "";
        if (text.Length == 0) return (400, "The message is empty.");
        if (text.Length > ClaudeSend.MaxChars) return (400, $"The message is longer than {ClaudeSend.MaxChars} characters.");
        if (text.Contains('\0')) return (400, "The message contains a character that cannot be sent.");
        var session = running.FirstOrDefault(s => s.Id == request.Id && s.Tool == "vscode-copilot");
        if (session is null) return (404, "That is not a running VS Code Copilot Chat session.");
        if (session.Status != "idle") return (409, "Copilot is still working on the last message. Send when it is idle.");
        if (Sending.ContainsKey(session.Id)) return (409, "A message is already on its way to this session.");
        return (202, "Sent.");
    }

    /// <summary>Posts the text to the send extension in VS Code. Never throws.</summary>
    public static async Task<(int Status, string Message)> SendAsync(string sessionId, string text, string configDir)
    {
        if (!Sending.TryAdd(sessionId, 0)) return (409, "A message is already on its way to this session.");
        try
        {
            var infoPath = Path.Combine(configDir, InfoFileName);
            if (!File.Exists(infoPath))
                return (503, "The PCSwitch send extension is not running in VS Code. Open VS Code with the PCSwitch send extension, then try again.");
            Info info;
            try
            {
                info = JsonSerializer.Deserialize<Info>(File.ReadAllText(infoPath), new JsonSerializerOptions { PropertyNameCaseInsensitive = true })
                    ?? throw new JsonException("empty");
            }
            catch (Exception ex) when (ex is IOException or JsonException or UnauthorizedAccessException)
            {
                return (503, "The PCSwitch send extension's file is unreadable. Reload the VS Code window.");
            }
            if (info.Port is not > 0 or > 65535 || string.IsNullOrEmpty(info.Token))
                return (503, "The PCSwitch send extension's file is incomplete. Reload the VS Code window.");

            using var request = new HttpRequestMessage(HttpMethod.Post, $"http://127.0.0.1:{info.Port}/send")
            {
                Content = JsonContent.Create(new { text = text.Trim() }),
            };
            request.Headers.Add("X-PCSwitch-Token", info.Token);
            try
            {
                using var response = await Http.SendAsync(request);
                if (response.IsSuccessStatusCode) return (202, "Sent to VS Code.");
                var body = await response.Content.ReadFromJsonAsync<JsonElement>().ConfigureAwait(false);
                var error = body.ValueKind == JsonValueKind.Object && body.TryGetProperty("error", out var e) ? e.GetString() : null;
                return ((int)response.StatusCode >= 500 ? 502 : 409, error ?? "VS Code did not accept the message.");
            }
            catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException)
            {
                return (503, "Could not reach the PCSwitch send extension in VS Code. Reload the VS Code window.");
            }
        }
        finally
        {
            Sending.TryRemove(sessionId, out _);
        }
    }

    private sealed record Info(int Port, string? Token);
}
