using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace PCSwitch.Agent;

/// <summary>
/// The YouTube helper: a browser extension on this computer (tools/youtube-helper) that plays the video the phone picked
/// in the open YouTube tab, so only one video plays. The extension waits on <see cref="NextAsync"/> with its key; a video
/// for it is handed over by <see cref="Offer"/>. Without a helper that has asked in the last minute, nothing is queued and
/// the play request opens the video in a new tab instead.
/// <para>
/// The key is made on the settings page (<see cref="NewKey"/>, shown once). Only its SHA-256 is kept, in
/// <c>youtube-helper.json</c> next to the config.
/// </para>
/// </summary>
public sealed class YouTubeHelper
{
    /// <summary>A helper that has not asked for this long is treated as not running.</summary>
    public static readonly TimeSpan Silence = TimeSpan.FromSeconds(60);

    private readonly string _path;
    private readonly object _lock = new();
    private byte[]? _hash;
    private string? _pending;
    private TaskCompletionSource<string?>? _waiting;
    private DateTime _lastSeen = DateTime.MinValue;

    public YouTubeHelper(string path)
    {
        _path = path;
        Load();
    }

    public bool HasKey { get { lock (_lock) return _hash is not null; } }

    public bool Connected { get { lock (_lock) return DateTime.UtcNow - _lastSeen < Silence; } }

    /// <summary>A new key, replacing any older one. The key is returned here only; the agent keeps its hash.</summary>
    public string NewKey()
    {
        var key = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32)).TrimEnd('=').Replace('+', '-').Replace('/', '_');
        lock (_lock)
        {
            _hash = SHA256.HashData(Encoding.UTF8.GetBytes(key));
            _pending = null;
            Save();
        }
        return key;
    }

    /// <summary>True when the presented key is the current one (compared in constant time).</summary>
    public bool Authorize(string? presented)
    {
        if (string.IsNullOrEmpty(presented)) return false;
        lock (_lock)
        {
            if (_hash is null) return false;
            var got = SHA256.HashData(Encoding.UTF8.GetBytes(presented));
            return CryptographicOperations.FixedTimeEquals(got, _hash);
        }
    }

    /// <summary>
    /// Waits up to <paramref name="wait"/> for a video to play. Returns the video id, or null when none came (the
    /// helper asks again). Each call also marks the helper as connected.
    /// </summary>
    public async Task<string?> NextAsync(TimeSpan wait, CancellationToken ct)
    {
        TaskCompletionSource<string?> waiting;
        lock (_lock)
        {
            _lastSeen = DateTime.UtcNow;
            if (_pending is { } queued)
            {
                _pending = null;
                return queued;
            }
            waiting = new TaskCompletionSource<string?>(TaskCreationOptions.RunContinuationsAsynchronously);
            _waiting = waiting;
        }
        try
        {
            return await waiting.Task.WaitAsync(wait, ct);
        }
        catch (TimeoutException)
        {
            return null;
        }
        finally
        {
            lock (_lock)
            {
                if (ReferenceEquals(_waiting, waiting)) _waiting = null;
                _lastSeen = DateTime.UtcNow;
            }
        }
    }

    /// <summary>Hands a video to the helper. False when no helper has asked in the last minute (nothing is queued then).</summary>
    public bool Offer(string videoId)
    {
        lock (_lock)
        {
            if (DateTime.UtcNow - _lastSeen >= Silence) return false;
            if (_waiting is { } waiting)
            {
                _waiting = null;
                waiting.TrySetResult(videoId);
            }
            else
            {
                _pending = videoId;
            }
            return true;
        }
    }

    private void Load()
    {
        try
        {
            if (!File.Exists(_path)) return;
            using var doc = JsonDocument.Parse(File.ReadAllText(_path));
            if (doc.RootElement.TryGetProperty("hash", out var hash) && hash.GetString() is { Length: > 0 } text)
                _hash = Convert.FromBase64String(text);
        }
        catch (Exception ex) when (ex is IOException or JsonException or FormatException or UnauthorizedAccessException)
        {
            _hash = null; // unreadable: the settings page makes a new key
        }
    }

    private void Save()
    {
        try
        {
            var json = JsonSerializer.Serialize(new { hash = _hash is null ? null : Convert.ToBase64String(_hash) });
            AppPaths.WriteAllTextPrivate(_path, json);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            // the key works until the agent restarts; the settings page then shows it is missing
        }
    }
}
