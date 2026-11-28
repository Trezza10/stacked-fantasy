. "$PSScriptRoot/db-common.ps1"
$settings = Read-DbSecrets
if ((Invoke-DevSql "SHOW listen_addresses") -ne '127.0.0.1') { throw 'Development PostgreSQL must bind only to loopback.' }
if ((Invoke-DevSql 'SELECT count(*) FROM "__EFMigrationsHistory"' -Database stacked_league -League) -ne '1') { throw 'Initial migration history missing or duplicated.' }
if ((Invoke-DevSql "SELECT value FROM store_metadata WHERE key='store-version'" -Database stacked_league -League) -ne '1') { throw 'Idempotent seed missing.' }
if ((Invoke-DevSql "SELECT rolsuper OR rolcreatedb OR rolcreaterole OR rolreplication FROM pg_roles WHERE rolname=current_user" -Database stacked_league -League) -ne 'f') { throw 'League role has elevated privileges.' }
Invoke-DevSql 'CREATE DATABASE stacked_isolation_probe OWNER stacked_admin; REVOKE CONNECT,TEMPORARY ON DATABASE stacked_isolation_probe FROM PUBLIC' | Out-Null
try {
  $denied = $false
  try { Invoke-DevSql 'SELECT 1' -Database stacked_isolation_probe -League | Out-Null } catch { $denied = $true }
  if (!$denied) { throw 'League credentials accessed another service database.' }
  $denied = $false
  try { Invoke-DevSql 'SELECT 1' -Database postgres -League | Out-Null } catch { $denied = $true }
  if (!$denied) { throw 'League credentials accessed the administrative database.' }
} finally { Invoke-DevSql 'DROP DATABASE stacked_isolation_probe WITH (FORCE)' | Out-Null }
Write-Host 'PASS: migration, seed, restricted role and actual cross-database connection denial.'
