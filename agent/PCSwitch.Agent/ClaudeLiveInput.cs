using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text.Json;
#if WINDOWS
using System.Runtime.InteropServices;
#endif

namespace PCSwitch.Agent;

/// <summary>
/// Puts a phone message into the Claude Code session that is already open in a terminal window, so the message shows
/// on the laptop as it is sent (the way a typed line would). Claude Code writes one record per running process into
/// <c>~/.claude/sessions/&lt;pid&gt;.json</c>; when that session is interactive, idle and its process is still the same
/// one (start time matches), the text is written to that console's input buffer as key presses, followed by Enter.
/// Only when the input buffer is empty, so text the user is typing is never mixed with the phone's text.
/// </summary>
public static class ClaudeLiveInput
{
    public enum Outcome { NoLiveSession, Busy, Failed, Delivered }

    /// <summary>A second message to the same session within this time is refused: the first one is still being read.</summary>
    internal static readonly TimeSpan Cooldown = TimeSpan.FromSeconds(5);
    private static readonly ConcurrentDictionary<string, DateTime> LastDelivery = new();

    /// <summary>The live process of an interactive, idle session, from the session records in <paramref name="sessionsDir"/>.</summary>
    internal static int? FindLivePid(string sessionsDir, string sessionId, Func<int, long?> startFileTimeOf)
    {
        if (!Directory.Exists(sessionsDir)) return null;
        foreach (var file in Directory.EnumerateFiles(sessionsDir, "*.json"))
        {
            try
            {
                using var doc = JsonDocument.Parse(File.ReadAllText(file));
                var root = doc.RootElement;
                if (!root.TryGetProperty("sessionId", out var sid) || sid.GetString() != sessionId) continue;
                if (!root.TryGetProperty("kind", out var kind) || kind.GetString() != "interactive") continue;
                if (!root.TryGetProperty("status", out var status) || status.GetString() != "idle") continue;
                if (!root.TryGetProperty("pid", out var pidEl) || !pidEl.TryGetInt32(out var pid) || pid <= 0) continue;
                // the record must belong to the process that is running now, not a reused process id
                if (!root.TryGetProperty("procStart", out var procStart) || procStart.ValueKind != JsonValueKind.String) continue;
                var started = startFileTimeOf(pid);
                if (started is null || !long.TryParse(procStart.GetString(), out var recorded)) continue;
                if (Math.Abs(started.Value - recorded) > 20_000_000) continue; // 2 seconds, in 100 ns units
                return pid;
            }
            catch (Exception ex) when (ex is IOException or JsonException or UnauthorizedAccessException or InvalidOperationException) { }
        }
        return null;
    }

    /// <summary>Tries to type the text into the session's terminal. Never throws.</summary>
    public static (Outcome Outcome, string Message) Send(string sessionId, string text, Action<string> log)
    {
        if (!OperatingSystem.IsWindows()) return (Outcome.NoLiveSession, "Live input is only available on Windows.");
        var sessionsDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), ".claude", "sessions");
        var pid = FindLivePid(sessionsDir, sessionId, FileTimeOf);
        if (pid is null) return (Outcome.NoLiveSession, "No open terminal is showing this session.");
        if (LastDelivery.TryGetValue(sessionId, out var last) && DateTime.UtcNow - last < Cooldown)
            return (Outcome.Busy, "A message was just sent to this session. Send again in a few seconds.");
#if WINDOWS
        var result = ConsoleTyping.Type(pid.Value, text + "\r");
        if (result == ConsoleTyping.Result.Ok)
        {
            LastDelivery[sessionId] = DateTime.UtcNow;
            log($"send to Claude Code: typed into the open terminal (process {pid})");
            return (Outcome.Delivered, "Sent into the open terminal session.");
        }
        if (result == ConsoleTyping.Result.InputPending)
            return (Outcome.Busy, "Someone is typing in the terminal. Send again when the line is empty.");
        log($"send to Claude Code: could not type into the terminal (process {pid}), using claude -p instead");
        return (Outcome.Failed, "Could not reach the terminal window.");
#else
        return (Outcome.NoLiveSession, "Live input is only available on Windows.");
#endif
    }

    private static long? FileTimeOf(int pid)
    {
        try { return Process.GetProcessById(pid) is { } p && p.ProcessName.StartsWith("claude", StringComparison.OrdinalIgnoreCase) ? p.StartTime.ToFileTimeUtc() : null; }
        catch (Exception ex) when (ex is ArgumentException or InvalidOperationException or System.ComponentModel.Win32Exception) { return null; }
    }
}

#if WINDOWS
/// <summary>Writes key presses into another process's console input buffer (kernel32).</summary>
internal static class ConsoleTyping
{
    internal enum Result { Ok, InputPending, Failed }

    public static Result Type(int pid, string text)
    {
        // the agent may have no console of its own; detaching is harmless if it has none
        FreeConsole();
        if (!AttachConsole((uint)pid)) return Result.Failed;
        try
        {
            var handle = CreateFile("CONIN$", 0xC0000000 /* read|write */, 3 /* share read|write */, IntPtr.Zero, 3 /* open existing */, 0, IntPtr.Zero);
            if (handle == new IntPtr(-1)) return Result.Failed;
            try
            {
                if (!GetNumberOfConsoleInputEvents(handle, out var pending)) return Result.Failed;
                if (pending != 0) return Result.InputPending;
                var records = new List<InputRecord>(text.Length * 2);
                foreach (var c in text)
                {
                    var vk = (ushort)(c == '\r' ? 0x0D : 0); // VK_RETURN for Enter; other characters go by their Unicode value
                    records.Add(Key(c, vk, true));
                    records.Add(Key(c, vk, false));
                }
                return WriteConsoleInput(handle, records.ToArray(), (uint)records.Count, out _) ? Result.Ok : Result.Failed;
            }
            finally { CloseHandle(handle); }
        }
        finally { FreeConsole(); }
    }

    private static InputRecord Key(char c, ushort vk, bool down)
    {
        var r = new InputRecord { EventType = 1 /* KEY_EVENT */ };
        r.Key.bKeyDown = down ? 1 : 0;
        r.Key.wRepeatCount = 1;
        r.Key.wVirtualKeyCode = vk;
        r.Key.UnicodeChar = c;
        return r;
    }

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    private struct KeyEventRecord
    {
        public int bKeyDown;
        public ushort wRepeatCount;
        public ushort wVirtualKeyCode;
        public ushort wVirtualScanCode;
        public char UnicodeChar;
        public uint dwControlKeyState;
    }

    [StructLayout(LayoutKind.Explicit, CharSet = CharSet.Unicode)]
    private struct InputRecord
    {
        [FieldOffset(0)] public ushort EventType;
        [FieldOffset(4)] public KeyEventRecord Key;
    }

    [DllImport("kernel32.dll", SetLastError = true)] private static extern bool FreeConsole();
    [DllImport("kernel32.dll", SetLastError = true)] private static extern bool AttachConsole(uint pid);
    [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
    private static extern IntPtr CreateFile(string name, uint access, uint share, IntPtr security, uint disposition, uint flags, IntPtr template);
    [DllImport("kernel32.dll", SetLastError = true)] private static extern bool GetNumberOfConsoleInputEvents(IntPtr handle, out uint count);
    [DllImport("kernel32.dll", SetLastError = true)] private static extern bool WriteConsoleInput(IntPtr handle, InputRecord[] buffer, uint length, out uint written);
    [DllImport("kernel32.dll", SetLastError = true)] private static extern bool CloseHandle(IntPtr handle);
}
#endif
