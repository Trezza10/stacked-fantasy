# Stacked Fantasy — incremental Jira backlog

13 epics / 86 implementation tickets. Revision 1.1. Source: Stacked_Fantasy_Complete_Spec.md and Stadium reference package. Proposed order, not committed estimates.

## Working agreement

Use the stable STK-Bxxx reference to find prerequisites; Jira assigns actual keys on import. Dependencies are listed in descriptions, not pre-created Blocks links. Work one ready ticket at a time; split if scope exceeds a small reviewable PR. Do not start all services or modes at once. M3 is the first complete Stacked slice; M4 is the friends-alpha release. User-approved architecture, Angular/Material, .NET, Stadium and no permanent sabotage remain mandatory. The full 77-card catalog is separate; the first 12 are the MVP. Native packaging is future/gated; no paid art or live data provider assumed. The earlier DX-001–DX-016 proposals are merged into existing STK-B references and eight new tickets; see docs/JIRA_WORKFLOW.md. M0 remote and Jira setup may require owner action; integration is optional.

## Definition of done

- Acceptance criteria demonstrated; tests appropriate to the change pass.
- Service-owned data, authorization, versioned rules, and mode independence preserved.
- Update affected contracts, migrations, runbook and relevant documentation.
- Document remaining risks and deviations; no speculative implementation of later tickets.

## Epics

- **Developer Experience & Automation** — Private phone preview, scripts, PWA, mobile tests, Jira/CI workflow and native test delivery.

- **Platform Foundation** — Reproducible distributed development, contracts, data ownership and observability.
- **Stadium Design System** — Portrait Angular Material experience, consistent light/dark tokens and reusable components.
- **Identity & Leagues** — Secure accounts, invitations and versioned mode configuration.
- **Football Data** — Authorized datasets, athlete identity, normalized football events and statistics.
- **Simulation Engine** — Independent football universes, scheduling and replay/synthetic sources.
- **Roster Management** — Roster assets, lineups, acquisition and transactions.
- **Competition Engine** — Authoritative scoring, formats, outcomes and event ordering.
- **Card System** — Versioned inventory, temporary effects and positive permanent progression.
- **Live Experience** — BFF screen contracts, real-time delivery and fantasy screens.
- **Art Studio** — Reusable vector-like athlete artwork and card composition.
- **League Experiences** — New formats and compatible rule compositions without core rewrites.
- **Quality & Deployment** — Playtests, security, operational readiness and release gates.

## M0 — Walking skeleton (11 tickets)

### STK-B001 — Audit repository and record architecture decisions
Epic: Platform Foundation | Depends on: None

Inspect existing implementation, dependencies and reusable assets; document boundaries, combined gateway/BFF, Angular web/PWA and proposed Capacitor path before scaffolding.

Acceptance criteria:
- [ ] Inventory identifies reusable code and gaps
- [ ] ADRs specify service ownership, gateway vs BFF responsibilities, Angular/.NET and mode independence
- [ ] No existing functionality removed without approval


### STK-B002 — Create distributed development workspace
Epic: Platform Foundation | Depends on: STK-B001

Set up monorepo, pinned supported toolchains, Angular workspace, ASP.NET Core BFF and initial independently runnable service with Aspire or Compose.

Acceptance criteria:
- [ ] Clean clone starts documented environment
- [ ] health checks and service discovery work
- [ ] no React Native dependencies

### STK-B003 — Provision service-owned PostgreSQL stores
Epic: Platform Foundation | Depends on: STK-B002

Create separate logical databases and credentials for initial services; add migration workflow and seed strategy.

Acceptance criteria:
- [ ] Each service migrates its own store
- [ ] credentials cannot access other service stores
- [ ] local reset is documented and repeatable

### STK-B004 — Establish CI and contract test conventions
Epic: Platform Foundation | Depends on: STK-B002

Add GitHub Actions (or existing equivalent) build, lint, unit and integration tests with generated OpenAPI client; document feature branch and PR workflow.

Acceptance criteria:
- [ ] CI fails on broken build or contract
- [ ] Frontend client generation is reproducible
- [ ] No shared domain-model library required; no automatic production deployment


### STK-B005 — Implement Stadium theme tokens
Epic: Stadium Design System | Depends on: STK-B002

Define Material custom themes, SCSS tokens, Inter/Barlow-style typography, semantic colors and system/user theme preference.

Acceptance criteria:
- [ ] Day and Night palettes match design spec
- [ ] theme persists on reload
- [ ] contrast checks pass for primary text and controls

### STK-B006 — Build portrait navigation and application shell
Epic: Stadium Design System | Depends on: STK-B005

Build responsive league/roster/matchup/cards tabs with route placeholders and safe-area handling.

