namespace Stacked.UI.Gateway.Contracts;

// Gateway-owned wire models; no references to service persistence/domain assemblies.
public sealed record DirectoryUniverse(Guid Id, string Name, string SourceKind);
public sealed record DirectoryPlayer(Guid Id, string Name, string Team, string Position, DateOnly EffectiveFrom, DateOnly? EffectiveUntil);
public sealed record PlayerDirectorySnapshot(int ContractVersion, DirectoryUniverse Universe, DateOnly AsOf, IReadOnlyList<DirectoryPlayer> Players);
public sealed record PlayerDirectoryScreen(int ContractVersion, IReadOnlyList<DirectoryUniverse> Universes, PlayerDirectorySnapshot? Selection);
