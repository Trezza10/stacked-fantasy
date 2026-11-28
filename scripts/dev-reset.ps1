param([string]$Environment = 'Development', [string]$Confirm = '')
. "$PSScriptRoot/db-common.ps1"
if ($Environment -ne 'Development') { throw 'Reset refuses non-development environments.' }
$settings = Read-DbSecrets
if (Test-Path -LiteralPath "$RepoRoot/.dev/process.json") { throw 'Stop the app with dev-stop.ps1 before resetting.' }
if ($Confirm -ne 'RESET LOCAL LEAGUE') { throw 'To erase only the local League database, rerun with -Confirm "RESET LOCAL LEAGUE". All local League data will be lost.' }
& "$PSScriptRoot/db-start.ps1"
Invoke-DevSql 'DROP DATABASE stacked_league WITH (FORCE)' | Out-Null
Invoke-DevSql 'CREATE DATABASE stacked_league OWNER stacked_league; REVOKE CONNECT, TEMPORARY ON DATABASE stacked_league FROM PUBLIC; GRANT CONNECT, TEMPORARY ON DATABASE stacked_league TO stacked_league' | Out-Null
Invoke-DevSql 'REVOKE ALL ON SCHEMA public FROM PUBLIC; GRANT ALL ON SCHEMA public TO stacked_league' -Database stacked_league | Out-Null
Set-DevEnvironment
& (Get-DotnetPath) "$RepoRoot/backend/services/Stacked.League/bin/Debug/net10.0/Stacked.League.dll" --migrate
Assert-NativeExit 'League migration after confirmed local reset'
Write-Host 'Only the local development League database was reset and reseeded.'
