using System.Net.Http.Json;
using Stacked.UI.Gateway.Contracts;
namespace Stacked.UI.Gateway.Features;

public static class StatusEndpoints
{
    public static void MapStatusEndpoints(this WebApplication app)
    {
        app.MapGet("/api/ui/status", async (IHttpClientFactory clients, CancellationToken cancellation) =>
        {
            try
            {
                var league = await clients.CreateClient("league").GetFromJsonAsync<LeagueStatus>("/api/v1/status", cancellation);
                if (league is null) return Results.Problem(statusCode: 503, title: "League service unavailable");
                return Results.Ok(new GatewayStatus("Stacked Fantasy", "healthy", league, "0.1.0"));
            }
            catch (Exception error) when (error is HttpRequestException or TaskCanceledException)
            {
                return Results.Problem(statusCode: 503, title: "League service unavailable", detail: "The gateway could not reach the league service. Retry when it is running.");
            }
        }).AllowAnonymous().WithName("GetGatewayStatus").Produces<GatewayStatus>().ProducesProblem(503);
    }
}
