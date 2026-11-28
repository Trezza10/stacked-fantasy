# Compact fantasy UI trial

Owner-selected presentation scope: make the Stadium skeleton easier to scan and add the missing player browsing flow. Original reference images and approved logos are unchanged. See ADR 0007 for boundaries.

## Try it

Use the private [phone preview](https://desktop-j3ig6cf.tail6b4280.ts.net/roster) while connected to Tailscale, or start the normal Aspire workflow in `docs/DEVELOPMENT.md`. This remains Angular web/PWA; no Expo or native build was added.

- Team: Starters/Bench, compact positional rows, projection column, player detail and attachment-count buttons.
- Matchup: opposing starters paired by roster slot, points/projections together, card counts and optional bench disclosure. Scores remain illustrative.
- Players: League preview source, search, position/sort filters, Available/All/Free agents/Waivers/Watchlist/Drafts. Filters scroll horizontally on narrow phones.
- Player detail: Overview/Game log/News/Cards. Game log and News explain that their feeds are not connected. Watchlist saves on this browser/device, independently per source.
- Add/Claim: optional drop, claim bid, save/cancel, draft ordering/removal. Drafts last only for the current app session and are never submitted. No roster/budget changes occur.
- Directory: existing persisted BFF identities with unknown fantasy ownership and unavailable statistics. Settings → Inspect player directory retains advanced date/universe controls. `/waivers` redirects to the Players waiver filter.
- League: compact scoreboard, small card trio, four-player lineup and standings links. Standings defaults to its table; top-three artwork is expandable.

## Density evidence

Chromium portrait emulation at 390 × 844 CSS pixels, scroll at top, both themes:

| Measure | Earlier skeleton | Compact trial |
|---|---:|---:|
| Header height | 105 px | 61 px |
| Bottom navigation height | 77 px | 61 px |
| Fully visible Team starters | 3 | 8 |
| Fully visible matchup rows | 1 | 7 paired rows |
| Fully visible available players | 0 | 7 |
| Fully visible League lineup rows | 0 | 4 |

Team/player rows are 66 px, paired matchup rows 69 px. The first available-player row starts at 274 px rather than the previous waiver layout's 768 px. Metrics exclude any row covered by fixed navigation. Safe-area padding can change physical-device results.

## Verification and limits

Production Angular build, ESLint and Prettier validation passed. All 36 browser tests passed across 360 × 800 and 430 × 932 viewports, covering Day/Night route accessibility/overflow, keyboard navigation, dialogs, persisted watchlists, add/claim draft ordering/cancellation with zero domain writes, real Directory BFF loading/retry and existing foundation/service-health checks. Additional 320/375 px checks show no page overflow in Team, Matchup or Players. Private HTTPS preview successfully loaded Directory data through the BFF.

Local screenshots/metrics are generated in ignored `.dev/compact-*.png` and `.dev/compact-metrics.json`; the existing foundation suite captures route screenshots for CI artifacts. Review the PR for final check results.

Physical iOS/Android review of this trial remains pending. Test five-tab reachability, horizontal filters, long names, the on-screen keyboard, draft editing, card details and Day/Night. Emulation does not verify native safe areas, real-device performance or screen-reader behavior. No deployment or store submission is part of this change.
