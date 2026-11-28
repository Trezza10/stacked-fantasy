# ADR 0004: remaining M0 foundation

The owner's explicit request to finish M0 authorizes the remaining foundation tickets as one reviewed batch. Preserve the original Stadium references and separate Settings page. Do not implement M1 or deploy a playtest as part of this batch.

- Root pnpm tooling supplies ESLint/angular-eslint, accessibility testing and OpenAPI generation; the Angular app keeps its own frozen dependencies. Setup installs both manifests.
- Typed gateway-owned public contracts generate frontend definitions; Angular uses a standard typed OpenAPI fetch client with an Observable adapter. CI checks drift without rewriting committed outputs.
- Authentication, explicit YARP routing, consumer BFF composition and development realtime are separate code areas in the existing single gateway deployment. Default privileged access is closed until a real authority is configured. Anonymous endpoints contain only shell health/status metadata. No database is added to gateway.
- A process-only Development signing key is supported solely to exercise security tests. Production ignores that setting. Full manager identity and domain authorization remain the documented later tickets.
- The development transport hub is a read-only ping, not a game stream. It proves proxy upgrades without exposing admin or future replay data.
- Self-hosted Inter and Barlow Condensed replace the temporary system fonts. Font licenses are retained. Theme/accessibility evidence is captured for the existing shell; full mockup flows remain in their gameplay tickets.
- GitHub repository owner is the authenticated `Trezza10` account; the owner requested `stacked-fantasy`, public for now despite a longer-term private preference. Public creation/push is authorized by that explicit instruction. No runtime credentials, `.dev`, SDKs or database files belong in source control.

See `docs/M0_STATUS.md` for acceptance evidence and remaining review/external checks. Any final pending item must remain visible rather than marking the whole milestone complete prematurely.
