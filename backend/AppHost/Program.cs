using Microsoft.Extensions.Configuration;
var builder = DistributedApplication.CreateBuilder(new DistributedApplicationOptions
{
    Args = args,
    DisableDashboard = true
});
var root = Path.GetFullPath(Path.Combine(builder.AppHostDirectory, "../.."));
var leagueConnection = builder.Configuration.GetConnectionString("League")
    ?? throw new InvalidOperationException("League database missing. Start with scripts/dev-start.ps1.");
var migration = builder.AddExecutable("league-migrations", builder.Configuration["DotnetPath"] ?? "dotnet", root,
    Path.Combine(root, "backend/services/Stacked.League/bin/Debug/net10.0/Stacked.League.dll"), "--migrate")
    .WithEnvironment("ConnectionStrings__League", leagueConnection)
    .WithEnvironment("ASPNETCORE_ENVIRONMENT", "Development");
var league = builder.AddProject<Projects.Stacked_League>("league", launchProfileName: null)
    .WithEnvironment("ConnectionStrings__League", leagueConnection)
    .WaitForCompletion(migration)
    .WithEnvironment("ASPNETCORE_ENVIRONMENT", "Development")
    .WithHttpEndpoint(port: builder.Configuration.GetValue("LeaguePort", 5101), name: "http", isProxied: false)
    .WithHttpHealthCheck("/health");
var gateway = builder.AddProject<Projects.Stacked_UI_Gateway>("gateway", launchProfileName: null)
    .WithEnvironment("ASPNETCORE_ENVIRONMENT", "Development")
    .WithHttpEndpoint(port: 5100, name: "http", isProxied: false)
    .WithReference(league).WaitFor(league)
    .WithHttpHealthCheck("/health");
var node = builder.Configuration["NodePath"] ?? "node";
var webArgs = new List<string> { "node_modules/@angular/cli/bin/ng.js", "serve", "--host",
    builder.Configuration.GetValue("Lan", false) ? "0.0.0.0" : "127.0.0.1",
    "--port", "4200", "--proxy-config", "proxy.conf.json" };
var preview = builder.Configuration["PreviewHost"];
if (!string.IsNullOrEmpty(preview)) webArgs.AddRange(["--allowed-hosts", preview]);
builder.AddExecutable("web", node, Path.Combine(root, "apps/gameplay"), webArgs.ToArray())
    .WithHttpEndpoint(port: 4200, targetPort: 4200, name: "http", isProxied: false)
    .WaitFor(gateway);
builder.Build().Run();
