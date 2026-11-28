# API Gateway + Backend for Frontend (BFF)

Status: agreed architectural direction; deployment details proposed. See main specification §6.

## Ownership

| Concern | API Gateway module | BFF module | Domain service |
|---|---|---|---|
| Routing, proxy, TLS edge, rate limits | Owns gateway policy; TLS may terminate at trusted hosting edge | Uses shared policy | Internal endpoints only |
| Authentication | Validates incoming identity/session | Propagates authorized identity | Independently authorizes domain operation |
| Data aggregation | No screen-specific domain composition | Batched service clients, typed UI DTOs, partial failures | Owns resource API and data |
| Gameplay | None | Forward commands, present results | All rules, scores, inventory, eligibility, locks |
| Realtime | Routes authorized SignalR traffic | Delivers scoped revisioned updates | Publishes committed domain events |

One deployable initially, independently extractable components. No mandatory second network hop between the gateway and BFF in this deployment. Never bypass the owning service's API or query its database. Use YARP only for explicit allowlisted proxy routes; do not expose wildcard internal routes, admin APIs or dashboards to managers. Admin BFF requires separate authorization; league commissioner controls are league-scoped, system art/data administration is privileged. Enforce authorization in domain services too.

```text
Stacked.UI.Gateway/
  Routing/                 # YARP explicit routes, upstream discovery
  Authentication/          # OIDC/session policy and identity propagation
  Middleware/              # rate limits, problem details, tracing
  Clients/                 # typed internal clients, timeouts/cancellation
  Features/                # Consumer BFF: LeagueHome, Roster, Matchup, Cards, PlayerStack
  Admin/                   # Admin BFF: Simulator, ArtStudio
  Realtime/                # SignalR hubs, authorized groups, revisions
  Tests/                   # composition, proxy, identity, realtime integration
```

## Example request flows

- Read: Angular `GET /api/ui/leagues/{id}/roster` → Consumer BFF → batched Roster, Player, Game Data, Competition and (if needed) Card Catalog APIs → UI-ready roster DTO. Internal API names may differ; choose one public `/api/ui` prefix consistently in ADR/OpenAPI, with `/api/admin` for privileged workflows. Main spec endpoint examples are relative to `/api`.
- Write: Angular card play with idempotency key → BFF → Competition validates and atomically consumes card and records effect/outbox → authoritative result. Gateway never decides card legality.
- Live: Simulation or live ingestion → Game Data → Kafka normalized event → Competition scoring → committed score event → authorized SignalR gateway → clients. Reconnect reads snapshot with revision and safely catches up; no future replay events or private inventories exposed.

## Operational rules

Parallelize independent reads; avoid N+1, propagate cancellation, bound fan-out/timeouts, use explicit unavailable states (never fabricate scores). Cache only non-authoritative data with correct user/league scope. Trace end-to-end without secrets. Use trusted forwarded headers, TLS, appropriate CSRF protection for cookie auth, same-origin web requests, scoped CORS for future native clients, and service credentials plus propagated identity. Separate consumer/admin policies. Scale/replace routing, BFF projections or realtime independently when needed; Redis backplane is optional. Keep event and command ordering in Competition, not the gateway.

Acceptance: real aggregated data; one endpoint supports multiple services; downstream failure is observable; unauthorized league/admin/group access is rejected; no public direct internal route; duplicate commands are handled by owner; SignalR reconnect converges; both mobile and web clients use the same public contract. Tickets STK-B007, B025, B080 and B074 cover initial implementation and scaling.
