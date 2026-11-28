using Microsoft.AspNetCore.SignalR;
namespace Stacked.UI.Gateway.Realtime;
// Read-only development transport probe. No game data, groups or admin commands.
public sealed class DiagnosticsHub : Hub
{
    public string Ping() => "pong";
}
