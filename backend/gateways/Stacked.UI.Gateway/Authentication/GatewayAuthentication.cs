using System.Security.Claims;
using System.Text;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
namespace Stacked.UI.Gateway.Authentication;

public static class GatewayAuthentication
{
    public static IServiceCollection AddGatewayAuthentication(this IServiceCollection services, IConfiguration configuration, IHostEnvironment environment)
    {
        var auth = services.AddAuthentication("Bearer");
        var authority = configuration["Authentication:Authority"];
        var key = configuration["Authentication:TestSigningKey"];
        if (!string.IsNullOrEmpty(authority))
            auth.AddJwtBearer("Bearer", options => { options.Authority = authority; options.Audience = configuration["Authentication:Audience"]; });
        else if (environment.IsDevelopment() && key?.Length >= 64)
            auth.AddJwtBearer("Bearer", options =>
            {
                options.MapInboundClaims = false;
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidIssuer = "stacked-tests",
                    ValidateAudience = true,
                    ValidAudience = "stacked-gateway",
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)),
                    ValidateLifetime = true,
                    ClockSkew = TimeSpan.Zero,
                    RoleClaimType = "role",
                    NameClaimType = "sub"
                };
            });
        else auth.AddScheme<AuthenticationSchemeOptions, UnconfiguredAuthentication>("Bearer", _ => { });
        services.AddAuthorization(options =>
        {
            options.FallbackPolicy = new Microsoft.AspNetCore.Authorization.AuthorizationPolicyBuilder().RequireAuthenticatedUser().Build();
            options.AddPolicy("Admin", policy => policy.RequireAuthenticatedUser().RequireRole("system-admin"));
        });
        return services;
    }
}
public sealed class UnconfiguredAuthentication(IOptionsMonitor<AuthenticationSchemeOptions> options, ILoggerFactory logger, UrlEncoder encoder)
    : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder)
{
    protected override Task<AuthenticateResult> HandleAuthenticateAsync() => Task.FromResult(AuthenticateResult.NoResult());
}
