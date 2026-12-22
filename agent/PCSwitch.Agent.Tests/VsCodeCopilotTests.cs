using Microsoft.Extensions.Logging.Abstractions;
using PCSwitch.Agent;
using Xunit;

public sealed class VsCodeCopilotTests : IDisposable
{
    private readonly string _root = Path.Combine(Path.GetTempPath(), "pb-vscode-" + Guid.NewGuid());
    private readonly SessionMonitor _monitor = new(NullLogger<SessionMonitor>.Instance);

    public void Dispose()
    {
        try { Directory.Delete(_root, recursive: true); } catch { }
    }

    private string WriteChat(string workspaceHash, string sessionId, string folderUri, params string[] lines)
    {
        var dir = Path.Combine(_root, workspaceHash);
        Directory.CreateDirectory(Path.Combine(dir, "chatSessions"));
        File.WriteAllText(Path.Combine(dir, "workspace.json"), "{ \"folder\": \"" + folderUri + "\" }");
        var file = Path.Combine(dir, "chatSessions", sessionId + ".jsonl");
        File.WriteAllText(file, string.Concat(lines.Select(l => l + "\n")));
        return file;
    }

    private static string Session(string requestsJson) => "{\"kind\":0,\"v\":{\"requests\":" + requestsJson + "}}";

    [Fact]
    public void FinishedLastRequestIsIdleAndKeepsItsModel()
    {
        var file = WriteChat("ws1", "abcd1234-0000", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelId":"copilot/test-model","modelState":{"value":1,"completedAt":1}}]"""));
        var (busy, model) = SessionMonitor.ParseVsCodeRequestState(file);
        Assert.False(busy);
        Assert.Equal("copilot/test-model", model);
    }

    [Fact]
    public void AppendedRequestWithoutFinishedStateIsBusy()
    {
        var file = WriteChat("ws1", "abcd1234-0001", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelState":{"value":1,"completedAt":1}}]"""),
            """{"kind":2,"k":["requests"],"v":[{"requestId":"r2","modelId":"copilot/test-model"}]}""");
        var (busy, model) = SessionMonitor.ParseVsCodeRequestState(file);
        Assert.True(busy);
        Assert.Equal("copilot/test-model", model);
    }

    [Fact]
    public void StatePatchFinishesThePendingRequest()
    {
        var file = WriteChat("ws1", "abcd1234-0002", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelId":"copilot/test-model"}]"""),
            """{"kind":1,"k":["requests",0,"modelState"],"v":{"value":1,"completedAt":2}}""");
        var (busy, _) = SessionMonitor.ParseVsCodeRequestState(file);
        Assert.False(busy);
    }

    [Fact]
    public void CancelledOrFailedRequestIsNotBusy()
    {
        var cancelled = WriteChat("ws1", "abcd1234-0003", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelState":{"value":2,"completedAt":1}}]"""));
        var failed = WriteChat("ws1", "abcd1234-0004", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelState":{"value":3,"completedAt":1}}]"""));
        Assert.False(SessionMonitor.ParseVsCodeRequestState(cancelled).Busy);
        Assert.False(SessionMonitor.ParseVsCodeRequestState(failed).Busy);
    }

    [Fact]
    public void TornAndUnknownLinesAreSkipped()
    {
        var file = WriteChat("ws1", "abcd1234-0005", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelState":{"value":1,"completedAt":1}}]"""),
            "{\"kind\":1,\"k\":[\"requests\",0,\"modelS",
            """{"kind":9,"k":["somethingElse"],"v":1}""");
        Assert.False(SessionMonitor.ParseVsCodeRequestState(file).Busy);
    }

    [Fact]
    public void ReadsRecentChatsWithProjectNameAndNoChatText()
    {
        WriteChat("ws1", "abcd1234-0006", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelId":"copilot/test-model","modelState":{"value":1,"completedAt":1}}]"""));
        WriteChat("ws2", "wxyz9876-0007", "file:///c%3A/Projects/web%20app",
            Session("""[{"requestId":"r2"}]"""));

        var sessions = _monitor.ReadVsCodeCopilot(_root).ToList();
        Assert.Equal(2, sessions.Count);

        var app = sessions.Single(s => s.Project == "web app");
        Assert.Equal("vscode-copilot", app.Tool);
        Assert.Equal("vscode-copilot:wxyz9876-0007", app.Id);
        Assert.Equal("busy", app.Status);
        Assert.Equal("web app-wxyz", app.Name);

        var appointo = sessions.Single(s => s.Project == "appointo");
        Assert.Equal("idle", appointo.Status);
        Assert.Equal("copilot/test-model", appointo.Model);

        // Only metadata is returned: no prompt or reply text can leak into the session fields.
        var json = System.Text.Json.JsonSerializer.Serialize(sessions);
        Assert.DoesNotContain("requestId", json);
    }

    [Fact]
    public void OldChatsAreNotListed()
    {
        var file = WriteChat("ws1", "abcd1234-0008", "file:///c%3A/appointo",
            Session("""[{"requestId":"r1","modelState":{"value":1,"completedAt":1}}]"""));
        File.SetLastWriteTimeUtc(file, DateTime.UtcNow.AddHours(-5));
        Assert.Empty(_monitor.ReadVsCodeCopilot(_root));
    }

    [Fact]
    public void MissingStorageFolderGivesNoSessions()
    {
        Assert.Empty(_monitor.ReadVsCodeCopilot(Path.Combine(_root, "missing")));
    }
}
