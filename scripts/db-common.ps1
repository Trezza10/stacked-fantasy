. "$PSScriptRoot/common.ps1"
$script:PgBin = Join-Path $RepoRoot '.tools/postgres/pgsql/bin'
$script:PgData = Join-Path $RepoRoot '.dev/postgres/data'
$script:DbSecrets = Join-Path $RepoRoot '.dev/database.json'
function Read-DbSecrets {
  if (!(Test-Path -LiteralPath $DbSecrets)) { throw 'Run scripts/db-start.ps1 first.' }
  $settings = Get-Content -Raw -LiteralPath $DbSecrets | ConvertFrom-Json
  if ($settings.environment -ne 'Development' -or $settings.port -ne 55432 -or $settings.database -ne 'stacked_league') { throw 'Not the expected isolated development database configuration.' }
  if ($settings.adminPassword -notmatch '^[A-F0-9]{64}$' -or $settings.leaguePassword -notmatch '^[A-F0-9]{64}$') { throw 'Invalid local credentials file. Restore the original credentials; do not overwrite an existing cluster.' }
  if ($settings.playerDirectoryPassword -and $settings.playerDirectoryPassword -notmatch '^[A-F0-9]{64}$') { throw 'Invalid Player Directory credentials; restore the original credentials file.' }
  return $settings
}
function Invoke-DevSql([string]$Sql, [string]$Database = 'postgres', [switch]$League, [switch]$PlayerDirectory) {
  $settings = Read-DbSecrets
  $previousPassword = $env:PGPASSWORD
  if ($League -and $PlayerDirectory) { throw 'Select one service role.' }
  $env:PGPASSWORD = if ($League) { $settings.leaguePassword } elseif ($PlayerDirectory) { $settings.playerDirectoryPassword } else { $settings.adminPassword }
  $role = if ($League) { 'stacked_league' } elseif ($PlayerDirectory) { 'stacked_players' } else { 'stacked_admin' }
  try {
    $result = $Sql | & "$PgBin/psql.exe" -X -h 127.0.0.1 -p 55432 -U $role -d $Database -v ON_ERROR_STOP=1 -t -A
    if ($LASTEXITCODE -ne 0) { throw "Development SQL operation failed for $Database." }
    return $result
  } finally { $env:PGPASSWORD = $previousPassword }
}
