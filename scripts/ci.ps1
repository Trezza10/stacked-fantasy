. "$PSScriptRoot/common.ps1"
Set-DevEnvironment
Push-Location $RepoRoot
try {
  & "$PSScriptRoot/build.ps1"
  & (Get-DotnetPath) format StackedFantasy.slnx --no-restore --verify-no-changes
  Assert-NativeExit 'Backend formatting/lint check'
  & (Get-NodePath) "$RepoRoot/apps/gameplay/node_modules/prettier/bin/prettier.cjs" --check apps/gameplay/src apps/gameplay/e2e eslint.config.mjs package.json scripts/contracts.mjs scripts/backend-smoke.mjs
  Assert-NativeExit 'Frontend formatting check'
  $env:STACKED_DOTNET=Get-DotnetPath
  $env:PLAYWRIGHT_BROWSERS_PATH=Join-Path $RepoRoot '.tools/playwright'
  & (Get-NodePath) "$PSScriptRoot/backend-smoke.mjs"
  Assert-NativeExit 'Gateway integration and authorization checks'
  & "$PSScriptRoot/db-start.ps1"
  New-Item -ItemType Directory -Force "$RepoRoot/.dev" | Out-Null
  $devScript=Join-Path $PSScriptRoot 'dev.mjs'
  $server=Start-Process -FilePath (Get-NodePath) -ArgumentList "`"$devScript`"" -WindowStyle Hidden -PassThru -RedirectStandardOutput "$RepoRoot/.dev/ci-out.log" -RedirectStandardError "$RepoRoot/.dev/ci-error.log"
  try {
    $ready=$false
    for($i=0;$i -lt 240;$i++) {
      if($server.HasExited) { Get-Content "$RepoRoot/.dev/ci-error.log"; throw 'Development stack exited during startup.' }
      try { Invoke-RestMethod 'http://127.0.0.1:4200/api/ui/status' -TimeoutSec 2 | Out-Null; $ready=$true; break } catch { Start-Sleep -Seconds 1 }
    }
    if(!$ready) { throw 'Development stack did not become ready. Inspect .dev/ci-out.log and ci-error.log.' }
    & "$PSScriptRoot/db-test.ps1"
    & "$PSScriptRoot/player-directory-test.ps1"
    Push-Location "$RepoRoot/apps/gameplay"
    try { & (Get-NodePath) node_modules/@playwright/test/cli.js test; Assert-NativeExit 'Mobile accessibility, theme and transport checks' } finally { Pop-Location }
  } finally {
    & "$PSScriptRoot/dev-stop.ps1"
    & "$PSScriptRoot/db-stop.ps1"
  }
} finally { Pop-Location }
# Expected probes (such as pg_ctl status on an already stopped cluster) must not
# leak a stale native exit code into GitHub's PowerShell wrapper after success.
$global:LASTEXITCODE = 0
