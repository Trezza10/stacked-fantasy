. "$PSScriptRoot/common.ps1"
Set-DevEnvironment
$dotnetPath = Get-DotnetPath
$nodePath = Get-NodePath
Push-Location $RepoRoot
try {
  & $dotnetPath build backend/AppHost --nologo
  Assert-NativeExit 'Aspire workspace build'
  & "$PSScriptRoot/contracts.ps1" -Check
  & $nodePath "$RepoRoot/node_modules/eslint/bin/eslint.js" apps/gameplay/src
  Assert-NativeExit 'Angular TypeScript/template lint'
  Push-Location apps/gameplay
  try { & $nodePath node_modules/@angular/cli/bin/ng.js build; Assert-NativeExit 'Angular build' } finally { Pop-Location }
} finally { Pop-Location }
