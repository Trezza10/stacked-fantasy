using Microsoft.EntityFrameworkCore;
namespace Stacked.PlayerDirectory.Storage;

public static class DevelopmentSeed
{
    // Intentionally fictional football inputs, not an NFL import or fantasy roster.
    public static async Task Apply(DirectoryDbContext db)
    {
        await db.Database.ExecuteSqlRawAsync("""
            INSERT INTO published_universes ("Id", "Name", "SourceKind") VALUES
            ('a1000000-0000-4000-8000-000000000001', 'Development football fixture', 'synthetic-fixture'),
            ('a1000000-0000-4000-8000-000000000002', 'Independent development fixture', 'synthetic-fixture') ON CONFLICT DO NOTHING;
            INSERT INTO players ("Id", "Name") VALUES
            ('b1000000-0000-4000-8000-000000000001', 'Alex Mercer'),
            ('b1000000-0000-4000-8000-000000000002', 'Jordan Hayes'),
            ('b1000000-0000-4000-8000-000000000003', 'Casey Brooks') ON CONFLICT DO NOTHING;
            INSERT INTO provider_mappings ("Provider", "ExternalId", "PlayerId") VALUES
            ('fixture-a', 'quarterback-1', 'b1000000-0000-4000-8000-000000000001'),
            ('fixture-b', 'athlete-101', 'b1000000-0000-4000-8000-000000000001'),
            ('fixture-a', 'runner-2', 'b1000000-0000-4000-8000-000000000002'),
            ('fixture-a', 'receiver-3', 'b1000000-0000-4000-8000-000000000003') ON CONFLICT DO NOTHING;
            INSERT INTO affiliations ("UniverseId", "PlayerId", "Team", "Position", "EffectiveFrom", "EffectiveUntil") VALUES
            ('a1000000-0000-4000-8000-000000000001','b1000000-0000-4000-8000-000000000001','NORTH','QB','2024-01-01','2024-10-01'),
            ('a1000000-0000-4000-8000-000000000001','b1000000-0000-4000-8000-000000000001','SOUTH','QB','2024-10-01',NULL),
            ('a1000000-0000-4000-8000-000000000001','b1000000-0000-4000-8000-000000000002','NORTH','RB','2024-01-01',NULL),
            ('a1000000-0000-4000-8000-000000000001','b1000000-0000-4000-8000-000000000003','EAST','WR','2024-01-01',NULL),
            ('a1000000-0000-4000-8000-000000000002','b1000000-0000-4000-8000-000000000001','WEST','WR','2024-01-01',NULL) ON CONFLICT DO NOTHING;
            """);
    }
}
