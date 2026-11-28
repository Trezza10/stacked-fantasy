# ADR 0003: service-owned PostgreSQL (STK-B003)

The initial stateful service is League. Its PostgreSQL database and least-privilege login are provisioned separately from the bootstrap administrator. The BFF is stateless and receives no database credentials. Additional service databases will be added with their actual domains, not scaffolded speculatively. Database CONNECT privileges are explicitly revoked from PUBLIC; merely choosing separate database names is insufficient isolation.

Docker/WSL are absent, so this Windows checkout uses a repo-local PostgreSQL binary and cluster rather than introducing a Docker installation/reboot prerequisite. Aspire orchestrates League-owned EF migrations and waits for completion before starting the API. PowerShell handles cluster initialization, restricted credentials, repeatable provisioning and guarded reset. Provider/runtime versions are pinned. See `docs/DATABASES.md` for paths, commands, schema workflow and environment boundaries.

Data and random credentials persist in ignored `.dev`; binary tools live in ignored `.tools`. Startup never silently drops data. The development seed is storage-version metadata only. Readiness queries storage instead of presenting a false healthy result. No product/admin UI or game behavior was introduced; the Stadium references and separate Settings area are unchanged.

This is a local development adapter, not a production database deployment. Production migrations, backups, rotation and hosted provisioning need their own release workflow. PostgreSQL port 55432 is loopback-only. No database administration endpoint is exposed by the gateway.

## Acceptance evidence — November 28, 2026

- League owns its EF migration executable; AppHost applied the migration/seed to an empty database before starting League, Gateway and Angular. Replaying migrations left one history row and one seed.
- Actual connection attempts using League credentials were rejected for a second database and for the admin database. Role checks confirmed no superuser, create-role, create-database or replication privileges; server bind was loopback-only. Temporary test databases were removed.
- A probe record survived PostgreSQL stop/restart. Missing reset confirmation and a non-Development target were rejected. Two explicitly confirmed resets recreated/migrated/reseeded only League and preserved an unrelated database.
- Local credentials have non-inherited ACL grants for the creating Windows account and SYSTEM, and remain under ignored `.dev`. Gateway receives no database connection string.
- Workspace/Angular builds, EF pending-model check, 10 mobile browser tests and private HTTPS API checks passed. A real database outage returned HTTP 503 through the BFF; restarting PostgreSQL recovered without restarting the app.
- Known existing build warning: Aspire ASPIRE010 for the intentionally selected SDK runtime mode. No live Jira status update, remote CI execution, deployment or new physical-phone test was performed. The preview is left running.

