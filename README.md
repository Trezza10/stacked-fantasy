# Stacked Fantasy

Angular + Angular Material web starter, with independent ASP.NET Core UI Gateway and League service. Includes Stadium Day/Night, portrait navigation, real backend connectivity, a home-screen manifest and private phone-preview scripts.

Aspire now orchestrates the three processes and supplies League service discovery. Open **Settings** in the header for Day/Night and connection diagnostics; gameplay tabs stay free of developer controls. The original Stadium mockups in `design/references/` remain the UI reference. See [STK-B002 architecture](docs/decisions/0002-aspire-workspace.md).

## Run locally

Repository: [Trezza10/stacked-fantasy](https://github.com/Trezza10/stacked-fantasy). The M0 implementation is on `feature/m0-foundation` in [PR #1](https://github.com/Trezza10/stacked-fantasy/pull/1) pending owner review. Check out that branch until it is merged.

```powershell
.\scripts\setup.ps1
.\scripts\dev-start.ps1
```

Open **http://localhost:4200**. Keep the terminal open; Ctrl+C stops the stack. Node 24 LTS and Git are required; setup installs pinned repository-local .NET/pnpm tools. This PC can also use Codex's bundled Node runtime. No Docker required for this initial shell.

On a fresh checkout, `dev-start.ps1` runs setup automatically when dependencies are missing. A compatible installed pinned SDK is reused; otherwise setup installs the repository-local SDK. Stop an existing dev stack before running the self-contained `scripts/ci.ps1` checks.

## Test and prompt from your phone

Follow [Phone setup](docs/PHONE_SETUP.md) to pair Codex remote control and connect PC/phone through Tailscale. Once signed in:

```powershell
.\scripts\phone-preview.ps1
# Restart dev-start using the exact -PreviewHost command printed by that script.
```

Open the printed private HTTPS URL on your connected phone. Angular changes live-reload. On iPhone, use Safari → Share → Add to Home Screen. The PC must stay awake. Expo Go is not used for this Angular app; future native packaging follows the handoff's Capacitor direction.

## Useful commands

STK-B003 adds a durable, service-owned PostgreSQL database for League. `dev-start.ps1` initializes the repo-local Windows cluster and runs League migrations through Aspire before serving the app. First startup downloads PostgreSQL; Docker is not required on this PC. See [Database workflow and guarded reset](docs/DATABASES.md). Credentials/data remain outside Git; Gateway has no database access.

| Command | Purpose |
| --- | --- |
| `.\scripts\dev-start.ps1` | Build and start web, gateway and League service |
| `.\scripts\dev-start.ps1 -Lan` | Optional trusted same-Wi-Fi preview |
| `.\scripts\dev-status.ps1` | Check all services |
| `.\scripts\dev-stop.ps1` | Stop the verified repo process tree |
| `.\scripts\build.ps1` | Backend/frontend build, contract drift and lint checks |
| `.\scripts\ci.ps1` | Complete self-contained M0 CI run; stop dev first |
| `.\scripts\test-all.ps1` | Build and run mobile smoke tests; start dev stack first |

## Current scope

This is a development foundation, not a playable fantasy game. Roster, matchup and cards routes are labeled placeholders. No accounts, saved leagues, football replay, gameplay or production deployment exists yet. League now has a service-owned PostgreSQL store. The connection screen uses the real Angular → gateway → League service path and shows an error if unavailable. No service worker is enabled in development.

See [Starter architecture and deferred work](docs/decisions/0001-starter-foundation.md). The complete original v1.1 handoff is preserved in [Specification](STACKED_FANTASY_SPEC.md), [Backlog](STACKED_FANTASY_JIRA_BACKLOG.md), [Design](design/README.md), [Card catalog](docs/CARD_CATALOG.md) and [Original handoff README](docs/HANDOFF_README.md). Future coding sessions should start with [AGENTS.md](AGENTS.md).

See [M0 acceptance status](docs/M0_STATUS.md) for checks and the GitHub review/CI result. No secrets, runtime data or downloaded SDKs belong in source control.
