# Stacked Fantasy
## Product, architecture, visual design & simulator — development handoff

**Revision:** 1.1 · November 28, 2026  
**Purpose:** Build a real multi-user prototype for friends, with a durable platform architecture that can evolve into a live NFL fantasy product.  
**Companions:** `AGENTS.md`, `docs/CARD_CATALOG.md`, `design/README.md`, `design/references/` (original concept images), `docs/DEVELOPMENT.md`, `docs/architecture/GATEWAY.md`, `docs/JIRA_WORKFLOW.md`, `STACKED_FANTASY_JIRA_BACKLOG.md`, and `jira/Stacked_Fantasy_Jira_Import.csv`.

### Reading this specification
- **Required / agreed:** explicit user directions and previously accepted design concepts.
- **Proposed default:** engineering or balance starting point, not a final decision. Implement as configurable and record in ADRs where applicable.
- **Future:** extension target, not mandatory for the first playable release.
- Mockups are visual inspiration, not reliable NFL data, final rules, or pixel-perfect specifications. Numbers and player/team assignments are illustrative.

## 1. Product direction

Stacked Fantasy is a contemporary fantasy football platform with collectible player cards, tactical power-up cards and season-long player progression. Managers compete using real or simulated NFL performances. The competitive fantasy rules remain meaningful; cards add strategic decisions rather than replacing drafting and lineup management. The platform supports multiple competition formats and independently configurable mechanics.

**Required:** real accounts or secure prototype identities, real shared league state and multiplayer scoring, mobile-friendly portrait gameplay, a card-first shelf, a player-first alternative, optional permanent positive upgrades, temporary boosts and sabotage, no permanent sabotage. Build the simulator as a durable separate capability, not UI mock data. Use microservices, a UI gateway/BFF, Angular + Angular Material, .NET backend, Stadium light/dark design, vector-like athlete artwork and a reusable art pipeline. This Angular choice supersedes earlier React Native/Expo suggestions.

**Product pillars:** (1) fantasy management: draft, lineup, trades, waivers; (2) roster progression: develop and specialize players; (3) card strategy: decide whom to target, timing, counters, inventory conservation; (4) alternate formats and on-demand replay/simulation. Do not introduce premium currencies, gacha UI, pay-to-win or competitive real-money rewards into the prototype.

### First playtest
4–8 friends, private invite code, seeded or drafted rosters, 1 historical NFL week in roughly 30–60 minutes (45 suggested), basic PPR scoring and 12 seed card types. All phones see the same authoritative football events, card actions and scoring. Repeat for several weeks to exercise progression. Initially deploy a responsive Angular web app/PWA over HTTPS; use Capacitor as the proposed native packaging path after mobile web validation. Daily development uses a private phone-accessible preview; friends use a separate stable playtest deployment. No native distribution required to start. Desktop commissioner and art studio can use wider layouts; normal gameplay is designed for portrait phones.

## 2. League modes and rule composition

Avoid a global `LeagueMode` switch. A league is a membership and configuration container; a Competition is a season, tournament or session; a Round is a scoring time window (not necessarily an NFL week); a Contest is optional and may have two or more entries; a Participant represents a manager, fantasy team or cooperative group. Entries and lineup slots reference roster assets, not just NFL player IDs. A football universe identifies one coherent source/timeline of games and player stats. Many leagues can share the live universe; replay instances are isolated and independent.

Three independent dimensions:
1. **Football universe:** live NFL, historical replay, procedural generation, manual sandbox; randomized historical is a replay selection strategy.
2. **Competition format:** head-to-head, total points, weekly elimination, tournament/bracket, shared/cooperative objective, custom supported format.
3. **Gameplay rules:** scoring profile, acquisition/ownership, lineup constraints, card availability, targeting, rewards, activation, expiry, progression, trades/waivers, season reset policies.

| Mode / preset | Core experience | Extension needed |
|---|---|---|
| Classic | Traditional head-to-head, no cards | Baseline format; no modifier processors enabled |
| Stacked (primary) | Head-to-head with weekly boosts, sabotage, defense, permanent positive upgrades | Core card/effect pipeline |
| Total Points | All teams ranked on cumulative scores | Leaderboard outcome; no required paired contest |
| Showdown | On-demand short competition, one or more rounds; typically replay/procedural | Session lifecycle; compatible format and acquisition |
| Guillotine | Lowest scoring participant eliminated each round, roster released under configured rules | Elimination policy and roster release saga |
| Battle Royale | Shared field, all compete; target any eligible rival if enabled | Multi-rival targeting and rankings |
| Dynasty / Keeper | Retain roster across seasons; optionally retain upgrades | Multi-season retention, asset transfer/reset policy |
| Salary Cap | Weekly or season budget; nonexclusive ownership optionally supported | Salary constraints, budget/acquisition policy |
| Tournament | Brackets, advancement, finals | Bracket scheduler and outcomes |
| Cooperative | Shared goals and support cards; no opponent assumption | Group contribution and objective policies |
| Hardcore Stacked | More restrictive, higher-risk existing card rules | Config variation only |
| Franchise (future) | Contracts, budgets, salaries and multi-season financial management | Potential separate franchise domain |
| Custom | Commissioner selects supported compatible policies | Validated presets, not arbitrary executable scripts |

