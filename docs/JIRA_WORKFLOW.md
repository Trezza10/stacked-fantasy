# Jira, Git and coding-agent workflow

Revision 1.1 · November 28, 2026. One Jira software project (suggested key STK); Kanban first. Use epics for capability boundaries, release labels m0–m6 for delivery order, service components/labels as needed. Actual Jira project and issue keys are not configured by these files.

## Board and delivery

Backlog → Ready → In Progress → Code Review → Playtest/Verification → Done. A ticket is Ready only when dependencies are complete and scope/acceptance criteria understood. Limit work in progress to one or two tickets. M0–M4 are the initial focus; M3 proves Stacked gameplay, M4 is the friends alpha. Use M5–M6 as future backlog, split larger items when planning. No story points, dates, assignees or sprints are assumed.

| Milestone | Tickets | Outcome |
|---|---:|---|
| M0 | 11 | Walking skeleton, remote preview and development tooling |
| M1 | 9 | Football replay lab |
| M2 | 15 | Playable fantasy matchup and PWA |
| M3 | 14 | Stacked cards and progression |
| M4 | 6 | Friends alpha and controlled deployment |
| M5 | 23 | Expanded platform |
| M6 | 8 | Production readiness |

Total: 86 implementation tickets, 13 epics. Dependency order is authoritative, not numerical ticket order. B079–B081 are early foundation tickets despite their new numbers. B084 is optional workflow integration, not a blocker for local development.

## Import or update

- **New Jira project:** use `jira/Stacked_Fantasy_Jira_Import.csv` (99 rows excluding header: 13 epics + 86 stories/tasks). In Jira Cloud use administrator-level external system CSV import; map Work item ID, Work type, Parent, Summary, Description, Labels, Priority to supported project fields. Test parent mapping before importing all. See https://support.atlassian.com/jira-cloud-administration/docs/import-data-from-a-csv-file/ .
- **Already imported v1:** do NOT import full v1.1 CSV. Use `jira/Stacked_Fantasy_Jira_Delta.csv` (9 rows: new epic + 8 tasks), and update the existing tickets listed in `jira/EXISTING_ISSUE_UPDATES.md` by actual Jira key. Preserve existing status, comments, assignees, and links. Use the updated backlog descriptions and acceptance criteria as the source of truth. Review the new dependencies and add real Blocks/is blocked by links as appropriate.
- All numeric CSV IDs are import-local identifiers, NOT Jira issue keys. Dependencies are in descriptions and must be linked using real keys after import. CSV field support varies by Jira project type/configuration; verify in a test project. No imports or status changes have been executed. Atlassian plugin may be connected by the owner later for live ticket management.

## Consolidated developer experience proposals

The previously proposed DX-001–DX-016 items are covered without duplicating existing Jira work:

| Earlier reference | Canonical ticket(s) |
|---|---|
| DX-001 repository instructions | B001, B084 |
| DX-002 single-command startup | B079 |
| DX-003 Tailscale | B080 |
| DX-004 API/SignalR proxy | B080, B025 |
| DX-005 reload/restart | B079, B080 |
| DX-006 demo seed data | B009, B020, B031, B079 |
| DX-007 mobile tests | B081, B030 |
| DX-008 PWA | B082 |
| DX-009 CI | B004 |
| DX-010 playtest environment | B048 |
| DX-011 approved deployments | B083 |
| DX-012 screenshots | B081, B044 |
| DX-013 Jira integration | B084 |
| DX-014 platform abstractions | B085 |
| DX-015 native packaging | B076 |
| DX-016 internal distribution | B086 |

## Per-ticket development loop

1. Pick a Ready ticket; inspect repo, AGENTS.md, spec, companion docs and prerequisites. Record any incompatible existing implementation before replacing it.
2. Create feature branch with actual Jira issue key or stable backlog reference (e.g. `feature/STK-B041-card-shelf`). Implement only ticket scope; split oversized work rather than silently expanding.
3. Run relevant tests, update contracts/docs/migrations, attach CI screenshots for UI changes, and provide manual phone preview steps. Keep branch separate from stable playtest.
4. Owner reviews diff, acceptance criteria, test evidence and remaining limitations. Verify on actual devices where needed. Link PR and Jira, then merge after approval; deploy playtest only through approved release workflow.
5. Mark Done only when evidence satisfies acceptance criteria; blocked/manual prerequisites remain visible. Do not automatically begin next ticket.

## Reusable coding prompt

> Implement STK-Bxxx from STACKED_FANTASY_JIRA_BACKLOG.md. Read AGENTS.md, STACKED_FANTASY_SPEC.md and relevant companion documents. Confirm prerequisites and inspect existing code. Keep changes scoped, preserve independent domain ownership and mode independence, use Angular Material Stadium and .NET services, and do not put competitive logic in the gateway. Run relevant tests and make the feature available in the private development preview if configured. Report files/services changed, tests/results, each acceptance criterion, manual verification steps and blockers/deviations. Do not start another ticket or deploy to playtest/production without approval.

Definition of done: acceptance criteria demonstrated; relevant tests pass; domain authorization, rules/versioning, data boundaries and deterministic ordering preserved; UI day/night portrait and accessibility verified where relevant; docs/contracts and migrations current; risks and manual checks explicitly disclosed. No fake success responses, hidden future replay events or permanent sabotage.
