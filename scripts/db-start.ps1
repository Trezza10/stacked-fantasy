. "$PSScriptRoot/db-common.ps1"
if (!(Test-Path -LiteralPath "$RepoRoot/.tools/postgres/server-ready")) {
  & "$PSScriptRoot/install-postgres.ps1"
}
New-Item -ItemType Directory -Force "$RepoRoot/.dev/postgres" | Out-Null
if (!(Test-Path -LiteralPath $DbSecrets)) {
  if (Test-Path -LiteralPath "$PgData/PG_VERSION") { throw 'Existing database has no credentials file. Restore .dev/database.json; refusing to change existing credentials.' }
  function New-DatabasePassword {
    $bytes = New-Object byte[] 32
    $random = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try { $random.GetBytes($bytes); return [BitConverter]::ToString($bytes).Replace('-', '') }
    finally { $random.Dispose() }
  }
  $settings = @{
    environment = 'Development'; port = 55432; database = 'stacked_league'
    adminPassword = New-DatabasePassword
    leaguePassword = New-DatabasePassword
  }
  $settings | ConvertTo-Json | Set-Content -LiteralPath $DbSecrets -Encoding utf8
  $currentAccount = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
  & icacls $DbSecrets /inheritance:r /grant:r "${currentAccount}:(F)" 'SYSTEM:(F)' | Out-Null
  Assert-NativeExit 'Local credential file permissions'
}
$settings = Read-DbSecrets
if (!$settings.playerDirectoryPassword) {
  $settings | Add-Member -NotePropertyName playerDirectoryPassword -NotePropertyValue ([Convert]::ToHexString([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32)))
  $settings | ConvertTo-Json | Set-Content -LiteralPath $DbSecrets -Encoding utf8
}
if (!(Test-Path -LiteralPath "$PgData/PG_VERSION")) {
  $pwFile = Join-Path $RepoRoot '.dev/postgres/init-password'
  try {
    [System.IO.File]::WriteAllText($pwFile, $settings.adminPassword)
    & "$PgBin/initdb.exe" -D $PgData -U stacked_admin --auth=scram-sha-256 --pwfile=$pwFile --encoding=UTF8 --locale=C
    Assert-NativeExit 'PostgreSQL initialization'
  } finally { Remove-Item -LiteralPath $pwFile -ErrorAction SilentlyContinue }
}
& "$PgBin/pg_ctl.exe" status -D $PgData *> $null
if ($LASTEXITCODE -ne 0) {
  & "$PgBin/pg_ctl.exe" start -D $PgData -l "$RepoRoot/.dev/postgres/server.log" -o '-h 127.0.0.1 -p 55432' -w
  Assert-NativeExit 'PostgreSQL startup'
}
$roleExists = Invoke-DevSql "SELECT 1 FROM pg_roles WHERE rolname='stacked_league'"
if ($roleExists -ne '1') {
  Invoke-DevSql "CREATE ROLE stacked_league LOGIN PASSWORD '$($settings.leaguePassword)' NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION" | Out-Null
}
if ((Invoke-DevSql "SELECT 1 FROM pg_database WHERE datname='stacked_league'") -ne '1') {
  Invoke-DevSql 'CREATE DATABASE stacked_league OWNER stacked_league' | Out-Null
}
Invoke-DevSql 'REVOKE CONNECT, TEMPORARY ON DATABASE postgres, template1, stacked_league FROM PUBLIC; GRANT CONNECT, TEMPORARY ON DATABASE stacked_league TO stacked_league' | Out-Null
Invoke-DevSql 'REVOKE ALL ON SCHEMA public FROM PUBLIC; GRANT ALL ON SCHEMA public TO stacked_league' -Database stacked_league | Out-Null
$env:ConnectionStrings__League = "Host=127.0.0.1;Port=55432;Database=stacked_league;Username=stacked_league;Password=$($settings.leaguePassword);Timeout=5;Command Timeout=10"
if ((Invoke-DevSql "SELECT 1 FROM pg_roles WHERE rolname='stacked_players'") -ne '1') {
  Invoke-DevSql "CREATE ROLE stacked_players LOGIN PASSWORD '$($settings.playerDirectoryPassword)' NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION" | Out-Null
}
if ((Invoke-DevSql "SELECT 1 FROM pg_database WHERE datname='stacked_players'") -ne '1') {
  Invoke-DevSql 'CREATE DATABASE stacked_players OWNER stacked_players' | Out-Null
}
Invoke-DevSql 'REVOKE CONNECT, TEMPORARY ON DATABASE stacked_players FROM PUBLIC; GRANT CONNECT, TEMPORARY ON DATABASE stacked_players TO stacked_players' | Out-Null
Invoke-DevSql 'REVOKE ALL ON SCHEMA public FROM PUBLIC; GRANT ALL ON SCHEMA public TO stacked_players' -Database stacked_players | Out-Null
$env:ConnectionStrings__PlayerDirectory = "Host=127.0.0.1;Port=55432;Database=stacked_players;Username=stacked_players;Password=$($settings.playerDirectoryPassword);Timeout=5;Command Timeout=10"
Write-Host 'Development PostgreSQL ready on loopback:55432; League and Player Directory each own a restricted role/database.'
