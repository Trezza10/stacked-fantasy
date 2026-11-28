namespace Stacked.UI.Gateway.Contracts;

public sealed record LeagueStatus(string Service, int ContractVersion, string Environment, DateTimeOffset CheckedAt);
public sealed record GatewayStatus(string Application, string Gateway, LeagueStatus League, string Version);
