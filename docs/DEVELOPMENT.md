# Developer workflow — PC development, phone testing

## Platform choice

Angular + Angular Material/CDK and custom Stadium tokens remain the frontend foundation. Use responsive web and PWA for immediate browser-based testing. Consumer and admin apps share design system and API client libraries; admin may use wider desktop layouts. Capacitor is the proposed native packaging path, not a replacement UI framework. Use platform adapters for haptics, notifications, deep links, secure storage, camera and app lifecycle. Browser fallbacks must remain usable. No React Native or Ionic UI migration. Validate touch, scrolling, card snapping and bottom sheets on real iPhone/Android early; native packaging is not required for friends alpha.

## Remote setup (owner action required)

1. On Windows, install supported/pinned .NET SDK, Node, package manager, Docker, Git, desktop ChatGPT/Codex and Tailscale. Install Tailscale on the iPhone and authorize both in the same private network. Check current Codex remote pairing availability and follow the app's current connection setup; remote desktop (e.g. Chrome Remote Desktop) is fallback. Keep PC awake, online and authorized; no assumption that remote Codex is already enabled.
2. Clone repository; read AGENTS.md and current Jira ticket. Run the proposed `scripts/dev-start.ps1` after it has been implemented. Aspire orchestrates only services required for the current slice; PostgreSQL early, Kafka when durable streams are needed, Redis when justified. Use health checks and seed fixtures.
3. Use Angular dev server locally (illustrative port 4200) and configure explicit same-origin `/api` and `/hubs` proxy to BFF (illustrative port 5000); WebSocket upgrade for SignalR and HMR, allow only exact preview hostname. Keep internal services and dashboards inaccessible from preview. Do not disable hostname checks globally or forward router ports.
4. Run `tailscale serve --bg 4200` (example; confirm CLI version and HTTPS configuration). Open the generated private HTTPS address from Safari over Tailscale. Verify authorized phone access over cellular, API reads/writes and websocket reconnect. Restrict tailnet ACLs and expose only consumer preview; protect admin separately. No Tailscale Funnel/public dev URL. Stop sharing when not needed.
5. Prompt Codex against the chosen ticket, let code/tests run on PC, then open preview and test on real phone. Frontend reload and controlled backend restart should preserve durable state. Review diff and tests, report issues, commit approved branch. Do not start next ticket automatically. PC offline means local preview unavailable; cloud development is an optional later workflow, not a guarantee.

## PWA and native

Use web manifest, standalone display, icons, safe-area padding and responsive portrait shell. Add to Home Screen in Safari once configured. Use service worker only in built PWA/playtest where version/update behavior is validated; disable/unregister stale dev service workers and avoid caching authenticated API responses. Offline state indicates disconnected and disables server-authoritative gameplay commands. For native evaluation add compatible Capacitor packages and platforms in a separate ticket, build Angular and sync assets; use native adapters and proper auth/CORS/deep-link configuration. Windows can build Android with its toolchain; iOS signing/build requires compatible macOS/Xcode locally or a suitable Mac/cloud build service and Apple credentials. Native tests, store accounts and signing are future manual prerequisites.

## Environment isolation

| Environment | Access | Data and release policy |
|---|---|---|
| Development | Private Tailscale HTTPS, PC | Hot reload, deterministic seed data, isolated DBs/topics/credentials, disposable sessions |
| Playtest | Stable public HTTPS endpoint with invite/auth controls | Separate persisted leagues, DBs/topics/secrets, approved build only, backups and rollback |
| Production | Future official domain | Separate data, credentials, access control and licensed data provider |

Public-facing means endpoint reachable, not anonymous league access. Do not expose Kafka, Redis, Postgres, Aspire dashboards, arbitrary admin routes, or future replay records. Production and playtest cannot use development secrets. Deploy static Angular app + gateway under compatible origin; internal microservices private. Hosting provider, pricing, domain and exact ports undecided.

## Proposed scripts (not implemented by this document)

| Script | Contract |
|---|---|
| `dev-start.ps1` | Start required services and frontend, health checks, print local URLs; safe to repeat |
| `dev-stop.ps1` | Stop dev processes only, preserve persisted data |
| `dev-status.ps1` | Health and relevant log locations |
| `dev-reset.ps1` | Confirm environment and explicitly confirm destructive dev reset; refuse non-dev |
| `seed-demo.ps1` | Repeatable isolated demo league/fixtures as dependencies become available |
| `test-all.ps1` | Build/lint/unit/integration/E2E with useful exit code |
| `replay-start.ps1` | Start authorized replay using imported fixture, once replay exists |
| `deploy-playtest.ps1` | Trigger approved CI deployment or documented equivalent; verify target and rollback |

## Testing and release loop

GitHub feature branch → scoped implementation → automated tests and mobile screenshots → PR review → merge approved code → explicit playtest deployment. Proposed simple `main`/`develop`/feature branches; use existing repo conventions if compatible. CI uses pinned dependencies, generated OpenAPI compatibility, backend unit/integration (Testcontainers), frontend tests and Playwright. Start with shell/theme/proxy smoke tests; expand to two separate authenticated contexts, replay score convergence, card consumption/sabotage/protection, reconnect and forbidden simulator actions. Capture Day/Night portrait screenshots at 360–430 CSS px; browser emulation is not real-device verification. Add release health and rollback checks, migration safety and build version visibility. No automatic production deployment. See Jira workflow for review gates.

References for implementation (confirm current instructions at setup): https://learn.chatgpt.com/docs/mobile ; https://tailscale.com/kb/1312/serve ; https://angular.dev/ecosystem/service-workers ; https://capacitorjs.com/docs ; https://playwright.dev/docs/emulation ; https://aspire.dev/ .
