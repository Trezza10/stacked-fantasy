using Yarp.ReverseProxy.Configuration;
namespace Stacked.UI.Gateway.Routing;

public static class GatewayRoutes
{
    public static IServiceCollection AddGatewayRoutes(this IServiceCollection services, IConfiguration configuration)
    {
        // The only proxy route is an administrator-only read of League health.
        // Endpoint configuration is injected by Aspire; never accept a URL from a request.
        var address = configuration["services:league:http:0"] ?? configuration["Services:League"];
        var routes = new List<RouteConfig>();
        var clusters = new List<ClusterConfig>();
        if (Uri.TryCreate(address, UriKind.Absolute, out var endpoint) && endpoint.Scheme is "http" or "https")
        {
            routes.Add(new RouteConfig
            {
                RouteId = "admin-league-health",
                ClusterId = "league",
                AuthorizationPolicy = "Admin",
                Match = new RouteMatch { Path = "/api/admin/league-health", Methods = ["GET"] },
                Transforms = [new Dictionary<string, string> { ["PathSet"] = "/health" }]
            });
            clusters.Add(new ClusterConfig
            {
                ClusterId = "league",
                Destinations = new Dictionary<string, DestinationConfig>
                { ["league"] = new() { Address = endpoint.AbsoluteUri } }
            });
        }
        services.AddReverseProxy().LoadFromMemory(routes, clusters);
        return services;
    }
}
