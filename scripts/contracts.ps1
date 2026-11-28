param([switch]$Check)
. "$PSScriptRoot/common.ps1"
Set-DevEnvironment
$env:STACKED_DOTNET=Get-DotnetPath
$arguments=@("$PSScriptRoot/contracts.mjs")
if($Check) { $arguments+='--check' }
& (Get-NodePath) @arguments
Assert-NativeExit 'OpenAPI/client contract generation'
