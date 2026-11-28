# Stacked Fantasy — engineering instructions

Read `STACKED_FANTASY_SPEC.md` in full before changing the architecture. Read `docs/CARD_CATALOG.md` before implementing card behavior and `design/README.md` before UI or art changes. The source of truth is the written specification, not placeholder numbers or team assignments in the mockups.

Owner clarification: preserve the original Stadium mockups in `design/references/` as the visual reference for all product UI. Keep debugging, connection diagnostics and theme controls in a separate developer/settings area, outside gameplay screens. The developer page is not authorization for privileged backend operations.

- Use Angular + Angular Material/CDK, TypeScript strict, mobile-first portrait gameplay, and ASP.NET Core/C# microservices. Do not revert to React Native. Use custom Stadium theme tokens and original card components; do not ship stock Material styling as the final visual identity.
- Preserve independent service ownership, explicit versioned contracts and a UI BFF; never query another service's database or put competitive rules in the gateway/client. Keep atomic scoring, effects, inventory and progression in Competition initially.
- Football universe, competition format, roster policies and ruleset are independent. Stacked is a mode, not a platform-wide assumption. Validate all policy combinations. Pin versions for active competitions.
- No permanent sabotage. Permanent upgrades are positive, scoped to an eligible roster asset and ruleset lifetime. Weekly sabotage may temporarily suppress an upgrade, never delete it. No pay-to-win.
- Implement a server-authoritative, persisted and deterministic event pipeline, including a serialized per-competition command stream, idempotency, transactional outbox and reconnect snapshots. Never expose unreleased replay events to players.
- Start with the first vertical slice and acceptance tests in the specification. Do not scaffold unused services or prematurely build all modes/cards. Keep the public interfaces extensible. Record deviations, unresolved product decisions and implementation tradeoffs in ADRs; ask the owner before changing agreed product constraints.
- Use real multiplayer persistence and synchronization; mock only football inputs and placeholder art where appropriate. No hardcoded UI scores or fake success responses in the playable prototype.
- Inspect the existing repository before scaffolding; preserve useful work and avoid destructive migrations. Choose supported compatible framework versions at implementation time and pin them. Add tests and run them before claiming completion. Keep secrets outside version control.

## Development and release workflow (revision 1.1)

- Read `STACKED_FANTASY_JIRA_BACKLOG.md`, `docs/JIRA_WORKFLOW.md`, `docs/DEVELOPMENT.md` and `docs/architecture/GATEWAY.md`. Work on one explicitly selected Ready ticket; verify prerequisites, report acceptance evidence and blockers, do not start the next ticket automatically.
- One `Stacked.UI.Gateway` deployment initially combines API Gateway routing/policies (YARP where appropriate), Consumer/Admin BFF composition and authorized SignalR. Keep concerns separate in code; never execute domain rules or query domain databases here. Use explicit allowlisted routes and service-side authorization.
- Web/PWA first with future Capacitor native shell. Keep Stadium Angular Material design and browser fallbacks; test portrait on phone early. Do not add React Native or Ionic UI. Do not cache authenticated API responses or enable stale development service workers.
- Establish one-command local Aspire dev startup; use private Tailscale preview, exact host allowlist and same-origin API/hub proxy. Never expose internal infrastructure, dashboards or administrative operations to unauthorized users. Remote pairing, device access and hosting require owner setup.
- Keep personal development and stable friends-playtest environments isolated. CI and Git review are required for approved deployments. Never deploy, reset non-development data, or submit native store builds without owner approval. Record test results, screenshots where relevant, actual device checks and unresolved issues.
