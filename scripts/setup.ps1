. "$PSScriptRoot/common.ps1"
Set-DevEnvironment
$nodePath = Get-NodePath
New-Item -ItemType Directory -Force "$RepoRoot/.tools" | Out-Null
$systemDotnet = Get-Command dotnet -ErrorAction SilentlyContinue
$hasPinnedSdk = $false
if ($systemDotnet) { $hasPinnedSdk = [bool]((& $systemDotnet.Source --list-sdks) -match '^10\.0\.404 ') }
if (!(Test-Path -LiteralPath "$RepoRoot/.tools/dotnet/dotnet.exe") -and !$hasPinnedSdk) {
  Invoke-WebRequest 'https://dot.net/v1/dotnet-install.ps1' -OutFile "$RepoRoot/.tools/dotnet-install.ps1"
  & "$RepoRoot/.tools/dotnet-install.ps1" -Version '10.0.404' -InstallDir "$RepoRoot/.tools/dotnet" -NoPath
  Assert-NativeExit 'SDK installation'
}
$pnpmCli = Join-Path $RepoRoot '.tools/pnpm/package/bin/pnpm.cjs'
if (!(Test-Path -LiteralPath $pnpmCli)) {
  New-Item -ItemType Directory -Force "$RepoRoot/.tools/pnpm" | Out-Null
  Invoke-WebRequest 'https://registry.npmjs.org/pnpm/-/pnpm-11.25.0.tgz' -OutFile "$RepoRoot/.tools/pnpm/pnpm.tgz"
  & tar -xzf "$RepoRoot/.tools/pnpm/pnpm.tgz" -C "$RepoRoot/.tools/pnpm"
  Assert-NativeExit 'pnpm extraction'
}
Push-Location $RepoRoot
try { & $nodePath $pnpmCli install --frozen-lockfile; Assert-NativeExit 'Workspace tooling install' } finally { Pop-Location }
Push-Location "$RepoRoot/apps/gameplay"
try { & $nodePath $pnpmCli install --frozen-lockfile; Assert-NativeExit 'Frontend dependency install' } finally { Pop-Location }
& "$PSScriptRoot/build.ps1"
Write-Host 'First dev-start also downloads/initializes repo-local PostgreSQL. See docs/DATABASES.md.'
Write-Host 'Ready. Run .\scripts\dev-start.ps1'