Build Stacked first, plus minimal Classic and Total Points contract/architecture tests. Do not build every mode now. All modes can use any compatible universe, including live/replay. A new format may need a dedicated screen and new typed policy; a new composition of supported behavior should require configuration only. No universal exclusivity constraint (salary-cap modes may share players); enforce uniqueness under the exclusive-ownership policy. Do not require opponent IDs or matchup IDs on all scoring records.

### Versioned mode definition (illustrative)
```json
{
  "id": "stacked", "version": 1,
  "competition": {"format": "head-to-head", "version": 1},
  "scoring": {"profile": "full-ppr", "version": 1},
  "roster": {"ownership": "exclusive", "acquisition": "snake-draft"},
  "capabilities": {"cards": true, "sabotage": true, "defense": true,
    "progression": true, "trades": true, "waivers": true},
  "progression": {"maxLevel": 5, "maxAbilities": 2, "reset": "season-end"},
  "cardPolicy": {"catalogVersion": 1, "activation": "future-events-only", "maxPlaysPerRound": 3}
}
```
Universe ID is a separate instance binding, not a preset field. Implement typed versioned config sections, schema validation, cross-capability constraints and immutable version references. Disable incompatible features, e.g. cards that require a direct opponent in cooperative mode. Never dynamically execute user-supplied code. Keep behavior implementations versioned as well as data; pin the ruleset/card definition/processor versions for replay and active leagues. Migrations are explicit and auditable.

## 3. Technology stack

| Area | Direction | Timing/status |
|---|---|---|
| Gameplay frontend | Angular, strict TypeScript, Angular Material + CDK, SCSS tokens, Router, reactive forms, signals for local/view state, RxJS for streams | Required framework; details proposed |
| Admin frontend | Angular workspace app or protected feature area for commissioner and art studio | Proposed |
| Backend | .NET / ASP.NET Core Web API + Worker Services; EF Core/Npgsql | Required platform; choose supported LTS and pin |
| UI gateway | ASP.NET Core combined API Gateway + BFF, distinct routing and composition modules; YARP for explicit reverse-proxy routes | Agreed direction; one deployable initially |
| Realtime | ASP.NET Core SignalR, typed client contracts | Proposed |
| Persistence | PostgreSQL, database per owning service; one physical server locally, distinct credentials | Approved, use early |
| Messaging | Kafka proposed default for durable/replayable integration streams; use a local single-broker dev setup when distributed flows start | Approved as needed; no broker duplication |
| Caching | Redis for cache, rate limit and SignalR backplane when multiple instances need it | Approved as needed; not authoritative |
| Assets | S3-compatible object storage (local filesystem adapter first or MinIO-compatible dev storage), CDN later | Proposed |
| Auth | OIDC-compatible provider; secure dev accounts for prototype; session/cookie BFF for web | Proposed; provider open |
| Data import | Python + nflreadpy/Parquet offline ingestion utility; C# runtime replay | Proposed |
| Local dev | .NET Aspire AppHost, Docker/container tooling, service discovery | Proposed; Compose alternative |
| Observability | OpenTelemetry, structured logs, health/readiness, metrics/tracing | Proposed baseline |
| Tests | xUnit, Testcontainers, Angular unit tests, Playwright mobile browser/multi-user E2E | Proposed |
| Contracts | OpenAPI-generated TypeScript clients; versioned message schemas and compatibility tests | Proposed |
| Delivery | GitHub Actions, CI build/test, reproducible migrations, containers, separate dev/playtest deployments; Kubernetes only if justified | Proposed |
| Remote development | Codex remote where available, Tailscale private HTTPS preview, PowerShell scripts | Proposed workflow |
| Cross-platform | Angular responsive web/PWA first; Capacitor native shell later; shared platform adapters | Proposed path; native release gated |
| Work management | Jira epics, dependency-ordered tickets, milestone gates and GitHub PRs | Agreed workflow; connection/import pending |

Do not introduce RabbitMQ and Kafka simultaneously without a demonstrated requirement. Earlier RabbitMQ/MassTransit proposal is not binding; Kafka fits durable football and competitive event streams. Keep publisher/consumer interfaces transport-neutral enough for tests, not a lowest-common-denominator abstraction that hides ordering semantics. Choose versions and licenses at implementation time rather than treating this document as an installation lockfile.

## 4. Service topology and ownership

