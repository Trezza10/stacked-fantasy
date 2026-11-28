param([switch]$Lan, [string]$PreviewHost = '', [switch]$SkipBuild)
. "$PSScriptRoot/common.ps1"
Set-DevEnvironment
if (!(Test-Path -LiteralPath "$RepoRoot/node_modules/eslint/bin/eslint.js") -or !(Test-Path -LiteralPath "$RepoRoot/apps/gameplay/node_modules/@angular/cli/bin/ng.js")) {
  Write-Host 'Installing first-run prerequisites for this checkout...'
  & "$PSScriptRoot/setup.ps1"
  $SkipBuild = $true
}
if (!$PreviewHost -and (Test-Path -LiteralPath "$RepoRoot/.dev/preview.json")) {
  $PreviewHost = (Get-Content -Raw -LiteralPath "$RepoRoot/.dev/preview.json" | ConvertFrom-Json).hostname
}
if (!$SkipBuild) { & "$PSScriptRoot/build.ps1" }
& "$PSScriptRoot/db-start.ps1"
$env:STACKED_DOTNET = Get-DotnetPath
$arguments = @("$PSScriptRoot/dev.mjs")
if ($Lan) { $arguments += '--lan' }
if ($PreviewHost) { $arguments += @('--preview-host', $PreviewHost) }
& (Get-NodePath) @arguments
Assert-NativeExit 'Development environment'
