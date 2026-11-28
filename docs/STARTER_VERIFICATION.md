# Starter verification — November 28, 2026

## Completed M0 implementation

See `docs/M0_STATUS.md` for the complete ticket-by-ticket evidence, owner-reported phone checks, successful fresh-checkout startup and the GitHub PR/CI links. The foundation suite now includes 16 browser tests, both-theme accessibility scans and screenshots across all shell routes, isolated browser contexts and actual SignalR WebSocket proxying. Generated client/contract and lint checks are required by the build. A full gateway security/failure/composition harness also passes. Historical notes below remain for provenance and are superseded by the M0 status.

## STK-B003 update

PostgreSQL ownership, migrations, isolation, persistence, guarded reset, outage recovery and UI regression checks passed locally. Detailed acceptance evidence is in `docs/decisions/0003-service-owned-postgres.md`; commands and local credentials/data boundaries are in `docs/DATABASES.md`. This supersedes the original statement that no database exists. Product gameplay remains unimplemented.

## STK-B002 update

The Aspire workspace build passed with the documented ASPIRE010 CLI-bundle warning. The real gateway request resolved `http://league` using Aspire-injected discovery configuration. All 10 updated Playwright checks passed at 360px/430px, including separate Settings for theme/diagnostics, navigation, theme persistence, real service response, error recovery and icons. This supersedes the eight-test result below. The original Stadium reference images are unchanged; no claim of full mockup implementation or real-device validation is made.

- `scripts/setup.ps1`: passed, including frozen dependency installation and complete build.
- `scripts/build.ps1`: Angular production build and both .NET projects passed. Backend builds reported zero warnings/errors.
- `scripts/test-all.ps1`: passed; actual gateway downstream failure returns HTTP 503 and absent arbitrary admin route returns HTTP 404; 8 Playwright tests passed across 360px and 430px phone viewports.
- Browser tests cover real same-origin gateway/service connectivity, four-route navigation, no horizontal overflow, Day/Night preference persistence, unavailable backend/retry and served manifest/icons. Day/Night screenshots inspected.
- `scripts/dev-stop.ps1`: verified it stops this recorded process tree after normalizing Windows path separators. Restart with saved preview hostname verified.
- Frozen offline dependency install: passed with the final lockfile.
- Tailscale 1.104.7 installed. Owner enabled Serve. Private HTTPS page and `/api/ui/status` both returned HTTP 200 through Tailscale. Serve reports tailnet-only access. Device hostname is saved in ignored `.dev/preview.json`, not committed.
- `.git` ownership assigned to the owner's Windows account so normal desktop Git can use the new repo. No remote, commit, Jira import or deployment created.

Not verified: actual iPhone/Android interaction, cellular access from the phone, home-screen launch, HMR over the phone connection or Codex mobile pairing. These require the owner's devices. Browser emulation and host-side HTTPS tests do not establish those results. The preview processes are intentionally left running for the requested phone test; the PC must remain awake.

Remaining foundation scope and architecture deviations are listed in `docs/decisions/0001-starter-foundation.md`. This does not mark all of M0 complete.
