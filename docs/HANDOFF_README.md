# Stacked Fantasy — desktop development handoff v1.1

Copy this directory into your repository (or open beside it). This revision supersedes v1.0 and preserves its architecture, Stadium mockups and 77-card catalog. It integrates the API Gateway/BFF refinement, Angular web/PWA + future Capacitor, private phone-first development and the Jira workflow. No code, infrastructure or live Jira issues have been created by this package.

## Start here

1. `AGENTS.md` — coding agent rules.
2. `STACKED_FANTASY_SPEC.md` — product, architecture, simulation and milestone gates.
3. `STACKED_FANTASY_JIRA_BACKLOG.md` — 13 epics, 86 tickets with dependencies and acceptance criteria.
4. `docs/architecture/GATEWAY.md`, `docs/DEVELOPMENT.md`, `docs/JIRA_WORKFLOW.md` — concrete implementation guidance.
5. `docs/CARD_CATALOG.md`, `design/README.md`, `design/references/` — rules, Stadium Day/Night and 12 original mockups.
6. `jira/` — full import for a new Jira project; delta import and existing-issue update list if v1 was already imported. Do not import both full and delta.

## Initial coding request

“Read AGENTS.md, STACKED_FANTASY_SPEC.md and their companion documents. Inspect the existing repository. Begin STK-B001 only: audit existing code, document architectural decisions and prerequisites. Do not start other tickets until review. Our first target is M0: a working Angular/.NET vertical slice with private phone testing, then M1 historical replay. Use the dependency-ordered backlog, preserve existing work, and report acceptance criteria and blockers.”

## Revision notes

Original 78 ticket references preserved; 8 new workflow tickets and one epic added. See Jira workflow for mapping from earlier DX proposals. M0 has 11 tickets; remote setup may need user action. Codex pairing, Tailscale, Jira import, hosting, CI and native builds are not yet configured by these documents. All provider choices and exact infrastructure settings remain subject to implementation validation.
