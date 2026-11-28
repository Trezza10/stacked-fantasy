. "$PSScriptRoot/common.ps1"
$statePath = Join-Path $RepoRoot '.dev/process.json'
if (!(Test-Path -LiteralPath $statePath)) { Write-Host 'No recorded development process.'; return }
$state = Get-Content -Raw -LiteralPath $statePath | ConvertFrom-Json
$process = Get-CimInstance Win32_Process -Filter "ProcessId = $($state.pid)"
$expectedScript = Join-Path $PSScriptRoot 'dev.mjs'
if (!$process) { Write-Host 'Recorded process already stopped.'; Remove-Item -LiteralPath $statePath; return }
$normalizedCommand = $process.CommandLine.Replace('/', '\')
$normalizedScript = [System.IO.Path]::GetFullPath($expectedScript).Replace('/', '\')
if ($normalizedCommand.IndexOf($normalizedScript, [System.StringComparison]::OrdinalIgnoreCase) -lt 0 -or [System.IO.Path]::GetFullPath($state.root) -ne [System.IO.Path]::GetFullPath($RepoRoot)) { throw 'Process identity does not match this repository. Refusing to stop it.' }
& taskkill /PID $state.pid /T /F
Assert-NativeExit 'Development shutdown'
Remove-Item -LiteralPath $statePath -ErrorAction SilentlyContinue
Write-Host 'Stopped repository development processes. No data deleted.'
& "$PSScriptRoot/db-stop.ps1"
