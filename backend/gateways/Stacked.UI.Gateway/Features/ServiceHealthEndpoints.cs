using System.Net.Http.Json;
using System.Text.Json;
using Stacked.UI.Gateway.Contracts;
namespace Stacked.UI.Gateway.Features;

public static class ServiceHealthEndpoints
{
    public static void MapServiceHealthEndpoints(this WebApplication app)
    {
        // Development metadata only; no addresses, exception details or administrative operations.
        if (!app.Environment.IsDevelopment()) return;
        app.MapGet("/api/ui/services", async (IHttpClientFactory clients, HttpContext context, CancellationToken cancellation) =>
        {
            context.Response.Headers.CacheControl = "no-store";
            var running = await Task.WhenAll(
                Probe(clients.CreateClient("league"), "league", "League", "league", cancellation),
                Probe(clients.CreateClient("player-directory-health"), "player-directory", "Player Directory", "player-directory", cancellation));
            ServiceHealth[] services = [
                new("gateway", "UI Gateway / BFF / Realtime", "healthy"),
                .. running,
                new("identity", "Identity / Accounts", "not-implemented"),
                new("roster", "Roster", "not-implemented"),
                new("game-data", "Game Data", "not-implemented"),
                new("card-catalog", "Card Catalog", "not-implemented"),
                new("competition", "Competition", "not-implemented"),
                new("simulation", "Simulation", "not-implemented"),
                new("live-ingestion", "Live Ingestion", "not-implemented"),
                new("art-processing", "Art Processing", "not-implemented"),
                new("notifications", "Notifications / Activity", "not-implemented")
            ];
            return Results.Ok(new ServiceHealthOverview(1, DateTimeOffset.UtcNow, services));
        }).AllowAnonymous().WithName("GetDevelopmentServices").Produces<ServiceHealthOverview>();
    }

    private static async Task<ServiceHealth> Probe(HttpClient client, string id, string name, string expectedService, CancellationToken cancellation)
    {
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellation);
        timeout.CancelAfter(TimeSpan.FromSeconds(2));
        try
        {
            using var response = await client.GetAsync("health", HttpCompletionOption.ResponseHeadersRead, timeout.Token);
            if (response.IsSuccessStatusCode)
            {
                var health = await response.Content.ReadFromJsonAsync<HealthResponse>(timeout.Token);
                if (health is { Status: "healthy" } && health.Service == expectedService)
                    return new ServiceHealth(id, name, "healthy");
            }
        }
        catch (Exception error) when (error is HttpRequestException or JsonException || error is OperationCanceledException && !cancellation.IsCancellationRequested) { }
        return new ServiceHealth(id, name, "unavailable");
    }
    private sealed record HealthResponse(string Status, string Service);
}
