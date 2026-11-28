using Microsoft.EntityFrameworkCore;
namespace Stacked.PlayerDirectory.Storage;

public sealed class DirectoryDbContext(DbContextOptions<DirectoryDbContext> options) : DbContext(options)
{
    public DbSet<Athlete> Players => Set<Athlete>();
    public DbSet<ProviderMapping> Mappings => Set<ProviderMapping>();
    public DbSet<Affiliation> Affiliations => Set<Affiliation>();
    public DbSet<PublishedUniverse> Universes => Set<PublishedUniverse>();
    protected override void OnModelCreating(ModelBuilder model) => Configure(model);
    internal static void Configure(ModelBuilder model)
    {
        model.HasPostgresExtension("btree_gist");
        model.Entity<Athlete>(e => { e.ToTable("players"); e.HasKey(p => p.Id); e.Property(p => p.Name).HasMaxLength(150); });
        model.Entity<PublishedUniverse>(e => { e.ToTable("published_universes"); e.HasKey(p => p.Id); e.Property(p => p.Name).HasMaxLength(150); e.Property(p => p.SourceKind).HasMaxLength(50); });
        model.Entity<ProviderMapping>(e =>
        {
            e.ToTable("provider_mappings"); e.HasKey(p => new { p.Provider, p.ExternalId });
            e.Property(p => p.Provider).HasMaxLength(50); e.Property(p => p.ExternalId).HasMaxLength(150);
            e.HasOne<Athlete>().WithMany().HasForeignKey(p => p.PlayerId).OnDelete(DeleteBehavior.Restrict);
        });
        model.Entity<Affiliation>(e =>
        {
            e.ToTable("affiliations", table => table.HasCheckConstraint("valid_dates", "\"EffectiveUntil\" IS NULL OR \"EffectiveUntil\" > \"EffectiveFrom\""));
            e.HasKey(p => new { p.UniverseId, p.PlayerId, p.EffectiveFrom });
            e.Property(p => p.Team).HasMaxLength(20); e.Property(p => p.Position).HasMaxLength(10);
            e.HasOne<Athlete>().WithMany().HasForeignKey(p => p.PlayerId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne<PublishedUniverse>().WithMany().HasForeignKey(p => p.UniverseId).OnDelete(DeleteBehavior.Restrict);
        });
    }
}
public sealed class Athlete { public Guid Id { get; set; } public string Name { get; set; } = ""; }
public sealed class ProviderMapping { public string Provider { get; set; } = ""; public string ExternalId { get; set; } = ""; public Guid PlayerId { get; set; } }
public sealed class PublishedUniverse { public Guid Id { get; set; } public string Name { get; set; } = ""; public string SourceKind { get; set; } = ""; }
public sealed class Affiliation
{
    public Guid UniverseId { get; set; }
    public Guid PlayerId { get; set; }
    public string Team { get; set; } = "";
    public string Position { get; set; } = "";
    public DateOnly EffectiveFrom { get; set; }
    public DateOnly? EffectiveUntil { get; set; }
}
