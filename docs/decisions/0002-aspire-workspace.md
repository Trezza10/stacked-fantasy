# STK-B002: distributed development workspace

The existing Angular app, gateway and League service are retained. Aspire AppHost 13.6.5 owns their startup order, health dependencies and process lifetimes. The Node launcher now only validates ports, records the process owner, starts AppHost, waits for the same-origin endpoint and handles teardown. It no longer starts services independently.

The gateway resolves `http://league` through Microsoft.Extensions.ServiceDiscovery 10.11.1. Aspire supplies the named service endpoint with `WithReference`; `Services:League` remains an explicit override for standalone failure tests. `LeaguePort` can be changed on AppHost without changing gateway code. Stable loopback gateway/frontend ports preserve the existing Angular proxy and Tailscale preview. No database, broker, Docker dependency or additional domain service is introduced in this ticket.

Aspire's infrastructure dashboard is disabled for this initial slice. No administrative dashboard is forwarded through Tailscale. The separate `/developer` UI contains only appearance preferences and read-only connection diagnostics; it grants no backend administrative authority. Future privileged operations require authentication/authorization before exposure.

The owner reiterated that the original Stadium mockups in `design/references` are the visual source for future implementation. This ticket moves debugging and Day/Night controls out of League Home into Settings; it does not implement the complete mockup or fabricate its league data. That ongoing instruction is recorded in AGENTS.md.

Use `scripts/setup.ps1` then `scripts/dev-start.ps1` as before. Aspire and service-discovery packages are restored during the build. The repo-local .NET SDK and Node executable are passed to child processes; no global Aspire CLI is required. Stop with Ctrl+C or `scripts/dev-stop.ps1`.

Next ticket remains STK-B003: service-owned PostgreSQL stores. Do not start it automatically. No live Jira status changes are made by this document.

Aspire is deliberately run in SDK/NuGet runtime mode (`AspireUseCliBundle=false`) to avoid requiring a global CLI. This supported path emits ASPIRE010 about features that require the CLI bundle; those features are not used in this slice. AppHost runs local HTTP-only processes with its dashboard disabled; its missing development-certificate warning does not affect the separately terminated Tailscale HTTPS connection.

Verification: workspace/Angular production builds passed; 10 mobile browser checks passed; standalone downstream-failure test passed; Aspire teardown and restart were exercised, and the restarted private HTTPS BFF returned healthy League metadata in Development. The launcher's former short readiness window was extended for health-ordered Aspire cold starts, and CI's readiness allowance was extended too. A separate clean-machine clone and actual phone cellular access were not retested in this ticket. No React Native dependencies or additional unused services were added.
