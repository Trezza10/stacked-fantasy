using System.Text.Json;
using Stacked.UI.Gateway.Clients;
using Stacked.UI.Gateway.Contracts;
namespace Stacked.UI.Gateway.Features;

public static class PlayerDirectoryEndpoints
{
    public static void MapPlayerDirectoryEndpoints(this WebApplication app)
    {
        app.MapGet("/api/ui/players", async (Guid? universeId, DateOnly? asOf, PlayerDirectoryClient directory, HttpContext context, CancellationToken ct) =>
        {
            context.Response.Headers.CacheControl = "no-store";
            try
            {
                var universes = await directory.Universes(ct);
                if (universes.Length == 0 && universeId is null)
                    return Results.Ok(new PlayerDirectoryScreen(1, universes, null));
                var selected = universeId ?? universes.OrderBy(u => u.Id).First().Id;
                if (!universes.Any(u => u.Id == selected))
                    return Results.Problem(statusCode: 404, title: "Published universe not found", extensions: new Dictionary<string, object?> { ["code"] = "universe_not_found" });
                var snapshot = await directory.Players(selected, asOf ?? DateOnly.FromDateTime(DateTime.UtcNow), ct);
                if (snapshot.ContractVersion != 1 || snapshot.Universe.Id != selected)
                    throw new HttpRequestException("Unexpected directory contract or universe");
                return Results.Ok(new PlayerDirectoryScreen(1, universes, snapshot));
            }
            catch (Exception error) when (error is HttpRequestException or JsonException || error is TaskCanceledException && !ct.IsCancellationRequested)
            {
                app.Logger.LogWarning("Player Directory request failed ({FailureType}), trace {TraceId}", error.GetType().Name, context.TraceIdentifier);
                return Results.Problem(statusCode: 503, title: "Player directory unavailable", detail: "Try again when the directory service is available.", extensions: new Dictionary<string, object?> { ["code"] = "player_directory_unavailable", ["traceId"] = context.TraceIdentifier });
            }
        }).AllowAnonymous().WithName("GetPlayerDirectory").Produces<PlayerDirectoryScreen>().ProducesProblem(400).ProducesProblem(404).ProducesProblem(503);
    }
}
