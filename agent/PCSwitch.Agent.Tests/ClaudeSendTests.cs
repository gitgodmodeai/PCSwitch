using PCSwitch.Agent;
using Xunit;

public sealed class ClaudeSendTests : IDisposable
{
    private readonly string _dir = Path.Combine(Path.GetTempPath(), "pb-claude-send-" + Guid.NewGuid());

    public ClaudeSendTests() => Directory.CreateDirectory(_dir);

    public void Dispose()
    {
        try { Directory.Delete(_dir, recursive: true); } catch { }
    }

    private static AgentSession Claude(string id, string status = "idle") => new(
        Id: "claude:" + id, Tool: "claude", Name: "app-1234", Project: "app", Status: status,
        WaitingFor: null, Since: 0, StartedAt: 0);

    private static SendRequest Req(string id, string? text) => new(id, text);

    [Fact]
    public void OffRefusesEverything()
    {
        var (status, _) = ClaudeSend.Check(false, [Claude("abc")], Req("claude:abc", "hello"));
        Assert.Equal(403, status);
    }

    [Fact]
    public void AnIdleClaudeSessionAcceptsAMessage()
    {
        var (status, _) = ClaudeSend.Check(true, [Claude("abc")], Req("claude:abc", "  hello  "));
        Assert.Equal(202, status);
    }

    [Fact]
    public void EmptyAndTooLongMessagesAreRefused()
    {
        Assert.Equal(400, ClaudeSend.Check(true, [Claude("abc")], Req("claude:abc", "   ")).Status);
        Assert.Equal(400, ClaudeSend.Check(true, [Claude("abc")], Req("claude:abc", new string('x', ClaudeSend.MaxChars + 1))).Status);
        Assert.Equal(400, ClaudeSend.Check(true, [Claude("abc")], Req("claude:abc", "a\0b")).Status);
    }

    [Fact]
    public void OnlyRunningClaudeSessionsAccept()
    {
        Assert.Equal(404, ClaudeSend.Check(true, [], Req("claude:abc", "hi")).Status);
        Assert.Equal(404, ClaudeSend.Check(true, [Claude("abc")], Req("claude:other", "hi")).Status);
        var copilot = new AgentSession("vscode-copilot:abc", "vscode-copilot", "n", "p", "idle", null, 0, 0);
        Assert.Equal(404, ClaudeSend.Check(true, [copilot], Req("vscode-copilot:abc", "hi")).Status);
    }

    [Fact]
    public void ABusySessionIsRefused()
    {
        var (status, message) = ClaudeSend.Check(true, [Claude("abc", "busy")], Req("claude:abc", "hi"));
        Assert.Equal(409, status);
        Assert.Contains("still working", message);
    }

    [Fact]
    public void TheWorkingFolderComesFromTheTranscript()
    {
        var file = Path.Combine(_dir, "abc.jsonl");
        File.WriteAllText(file,
            "{\"type\":\"summary\"}\n" +
            "{\"parentUuid\":null,\"cwd\":\"C:\\\\Users\\\\dev\\\\app\",\"sessionId\":\"abc\"}\n");
        Assert.Equal("C:\\Users\\dev\\app", ClaudeSend.WorkingFolder(file));
    }

    [Fact]
    public void ATranscriptWithoutAFolderGivesNull()
    {
        var file = Path.Combine(_dir, "none.jsonl");
        File.WriteAllText(file, "{\"type\":\"summary\"}\n");
        Assert.Null(ClaudeSend.WorkingFolder(file));
    }
}