Acceptance criteria:
- [ ] 360–430 CSS px has no horizontal page overflow
- [ ] navigation supports keyboard and touch
- [ ] theme applies to all routes

### STK-B007 — Implement combined API Gateway and first BFF vertical slice
Epic: Platform Foundation | Depends on: STK-B003, STK-B004, STK-B006

One ASP.NET Core deployment with separate YARP routing/policy and Consumer/Admin BFF feature modules. Expose screen-oriented demo endpoint aggregating initial service data with typed Angular client.

Acceptance criteria:
- [ ] Angular displays actual service response; compose multiple sources when available
- [ ] Explicit proxy routes only; authentication/authorization policy and downstream failure handling verified
- [ ] BFF does not access domain DB or execute gameplay; admin routes protected


### STK-B079 — Implement one-command startup and safe development scripts
Epic: Developer Experience & Automation | Depends on: STK-B002, STK-B003

Create dev-start/stop/status/reset/test scripts with documented health, controlled backend restart and Angular reload; add seed/replay helpers as their services become available.

Acceptance criteria:
- [ ] Clean clone starts required slice with one command
- [ ] Stop/restart preserves data; reset requires dev-only confirmation
- [ ] Scripts return actionable errors and do not provision unused infrastructure


### STK-B080 — Enable private phone preview and same-origin proxy
Epic: Developer Experience & Automation | Depends on: STK-B007, STK-B079

Document Codex remote pairing/fallback and configure Angular API/SignalR proxy, exact preview host and private Tailscale HTTPS.

Acceptance criteria:
- [ ] Authorized iPhone on cellular reaches preview and real API; if owner setup unavailable mark pending
- [ ] No public internal service exposure; no global hostname bypass
- [ ] Proxy supports WebSockets; frontend reload works and dev service worker is disabled


### STK-B081 — Establish mobile Playwright smoke and screenshot harness
Epic: Developer Experience & Automation | Depends on: STK-B004, STK-B006

Add portrait viewport tests for shell, routing, Day/Night theme, accessibility and screenshots; extend in gameplay stories.

Acceptance criteria:
- [ ] 360–430 CSS px smoke tests pass with no page overflow
- [ ] Both themes captured as CI artifacts
- [ ] Physical-device test limits documented; harness supports independent contexts


### STK-B084 — Establish Jira and coding-agent ticket workflow
Epic: Developer Experience & Automation | Depends on: STK-B001

Document Kanban statuses, stable backlog references, PR linking and optional Atlassian integration; import only when owner approves.

Acceptance criteria:
- [ ] Tickets map to actual keys when imported; dependency links checked
- [ ] AGENTS.md requires one scoped ready ticket, test evidence and review
- [ ] No duplicate import or automated status transitions without approval


## M1 — Football replay lab (9 tickets)

### STK-B008 — Define player and football identity contracts
Epic: Football Data | Depends on: STK-B001, STK-B003

Model stable player IDs, external mappings, effective-dated team/position and football universe identifiers.

Acceptance criteria:
- [ ] Same athlete resolves across supported source records
- [ ] historical roster membership is effective-dated
- [ ] unknown mappings are reported

### STK-B009 — Import one historical NFL week
Epic: Football Data | Depends on: STK-B008

Use nflverse offline importer and persist immutable source manifest, checksums, attribution and roster snapshots.

Acceptance criteria:
- [ ] One full selected week imports repeatably
- [ ] source and dataset versions recorded
- [ ] invalid or unmapped records quarantined

### STK-B010 — Normalize play events and statistical deltas
Epic: Football Data | Depends on: STK-B009

Map play-by-play to versioned football contracts including clocks, stat changes, game state and corrections.

Acceptance criteria:
- [ ] Pass completion credits passer and receiver correctly
- [ ] non-play/penalty records do not award invalid stats
- [ ] fixtures cover duplicate and correction identities

### STK-B011 — Introduce durable Kafka and outbox/inbox
Epic: Platform Foundation | Depends on: STK-B003, STK-B004, STK-B010

Use one dev broker; define partition keys and transactional outbox, consumer dedup and retry/DLQ conventions.

Acceptance criteria:
- [ ] Committed events survive service restart
- [ ] duplicate delivery has no repeated state change
- [ ] malformed message is inspectable without losing valid events

### STK-B012 — Persist game event ledger and football read models
Epic: Football Data | Depends on: STK-B010, STK-B011

Game Data owns normalized event acceptance, per-game ordering and stats projections scoped to universe.

Acceptance criteria:
- [ ] Repeated play IDs do not double count
- [ ] corrections update projections
- [ ] distinct universes with same historical game remain isolated

### STK-B013 — Create replay session and virtual clock
Epic: Simulation Engine | Depends on: STK-B009, STK-B012

