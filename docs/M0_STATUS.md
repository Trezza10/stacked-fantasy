# M0 — walking skeleton acceptance

The owner requested finishing the remaining M0 tickets as one batch on November 28, 2026. This authorizes the foundation batch instead of requiring a separate prompt for each ticket. Work stops at the M0 boundary; no M1 implementation or deployment is included.

| Reference | Implementation/evidence |
| --- | --- |
| B001 | Original handoff preserved; current service ownership, frontend choice, gateway boundary, mode independence and deviations recorded in ADRs 0001–0004. |
| B002 | Aspire starts League, Gateway and Angular with health ordering, migration dependency and named service discovery. Toolchain/package versions are pinned. Clean-checkout verification recorded below when completed. |
| B003 | Restricted League PostgreSQL store, EF migrations, idempotent seed, isolation/persistence/reset/outage tests passed. Gateway has no database. |
| B004 | Generated OpenAPI/client types, drift rejection, TypeScript/template lint, formatting, gateway integration checks and GitHub CI workflow. Remote run/result recorded below when completed. |
| B005 | Stadium semantic Day/Night tokens, self-hosted Inter and Barlow Condensed with OFL licenses, persisted preference; mobile WCAG scans cover both themes. |
| B006 | Four portrait gameplay tabs, safe areas, keyboard navigation, explicit placeholders; diagnostics/theme remain in Settings. |
| B007 | Separate gateway auth/routing/BFF/realtime modules; typed real service response; explicit admin-only YARP route; downstream errors, 401/403, signatures and production fail-closed tests. No domain database or competitive logic in gateway. |
| B079 | Automatic first-run dependency setup, one-command Aspire startup, owned process shutdown, preserved database, confirmed development-only reset and CI scripts. Backend edits use controlled stop/build/restart. |
| B080 | Private exact-host Tailscale preview, same-origin API/WebSocket proxy, no dev service worker. Owner reported cellular preview, connection check, live reload and Codex pairing all verified on November 28. Automated transport probe supplements that owner report. |
| B081 | Two phone widths (360/430), Day/Night screenshots for all shell routes, accessibility, keyboard, isolated contexts, error recovery, real API and WebSocket tests. Evidence is uploaded by CI. |
| B084 | Backlog IDs and Kanban/PR conventions documented. Live Jira import is optional and has not been performed; actual issue keys are not invented. |

Original mockups remain in `design/references`. This milestone supplies the shell/design tokens, not complete League Home, cards, roster or matchup functionality. No fake NFL statistics or scores are introduced.

Manual reports are attributed to the owner, not presented as agent-run physical-device tests. Additional real-device regression tests are appropriate as gameplay, touch gestures and native functionality arrive. No claim is made of completed authentication for real leagues or production readiness.

The next milestone is M1 — Football Replay Lab, beginning with B008 after owner review.

## Final verification and review

- Local foundation run: build, contract drift, ESLint, formatting, gateway authorization/composition, database checks and all 16 browser tests passed. Both Stadium themes and all shell routes have screenshots and WCAG evidence.
- Fresh checkout: cloned the public feature branch into a separate directory, installed both frozen dependency sets, rebuilt all projects, created a separate empty PostgreSQL cluster, applied migrations through Aspire, served real BFF responses and passed database-isolation checks. No previous application build outputs, credentials or data were copied. The installed SDK, NuGet/pnpm cache and checksum-verified PostgreSQL archive were reused as normal dependency caches.
- GitHub: https://github.com/Trezza10/stacked-fantasy . M0 review: https://github.com/Trezza10/stacked-fantasy/pull/1 . Current remote CI results are in that PR's Checks tab; CI must be green before merge.
- The first remote run completed all 16 tests but exposed a stale native exit code during already-stopped database cleanup. The shutdown/CI success path was corrected and repeated-stop success verified; the corrected run is attached to the PR.
- Owner review/merge remains the release-workflow gate. No automatic merge, playtest deployment, live Jira transition or M1 work is included.
