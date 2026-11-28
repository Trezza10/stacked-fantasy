using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
namespace Stacked.League.Storage.Migrations;

[DbContext(typeof(LeagueDbContext))]
public sealed class LeagueDbContextModelSnapshot : ModelSnapshot
{
    protected override void BuildModel(ModelBuilder modelBuilder) => InitialStore.BuildInitialModel(modelBuilder);
}

