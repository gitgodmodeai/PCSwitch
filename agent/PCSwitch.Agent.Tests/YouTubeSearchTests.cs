using PCSwitch.Agent;
using Xunit;

public sealed class YouTubeSearchTests
{
    [Fact]
    public void Parses_videos_and_decodes_escaped_titles()
    {
        const string json = """
            {"items":[
              {"id":{"kind":"youtube#video","videoId":"dQw4w9WgXcQ"},
               "snippet":{"title":"Rick &amp; Morty &#39;theme&#39;","channelTitle":"Some &quot;Channel&quot;",
                 "thumbnails":{"default":{"url":"https://i.ytimg.com/d.jpg"},"medium":{"url":"https://i.ytimg.com/m.jpg"}}}},
              {"id":{"kind":"youtube#video","videoId":"bad id"},"snippet":{"title":"skipped"}},
              {"id":{"kind":"youtube#channel","channelId":"UC123"},"snippet":{"title":"not a video"}}
            ]}
            """;
        var results = YouTubeSearch.Parse(json);
        var one = Assert.Single(results);
        Assert.Equal("dQw4w9WgXcQ", one.Id);
        Assert.Equal("Rick & Morty 'theme'", one.Title);
        Assert.Equal("Some \"Channel\"", one.Channel);
        Assert.Equal("https://i.ytimg.com/m.jpg", one.Thumbnail);
    }

    [Fact]
    public void Missing_items_gives_no_results()
    {
        Assert.Empty(YouTubeSearch.Parse("{}"));
    }

    [Theory]
    [InlineData("dQw4w9WgXcQ", true)]
    [InlineData("abc-_DEF123", true)]
    [InlineData("short", false)]
    [InlineData("dQw4w9WgXc!", false)]
    [InlineData("dQw4w9WgXcQQ", false)]
    [InlineData(null, false)]
    public void Video_ids_have_the_exact_shape(string? id, bool valid)
    {
        Assert.Equal(valid, VideoIds.IsVideoId(id));
    }

    [Fact]
    public void Blank_or_long_queries_are_refused()
    {
        Assert.Null(YouTubeSearch.CleanQuery("   "));
        Assert.Null(YouTubeSearch.CleanQuery(new string('a', YouTubeSearch.MaxQueryChars + 1)));
        Assert.Null(YouTubeSearch.CleanQuery("a\0b"));
        Assert.Equal("daft punk", YouTubeSearch.CleanQuery("  daft punk  "));
    }

    [Fact]
    public async Task Without_a_key_nothing_is_sent()
    {
        var (status, message, results) = await YouTubeSearch.SearchAsync(null, "daft punk", CancellationToken.None);
        Assert.Equal(409, status);
        Assert.Contains("API key", message);
        Assert.Empty(results);
    }

    [Fact]
    public async Task An_empty_query_is_refused_before_any_request()
    {
        var (status, _, _) = await YouTubeSearch.SearchAsync("some-key", "  ", CancellationToken.None);
        Assert.Equal(400, status);
    }
}

public sealed class YouTubeKeyStorageTests
{
    [Fact]
    public void The_key_is_stored_and_redacted_under_the_same_name()
    {
        var json = System.Text.Json.JsonSerializer.Serialize(
            new PCSwitch.Agent.AgentConfig { YouTube = new PCSwitch.Agent.YouTubeConfig { ApiKey = "secret-key" } },
            PCSwitch.Agent.ConfigStore.WriteOpts);
        var node = System.Text.Json.Nodes.JsonNode.Parse(json)!.AsObject();
        Assert.True(node.ContainsKey("youtube"));
        Assert.False(node.ContainsKey("youTube"));

        PCSwitch.Agent.YouTubeConfig.Redact(node);
        Assert.False(node["youtube"]!.AsObject().ContainsKey("apiKey"));
        Assert.True(node["youtube"]!["apiKeySet"]!.GetValue<bool>());
        Assert.DoesNotContain("secret-key", node.ToJsonString());
    }
}