```mermaid
flowchart TD
  App[Angular gameplay / PWA] --> BFF[UI Gateway / BFF]
  Admin[Angular commissioner + art studio] --> BFF
  BFF --> League[League]
  BFF --> Roster[Roster]
  BFF --> Player[Player Directory]
  BFF --> Catalog[Card Catalog]
  BFF --> Comp[Competition]
  BFF --> Game[Game Data]
  BFF --> Sim[Simulation]
  BFF --> Art[Art Processing]
  Sim --> Game
  Live[Live Ingestion adapter] --> Game
  Game --> Bus[(Kafka event streams)]
  League <--> Bus
  Roster <--> Bus
  Catalog --> Bus
  Bus <--> Comp
  Art --> Bus
  Bus --> Activity[Notifications / Activity]
  Bus --> RT[Realtime gateway]
  RT --> App
  Art --> Objects[(Object storage)]
```
Diagram is logical, not mandatory call chains. Commands/queries use direct owned APIs; integrations use asynchronous events. Every stateful service owns its logical database; the BFF owns no competitive truth. Identity may be external. Real-time gateway can initially be hosted in BFF. Services may be internally modular and small, and staged in implementation; don't split every class into a deployment.

| Service | Authority / owned data | Extension surface |
|---|---|---|
| Identity | Accounts, login, subject identity; external IdP possible | Auth provider, roles |
| League | Membership, invitations, ruleset snapshots, league lifecycle | Presets, rule validation, season settings |
| Roster | Fantasy teams, roster assets/ownership, draft, lineup submissions, trade and waiver transactions | Snake/auction/cap acquisition, exclusive or shared ownership, eligibility |
| Player Directory | Canonical athlete ID, provider IDs, team/position history, player pool, approved art references | Providers, historical effective dates, alternate sports only if needed |
| Game Data | Universes, NFL schedule, game state, normalized football events, raw provider references, stats/projections | Adapter contract, corrections, per-universe projections |
| Card Catalog | Immutable card definition versions, metadata, assets, effect/target/activation policy configuration | New cards, compatible rule versions and typed effect descriptors |
| Competition | Authoritative round/contest entries, scoring, inventory, card consumption, effects, progression, results, competitive locks, scoring/audit ledger | Format, scoring, targeting, reward, progression and lifecycle strategies |
| Simulation | Dataset registry, replay manifests, sessions, virtual clock, deterministic seed, scheduler, cursors and controls | Historical, shuffled, procedural, scenario sources |
| Live Ingestion | Provider polling/streaming, mapping and source checkpoints | External live NFL feed adapters |
| Art Processing | Source art, jobs, versions, outputs, review, provenance and cost audit; publishes approved asset IDs | Image generation/stylization adapters and renderer templates |
| Notifications / Activity | Feed, preferences, notification delivery attempts | New event projections, push providers |
| UI Gateway / Realtime | Screen DTO assembly, session/token forwarding, authorization checks, websocket groups; caches/read projections if needed | Mode-specific view projections, capability descriptors |

**Consistency boundary:** card ownership/consumption, active effects, scoring ledger and progression belong in Competition initially. Roster owns roster ownership and submitted lineups, while Competition owns accepted competitive lineup snapshots and cutoff decisions for an active round. Route active-round changes through a serialized authoritative acceptance command (or reserve/confirm protocol with roster version); do not score against stale unconfirmed roster data. Roster changes affecting an active contest become effective only after acknowledgement. Define offseason/round lifecycle orchestration, trade transfer of upgrades and roster release as explicit cross-service workflows with retry/compensation, never cross-DB transactions. Document the exact ownership protocol in an ADR before enabling trades or waivers during a live round.

## 5. Domain and processing design

Key entities: League, LeagueMembership, RuleSetSnapshot, Competition, Round, Contest, Participant, RoundEntry, RosterAsset, LineupSnapshot, PlayerIdentity, FootballUniverse, FootballGame, FootballEvent, PlayerStatProjection, CardDefinitionVersion, CardInstance, Inventory, ActiveEffect, ProgressionState, ScoreLedgerEntry, RoundOutcome, SimulationSession, ArtAssetVersion, OutboxMessage, InboxReceipt. IDs are stable opaque IDs; provider IDs are mapped, not primary keys. Include league/competition/universe scope on competitive records. A roster asset distinguishes two managers holding the same NFL player in a nonexclusive mode. Player/team affiliation is effective-dated by universe; historical rosters must not accidentally use today's teams. Store decimals/fixed precision for scores, integer game clock seconds, UTC timestamps, deterministic tie-breaks. Use schema migrations per owner.

Use C# typed policies/strategies, selected by versioned keys through dependency injection. Examples: `ICompetitionFormat` (plan round, resolve outcome, advance); `IScoringProfile` (stat delta to base points); `IEffectHandler` (activation/event evaluation, not all effects are numeric); `ITargetingPolicy` (enumerate/validate targets); `IActivationPolicy`, `IExpirationPolicy`, `IRewardPolicy`, `IProgressionPolicy`, `IAcquisitionPolicy`, `IRosterEligibilityPolicy`. Prefer pure deterministic functions taking immutable context, return results/commands; orchestration handles storage and external services. No universal scripting language or giant mode enum switch. A new policy that introduces an independent domain can become a new service later.