Implement persisted session, source manifest, virtual clock, speed, state, cursor and scheduler lease.

Acceptance criteria:
- [ ] Start/pause/resume controls work
- [ ] restart resumes safely without duplicate release
- [ ] no fantasy data dependencies

### STK-B014 — Schedule concurrent historical games
Epic: Simulation Engine | Depends on: STK-B013

Merge per-game event queues using stable order and documented elapsed-time approximation; publish only due events.

Acceptance criteria:
- [ ] Multiple games progress independently
- [ ] deterministic ordering on repeated replay
- [ ] future event payloads not exposed to managers

### STK-B015 — Build commissioner replay monitor
Epic: Simulation Engine | Depends on: STK-B006, STK-B014

Protected admin view for session creation, start/pause/resume, speed and game progress; use real API.

Acceptance criteria:
- [ ] Controls affect server clock
- [ ] monitor shows per-game state and errors
- [ ] unauthorized callers denied

### STK-B016 — Verify replay stats against historical references
Epic: Football Data | Depends on: STK-B012, STK-B014

Compare complete supported offensive player totals to independent historical box-score/reference data; log exclusions.

Acceptance criteria:
- [ ] Automated representative and week-level checks pass or explicitly report unsupported stats
- [ ] no silent mismatches
- [ ] replay input hash reproducible


## M2 — Playable fantasy matchup (15 tickets)

### STK-B017 — Implement secure prototype identity
Epic: Identity & Leagues | Depends on: STK-B002, STK-B003

Choose OIDC or secure prototype identities with BFF session, role claims and logout.

Acceptance criteria:
- [ ] Two users get independent sessions
- [ ] protected endpoints reject anonymous requests
- [ ] user identity cannot be supplied by client as authority

### STK-B018 — Create and join private leagues
Epic: Identity & Leagues | Depends on: STK-B017

League service owns membership, commissioner role and expiring/revocable invite code; expose join/create UI.

Acceptance criteria:
- [ ] Second manager joins with valid code
- [ ] unauthorized league access fails
- [ ] invite reuse and member duplication rules tested

### STK-B019 — Implement immutable mode definitions and universe binding
Epic: Identity & Leagues | Depends on: STK-B018, STK-B008

Separate format, capabilities, rules and source instance; validate and pin versioned definitions.

Acceptance criteria:
- [ ] Stacked and Classic share football universe contract
- [ ] incompatible capabilities rejected
- [ ] existing league version unaffected by catalog changes

### STK-B020 — Seed fantasy teams and roster assets
Epic: Roster Management | Depends on: STK-B018, STK-B008, STK-B019

Roster owns teams and assets; use fixture allocation for first playtest with exclusive policy only where required.

Acceptance criteria:
- [ ] 2–8 teams seeded reproducibly
- [ ] same athlete may appear in other leagues
- [ ] nonexclusive ownership not blocked by global constraint

### STK-B021 — Submit lineups and establish lock protocol
Epic: Roster Management | Depends on: STK-B020, STK-B012

Implement position eligibility, accepted lineup snapshots, explicit kickoff locks and command ordering with Competition.

Acceptance criteria:
- [ ] Illegal lineup rejected
- [ ] simultaneous kickoff/lineup race tested
- [ ] competition sees accepted immutable snapshot

### STK-B022 — Create competition participants, rounds and contests
Epic: Competition Engine | Depends on: STK-B019, STK-B020

Model competition/round/entry/optional contest; implement head-to-head planning and lifecycle.

Acceptance criteria:
- [ ] Round generates pairings for supported even team count
- [ ] round has explicit state transitions
- [ ] core scoring schema requires no opponent ID

### STK-B023 — Implement base PPR scoring and contribution ledger
Epic: Competition Engine | Depends on: STK-B012, STK-B021, STK-B022

Use typed scoring policy and decimal arithmetic for offensive stats; persist event-level contributions.

Acceptance criteria:
- [ ] Expected fixture scores match hand-calculated reference
- [ ] negative plays and duplicates correct
- [ ] only eligible accepted starters count

### STK-B024 — Order football events and competitive commands
Epic: Competition Engine | Depends on: STK-B011, STK-B021, STK-B023

Define and implement per-competition sequencing/watermark, idempotency keys, outbox and restart/retry handling.

Acceptance criteria:
- [ ] Card/lineup timing policy cannot be bypassed by delayed delivery
- [ ] duplicate command/event cannot affect score twice
- [ ] deterministic restart test passes

### STK-B025 — Deliver authoritative scores through SignalR
Epic: Live Experience | Depends on: STK-B007, STK-B017, STK-B023, STK-B024

Gateway realtime module exposes authorized snapshot and revisioned updates; client reconnect retrieves snapshot and missing changes via same-origin proxy.

