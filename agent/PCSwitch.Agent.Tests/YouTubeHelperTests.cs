using PCSwitch.Agent;
using Xunit;

public sealed class YouTubeHelperTests : IDisposable
{
    private readonly string _dir = Path.Combine(Path.GetTempPath(), "pb-yt-helper-" + Guid.NewGuid());
    private string Path_ => Path.Combine(_dir, "youtube-helper.json");

    public YouTubeHelperTests() => Directory.CreateDirectory(_dir);

    public void Dispose()
    {
        try { Directory.Delete(_dir, recursive: true); } catch { }
    }

    [Fact]
    public void Only_the_current_key_is_accepted()
    {
        var helper = new YouTubeHelper(Path_);
        Assert.False(helper.HasKey);
        Assert.False(helper.Authorize("anything"));

        var first = helper.NewKey();
        Assert.True(helper.HasKey);
        Assert.True(helper.Authorize(first));
        Assert.False(helper.Authorize(""));
        Assert.False(helper.Authorize(null));

        var second = helper.NewKey();
        Assert.False(helper.Authorize(first));
        Assert.True(helper.Authorize(second));
    }

    [Fact]
    public void The_key_is_not_stored_in_plain_text()
    {
        var helper = new YouTubeHelper(Path_);
        var key = helper.NewKey();
        var stored = File.ReadAllText(Path_);
        Assert.DoesNotContain(key, stored);
    }

    [Fact]
    public void The_key_survives_a_restart()
    {
        var key = new YouTubeHelper(Path_).NewKey();
        var reloaded = new YouTubeHelper(Path_);
        Assert.True(reloaded.HasKey);
        Assert.True(reloaded.Authorize(key));
    }

    [Fact]
    public void Nothing_is_queued_without_a_helper()
    {
        var helper = new YouTubeHelper(Path_);
        helper.NewKey();
        Assert.False(helper.Connected);
        Assert.False(helper.Offer("dQw4w9WgXcQ"));
    }

    [Fact]
    public async Task A_waiting_helper_gets_the_video_at_once()
    {
        var helper = new YouTubeHelper(Path_);
        helper.NewKey();
        var waiting = helper.NextAsync(TimeSpan.FromSeconds(5), CancellationToken.None);
        Assert.True(helper.Connected);
        Assert.True(helper.Offer("dQw4w9WgXcQ"));
        Assert.Equal("dQw4w9WgXcQ", await waiting);
    }

    [Fact]
    public async Task A_video_offered_between_polls_waits_for_the_next_poll()
    {
        var helper = new YouTubeHelper(Path_);
        helper.NewKey();
        // a poll that ends without a video marks the helper as connected
        Assert.Null(await helper.NextAsync(TimeSpan.FromMilliseconds(50), CancellationToken.None));
        Assert.True(helper.Connected);
        Assert.True(helper.Offer("abcdefghijk"));
        Assert.Equal("abcdefghijk", await helper.NextAsync(TimeSpan.FromSeconds(1), CancellationToken.None));
        Assert.Null(await helper.NextAsync(TimeSpan.FromMilliseconds(50), CancellationToken.None));
    }

    [Fact]
    public async Task An_empty_poll_returns_null_after_the_wait()
    {
        var helper = new YouTubeHelper(Path_);
        helper.NewKey();
        Assert.Null(await helper.NextAsync(TimeSpan.FromMilliseconds(50), CancellationToken.None));
    }
}
