using Stacked.UI.Gateway.Authentication;
using Stacked.UI.Gateway.Features;
using Stacked.UI.Gateway.Routing;
using Stacked.UI.Gateway.Realtime;
using Stacked.UI.Gateway.Clients;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();
builder.Services.AddSignalR();
builder.Services.AddProblemDetails();
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);
builder.Services.AddGatewayAuthentication(builder.Configuration, builder.Environment);
builder.Services.AddGatewayRoutes(builder.Configuration);
builder.Services.AddServiceDiscovery();
builder.Services.AddHttpClient("league", client =>
{
    client.BaseAddress = new Uri(builder.Configuration["Services:League"] ?? "http://league");
    client.Timeout = TimeSpan.FromSeconds(3);
}).AddServiceDiscovery();
builder.Services.AddHttpClient<PlayerDirectoryClient>(client =>
{
    client.BaseAddress = new Uri(builder.Configuration["Services:PlayerDirectory"] ?? "http://player-directory");
    client.Timeout = TimeSpan.FromSeconds(3);
}).AddServiceDiscovery();
builder.Services.AddHttpClient("player-directory-health", client =>
{
    client.BaseAddress = new Uri(builder.Configuration["Services:PlayerDirectory"] ?? "http://player-directory");
    client.Timeout = TimeSpan.FromSeconds(3);
}).AddServiceDiscovery();
var app = builder.Build();
app.UseExceptionHandler();
app.UseStatusCodePages();
app.Use(async (context, next) =>
{
    if (context.GetEndpoint() is null) { context.Response.StatusCode = 404; return; }
    await next();
});
app.UseAuthentication();
app.UseAuthorization();
app.MapGet("/health", () => Results.Ok(new { status = "healthy", service = "gateway" })).AllowAnonymous();
app.MapStatusEndpoints();
app.MapServiceHealthEndpoints();
app.MapPlayerDirectoryEndpoints();
app.MapGet("/api/admin/status", () => Results.Ok(new { status = "healthy" })).RequireAuthorization("Admin");
app.MapReverseProxy();
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi().AllowAnonymous();
    app.MapHub<DiagnosticsHub>("/hubs/diagnostics").AllowAnonymous();
}
app.Run();