Acceptance criteria:
- [ ] Two sessions receive same totals
- [ ] Reconnect recovers after missed event; proxy supports websocket traffic
- [ ] Cross-league subscription denied


### STK-B026 — Implement League home and roster screens
Epic: Live Experience | Depends on: STK-B006, STK-B018, STK-B020, STK-B021, STK-B025

Compose BFF screen models for league home and roster; connect lineup actions to actual service APIs.

Acceptance criteria:
- [ ] Actual team/lineup and score values shown
- [ ] valid edit persists and lock reason shown
- [ ] empty/loading/error states usable in both themes

### STK-B027 — Implement live matchup screen
Epic: Live Experience | Depends on: STK-B025, STK-B026

Show matchup participants, base points, score breakdown, projections only where supported and per-player status.

Acceptance criteria:
- [ ] Both phones show same authoritative score and revision
- [ ] final status distinguishable
- [ ] no client-side competitive scoring

### STK-B028 — Resolve round and calculate standings
Epic: Competition Engine | Depends on: STK-B022, STK-B023, STK-B024

Implement head-to-head outcome, tie policy, round completion and cumulative standings projection.

Acceptance criteria:
- [ ] Finalization is idempotent
- [ ] tie policy explicit
- [ ] standings derive from authoritative outcomes

### STK-B029 — Prove Classic and Total Points architecture
Epic: League Experiences | Depends on: STK-B019, STK-B022, STK-B023, STK-B028

Implement minimal no-card Classic and unpaired total-points strategies as architecture smoke tests.

Acceptance criteria:
- [ ] Same replay and base scoring reused
- [ ] total-points mode has no mandatory matchup
- [ ] Classic does not require card inventory

### STK-B030 — Validate two-device fantasy vertical slice
Epic: Quality & Deployment | Depends on: STK-B015, STK-B016, STK-B027, STK-B028, STK-B029, STK-B081

Run two authenticated browser sessions with seeded rosters through one historical week; validate on separate physical phones if available.

Acceptance criteria:
- [ ] Same final totals on both devices
- [ ] Duplicate/restart/reconnect cases covered by repeatable Playwright tests
- [ ] No fake scores or future spoilers; unavailable physical-device tests marked pending


### STK-B082 — Add installable Angular PWA and update behavior
Epic: Developer Experience & Automation | Depends on: STK-B080, STK-B006

Add manifest, icons, standalone/safe-area layout and built-environment update policy; retain normal browser access.

Acceptance criteria:
- [ ] Safari home-screen and Android install behavior tested or marked pending
- [ ] No service worker caching in daily development; authenticated API responses not cached
- [ ] Offline state and update prompt do not imply successful gameplay commands


## M3 — Stacked gameplay (14 tickets)

### STK-B031 — Define versioned card catalog and seed manifest
Epic: Card System | Depends on: STK-B019, STK-B023

Create typed definition schemas, target/timing/duration/effect versions; seed catalog entries for the 12 MVP cards from spec.

Acceptance criteria:
- [ ] All 12 definitions validate
- [ ] unknown handler or permanent negative definition rejected
- [ ] definition versions immutable

### STK-B032 — Implement scoped card inventory and grants
Epic: Card System | Depends on: STK-B031, STK-B022

Competition owns inventory, grant audit and version-pinned instances; seed equal prototype grants.

Acceptance criteria:
- [ ] Managers only see own hand
- [ ] duplicate grant idempotent
- [ ] hand and play limits configurable and tested

### STK-B033 — Implement eligibility and atomic play command
Epic: Card System | Depends on: STK-B024, STK-B031, STK-B032

Evaluate ownership, allowed relationships, slot, timing and rules; atomically consume card/create effect/outbox; expose eligible targets.

Acceptance criteria:
- [ ] Invalid target consumes nothing
- [ ] concurrent double-play succeeds at most once
- [ ] in-flight play ordering follows published cutoff policy

### STK-B034 — Implement Hot Hand and Lockdown
Epic: Card System | Depends on: STK-B033, STK-B023

Percentage effects apply only to eligible future positive base contributions with additive caps; negative base unaffected.

Acceptance criteria:
- [ ] Hot Hand +25% max +6 and Lockdown −25% max −5 in proposed MVP rules
- [ ] preactivation points unchanged
- [ ] cap and negative-event tests pass

### STK-B035 — Implement event-based boost and sabotage handlers
Epic: Card System | Depends on: STK-B034

Support Red Zone Reaper, Target Boost, Ground Game and Butterfingers with versioned stat-specific processors.

Acceptance criteria:
- [ ] Per-event effects and caps match catalog
- [ ] fumble-lost only penalized when eligible
- [ ] repeat event produces no extra effect

### STK-B036 — Implement Shield and Recovery
Epic: Card System | Depends on: STK-B033, STK-B034