**Scoring:** football stats → base fantasy score → apply eligible additive modifier contributions → aggregate accepted lineup entries → format determines outcome. Protection/removal/disable are lifecycle effects, not numeric score multipliers. Default percentage cards apply to eligible base points only, never recursively multiply bonuses. Track each effect's accumulated cap and per-event/threshold triggers. Store a breakdown by source and event; round-specific totals and score revisions allow UI animations and audit. Allow negative base fantasy scores; do not globally clamp totals to zero. Proposed PPR baseline: passing yards 0.04, passing TD 4, INT −2, rushing/receiving yards 0.1, rush/receive TD 6, reception 1, fumble lost −2. Add league-configured K/DST/2-point and other rules explicitly; compare all supported stats to box scores before claiming scoring coverage. Points are accumulated at exact configured precision; round for display only. Corrections reverse/recompute affected contributions, including caps, thresholds and protection state, not just add a naive delta.

### Event ordering and delivery
Use Kafka topics e.g. `football.events.v1` keyed by universe/game (ordered within a game), `competition.commands.v1` keyed by competition ID, `competition.events.v1` keyed by competition ID, `league.events.v1`, `roster.events.v1`, `catalog.events.v1`, `art.events.v1`. A routing/fan-out component maps football events to subscribed active competitions; maintain an indexed universe/player-to-competition mapping as scale warrants. Preserve per-game order; assign a deterministic merged replay sequence at the universe scheduler, buffer missing sequences if required. A single authoritative sequencer per competition merges football inputs, user commands, clock/lock events; record acceptance sequence and effective cutoffs. Kafka only orders within a partition, and separate topics do not establish total order. Define late arrivals/watermarks, correction semantics and live card eligibility explicitly. Suggested replay MVP: use server acceptance order, scheduled effective timestamps and a known event-release frontier; no user can retroactively affect events released before their activation. In live mode, prefer provider occurrence timestamps and explicit late-event handling; choose final rules before launch.

Assume at-least-once delivery end-to-end. Commit state + outbox in one PostgreSQL transaction; publish asynchronously, deduplicate with inbox unique IDs, commit offsets after successful persistence. Use idempotency keys for user commands; unique source play/revision IDs for ingestion. Retries, dead-letter/quarantine, metrics and replay tooling. Do not claim Kafka exactly-once semantics cover external DB writes. On reconnect clients fetch authorized snapshots and subscribe with revision tracking; detect gaps and refresh. No future replay data in browser bundles, DTOs, logs accessible to participants or public object URLs.

### Example contracts (design sketches)
```csharp
public sealed record IntegrationEvent<T>(Guid EventId, string EventType,
    int SchemaVersion, string Source, Guid? UniverseId, Guid? CompetitionId,
    string CorrelationId, DateTimeOffset OccurredAt, T Payload);
public sealed record FootballPlayRecorded(Guid UniverseId, string GameId,
    string SourcePlayId, int Revision, long GameSequence, long? ReplaySequence,
    int Quarter, int GameClockSeconds, DateTimeOffset OccurredAt,
    DateTimeOffset ReleasedAt, string Description, IReadOnlyList<StatDelta> Deltas);
public sealed record StatDelta(string EntityId, string EntityKind, string StatKey, decimal Amount);
public sealed record PlayCardCommand(Guid CompetitionId, Guid RoundId,
    Guid CardInstanceId, IReadOnlyList<TargetReference> Targets, Guid IdempotencyKey);
public sealed record TargetReference(string Kind, string Id);
public sealed record ParticipantScoreChanged(Guid CompetitionId, Guid RoundId,
    Guid ParticipantId, long Revision, decimal BasePoints, decimal ModifierPoints, decimal TotalPoints);
```
A completed TD pass creates passing + receiving yard/TD deltas and reception for distinct players; don't double count. Normalize penalties/no-plays, fumbles, returns, sacks, team DST, and corrections using tested mapping rules. Other events: `FootballGameStarted/Completed`, `FootballPlayCorrected`, `RoundStarted/Completed`, `LineupAccepted`, `RosterChanged`, `CardAwarded/Played/Blocked`, `EffectActivated/Expired/Removed`, `ProgressionChanged`, `ContestResolved`, `ParticipantEliminated`, `BracketAdvanced`, `ArtApproved`. Schema versions and compatibility checks; no shared EF entities or giant common domain library.

### Card execution
Card definition: ID/version/category, display text/art, target selector, prerequisites, duration, activation timing, effect descriptors, caps, allowed capabilities and reward distribution. Card instance: unique ID, owner/scope, pinned definition version, acquisition audit, lifecycle. Active effect: applied sequence, target, lifetime, counters, status. PlayCard must authenticate, validate ownership/inventory, ruleset, eligibility, timing, game lock, limits and idempotency, consume once and commit effect + audit atomically. Shield can intercept sabotage before effect application. Recovery stops future penalties (does not refund prior losses by default). Silence suppresses positive upgrade contribution temporarily, never deletes the upgrade. Permanent upgrade changes lock before target kickoff or next round; no retroactive thresholds by default. See catalog for concrete proposals.

## 6. UI gateway, frontend structure and realtime

