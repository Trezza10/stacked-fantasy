using Microsoft.EntityFrameworkCore;
namespace Stacked.League.Storage;

public sealed class LeagueDbContext(DbContextOptions<LeagueDbContext> options) : DbContext(options)
{
    public DbSet<StoreMetadata> Metadata => Set<StoreMetadata>();
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<StoreMetadata>(entity =>
        {
            entity.ToTable("store_metadata");
            entity.HasKey(x => x.Key);
            entity.Property(x => x.Key).HasColumnName("key").HasMaxLength(100);
            entity.Property(x => x.Value).HasColumnName("value").HasMaxLength(500);
        });
    }
}
public sealed class StoreMetadata
{
    public string Key { get; set; } = "";
    public string Value { get; set; } = "";
}