Shield preemptively blocks one eligible sabotage; Recovery stops future losses from active sabotage.

Acceptance criteria:
- [ ] Blocked sabotage and consumption policy tested
- [ ] recovery never retroactively erases points
- [ ] no permanent negative effect persists

### STK-B037 — Implement permanent positive player upgrades
Epic: Card System | Depends on: STK-B033, STK-B035

Attach Workhorse, TD Specialist and Route Technician to roster assets; configurable ability slots and assignment timing.

Acceptance criteria:
- [ ] Threshold bonus once per round
- [ ] upgrades survive round transition
- [ ] permanent sabotage rejected
- [ ] transfer/reset policy explicit

### STK-B038 — Implement High Roller and round-end expiry
Epic: Card System | Depends on: STK-B033, STK-B037, STK-B028

Implement pregame round-total wildcard, configured wager conditions, temporary expiry and grant lifecycle.

Acceptance criteria:
- [ ] High Roller resolves once using pinned rule
- [ ] expired weekly effects disappear next round
- [ ] permanent positive upgrades remain

### STK-B039 — Rebuild contributions for stat corrections
Epic: Competition Engine | Depends on: STK-B024, STK-B034, STK-B035, STK-B036, STK-B037, STK-B038

Apply correction revisions to base and effect ledger, recompute caps and threshold usage deterministically.

Acceptance criteria:
- [ ] Removing a TD reverses applicable base/bonus
- [ ] corrected cap frees available amount
- [ ] historical activation ordering preserved

### STK-B040 — Build reusable illustrated card components
Epic: Stadium Design System | Depends on: STK-B005, STK-B031

Use consistent vector-like static fixture artwork, 5:7-ish aspect ratio, category tokens, clean typography and accessible thumbnail.

Acceptance criteria:
- [ ] Cards render at shelf/thumbnail sizes
- [ ] same artwork in both themes
- [ ] labels and effect information legible without color alone

### STK-B041 — Implement real card shelf and filters
Epic: Live Experience | Depends on: STK-B040, STK-B032, STK-B026

Portrait snap carousel with neighboring card peeks, Available/Active/History and category filters via BFF.

Acceptance criteria:
- [ ] Swipe and keyboard navigation work
- [ ] selected card details accurate
- [ ] inventory updates after server actions

### STK-B042 — Implement target selection and confirm flow
Epic: Live Experience | Depends on: STK-B041, STK-B033

Tap card to open Material bottom sheet with eligible players/reasons; choose, preview and confirm play.

Acceptance criteria:
- [ ] Self vs rival targets supplied by server
- [ ] invalid/stale targets handled
- [ ] confirmation invokes idempotent command and refreshes state

### STK-B043 — Implement player stack and reverse card flow
Epic: Live Experience | Depends on: STK-B042, STK-B037, STK-B025

Player profile shows base artwork and attached upgrade/weekly effect layers, score breakdown and compatible Apply Card route.

Acceptance criteria:
- [ ] Active and permanent effects distinguishable
- [ ] reverse flow uses same target rules
- [ ] expiry and live scoring update visual stack

### STK-B044 — Validate complete Stacked gameplay slice
Epic: Quality & Deployment | Depends on: STK-B039, STK-B043, STK-B030, STK-B081

Run representative two-manager games with all 12 MVP cards and race/correction cases, capture mobile Day/Night evidence.

Acceptance criteria:
- [ ] Each MVP card has positive/negative/boundary tests
- [ ] No permanent sabotage
- [ ] Both clients converge on inventory and scores; real-phone gestures verified or explicitly pending


## M4 — Friends alpha (6 tickets)

### STK-B045 — Implement multi-round accelerated replay
Epic: Simulation Engine | Depends on: STK-B014, STK-B028, STK-B038

Run historical rounds sequentially with readiness, round transitions and adjustable schedule; preserve progression.

Acceptance criteria:
- [ ] At least three rounds complete
- [ ] weekly effects expire while upgrades persist
- [ ] pause/restart safe

### STK-B046 — Implement standings and league activity views
Epic: Live Experience | Depends on: STK-B028, STK-B043

BFF aggregates real rankings, score/card activity and event timestamps; use Stadium reference screens.

Acceptance criteria:
- [ ] Standings consistent with final results
- [ ] activity visible only to authorized users
- [ ] no spoilers or private inventory leaked

### STK-B047 — Implement scenario sandbox event injection
Epic: Simulation Engine | Depends on: STK-B013, STK-B012, STK-B024

Protected sandbox universe emits validated synthetic TD, turnover, correction and injury/status fixtures via normalized contract.

Acceptance criteria:
- [ ] Cannot inject into live or historical official ledger
- [ ] synthetic events clearly labeled
- [ ] scorer consumes same contract