**Agreed refinement:** one initial `Stacked.UI.Gateway` ASP.NET Core deployment hosts logically separate API Gateway and BFF modules. The API Gateway handles routing, authentication, rate limiting, reverse proxying and request policy (YARP where appropriate). Consumer and Admin BFF features compose UI-ready models and forward commands to the domain owner. Neither module owns gameplay or directly accesses a domain database. SignalR delivery lives here initially. Extract modules into separate deployables only when traffic, security or release needs justify it. See `docs/architecture/GATEWAY.md` for request flows, boundary and security tests.

Use screen-specific REST view models with resource-oriented internal APIs. BFF parallelizes batched requests, uses timeouts/cancellation and bounded caching; avoid N+1. Later project high traffic matchup/leaderboard data into read models. Commands forward to the owning service; BFF does not validate gameplay independently. Service authorization required even when gateway authorizes. Use stable IDs, revision, effective rules/capabilities, timestamps, explicit unavailable/error state. Don't leak another manager's hidden inventory. API errors use structured problem details (code, user-friendly explanation, trace ID). UI retries only safe/idempotent requests.

| UI endpoint (illustrative) | Data / purpose |
|---|---|
| GET /ui/leagues/{id}/home | League, team, round, highlights, standings |
| GET /ui/leagues/{id}/experience | Enabled capabilities, navigation keys, presentation kind, actions |
| GET /ui/competitions/{id}/rounds/{roundId} | Matchup, leaderboard, bracket or shared-objective discriminated DTO |
| GET /ui/leagues/{id}/roster | Accepted lineup, player cards, projections, effects, locks |
| GET /ui/leagues/{id}/cards | Available/active/history, grouped categories, quantities |
| GET /ui/competitions/{id}/cards/{instanceId}/targets | Server-calculated targets, reason codes, preview of effect |
| POST /ui/competitions/{id}/cards/play | Command with card instance, target IDs, round, idempotency key |
| GET /ui/leagues/{id}/players/{rosterAssetId}/stack | Player art, stats, upgrades, current effects, ledger breakdown |
| GET /ui/leagues/{id}/standings | Rank/record/points/format-specific fields |
| GET /ui/leagues/{id}/waivers | Available players, eligibility, bid rules |
| /ui/leagues/{id}/trades, /draft, /activity | Workflow endpoints and snapshots |
| /admin/simulations, /admin/art-jobs | Authorized commissioner/art workflows |

Frontend feature areas: auth, league switch/join/create, draft, home, roster, players, competition, cards, progression, trades, waivers, activity, profile/settings; admin simulation and art studio. Use lazy routes, feature-local stores, Angular services with generated API clients, centralized auth/errors/realtime, accessible Material/CDK overlays. Render known presentation components from a typed capability registry; no arbitrary server-rendered UI JSON, no mode-name checks scattered across templates. SignalR groups authorized per competition and user; use incremental authoritative score/effect events and revisioned snapshots. Cancel subscriptions on league switch. Reduced motion and offline/reconnecting indications; prevent offline card consumption.

## 7. Simulator — independent application capability

All sources publish the same normalized football contract. Simulator knows about football only; it must never directly mutate fantasy scores, inventories, standings or cards. Each replay/synthetic session has a universe ID, source manifest/version, seed, virtual time, cursor, speed, status, scheduler epoch and persisted checkpoint. Multiple independent game clocks are merged into a stable chronological stream. Never mix two sources into one live universe unintentionally.

| Mode | Implementation | Priority |
|---|---|---|
| Historical replay | Reproduce real games in event order from historical datasets | First |
| Blind historical replay | Same, conceal source date/game IDs/results; only server has future events | Early option, not cheat-proof |
| Randomized historical slate | Select compatible historical games to make fictional weeks; enforce one game/team/player per round, consistent roster snapshots | Later |
| Procedural | Seeded statistical drive/play generation, unknown outcomes | Later |
| Scenario sandbox | Explicit manually authored event scripts, inject controlled events, test corrections and rare triggers | Early |
| Live NFL (not simulation) | External licensed live adapter using same event contract | Future production |

Historical sources: nflverse-data (historical play-by-play, roster and player stats), nflreadpy for import, nflreadr data dictionary. Begin with one complete 2024 regular-season week (suggestion), import an aligned schedule, rosters and game/stat reference totals; expand to complete season. Preserve raw immutable inputs, source URL, retrieval date, dataset checksum, schema and license/attribution metadata. Use Python/Parquet offline; normalized replay artifacts can be JSONL/Parquet in private object storage plus metadata in PostgreSQL. Validate per-game player/team totals against independent final box scores or reference stats; fail unsupported plays rather than silently awarding wrong points. Historical injury data and exact wall-clock times may be incomplete; use controlled scenarios, don't infer injuries from absence. Some data/license terms differ; verify source-specific usage before distributing. nflverse is not assumed to be production real-time data.

