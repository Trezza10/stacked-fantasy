# v1 → v1.1 existing ticket updates

If the original CSV was imported, use the actual issue key for each stable reference. Do not create duplicates or overwrite statuses, comments or assignments. Copy revised descriptions/acceptance criteria from `../STACKED_FANTASY_JIRA_BACKLOG.md` or the corresponding full CSV rows. Review actual dependency links. New B079–B086 are in the delta CSV.

| Existing reference | Change |
|---|---|
| STK-B001 | ADR scope: combined gateway/BFF, Angular/PWA/Capacitor |
| STK-B004 | GitHub CI and PR conventions |
| STK-B007 | Combined API Gateway and BFF modules, explicit proxy and auth boundaries |
| STK-B025 | Same-origin SignalR proxy and reconnect |
| STK-B030 | Mobile multi-context test evidence; depends on B081 |
| STK-B044 | Day/Night screenshots and real-phone verification; depends on B081 |
| STK-B048 | Isolated stable HTTPS alpha, backup and rollback |
| STK-B049 | Add dependency B083 (approved deployment automation) |
| STK-B076 | Capacitor go/no-go, native requirements; depends on B085 |

No existing tickets removed. Jira import is not performed by this package.
