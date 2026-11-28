namespace Stacked.PlayerDirectory.Contracts;

public sealed record UniverseReference(Guid Id, string Name, string SourceKind);
public sealed record PlayerIdentity(Guid Id, string Name);
public sealed record AffiliatedPlayer(Guid Id, string Name, string Team, string Position, DateOnly EffectiveFrom, DateOnly? EffectiveUntil);
public sealed record DirectorySnapshot(int ContractVersion, UniverseReference Universe, DateOnly AsOf, IReadOnlyList<AffiliatedPlayer> Players);
public sealed record ResolvedIdentity(int ContractVersion, string Provider, string ExternalId, PlayerIdentity Player);
