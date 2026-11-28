# Gateway contracts and CI

The backend owns public screen DTOs in `Stacked.UI.Gateway/Contracts`. Domain services own their internal DTOs; no shared domain/entity package is introduced. ASP.NET Core OpenAPI describes the consumer API, and pinned `openapi-typescript` generates the TypeScript path/response definitions. Angular's `StatusApi` uses those definitions with `openapi-fetch`, so route or DTO changes are checked by the TypeScript compiler. There is no manually duplicated status interface.

Tracked outputs:

- `contracts/gateway.openapi.json` — normalized consumer OpenAPI document.
- `apps/gameplay/src/app/api/schema.d.ts` — generated client types; do not hand-edit.

For a deliberate backend contract change:

```powershell
. .\scripts\common.ps1
Set-DevEnvironment
& (Get-DotnetPath) build backend/gateways/Stacked.UI.Gateway
.\scripts\contracts.ps1
.\scripts\build.ps1
```

Review the schema and generated client diff together; add a new version rather than silently breaking released contracts. `build.ps1` checks for contract drift and runs Angular TypeScript/template lint before compiling the frontend. CI does not regenerate away a mismatch. An intentional incompatible field-type mutation was rejected by the actual contract gate during M0 verification, then restored.

`scripts/ci.ps1` runs the local equivalent of GitHub CI: build, generated-contract checks, ESLint, formatting, real gateway composition/authentication/proxy tests, PostgreSQL isolation/migration checks and mobile browser tests. It starts its own stack and stops it afterward. Stop an existing development stack first. The workflow uploads Day/Night screenshots, browser traces on failure and runtime logs; it has no deployment step.

## Gateway access boundary

Consumer status and health are intentionally anonymous, read-only infrastructure metadata for this development shell. Other future endpoints default to authenticated access. `/api/admin/status` and the sole allowlisted YARP route `/api/admin/league-health` require a `system-admin` role. Unknown routes return 404, not an internal wildcard proxy. Gateway never queries a domain database or executes competitive rules.

Until an OIDC authority/audience are configured, privileged routes fail closed. Tests can inject a random process-only HMAC signing key in Development to verify 401, 403, valid administrator, expired/bad signatures and production rejection; this key is never saved, delivered to Angular or enabled in Production. The Settings page has no privileged backend controls. Real manager identity, league membership and service-side gameplay authorization remain B017/M2 work.

The development-only `/hubs/diagnostics` exposes only a `Ping` method returning `pong`. It proves same-origin SignalR WebSocket proxying and carries no accounts, group subscriptions, hidden data or admin commands. It and the OpenAPI endpoint are absent in Production. Gameplay SignalR authorization and revision handling remain B025/M2 work.
