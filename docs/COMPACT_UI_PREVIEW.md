# Compact fantasy UI trial

Owner-selected presentation scope: make the Stadium skeleton easier to scan and add the missing player browsing flow. Original reference images and approved logos are unchanged. See ADR 0007 for boundaries.

## Try it

Use the private [phone preview](https://desktop-j3ig6cf.tail6b4280.ts.net/roster) while connected to Tailscale, or start the normal Aspire workflow in `docs/DEVELOPMENT.md`. This remains Angular web/PWA; no Expo or native build was added.

- Team: Starters/Bench, compact positional rows, fixed Cards/Proj. columns, player detail and attachment-count buttons. Add players sits beside the lineup tabs instead of below the entire roster.
- Matchup: opposing starters paired by roster slot, points/projections together, card counts and optional bench disclosure. Scores remain illustrative.
- Players: search followed by Available/Watchlist/Drafts. Availability (Available/All/Free agents/Waivers), position and sort use separate controls. The normal product flow opens the isolated league fixture directly; no technical source selector is shown.
- Player detail: Overview/Game log/News/Cards. Game log and News explain that their feeds are not connected. Watchlist saves on this browser/device, independently per source.
- Add/Claim: optional drop, claim bid, save/cancel, draft ordering/removal. Drafts last only for the current app session and are never submitted. No roster/budget changes occur.
- Directory: Settings → Inspect player directory retains persisted BFF identities and advanced date/universe controls. The existing `/players?source=directory` link remains supported with unknown fantasy ownership/statistics; it is not mixed into the league fixture. `/waivers` redirects to the Players waiver filter.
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

After the owner-requested typography/navigation refinement, Team rows are 64 px, available-player rows 66 px and paired matchup rows 65 px. The first available-player row starts at 257 px rather than the previous waiver layout's 768 px. Metrics exclude any row covered by fixed navigation. Safe-area padding can change physical-device results.

## Typography and navigation refinement

Owner feedback identified Team, Matchup, player navigation and fonts as feeling inconsistent. Ordinary section headings, controls and statistics now use Inter; Barlow remains in card artwork and explicit card/display treatments. Native form controls inherit the application font. Team uses flat lineup tabs and a fixed column grid. Matchup uses a neutral scoreboard, mirrored text/score columns and no tiny placeholder portraits. Players has three visible destinations instead of a horizontally clipped six-option bar; availability is a filter rather than a competing destination. The underlying sample data, services and game rules are unchanged.

These are design judgments informed by the task-oriented flows in [ESPN lineup guidance](https://support.espn.com/hc/en-us/articles/4669630454036-Setting-Your-Lineup) and [Sleeper matchup/points guidance](https://support.sleeper.com/en/articles/4126744-how-can-i-see-my-player-s-points-breakdown), not a claim to reproduce either app's current styling. Live statistics and roster editing remain service work.

## Verification and limits

Production Angular build, ESLint and Prettier validation passed. All 36 browser tests passed across 360 × 800 and 430 × 932 viewports, covering Day/Night route accessibility/overflow, keyboard navigation, dialogs, persisted watchlists, add/claim draft ordering/cancellation with zero domain writes, real Directory BFF loading/retry and existing foundation/service-health checks. Additional 320/375 px checks show no page overflow in Team, Matchup or Players. Private HTTPS preview successfully loaded Directory data through the BFF.

Local screenshots/metrics are generated in ignored `.dev/compact-*.png` and `.dev/compact-metrics.json`; the existing foundation suite captures route screenshots for CI artifacts. Review the PR for final check results.

Physical iOS/Android review of this trial remains pending. Test five-tab reachability, horizontal filters, long names, the on-screen keyboard, draft editing, card details and Day/Night. Emulation does not verify native safe areas, real-device performance or screen-reader behavior. No deployment or store submission is part of this change.
