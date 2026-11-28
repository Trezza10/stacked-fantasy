# Local service-owned PostgreSQL

STK-B003 uses PostgreSQL 18.7 (EDB Windows binary archive), EF Core 10.0.15 / Npgsql EF provider 10.0.4 and a repository-local development cluster. Docker/WSL are not installed on the current PC, so no containers or Windows service are required. Official Windows binary distribution: https://www.postgresql.org/download/windows/ . This is a local Windows development adapter; hosted environments must supply independent managed/container databases and credentials.

## Ownership and credentials

- League owns `stacked_league`, its EF context, migration history, schema and restricted `stacked_league` login.
- Player Directory (B008) owns `stacked_players`, a separate restricted login, and its own EF migrations/history. Only its migration/service processes receive that connection string. See `PLAYER_DIRECTORY.md`.
- Gateway has no database or connection string. Future stateful services must receive their own database/login, with PUBLIC connection/schema privileges revoked; never reuse League credentials.
- `stacked_admin` is used only by local provisioning/reset scripts. Its password is not passed to Aspire services. Random passwords live in ignored `.dev/database.json`, readable only by the creating Windows account and SYSTEM. No secrets are tracked or printed by the scripts.
- PostgreSQL listens only on `127.0.0.1:55432`. Tailscale continues to expose only Angular on 4200. Internal database/admin access is not forwarded to phones.
- `.tools/postgres` holds binaries. `.dev/postgres/data` holds durable data. Preserve `.dev/database.json` with the cluster; neither belongs in Git. Losing that file does not trigger automatic credential replacement or deletion.

## Start, migrate and stop

`scripts/dev-start.ps1` builds, starts/provisions the isolated local cluster, then launches Aspire. Aspire runs the League-owned migration executable to completion before starting League, then Gateway and Angular. Migration failure prevents the dependent chain from becoming ready. The League health check verifies the migrated database and seed; it returns 503 when storage is unavailable.

```powershell
.\scripts\db-start.ps1     # Idempotent init/provision; first run downloads Windows binaries
.\scripts\db-migrate.ps1   # Apply League migrations explicitly, using the built service
.\scripts\db-test.ps1      # Real DB migration/seed/credential isolation checks
.\scripts\db-stop.ps1      # Stop only this cluster; preserve data
```

Application Ctrl+C or `dev-stop.ps1` stops this development cluster and preserves data. If no app is recorded but PostgreSQL remains running after an interrupted startup, use `db-stop.ps1` explicitly. Restart reapplies migrations safely. The first seed is only `store-version=1` in `store_metadata`, inserted with ON CONFLICT DO NOTHING; no pretend leagues, accounts or scores. Future fixtures must be development-only and idempotent.

## Schema changes

Migration sources and snapshot live under `backend/services/Stacked.League/Storage/Migrations`. Each future service must apply its own migrations using its own credentials. To author a League migration in a PowerShell session from the repo root:

```powershell
. .\scripts\common.ps1
Set-DevEnvironment
.\scripts\db-start.ps1
$env:DOTNET_ROOT = Split-Path (Get-DotnetPath)
& (Get-DotnetPath) tool restore
& (Get-DotnetPath) tool run dotnet-ef -- migrations add NameOfChange --project backend/services/Stacked.League --output-dir Storage/Migrations
.\scripts\build.ps1
.\scripts\db-migrate.ps1
```

Review generated SQL and backward compatibility. Do not automatically migrate production during API startup. `--migrate` is an explicit service-owned operation; local AppHost invokes it only against its supplied local development connection. Non-development seeding is disabled.

## Confirmed reset

Stop the application first. This command refuses any environment except Development, requires the expected local configuration and exact confirmation string, and resets only `stacked_league`. It does not delete directories or reset other databases.

```powershell
.\scripts\dev-stop.ps1
.\scripts\dev-reset.ps1 -Environment Development -Confirm 'RESET LOCAL LEAGUE'
.\scripts\dev-start.ps1
```

This erases local League data. The command without confirmation and any non-Development environment fail before the destructive operation. PostgreSQL roles, cluster and other databases remain intact. Do not change these guards to use this script with a hosted environment.

The isolation test creates a temporary admin-owned `stacked_isolation_probe`, proves the League login cannot connect to it or the admin database, then drops only that temporary test database. Do not run this developer script against shared/hosted data.
