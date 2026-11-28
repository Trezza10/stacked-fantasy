. "$PSScriptRoot/db-common.ps1"
Set-DevEnvironment
$null = Read-DbSecrets
$direct = 'http://127.0.0.1:5102/api/v1'
$first = 'a1000000-0000-4000-8000-000000000001'
$second = 'a1000000-0000-4000-8000-000000000002'
$playerId = 'b1000000-0000-4000-8000-000000000001'
function Assert-Directory($Condition, [string]$Message) { if (!$Condition) { throw $Message } }
$a = Invoke-RestMethod "$direct/identities/resolve?provider=fixture-a&externalId=quarterback-1"
$b = Invoke-RestMethod "$direct/identities/resolve?provider=fixture-b&externalId=athlete-101"
Assert-Directory ($a.player.id -eq $b.player.id -and $a.player.id -eq $playerId) 'Provider identities did not converge.'
$unknown = Invoke-WebRequest "$direct/identities/resolve?provider=fixture-a&externalId=unknown" -SkipHttpErrorCheck
$unknownContent = if ($unknown.Content -is [byte[]]) { [System.Text.Encoding]::UTF8.GetString($unknown.Content) } else { $unknown.Content }
Assert-Directory ($unknown.StatusCode -eq 404 -and ($unknownContent | ConvertFrom-Json).code -eq 'unknown_player_mapping') 'Unknown mapping was not explicitly reported.'
foreach ($case in @(@('2024-09-30', 'NORTH'), @('2024-10-01', 'SOUTH'))) {
  $snapshot = Invoke-RestMethod "$direct/universes/$first/players?asOf=$($case[0])"
  $player = $snapshot.players | Where-Object id -eq $playerId
  Assert-Directory (@($player).Count -eq 1 -and $player.team -eq $case[1]) 'Effective date boundary is incorrect.'
}
$other = Invoke-RestMethod "$direct/universes/$second/players?asOf=2024-10-01"
Assert-Directory ($other.players.Count -eq 1 -and $other.players[0].team -eq 'WEST' -and $other.players[0].position -eq 'WR') 'Universe membership leaked.'
$ui = Invoke-RestMethod "http://127.0.0.1:5100/api/ui/players?universeId=$first&asOf=2024-10-01"
Assert-Directory ($ui.selection.universe.id -eq $first -and $ui.selection.players.Count -eq 3) 'BFF did not compose persisted directory data.'
$response = Invoke-WebRequest "http://127.0.0.1:5100/api/ui/players?universeId=00000000-0000-0000-0000-000000000000" -SkipHttpErrorCheck
Assert-Directory ($response.StatusCode -eq 404) 'Unknown universe must not fall back to another universe.'
foreach ($path in @('/api/v1/universes', '/api/ui/identities/resolve', '/api/admin/players')) {
  $response = Invoke-WebRequest "http://127.0.0.1:5100$path" -SkipHttpErrorCheck
  Assert-Directory ($response.StatusCode -in @(401,404)) 'Internal directory route exposed by gateway.'
}
foreach ($case in @(@('stacked_league', 'PlayerDirectory'), @('stacked_players', 'League'), @('postgres', 'PlayerDirectory'))) {
  $denied = $false
  try {
    if ($case[1] -eq 'League') { Invoke-DevSql 'SELECT 1' -Database $case[0] -League | Out-Null }
    else { Invoke-DevSql 'SELECT 1' -Database $case[0] -PlayerDirectory | Out-Null }
  } catch { $denied = $true }
  Assert-Directory $denied 'A service role accessed another service database.'
}
$overlapRejected = $false
try {
  Invoke-DevSql @"
BEGIN;
INSERT INTO affiliations ("UniverseId","PlayerId","Team","Position","EffectiveFrom","EffectiveUntil") VALUES
('$first','$playerId','BAD','QB','2024-09-01','2024-11-01');
ROLLBACK;
"@ -Database stacked_players -PlayerDirectory | Out-Null
} catch { $overlapRejected = $true }
Assert-Directory $overlapRejected 'Overlapping membership was accepted.'
$countBefore = Invoke-DevSql 'SELECT count(*) FROM affiliations' -Database stacked_players -PlayerDirectory
& "$PSScriptRoot/db-start.ps1"
& (Get-DotnetPath) "$RepoRoot/backend/services/Stacked.PlayerDirectory/bin/Debug/net10.0/Stacked.PlayerDirectory.dll" --migrate
Assert-NativeExit 'Idempotent Player Directory migration/seed'
Assert-Directory ((Invoke-DevSql 'SELECT count(*) FROM affiliations' -Database stacked_players -PlayerDirectory) -eq $countBefore) 'Repeated migration changed history.'
Write-Host 'PASS: stable mappings, unknown mapping report, date boundary, universe isolation, BFF, route restrictions, DB isolation, overlap rejection and idempotent migration.'
