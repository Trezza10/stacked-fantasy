using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Stacked.PlayerDirectory.Storage.Migrations
{
    /// <inheritdoc />
    public partial class InitialDirectory : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterDatabase()
                .Annotation("Npgsql:PostgresExtension:btree_gist", ",,");

            migrationBuilder.CreateTable(
                name: "players",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "character varying(150)", maxLength: 150, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_players", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "published_universes",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "character varying(150)", maxLength: 150, nullable: false),
                    SourceKind = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_published_universes", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "provider_mappings",
                columns: table => new
                {
                    Provider = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    ExternalId = table.Column<string>(type: "character varying(150)", maxLength: 150, nullable: false),
                    PlayerId = table.Column<Guid>(type: "uuid", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_provider_mappings", x => new { x.Provider, x.ExternalId });
                    table.ForeignKey(
                        name: "FK_provider_mappings_players_PlayerId",
                        column: x => x.PlayerId,
                        principalTable: "players",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "affiliations",
                columns: table => new
                {
                    UniverseId = table.Column<Guid>(type: "uuid", nullable: false),
                    PlayerId = table.Column<Guid>(type: "uuid", nullable: false),
                    EffectiveFrom = table.Column<DateOnly>(type: "date", nullable: false),
                    Team = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Position = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false),
                    EffectiveUntil = table.Column<DateOnly>(type: "date", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_affiliations", x => new { x.UniverseId, x.PlayerId, x.EffectiveFrom });
                    table.CheckConstraint("valid_dates", "\"EffectiveUntil\" IS NULL OR \"EffectiveUntil\" > \"EffectiveFrom\"");
                    table.ForeignKey(
                        name: "FK_affiliations_players_PlayerId",
                        column: x => x.PlayerId,
                        principalTable: "players",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_affiliations_published_universes_UniverseId",
                        column: x => x.UniverseId,
                        principalTable: "published_universes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_affiliations_PlayerId",
                table: "affiliations",
                column: "PlayerId");

            migrationBuilder.CreateIndex(
                name: "IX_provider_mappings_PlayerId",
                table: "provider_mappings",
                column: "PlayerId");
            // Half-open ranges allow a transfer on a boundary date, but never ambiguous membership.
            migrationBuilder.Sql("""
                ALTER TABLE affiliations ADD CONSTRAINT no_overlapping_affiliations
                EXCLUDE USING gist ("UniverseId" WITH =, "PlayerId" WITH =,
                daterange("EffectiveFrom", "EffectiveUntil", '[)') WITH &&);
                """);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "affiliations");

            migrationBuilder.DropTable(
                name: "provider_mappings");

            migrationBuilder.DropTable(
                name: "published_universes");

            migrationBuilder.DropTable(
                name: "players");
        }
    }
}
