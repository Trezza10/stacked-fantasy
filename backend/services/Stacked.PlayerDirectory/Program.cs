using Microsoft.EntityFrameworkCore;
using Stacked.PlayerDirectory.Contracts;
using Stacked.PlayerDirectory.Storage;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<DirectoryDbContext>(options => options.UseNpgsql(
    builder.Configuration.GetConnectionString("PlayerDirectory") ?? throw new InvalidOperationException("Player Directory database missing. Run scripts/dev-start.ps1.")));
builder.Services.AddProblemDetails();
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);
var app = builder.Build();
if (args.Contains("--migrate"))
{
    await using var scope = app.Services.CreateAsyncScope();
    var db = scope.ServiceProvider.GetRequiredService<DirectoryDbContext>();
    await db.Database.MigrateAsync();
    if (app.Environment.IsDevelopment())
    {
        await using var transaction = await db.Database.BeginTransactionAsync();
        await db.Database.ExecuteSqlRawAsync("SELECT pg_advisory_xact_lock(82008)");
        await DevelopmentSeed.Apply(db);
        await transaction.CommitAsync();
    }
    Console.WriteLine("Player Directory migrations applied.");
    return;
}
app.UseExceptionHandler();
app.UseStatusCodePages();
// Public, explicitly published football reference data only. No manager/league data or write endpoints.
app.MapGet("/health", async (DirectoryDbContext db, CancellationToken ct) =>
{
    try { await db.Universes.AnyAsync(ct); return Results.Ok(new { status = "healthy", service = "player-directory" }); }
    catch (Npgsql.NpgsqlException) { return Results.StatusCode(503); }
});
app.MapGet("/api/v1/universes", async (DirectoryDbContext db, CancellationToken ct) =>
    await db.Universes.AsNoTracking().OrderBy(u => u.Name).Select(u => new UniverseReference(u.Id, u.Name, u.SourceKind)).ToArrayAsync(ct));
app.MapGet("/api/v1/universes/{universeId:guid}/players", async (Guid universeId, DateOnly asOf, DirectoryDbContext db, CancellationToken ct) =>
{
    var universe = await db.Universes.AsNoTracking().SingleOrDefaultAsync(u => u.Id == universeId, ct);
    if (universe is null) return Results.Problem(statusCode: 404, title: "Published universe not found", extensions: new Dictionary<string, object?> { ["code"] = "universe_not_found" });
    var players = await (from affiliation in db.Affiliations.AsNoTracking()
                         join player in db.Players.AsNoTracking() on affiliation.PlayerId equals player.Id
                         where affiliation.UniverseId == universeId && affiliation.EffectiveFrom <= asOf && (affiliation.EffectiveUntil == null || asOf < affiliation.EffectiveUntil)
                         orderby player.Name, player.Id
                         select new AffiliatedPlayer(player.Id, player.Name, affiliation.Team, affiliation.Position, affiliation.EffectiveFrom, affiliation.EffectiveUntil)).ToArrayAsync(ct);
    return Results.Ok(new DirectorySnapshot(1, new UniverseReference(universe.Id, universe.Name, universe.SourceKind), asOf, players));
});
app.MapGet("/api/v1/identities/resolve", async (string provider, string externalId, DirectoryDbContext db, CancellationToken ct) =>
{
    if (string.IsNullOrWhiteSpace(provider) || provider.Length > 50 || string.IsNullOrWhiteSpace(externalId) || externalId.Length > 150)
        return Results.Problem(statusCode: 400, title: "Invalid provider identity", extensions: new Dictionary<string, object?> { ["code"] = "invalid_identity" });
    var player = await (from mapping in db.Mappings.AsNoTracking()
                        join athlete in db.Players.AsNoTracking() on mapping.PlayerId equals athlete.Id
                        where mapping.Provider == provider && mapping.ExternalId == externalId
                        select new PlayerIdentity(athlete.Id, athlete.Name)).SingleOrDefaultAsync(ct);
    return player is null
        ? Results.Problem(statusCode: 404, title: "Provider identity is unmapped", extensions: new Dictionary<string, object?> { ["code"] = "unknown_player_mapping" })
        : Results.Ok(new ResolvedIdentity(1, provider, externalId, player));
});
app.Run();
