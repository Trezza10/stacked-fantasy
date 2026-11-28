. "$PSScriptRoot/db-common.ps1"
Set-DevEnvironment
& "$PSScriptRoot/db-start.ps1"
& (Get-DotnetPath) "$RepoRoot/backend/services/Stacked.League/bin/Debug/net10.0/Stacked.League.dll" --migrate
Assert-NativeExit 'League schema migration'