### STK-B048 — Deploy isolated stable HTTPS alpha environment
Epic: Quality & Deployment | Depends on: STK-B017, STK-B044, STK-B045

Deploy responsive Angular web/BFF/services, configure isolated DBs/topics/secrets, invitation access, backups and health; owner approves target.

Acceptance criteria:
- [ ] 4–8 invitees can join from external phones over HTTPS
- [ ] No public internal databases/brokers/dashboard or unauthorized admin routes
- [ ] Dev changes cannot affect alpha; restore and rollback procedure documented


### STK-B049 — Run friends alpha and record balance findings
Epic: Quality & Deployment | Depends on: STK-B046, STK-B047, STK-B048, STK-B083

Conduct multi-device, multi-round playtest; record bugs, card impact, session duration and feedback.

Acceptance criteria:
- [ ] At least one complete 4–8-manager session planned/executed with participants
- [ ] results and follow-up defects recorded
- [ ] if unavailable mark blocked, not passed


### STK-B083 — Automate approved playtest deployments and rollback
Epic: Developer Experience & Automation | Depends on: STK-B004, STK-B048

Use GitHub CI to build tagged artifacts and deploy approved versions to the isolated playtest target; document migration safety.

Acceptance criteria:
- [ ] Approval gates protect playtest and production
- [ ] Health check and visible build version verify deployment
- [ ] Rollback or recovery tested; no automatic deployment of feature branches


## M5 — Expanded fantasy platform (23 tickets)

### STK-B050 — Build image ingestion and asset storage
Epic: Art Studio | Depends on: STK-B008, STK-B003

Authorized source upload, validation, private raw storage, provenance and reusable rendition metadata.

Acceptance criteria:
- [ ] Unsupported files rejected
- [ ] consent/license status captured
- [ ] source hash prevents needless duplicate generation

### STK-B051 — Implement asynchronous stylization worker
Epic: Art Studio | Depends on: STK-B050, STK-B011

Provider adapter generates consistent vector-like athlete portraits with prompt/style version, retry/cache and cost limits.

Acceptance criteria:
- [ ] Job status persists through restart
- [ ] retries bounded and idempotent
- [ ] approved sample set reviewed for likeness/style, no paid provider assumed

### STK-B052 — Build Angular Art Studio review UI
Epic: Art Studio | Depends on: STK-B051, STK-B006, STK-B017

Upload, batch job progress, preview, approve/reject/regenerate and choose approved rendition.

Acceptance criteria:
- [ ] Only authorized reviewer publishes assets
- [ ] rejected outputs remain private
- [ ] audit history and fallback supported

### STK-B053 — Integrate programmatic card composition
Epic: Art Studio | Depends on: STK-B052, STK-B040, STK-B043

Compose player card using approved artwork, team palette, jersey, name, position and template version; no baked live scores.

Acceptance criteria:
- [ ] New player uses template without manual design
- [ ] fallback renders missing art
- [ ] renderer used across profile/roster/card contexts

### STK-B054 — Implement multiplayer snake draft
Epic: Roster Management | Depends on: STK-B020, STK-B021, STK-B025

Draft state, pick order, timer and idempotent picks; replace seeded teams when enabled.

Acceptance criteria:
- [ ] Concurrent picks cannot duplicate exclusive athlete
- [ ] reconnect restores draft
- [ ] draft completion creates valid roster assets

### STK-B055 — Implement waiver claims and processing
Epic: Roster Management | Depends on: STK-B021, STK-B028

Versioned waiver priority/FAAB policy selected by configuration; enforce lock and roster capacity.

Acceptance criteria:
- [ ] Conflicting claims resolve deterministically
- [ ] rejected claims do not alter roster
- [ ] audit recorded

### STK-B056 — Implement trades and progression transfer
Epic: Roster Management | Depends on: STK-B021, STK-B037

Define explicit upgrade transfer/drop policy ADR; atomic/saga roster transaction and competition synchronization.

Acceptance criteria:
- [ ] Trade rejected if lock/ownership invalid
- [ ] accepted trade cannot duplicate assets/upgrades
- [ ] compensation and retry tested

### STK-B057 — Implement draft, waiver and trade screens
Epic: Live Experience | Depends on: STK-B054, STK-B055, STK-B056, STK-B006

Stadium UI for pick selection, available players, claims and trade proposals using BFF.

Acceptance criteria:
- [ ] Actions reflect server validation
- [ ] loading/empty/locked states
- [ ] phone and dark-mode accessibility verified

### STK-B058 — Add blind historical replay
Epic: Simulation Engine | Depends on: STK-B014, STK-B015

Conceal original dates/IDs and final outcomes from normal users; use private future-event store.

