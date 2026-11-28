$ErrorActionPreference = 'Stop'
$script:RepoRoot = Split-Path $PSScriptRoot -Parent
function Get-NodePath {
  $command = Get-Command node -ErrorAction SilentlyContinue
  if ($command) { return $command.Source }
  $bundled = Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe'
  if (Test-Path -LiteralPath $bundled) { return $bundled }
  throw 'Install Node.js 24 LTS, reopen your terminal, and retry.'
}
function Get-DotnetPath {
  $local = Join-Path $script:RepoRoot '.tools/dotnet/dotnet.exe'
  if (Test-Path -LiteralPath $local) { return $local }
  $command = Get-Command dotnet -ErrorAction SilentlyContinue
  if ($command) { return $command.Source }
  throw 'Run scripts/setup.ps1 to install the repository-local .NET SDK.'
}
function Set-DevEnvironment {
  $env:DOTNET_CLI_HOME = Join-Path $script:RepoRoot '.dev/dotnet-home'
  $env:NUGET_PACKAGES = Join-Path $script:RepoRoot '.tools/nuget'
  $env:DOTNET_CLI_TELEMETRY_OPTOUT = '1'
  $env:DOTNET_NOLOGO = '1'
  $env:DOTNET_ADD_GLOBAL_TOOLS_TO_PATH = '0'
  $env:ASPNETCORE_ENVIRONMENT = 'Development'
  $env:NG_CLI_ANALYTICS = 'false'
}
function Assert-NativeExit([string]$Operation) {
  if ($LASTEXITCODE -ne 0) { throw "$Operation failed with exit code $LASTEXITCODE" }
}
