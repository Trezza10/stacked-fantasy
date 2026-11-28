using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
namespace Stacked.League.Storage.Migrations;

[DbContext(typeof(LeagueDbContext))]
[Migration("202611280001_InitialStore")]
public sealed class InitialStore : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable("store_metadata", columns: table => new
        {
            key = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
            value = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: false)
        }, constraints: table => table.PrimaryKey("PK_store_metadata", x => x.key));
    }
    protected override void Down(MigrationBuilder migrationBuilder) => migrationBuilder.DropTable("store_metadata");
    protected override void BuildTargetModel(ModelBuilder modelBuilder) => BuildInitialModel(modelBuilder);
    internal static void BuildInitialModel(ModelBuilder modelBuilder)
    {
        modelBuilder.HasAnnotation("ProductVersion", "10.0.4").HasAnnotation("Relational:MaxIdentifierLength", 63);
        NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);
        modelBuilder.Entity("Stacked.League.Storage.StoreMetadata", entity =>
        {
            entity.Property<string>("Key").HasMaxLength(100).HasColumnType("character varying(100)").HasColumnName("key");
            entity.Property<string>("Value").IsRequired().HasMaxLength(500).HasColumnType("character varying(500)").HasColumnName("value");
            entity.HasKey("Key");
            entity.ToTable("store_metadata");
        });
    }
}

