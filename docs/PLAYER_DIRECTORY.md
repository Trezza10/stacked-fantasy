# Player Directory — B008

Run `./scripts/dev-start.ps1`. Aspire migrates and starts Player Directory on loopback port 5102, then the existing gateway (5100) and Angular (4200). PostgreSQL data persists in the existing local cluster, with a separate `stacked_players` database/role. `dev-stop.ps1` preserves both service databases. The existing `dev-reset.ps1` resets League only; it does not erase Directory data.

Open Settings → Inspect player directory (`/developer/players`) for date/universe inspection, or use the existing private [phone directory](https://desktop-j3ig6cf.tail6b4280.ts.net/players?source=directory) deep link while connected to Tailscale. The normal Players tab opens the league presentation fixture without a technical source switch. Directory names are fictional development fixtures served from PostgreSQL through the BFF, not an NFL dataset; see `docs/COMPACT_UI_PREVIEW.md`.

## Contracts

- `GET /api/ui/players?universeId={uuid}&asOf=YYYY-MM-DD`: gateway v1 screen contract, available universes plus a selected snapshot. An omitted universe selects the lowest published UUID; an omitted date uses today's UTC date. Empty catalogs return an empty screen. Responses are `no-store`.
- Internal `GET /api/v1/universes`: published directory references, not replay sessions.
- Internal `GET /api/v1/universes/{uuid}/players?asOf=YYYY-MM-DD`: stable canonical IDs and memberships at that date; unknown universe returns 404.
- Internal `GET /api/v1/identities/resolve?provider=...&externalId=...`: two provider identities can resolve to the same canonical ID. Unknown mappings return 404 with `unknown_player_mapping`, without silently creating an athlete.

IDs and source records use separate fields. Effective intervals are `[from, until)` and scoped to universe. No endpoint owns fantasy roster membership, availability, effects, projections or scores. See ADR 0006 for boundaries and constraints.

## Acceptance evidence

`scripts/player-directory-test.ps1` exercises real service/BFF calls and PostgreSQL: cross-source identity convergence, explicit unmapped IDs, transfer-date boundary, independent universes, unknown universe, internal-route restrictions, actual cross-database denial, overlapping-history rejection and repeated migration/seed stability. `scripts/backend-smoke.mjs` verifies unavailable/malformed/incompatible downstream responses and invalid query values. Both run in CI.

The browser suite includes the directory routes in Day/Night accessibility and screenshot checks at 360/430px. Directory E2E tests follow the Settings inspection link, load real BFF responses, change dates/universe, search and recover from a failed request in the Players hub. Existing multiplayer, authentication and replay acceptance gates remain outstanding; there is no claim of completed M1 or M2. Physical phone review of this new page remains an owner check.
