namespace Stacked.UI.Gateway.Contracts;

public sealed record ServiceHealth(string Id, string Name, string Status);
public sealed record ServiceHealthOverview(int ContractVersion, DateTimeOffset CheckedAt, IReadOnlyList<ServiceHealth> Services);
