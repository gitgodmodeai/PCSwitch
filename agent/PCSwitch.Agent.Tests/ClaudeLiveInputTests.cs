using PCSwitch.Agent;
using Xunit;

public sealed class ClaudeLiveInputTests : IDisposable
{
    private readonly string _dir = Path.Combine(Path.GetTempPath(), "pb-claude-live-" + Guid.NewGuid());
    private const long Started = 134418943904880603;

    public ClaudeLiveInputTests() => Directory.CreateDirectory(_dir);

    public void Dispose()
    {
        try { Directory.Delete(_dir, recursive: true); } catch { }
    }

    private void Record(int pid, string sessionId, string kind = "interactive", string status = "idle", long procStart = Started)
        => File.WriteAllText(Path.Combine(_dir, pid + ".json"),
            "{\"pid\":" + pid + ",\"sessionId\":\"" + sessionId + "\",\"kind\":\"" + kind + "\",\"status\":\"" + status
            + "\",\"procStart\":\"" + procStart + "\"}");

    private static long? SameStart(int pid) => Started;

    [Fact]
    public void Finds_the_idle_interactive_process_of_the_session()
    {
        Record(7260, "abc");
        Assert.Equal(7260, ClaudeLiveInput.FindLivePid(_dir, "abc", SameStart));
    }

    [Fact]
    public void Ignores_a_busy_session()
    {
        Record(7260, "abc", status: "busy");
        Assert.Null(ClaudeLiveInput.FindLivePid(_dir, "abc", SameStart));
    }

    [Fact]
    public void Ignores_a_non_interactive_session()
    {
        Record(7260, "abc", kind: "print");
        Assert.Null(ClaudeLiveInput.FindLivePid(_dir, "abc", SameStart));
    }

    [Fact]
    public void Ignores_another_session()
    {
        Record(7260, "other");
        Assert.Null(ClaudeLiveInput.FindLivePid(_dir, "abc", SameStart));
    }

    [Fact]
    public void Ignores_a_reused_process_id()
    {
        // the record was written by an earlier process that had the same id
        Record(7260, "abc", procStart: Started - 100_000_000_000);
        Assert.Null(ClaudeLiveInput.FindLivePid(_dir, "abc", SameStart));
    }

    [Fact]
    public void No_live_process_when_it_is_not_running()
    {
        Record(7260, "abc");
        Assert.Null(ClaudeLiveInput.FindLivePid(_dir, "abc", _ => null));
    }

    [Fact]
    public void Missing_folder_gives_no_live_session()
    {
        Assert.Null(ClaudeLiveInput.FindLivePid(Path.Combine(_dir, "none"), "abc", SameStart));
    }
}