Timing: game clock is not wall clock; reliable historical timestamps if present, otherwise synthesize deterministic elapsed intervals from play order and game clock, account for stopped clock/halftime/OT. Stagger starts, allow independent completion. Compress timeouts/commercials; make a 45-minute slate the playtest default, configurable 10–15 min quick match, 30–60 min showdown, 2–3h multi-round and multi-day accelerated season. Pause/resume/start, speed (1x/2x/5x/10x/30x or target duration), step next event, advance virtual interval, fast-forward by processing all events (never skip scoring), inspect game queues and remaining counts. Persist release frontier, outbox and session lease/fencing token; resume after restart without duplicates. Reset/fork creates new universe/competition or explicitly wipes isolated development state; do not rewind a populated live league in place. Restrict controls to authorized commissioner; audit all admin actions. Do not show unreleased play details to managers.

Procedural model: choose play by game context; choose participants by carries/targets/usage; sample outcomes from calibrated historical distributions conditioned on down, distance, field position and team/player attributes; update clock, score, possession, downs, penalties/turnovers, kicks, OT, game state; emit same deltas. Seed deterministically with versioned random generator/model and roster inputs; calibrate distributions against held-out season stats (not just averages). No need for 3D football or LLM simulation. Version model and fixtures. Avoid double-appearing players and impossible plays; label synthetic data clearly.

Commissioner console: create session/select dataset/universe, seed league/teams, invite managers, readiness, launch/pause/step/speed, game monitor, inject TD/INT/fumble/threshold/OT/injury/stat correction scenarios, inspect ledger & why card triggered, award test cards with audit, reset/fork, save/resume, close round, advance season. Support deterministic offline batch simulations with seeded bot strategies to test card point impact, win rate, usage, retention, snowballing; never present synthetic analytics as measured playtests. Same domain code as live processing, no alternate scoring implementation.

## 8. Game rules and progression

Full catalog is in `docs/CARD_CATALOG.md` (included in handoff). All quantities are proposed defaults, not tested. Preserve positive-only permanent upgrades and temporary negative sabotage. Start every player level 1. Level 2 unlock first ability, level 3 rank II, level 4 second ability, level 5 rank II. Two slots maximum; rank II increases reward or lowers threshold based on definition. Use separate upgrade currency (one simple earned resource, not store/gacha currencies) or explicit earned upgrade cards; decide exact acquisition before implementation. Suggested 2 upgrade points/round baseline for all active participants, 3 weekly cards/round, initial starter pack, max 7 available hand, max 3 plays per round including counters, one weekly boost and one sabotage per player, one strong/limited card play per round if supported. Unused consumables carry over; permanent bonus cap 5/player/round; effects expire at round end except upgrades scoped to season/ruleset. No permanent sabotage, no buying power, no full score erasure or forced benching. Rewards for participation rather than wins prevent snowballing. Balance under automated and human playtests. Upgrade transfer on trade/drop is open: recommend attach to roster asset with explicit transfer/reset policy; do not allow cloning or farming by waiver churn. Dynasty persistence is a mode option. Permanent upgrade rank costs and card draw distribution TBD. Challenges (Giant Slayer, Diamond in the Rough, Perfect Defense, Trust Your Gut, Card Shark, Homegrown Talent) are optional engagement/rewards; not required for first test.

Timing proposed: pregame and live future-only temporary effects; some cards require pregame activation (projection-based, high roller, etc.). Lock lineup and upgrade assignment before target kickoff (or next round); allow only explicitly live-playable cards afterward, until final. UI explains eligibility and duration. Card cap/trigger semantics, protection ordering, counter timing, correction recalculation and exact reward rules must be explicit and tested. Earlier prototype showed a simple locked-game row; this is not a final ban on all live card play. See catalog for MVP interpretation.

## 9. Visual identity: Stadium

See `design/README.md` for exact tokens, screen requirements, and reference filenames. Core art: contemporary sports editorial, realistic proportions simplified into clean vector-like shaded illustrations, team-specific colors, graphic shapes, cream borders, bold athletic headings. No graffiti for now (supersedes prior grunge work); no torn paper, splatter, gold rarity glows, heavy gaming HUD or dense reward promos. Quiet interface, expressive cards. Modern Apple Wallet-like physical motion, horizontal snap shelf on vertical phone, smooth transitions, restrained haptics. Same artwork in both day and night. Angular Material provides accessible standard controls; custom card/shelf/stack components supply the brand identity. Use native-feeling dialogs/bottom sheets, explicit focus and keyboard alternatives.

## 10. Automated athlete artwork and card composition

Required capability: given one authorized image of an athlete, generate consistent stylized art and compose reusable player cards programmatically. A separate Art Processing service is proposed, plus an Angular admin Art Studio. No manual design for every player. Use provider-agnostic `IArtworkStylizer` and `ICardRenderer`; image stylization can be external model/API or local pipeline (segmentation + posterization/quantization/vector-like shading); true vector paths are not required. Do not assume a simple filter alone gives reference-quality work. Prototype a batch of 10–20 players across varied photos/teams; compare visual consistency and fidelity before choosing vendor. Do not depend on ChatGPT image generation as a production API without verifying an available implementation and terms.

