using Microsoft.EntityFrameworkCore;
using Stacked.League.Storage;
var builder = WebApplication.CreateBuilder(args);
var connection = builder.Configuration.GetConnectionString("League")
    ?? throw new InvalidOperationException("League database not configured. Run scripts/dev-start.ps1.");
builder.Services.AddDbContext<LeagueDbContext>(options => options.UseNpgsql(connection));
var app = builder.Build();
if (args.Contains("--migrate"))
{
    await using var scope = app.Services.CreateAsyncScope();
    var database = scope.ServiceProvider.GetRequiredService<LeagueDbContext>();
    await database.Database.MigrateAsync();
    // Development seed is storage metadata only, never a fabricated league or account.
    if (app.Environment.IsDevelopment())
        await database.Database.ExecuteSqlRawAsync("INSERT INTO store_metadata (key, value) VALUES ('store-version', '1') ON CONFLICT (key) DO NOTHING");
    Console.WriteLine("League store migrations applied.");
    return;
}
app.MapGet("/health", async (LeagueDbContext database, CancellationToken cancellation) =>
{
    try
    {
        var version = await database.Metadata.AsNoTracking().SingleOrDefaultAsync(x => x.Key == "store-version", cancellation);
        return version is not null ? Results.Ok(new { status = "healthy", service = "league" }) : Results.StatusCode(503);
    }
    catch (Exception error) when (error is Npgsql.NpgsqlException or TimeoutException) { return Results.StatusCode(503); }
});
// Infrastructure metadata only; no pretend gameplay persistence.
app.MapGet("/api/v1/status", async (LeagueDbContext database, CancellationToken cancellation) =>
{
    var version = await database.Metadata.AsNoTracking().SingleOrDefaultAsync(x => x.Key == "store-version", cancellation);
    return version is null ? Results.StatusCode(503) : Results.Ok(new
    {
        service = "Stacked.League",
        contractVersion = 1,
        environment = app.Environment.EnvironmentName,
        checkedAt = DateTimeOffset.UtcNow
    });
});
app.Run();
