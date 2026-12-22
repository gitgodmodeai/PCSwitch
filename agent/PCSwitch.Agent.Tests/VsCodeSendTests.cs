using System.Net;
using System.Net.Sockets;
using PCSwitch.Agent;
using Xunit;

public sealed class VsCodeSendTests : IDisposable
{
    private const string Id = "vscode-copilot:abc123";
    private readonly string _dir = Path.Combine(Path.GetTempPath(), "pb-vscode-send-" + Guid.NewGuid());

    public VsCodeSendTests() => Directory.CreateDirectory(_dir);

    public void Dispose()
    {
        try { Directory.Delete(_dir, true); } catch (IOException) { } catch (UnauthorizedAccessException) { }
    }

    private static AgentSession Session(string status = "idle", string tool = "vscode-copilot") =>
        new(Id: Id, Tool: tool, Name: "proj-abc1", Project: "proj", Status: status, WaitingFor: null,
            Since: 0, StartedAt: 0, Model: null);

    private static SendRequest Request(string? text = "hello", string? id = Id) => new(id, text);

    [Fact]
    public void Check_refuses_while_the_setting_is_off()
    {
        var (status, _) = VsCodeSend.Check(false, [Session()], Request());
        Assert.Equal(403, status);
    }

    [Theory]
    [InlineData("", 400)]
    [InlineData("   ", 400)]
    public void Check_refuses_an_empty_message(string text, int expected)
    {
        Assert.Equal(expected, VsCodeSend.Check(true, [Session()], Request(text)).Status);
    }

    [Fact]
    public void Check_refuses_a_message_that_is_too_long()
    {
        var (status, _) = VsCodeSend.Check(true, [Session()], Request(new string('a', ClaudeSend.MaxChars + 1)));
        Assert.Equal(400, status);
    }

    [Fact]
    public void Check_refuses_a_session_that_is_not_a_vscode_chat()
    {
        Assert.Equal(404, VsCodeSend.Check(true, [Session(tool: "claude")], Request()).Status);
        Assert.Equal(404, VsCodeSend.Check(true, [Session()], Request(id: "vscode-copilot:other")).Status);
    }

    [Fact]
    public void Check_refuses_a_busy_session()
    {
        var (status, message) = VsCodeSend.Check(true, [Session("busy")], Request());
        Assert.Equal(409, status);
        Assert.Contains("still working", message);
    }

    [Fact]
    public void Check_accepts_an_idle_session_with_a_message()
    {
        Assert.Equal(202, VsCodeSend.Check(true, [Session()], Request("  hi  ")).Status);
    }

    [Fact]
    public async Task SendAsync_reports_missing_extension_without_sending()
    {
        var (status, message) = await VsCodeSend.SendAsync(Id, "hi", _dir);
        Assert.Equal(503, status);
        Assert.Contains("not running", message);
    }

    [Fact]
    public async Task SendAsync_reports_an_incomplete_file()
    {
        File.WriteAllText(Path.Combine(_dir, VsCodeSend.InfoFileName), "{\"port\":0,\"token\":\"\"}");
        var (status, _) = await VsCodeSend.SendAsync(Id, "hi", _dir);
        Assert.Equal(503, status);
    }

    [Fact]
    public async Task SendAsync_posts_the_text_with_the_token()
    {
        var port = FreePort();
        var listener = new HttpListener();
        listener.Prefixes.Add($"http://127.0.0.1:{port}/");
        listener.Start();
        string? token = null, body = null, path = null;
        var serve = Task.Run(async () =>
        {
            var ctx = await listener.GetContextAsync();
            token = ctx.Request.Headers["X-PCSwitch-Token"];
            path = ctx.Request.Url?.AbsolutePath;
            using var reader = new StreamReader(ctx.Request.InputStream);
            body = await reader.ReadToEndAsync();
            ctx.Response.StatusCode = 200;
            ctx.Response.Close();
        });
        try
        {
            File.WriteAllText(Path.Combine(_dir, VsCodeSend.InfoFileName), $"{{\"port\":{port},\"token\":\"tok-123\",\"pid\":1}}");
            var (status, _) = await VsCodeSend.SendAsync(Id, "from phone", _dir);
            await serve;
            Assert.Equal(202, status);
            Assert.Equal("/send", path);
            Assert.Equal("tok-123", token);
            Assert.Contains("\"text\":\"from phone\"", body);
        }
        finally
        {
            listener.Stop();
        }
    }

    [Fact]
    public async Task SendAsync_passes_on_an_error_from_the_extension()
    {
        var port = FreePort();
        var listener = new HttpListener();
        listener.Prefixes.Add($"http://127.0.0.1:{port}/");
        listener.Start();
        var serve = Task.Run(async () =>
        {
            var ctx = await listener.GetContextAsync();
            ctx.Response.StatusCode = 500;
            var bytes = System.Text.Encoding.UTF8.GetBytes("{\"error\":\"chat is closed\"}");
            await ctx.Response.OutputStream.WriteAsync(bytes);
            ctx.Response.Close();
        });
        try
        {
            File.WriteAllText(Path.Combine(_dir, VsCodeSend.InfoFileName), $"{{\"port\":{port},\"token\":\"tok\"}}");
            var (status, message) = await VsCodeSend.SendAsync(Id, "hi", _dir);
            await serve;
            Assert.Equal(502, status);
            Assert.Equal("chat is closed", message);
        }
        finally
        {
            listener.Stop();
        }
    }

    private static int FreePort()
    {
        var l = new TcpListener(IPAddress.Loopback, 0);
        l.Start();
        var port = ((IPEndPoint)l.LocalEndpoint).Port;
        l.Stop();
        return port;
    }
}