Pipeline: authorized upload/import → validate format/dimensions/size, remove metadata, hash → crop/segment subject (preserve helmet, anatomy, likeness, uniform) → stylize under versioned prompt/preset (flat shapes, clean edges, controlled palette, 3–5 shade bands, no added text/logos) → quality checks (cropping, artifacts, team/number correctness, identity drift) → manual approval/retry/edit in admin → store transparent PNG/WebP master + variants + provenance → publish approved artwork ID to Player Directory or Card Catalog. Render player card with template + art + team palette + jersey/name/position/edition; keep live scores/effects outside raster artwork. Power-up cards can use distinct conceptual illustrations (flaming football, chains, helmet/shield, cleats, dice) or generic football poses, never imply player-specific eligibility unless rules require it. Card templates versioned. Use CSS/SVG layout for live rendering; optional server raster export for thumbnails/sharing. Use the same component for shelf, roster thumbnails, profile and attached stack; no AI generation per card play.

Art Studio: single upload and batch job, choose source/player ID/preset, preview before/after, edit crop/background/palette, approve/reject/regenerate, job progress/retry, bulk missing player list, asset versions, preview light/dark cards and sizes. Cache by source hash + model/preset version + crop parameters; bounded queue/concurrency, rate limits, cost logging, idempotent job IDs, private storage and signed URLs. Store model/version/prompt preset, source license, approval status and timestamps. A failed job uses a neutral monogram/jersey fallback, not incorrect athlete art. Avoid storing secrets or passing untrusted URL fetches without allowlisting/SSRF protection. Confirm rights to athlete images, logos, likenesses, generated outputs and fonts; stylization does not automatically grant commercial rights. Use licensed or authorized sources in prototype and review before publication. Historical mockups are design references, not production-ready licensed assets.

## 11. Infrastructure, deployment and security

Local: Aspire AppHost or Compose launches required services, PostgreSQL with isolated DBs/roles, Kafka when message flow needed, optional Redis and storage; use health checks and migrations. Support `development` deterministic seed/fixture mode and `playtest` real persisted shared state. Use environment-specific secrets; no shared DB access, no public Kafka/Postgres/Redis. One public HTTPS BFF + static Angular app, internal networks, OIDC roles (manager, commissioner scoped to league, art admin, system). Validate invite expiration, membership, card targeting, group subscription, admin actions; use CSRF protection for cookie commands, secure SameSite cookies, CORS as needed, rate limits and no secrets in frontend. Separate admin auth and participant access. Sanitized file uploads and least privilege. No real money or wagering in MVP.

Scale independently: Competition workers by competition ID, football ingestion once per universe, fan-out relevant events, projections for hot reads, realtime backplane only when horizontally scaling. Persist all authoritative state in Postgres; Redis cache loss must not change results. Kafka retention sized for recovery; private object storage for long-term raw replay datasets; database backups/restore drills. Monitor per-service latency/errors, consumer lag, event-to-score latency, stale snapshots, outbox age, duplicate events, art failures, simulation drift, CPU/memory. Build and test CI with locked dependencies, container images, migration validation, contracts, seeded E2E. Deployment target/provider and budget open; prefer simple managed containers or a small VM for friends before Kubernetes.

### Developer workflow and deployment environments

Develop on the Windows PC, control coding sessions from the iPhone using supported Codex remote capabilities (or remote desktop fallback), and test the actual Angular application via a private Tailscale HTTPS URL. Keep Angular and BFF requests same-origin; proxy API and SignalR, allow only the intended preview hostname, preserve WebSocket upgrades, and disable service-worker caching for daily dev. Never expose Aspire dashboard or internal databases/brokers. Keep the PC awake for local previews. A stable, authenticated, externally reachable HTTPS playtest deployment has independent data, secrets and simulation sessions; do not let work-in-progress changes interrupt friends' leagues. Production is separate. Use GitHub CI, approved deployments and rollback. See `docs/DEVELOPMENT.md` for the setup, runbook and native packaging constraints.

## 12. Repository layout (proposed)
```text
stacked-fantasy/
  AGENTS.md
  STACKED_FANTASY_SPEC.md
  STACKED_FANTASY_JIRA_BACKLOG.md
  scripts/                    # Windows development and deployment helpers
  jira/                       # import CSV and instructions
  apps/
    gameplay/                 # Angular mobile-first app
    admin/                    # Angular commissioner and art studio
  libs/                       # shared Angular design-system, card-renderer, typed API client
  backend/
    AppHost/ ServiceDefaults/
    gateways/Stacked.UI.Gateway/ # routing, Consumer/Admin BFF, realtime
    services/
      League/ Roster/ PlayerDirectory/ GameData/ CardCatalog/
      Competition/ Simulation/ ArtProcessing/ LiveIngestion/ Notifications/
    contracts/                # versioned service-specific DTOs/events, not EF/domain entities
    tests/                    # integration, contracts, e2e
  tools/nfl-data-importer/
  data/fixtures/              # small legal test data only; large datasets external
  infrastructure/
  docs/architecture/ docs/decisions/ docs/gameplay/
  design/references/
```
Within complex services use Domain/Application/Infrastructure/API or Worker projects as warranted; simpler services can use vertical feature slices. Maintain service independence; share cross-cutting infrastructure sparingly. Repo structure is not a reason to create placeholder services with no functionality. Use strict TypeScript/C# nullable, analyzers, lint, dependency checks, and feature tests. ADRs record owner decisions.

