. "$PSScriptRoot/common.ps1"
$destination = Join-Path $RepoRoot '.tools/postgres'
$archivePath = Join-Path $destination 'postgres.zip'
New-Item -ItemType Directory -Force $destination | Out-Null
if (!(Test-Path -LiteralPath $archivePath)) {
  Invoke-WebRequest 'https://get.enterprisedb.com/postgresql/postgresql-18.7-1-windows-x64-binaries.zip' -OutFile $archivePath
}
Add-Type -AssemblyName System.IO.Compression.FileSystem
$expectedHash = 'EAD0BBC27FB678FA24DCF86B738981323042ABD073C744103BF7F3AED23F9A33'
if ((Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash -ne $expectedHash) {
  throw 'PostgreSQL archive is incomplete or differs from the pinned download. Remove only .tools/postgres/postgres.zip and retry, or review a publisher update before changing the pin.'
}
$archive = [System.IO.Compression.ZipFile]::OpenRead($archivePath)
try {
  foreach ($entry in $archive.Entries) {
    if (!$entry.Name -or $entry.FullName -notmatch '^pgsql/(bin|lib|share)/') { continue }
    $target = [System.IO.Path]::GetFullPath((Join-Path $destination $entry.FullName))
    $boundary = [System.IO.Path]::GetFullPath($destination) + [System.IO.Path]::DirectorySeparatorChar
    if (!$target.StartsWith($boundary, [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Archive path escaped the tool directory.' }
    [System.IO.Directory]::CreateDirectory([System.IO.Path]::GetDirectoryName($target)) | Out-Null
    [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $target, $true)
  }
} finally { $archive.Dispose() }
Set-Content -LiteralPath "$destination/server-ready" -Value '18.7-1'
Write-Host 'PostgreSQL server components installed; GUI tools excluded.'
