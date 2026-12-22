using System.Net;
using System.Text.Json;

namespace PCSwitch.Agent;

/// <summary>One search result: the 11-character video id, the title and the channel.</summary>
public sealed record YouTubeVideo(string Id, string Title, string Channel, string? Thumbnail);

/// <summary>
/// Searches YouTube with the Data API v3 (search.list) for the Now playing search sheet. The key is sent only to Google,
/// from this computer; the phone gets the results, never the key. Results are not cached.
/// </summary>
public static class YouTubeSearch
{
    public const int MaxQueryChars = 100;
    private const string Endpoint = "https://www.googleapis.com/youtube/v3/search";
    // Connections are dropped after 30 s idle and renewed every 2 min: a connection kept through a sleep is dead on the
    // first search after it, which is the 502 seen after the computer had been idle.
    // IPv4 only: on some home networks the IPv6 address of Google answers after 15 s or never, and the search times out
    // while the same request over IPv4 takes 0.2 s.
    private static readonly HttpClient Http = new(new SocketsHttpHandler
    {
        AllowAutoRedirect = false,
        PooledConnectionIdleTimeout = TimeSpan.FromSeconds(30),
        PooledConnectionLifetime = TimeSpan.FromMinutes(2),
        ConnectCallback = async (context, ct) =>
        {
            var socket = new System.Net.Sockets.Socket(System.Net.Sockets.AddressFamily.InterNetwork, System.Net.Sockets.SocketType.Stream, System.Net.Sockets.ProtocolType.Tcp) { NoDelay = true };
            try
            {
                await socket.ConnectAsync(context.DnsEndPoint, ct);
                return new System.Net.Sockets.NetworkStream(socket, ownsSocket: true);
            }
            catch
            {
                socket.Dispose();
                throw;
            }
        },
    }) { Timeout = TimeSpan.FromSeconds(6) }; // a try takes 0.2-2 s; with one retry the phone still gets an answer within its 15 s

    /// <summary>The phone's search text, trimmed; null when it cannot be searched.</summary>
    public static string? CleanQuery(string? query)
    {
        var q = query?.Trim() ?? "";
        if (q.Length == 0 || q.Length > MaxQueryChars || q.Contains('\0')) return null;
        return q;
    }

    /// <summary>Reads the search.list response into results. Titles come HTML-escaped from the API, so they are decoded.</summary>
    internal static List<YouTubeVideo> Parse(string json)
    {
        var list = new List<YouTubeVideo>();
        using var doc = JsonDocument.Parse(json);
        if (!doc.RootElement.TryGetProperty("items", out var items) || items.ValueKind != JsonValueKind.Array) return list;
        foreach (var item in items.EnumerateArray())
        {
            if (!item.TryGetProperty("id", out var id) || !id.TryGetProperty("videoId", out var vid)) continue;
            var videoId = vid.GetString() ?? "";
            if (!VideoIds.IsVideoId(videoId)) continue;
            if (!item.TryGetProperty("snippet", out var snippet)) continue;
            var title = WebUtility.HtmlDecode(snippet.TryGetProperty("title", out var t) ? t.GetString() ?? "" : "");
            var channel = WebUtility.HtmlDecode(snippet.TryGetProperty("channelTitle", out var c) ? c.GetString() ?? "" : "");
            string? thumb = null;
            if (snippet.TryGetProperty("thumbnails", out var thumbs))
            {
                foreach (var size in new[] { "medium", "default" })
                    if (thumbs.TryGetProperty(size, out var s) && s.TryGetProperty("url", out var u) && u.GetString() is { Length: > 0 } url)
                    {
                        thumb = url;
                        break;
                    }
            }
            list.Add(new YouTubeVideo(videoId, title, channel, thumb));
        }
        return list;
    }

    /// <summary>
    /// One retry for a request that failed before any answer (a connection that went stale, or a DNS lookup that timed out
    /// after a sleep). An answer of any status is returned as it is; the caller's own cancel is never retried.
    /// </summary>
    private static async Task<HttpResponseMessage> GetOnceOrAgainAsync(string url, CancellationToken ct)
    {
        try { return await Http.GetAsync(url, ct); }
        // a try that times out (the connection is still waking up) is retried too; the caller's own cancel is not
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException && !ct.IsCancellationRequested)
        {
            await Task.Delay(TimeSpan.FromSeconds(1), ct);
            return await Http.GetAsync(url, ct);
        }
    }

    /// <summary>Searches for videos. Status is the HTTP status to answer the phone with; Message is shown on the phone.</summary>
    public static async Task<(int Status, string Message, List<YouTubeVideo> Results)> SearchAsync(string? key, string? query, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(key)) return (409, "Add a YouTube API key in Settings › Now playing to search.", []);
        var q = CleanQuery(query);
        if (q is null) return (400, "Type a song or artist to search.", []);
        var url = $"{Endpoint}?part=snippet&type=video&maxResults=10&q={Uri.EscapeDataString(q)}&key={Uri.EscapeDataString(key)}";
        try
        {
            using var response = await GetOnceOrAgainAsync(url, ct);
            var body = await response.Content.ReadAsStringAsync(ct);
            if (response.IsSuccessStatusCode) return (200, "", Parse(body));
            // the key is never part of the message: Google's text is only a reason
            return ((int)response.StatusCode, response.StatusCode switch
            {
                HttpStatusCode.Forbidden => "YouTube refused the search: the key may be wrong, or its daily quota is used up.",
                HttpStatusCode.BadRequest => "YouTube rejected the key.",
                _ => $"YouTube search failed ({(int)response.StatusCode}).",
            }, []);
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or JsonException)
        {
            return (502, "Could not reach YouTube. Check the computer's internet connection.", []);
        }
    }
}

/// <summary>The YouTube video id: 11 characters from the letters, digits, '-' and '_'.</summary>
public static class VideoIds
{
    public static bool IsVideoId(string? id) =>
        id is { Length: 11 } && id.All(c => char.IsAsciiLetterOrDigit(c) || c is '-' or '_');
}