## 13. Implementation milestones and acceptance gates

Jira milestones are the canonical release gates; individual ticket references and dependencies live in `STACKED_FANTASY_JIRA_BACKLOG.md`. These replace the earlier eight-step sequence without removing its scope. Do not treat estimates or example rules as final.

| Release | Outcome and acceptance gate |
|---|---|
| M0 — Walking skeleton | Clean clone, documented one-command start, real gateway-to-service call, Stadium Day/Night shell; private phone preview with same-origin requests and reload; CI and basic mobile checks. Remote pairing requires owner setup; Jira integration optional. |
| M1 — Football replay lab | One historical week imported and reconciled; concurrent games, persisted replay cursor, pause/resume and deterministic recovery; no cross-universe contamination. |
| M2 — Playable fantasy matchup | Two independently authenticated managers, real rosters and PPR scores via SignalR, reconnect and round results; Classic and Total Points architecture smoke tests; installable PWA without stale dev cache. |
| M3 — Stacked gameplay | Twelve MVP cards, atomic consumption, future-only effects, protection and positive progression; illustrated shelf, target selection and player stack; 360–430 CSS px portrait, accessible light/dark parity. |
| M4 — Friends alpha | Isolated stable HTTPS playtest, approved deployment/rollback, 4–8 friends, several accelerated rounds, scenario controls, balance notes and bugs. |
| M5 — Expanded platform | Art pipeline and review, drafts/trades/waivers, further formats, blind/random/procedural simulation, automated playtesting; platform adapters for native features. |
| M6 — Production readiness | Licensed live data, K/DST, security/scale, notifications, Capacitor build evaluation and internal distribution if approved; franchise discovery. |

Keep one or two ready tickets in progress; satisfy dependencies, run tests, review changes, update docs and report blockers before moving on. Jira references remain stable while actual issue keys are assigned at import. See `docs/JIRA_WORKFLOW.md` for the board, CI, agent prompt and definition of done.

Required tests: per-card positive/negative/edge cases; no future-event spoilers; event dedup/reordering/restart; activation at boundary; correction reverses caps/thresholds; lock/race; cross-league authorization; inventory consumed exactly once; same player in multiple allowed rosters; player history by universe; mode compatibility; deterministic replay; PPR expected ledger; accepted lineup and roster sagas; websocket disconnect/resync; mobile screenshot tests both themes; art job retry/cache; test budgets and load before scaling. Use synthetic test fixtures clearly labeled, not fictitious source data represented as actual NFL plays.

## 14. Open decisions and explicit limitations

- Exact card balance, draw/reward model, rank costs, trade/drop progression behavior, live activation timing and defensive counter windows are proposals needing playtest/owner confirmation.
- Full fantasy scoring for K/DST, unusual plays, stat corrections and projections needs data validation. Historical dataset has not yet been downloaded/imported or tested by this handoff.
- Auth provider, hosting, versions, costs, Kafka rollout and Redis need, native packaging, artwork provider, licensing and production NFL feed are not committed. No paid service assumptions.
- Initial service deployment grouping, roster/competition lock protocol and event sequencing/watermark ADR must be implemented deliberately. Kafka partitions alone don't solve inter-service races.
- All supplied images are static concept mockups, not functioning screens or official licensed production art. Some mockups repeat data, show inconsistent totals, labels, teams or card filters; written rules and authorized data win.
- Codex remote access, Tailscale, Jira project/import, GitHub CI, hosting and native builds have not been configured or verified on the owner’s machine. Exact URLs, ports, versions and provider plans are open.
- No code has been generated or deployed by this handoff. It is an implementation specification and reference pack.

## 15. External implementation references

- Historical data: https://github.com/nflverse/nflverse-data and https://github.com/nflverse (dataset-specific licensing); https://nflreadpy.nflverse.com/ ; https://nflreadr.nflverse.com/articles/dictionary_pbp.html
- Angular Material custom theming: https://github.com/angular/components/blob/main/guides/theming.md ; CDK: https://material.angular.dev/cdk/categories
- YARP: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/yarp/yarp-overview
- Kafka delivery design: https://kafka.apache.org/design/ (partition ordering and delivery semantics; external persistence still requires idempotency)
- Other proposed tool docs: https://aspire.dev/ ; https://learn.microsoft.com/aspnet/core/signalr/introduction ; https://www.postgresql.org/docs/ ; https://redis.io/docs/ ; https://opentelemetry.io/docs/ ; https://capacitorjs.com/docs

Verified during handoff: nflreadpy historical dataset access, Angular Material custom theme support, YARP on ASP.NET Core and Kafka delivery design. Remaining links are implementation starting points; confirm compatibility and licenses before pinning packages.
