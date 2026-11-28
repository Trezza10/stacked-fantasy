. "$PSScriptRoot/common.ps1"
if (Test-Path -LiteralPath "$RepoRoot/.tools/postgres/pgsql/bin/pg_isready.exe") {
  & "$RepoRoot/.tools/postgres/pgsql/bin/pg_isready.exe" -h 127.0.0.1 -p 55432
}
foreach ($url in @('http://127.0.0.1:5101/health','http://127.0.0.1:5102/health','http://127.0.0.1:5100/health','http://127.0.0.1:4200/api/ui/status')) {
  try { $result = Invoke-RestMethod $url -TimeoutSec 3; Write-Host "$url OK"; $result | ConvertTo-Json -Depth 4 }
  catch { Write-Host "$url UNAVAILABLE" }
}
