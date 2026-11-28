using System.Globalization;
using System.Net.Http.Json;
using Stacked.UI.Gateway.Contracts;
namespace Stacked.UI.Gateway.Clients;

public sealed class PlayerDirectoryClient(HttpClient http)
{
    public async Task<DirectoryUniverse[]> Universes(CancellationToken ct) =>
        await http.GetFromJsonAsync<DirectoryUniverse[]>("/api/v1/universes", ct) ?? throw new HttpRequestException("Missing universe response");
    public async Task<PlayerDirectorySnapshot> Players(Guid universe, DateOnly asOf, CancellationToken ct) =>
        await http.GetFromJsonAsync<PlayerDirectorySnapshot>($"/api/v1/universes/{universe}/players?asOf={asOf.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture)}", ct)
        ?? throw new HttpRequestException("Missing directory response");
}
