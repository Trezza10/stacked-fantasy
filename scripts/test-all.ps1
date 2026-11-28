. "$PSScriptRoot/common.ps1"
Set-DevEnvironment
& "$PSScriptRoot/build.ps1"
try { Invoke-RestMethod 'http://127.0.0.1:4200/api/ui/status' -TimeoutSec 3 | Out-Null }
catch { throw 'Start scripts/dev-start.ps1 in another terminal before running the browser integration tests.' }
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $RepoRoot '.tools/playwright'
$env:STACKED_DOTNET = Get-DotnetPath
& "$PSScriptRoot/db-test.ps1"
& "$PSScriptRoot/player-directory-test.ps1"
& (Get-NodePath) "$PSScriptRoot/backend-smoke.mjs"
Assert-NativeExit 'Gateway failure integration check'
Push-Location "$RepoRoot/apps/gameplay"
try {
  & (Get-NodePath) node_modules/@playwright/test/cli.js test
  Assert-NativeExit 'Mobile integration tests'
} finally { Pop-Location }
