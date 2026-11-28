# ADR 0001: phone-testable development foundation

Date: 2026-11-28. Status: implemented starter; full M0 remains incomplete.

Update: ADR 0002 supersedes the original deferral of Aspire/service discovery and the placement of developer controls on League Home. Aspire now orchestrates the existing three processes; Settings holds diagnostics and theme controls. Other deferred scope remains unchanged.

## Context and scope

The repository was empty with no prior Git history or reusable application. The owner requested a basic repo and project that they can prompt and test from a phone, via Expo or web. That authorizes a small foundation spanning parts of B001/B002/B005/B006/B007/B079/B080/B081, rather than the handoff's example prompt to implement B001 only. No Jira tickets have been created or marked complete.

## Decisions

- Preserve the handoff's Angular/Material web direction. Expo Go runs React Native applications; this Angular app is tested in a phone browser. Future Capacitor packaging remains a separate decision/ticket. No parallel React Native app.
- Angular 22.3.0, strict TypeScript, pnpm lockfile, .NET SDK 10.0.404. Framework/tool versions selected from the official compatibility table and actual package registry. Repo-local .NET and pnpm tools are ignored by Git. Node 24 LTS recommended.
- A single Angular app with Stadium semantic tokens and Material buttons. System theme detected on startup; user choice persisted. System fonts are an initial fallback; licensed Inter/Barlow assets deferred. Shell has real navigation; roster, matchup and cards are explicit placeholders.
- Independent League service exposes only health/contract metadata. UI Gateway composes that real response. No shared database, competitive state or gameplay logic. No unauthenticated manager write/admin APIs, YARP wildcard proxies or fabricated scores. YARP and SignalR are introduced when actual routing/realtime needs exist.
- Bind backend services to loopback. Angular defaults to loopback, optional explicit LAN mode. Private remote preview uses Tailscale Serve and an exact hostname allowlist. Do not use Funnel or public router forwarding. Tailnet permissions are the access boundary for this development-only shell, which is not yet authenticated gameplay.
- Node orchestrator provides one-command foreground startup, startup checks, ownership state and teardown. This avoids requiring Docker before any persistent domain exists. Aspire, PostgreSQL, migrations, Kafka, Redis and generated OpenAPI contracts are deferred; the starter does not satisfy those M0 criteria. Backends rebuild/restart via the startup script; frontend has live reload.
- Manifest and home-screen icons support app-like launching over HTTPS. No service worker/offline gameplay; this is not a complete offline/installability PWA milestone.
- Local Git repository only. No GitHub account/repository/remote supplied. CI config is prepared for a future push; no claim of a completed remote CI run.

## Remaining work

Owner must pair Codex with their phone and sign PC/phone into Tailscale. Confirm the private HTTPS preview over cellular and actual iPhone touch behavior. Then select the next scoped backlog work: Aspire/persistence/identity/replay, in dependency order. Balance values, card rules and future modes remain as specified, not implemented by the starter.
