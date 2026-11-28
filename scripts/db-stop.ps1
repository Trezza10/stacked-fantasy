. "$PSScriptRoot/db-common.ps1"
if (!(Test-Path -LiteralPath "$PgData/PG_VERSION")) { return }
& "$PgBin/pg_ctl.exe" status -D $PgData *> $null
if ($LASTEXITCODE -eq 0) {
  & "$PgBin/pg_ctl.exe" stop -D $PgData -m fast -w
  Assert-NativeExit 'PostgreSQL shutdown'
}