Acceptance criteria:
- [ ] No future data in public API, websocket or asset URLs
- [ ] commissioner access audited
- [ ] limitation of recognizable games documented

### STK-B059 — Add randomized historical slate selection
Epic: Simulation Engine | Depends on: STK-B058, STK-B009

Select compatible historical games with seeded selection, effective rosters and consistent season context.

Acceptance criteria:
- [ ] No duplicated team/player in round
- [ ] incompatible slates rejected
- [ ] same seed and manifest reproduce slate

### STK-B060 — Build seeded procedural football generator
Epic: Simulation Engine | Depends on: STK-B012, STK-B013, STK-B016

Generate legal game-state transitions, play outcomes and stat deltas using historical distributions; begin offensive scope.

Acceptance criteria:
- [ ] Same seed yields same events
- [ ] game clocks/down/score valid
- [ ] statistical calibration report compares distributions, unsupported cases documented

### STK-B061 — Add automated manager and balance runner
Epic: Simulation Engine | Depends on: STK-B044, STK-B045, STK-B060

Execute deterministic batches of games with simple policies and export card impact, win rates and event logs.

Acceptance criteria:
- [ ] Reproducible run IDs and seeds
- [ ] reports distinguish simulated from human results
- [ ] runs isolated from active leagues

### STK-B062 — Implement Showdown session preset
Epic: League Experiences | Depends on: STK-B045, STK-B029

Short on-demand rounds with compatible acquisition and scoring policies; reuse replay engine.

Acceptance criteria:
- [ ] Single-session total-points or paired contest works
- [ ] no mandatory season schedule
- [ ] card expiry follows configured round

### STK-B063 — Implement Guillotine elimination format
Epic: League Experiences | Depends on: STK-B028, STK-B055, STK-B029

Rank participants, eliminate lowest according to tie policy and release roster through idempotent transaction.

Acceptance criteria:
- [ ] Eliminated team cannot continue
- [ ] roster release exactly once
- [ ] replay and scoring services unchanged

### STK-B064 — Implement Battle Royale and multi-rival targeting
Epic: League Experiences | Depends on: STK-B029, STK-B033

Shared-field rankings and eligible rival policy; UI shows leaderboard rather than fixed opponent.

Acceptance criteria:
- [ ] Any authorized rival target valid only by policy
- [ ] no direct-opponent assumption
- [ ] rankings resolve deterministic ties

### STK-B065 — Implement Dynasty and Keeper retention
Epic: League Experiences | Depends on: STK-B045, STK-B056

Multi-season rollover with retention and optional progression persistence policies.

Acceptance criteria:
- [ ] Chosen roster assets carry forward
- [ ] nonretained assets follow rules
- [ ] no unintended permanent negative modifiers

### STK-B066 — Implement Salary Cap acquisition policy
Epic: League Experiences | Depends on: STK-B020, STK-B054

Budget and salary rules, optional nonexclusive ownership and lineup validation.

Acceptance criteria:
- [ ] Budget overflow rejected atomically
- [ ] shared athlete permitted in configured mode
- [ ] exclusive mode still rejects duplicate assignment

### STK-B067 — Implement tournament bracket format
Epic: League Experiences | Depends on: STK-B028, STK-B029

Generate seeded bracket and advance winners across rounds; explicit bye/tie policies.

Acceptance criteria:
- [ ] No duplicate advancement
- [ ] bracket survives restart
- [ ] fantasy scoring pipeline unchanged

### STK-B068 — Implement cooperative competition format
Epic: League Experiences | Depends on: STK-B029, STK-B033

Shared objective/group score and teammate support targeting; disable incompatible hostile cards.

Acceptance criteria:
- [ ] Group totals derived from contributions
- [ ] no opponent required
- [ ] invalid sabotage blocked

### STK-B069 — Implement validated custom and Hardcore presets
Epic: League Experiences | Depends on: STK-B062, STK-B063, STK-B064, STK-B065, STK-B066, STK-B067, STK-B068

Expose supported combinations via typed policies and compatibility matrix; Hardcore uses config only.

Acceptance criteria:
- [ ] Invalid combinations rejected with reason
- [ ] active leagues stay pinned
- [ ] no arbitrary user code execution

### STK-B070 — Add capability-driven navigation and format screens
Epic: Live Experience | Depends on: STK-B062, STK-B063, STK-B064, STK-B067, STK-B068, STK-B069

Render approved matchup/leaderboard/bracket/shared-objective components based on gateway capabilities.

Acceptance criteria:
- [ ] Cards tab hidden when disabled
- [ ] correct format view displayed
- [ ] backend still enforces permissions

### STK-B071 — Expand non-MVP card catalog in small batches
Epic: Card System | Depends on: STK-B044, STK-B061

Select first post-MVP subset from 77 ideas; implement per-card tickets only after effect balance and data requirements agreed.

Acceptance criteria:
- [ ] Each selected card has exact target/timing/cap/version and tests
- [ ] no permanent sabotage
- [ ] remaining concepts stay deferred


### STK-B085 — Add browser/native platform adapters
Epic: Developer Experience & Automation | Depends on: STK-B043, STK-B082

Define Angular abstractions for haptics, notifications, deep links, storage and app lifecycle with web fallbacks; avoid native dependency in domain UI.

Acceptance criteria:
- [ ] Browser still runs without Capacitor
- [ ] Adapters have tests and explicit unsupported states
- [ ] No insecure token persistence introduced


## M6 — Production readiness (8 tickets)

### STK-B072 — Integrate licensed live NFL provider
Epic: Football Data | Depends on: STK-B016, STK-B012, STK-B001

Evaluate licensing, latency, supported stats and correction feed; adapter publishes normalized events into live universe.

Acceptance criteria:
- [ ] Rights and cost approved before activation
- [ ] replay and live contracts equivalent
- [ ] source health and correction tests pass

### STK-B073 — Extend kicker, defense and projection support
Epic: Football Data | Depends on: STK-B016, STK-B072

Validate K/DST and unusual play scoring against provider/reference; distinguish forecasts from actuals.

Acceptance criteria:
- [ ] Scoring rules tested for supported stats
- [ ] projections labeled and versioned
- [ ] unsupported data not fabricated

### STK-B074 — Scale messaging and realtime delivery
Epic: Platform Foundation | Depends on: STK-B025, STK-B048

Measure lag and event-to-score latency; add Redis cache/backplane only if justified; tune partitioning and recovery.

Acceptance criteria:
- [ ] Load test demonstrates agreed peak budget
- [ ] cache loss does not alter authoritative scores
- [ ] fanout authorization preserved

### STK-B075 — Harden production security and operations
Epic: Quality & Deployment | Depends on: STK-B048, STK-B072, STK-B074

Threat model, authorization, rate limiting, secret rotation, monitoring, backups and restore/load drills.

Acceptance criteria:
- [ ] No critical unresolved findings
- [ ] recovery drill recorded
- [ ] alerts cover lag/outbox/score latency and health

### STK-B076 — Evaluate Capacitor packaging and device polish
Epic: Stadium Design System | Depends on: STK-B043, STK-B048, STK-B085

Assess compatible Capacitor iOS/Android packaging, haptics, deep links and notifications using platform adapters; retain portrait web parity.

Acceptance criteria:
- [ ] Native builds or documented go/no-go with Mac/Xcode and signing prerequisites
- [ ] Gestures and safe areas work without overflow on tested devices
- [ ] Permissions, auth and store requirements reviewed


### STK-B077 — Implement notifications and preferences
Epic: Live Experience | Depends on: STK-B046, STK-B075

Event-driven activity/push delivery with user opt-in, privacy and dedup; provider decision explicit.

Acceptance criteria:
- [ ] Authorized recipients only
- [ ] repeated event sends at most once under defined policy
- [ ] preferences respected

### STK-B078 — Explore Franchise domain requirements
Epic: League Experiences | Depends on: STK-B065, STK-B066

Spike contracts, salaries and multi-season economics; propose service boundary only if independent ownership warranted.

Acceptance criteria:
- [ ] ADR and bounded-context map produced
- [ ] no speculative service deployed
- [ ] implementation broken into future tickets after approval

### STK-B086 — Prepare native internal test distribution
Epic: Developer Experience & Automation | Depends on: STK-B076, STK-B085

If native go decision approved, configure compatible Android and iOS builds, signing, TestFlight/internal distribution and smoke tests.

Acceptance criteria:
- [ ] Android and iOS test builds verified where credentials/toolchain available
- [ ] Mac/Xcode, developer accounts and signing blockers documented
- [ ] No store submission or public release without owner approval


## Jira import notes

Use Jira Cloud administrator External system import → CSV, select the destination project, map Work item ID, Work type, Parent, Summary, Description, Labels and Priority. The CSV uses numeric temporary IDs, with parents preceding children. Map Epic/Story/Task and High/Medium to project-specific values; leave optional fields unmapped if unavailable. Verify parent relationships in a test project before importing the complete list. No Jira keys, assignees, dates, sprints or story points are preassigned. Import only once into a new project; repeated imports may duplicate issues. If v1 was already imported, use the delta CSV in jira/ (new epic + eight tasks) and update existing changed issues by their actual Jira keys. Verify parent mapping in a test project. Dependencies are in text and can be converted to Blocks links after actual Jira keys are assigned.

Official reference: https://support.atlassian.com/jira-cloud-administration/docs/import-data-from-a-csv-file/