# Prompt and test from your phone

There are two connections: ChatGPT/Codex controls coding on the PC; a browser opens the running Angular app. Expo Go is not used for this Angular project. Capacitor remains the proposed native shell later.

STK-B002 update: `dev-start` now launches Aspire AppHost, which starts and health-orders League, Gateway and Angular. The gateway discovers League by service name. Open **Settings** in the app header for theme and read-only connection checks; these no longer appear on League Home. The Aspire dashboard is disabled and is not served to the phone. The existing preview URL is unchanged.

STK-B003 update: startup also initializes a loopback-only PostgreSQL development cluster and applies League-owned migrations before the services start. Local data survives stop/restart; credentials and data are ignored by Git. See `docs/DATABASES.md` for provisioning, migration and confirmed reset. The phone URL and product screens are unchanged.

## First setup on this PC

From the repo root, run PowerShell:

```powershell
.\scripts\setup.ps1
.\scripts\dev-start.ps1
```

Keep the terminal and PC awake. Open http://localhost:4200 on the PC. The connection check must report that web app, gateway and league service are talking. Setup downloads a pinned repo-local .NET SDK and pnpm; Node 24 LTS and Git must be available. The scripts can also find the bundled Codex Node runtime on this PC. Tools, runtime data and logs/build artifacts are excluded from Git. No Docker/database required yet.

If your Windows execution policy blocks local scripts, use a process-scoped shell for this session: `powershell -ExecutionPolicy Bypass -File .\scripts\dev-start.ps1`. Do not weaken machine-wide policy.

## Prompt from phone

On the desktop app open **Settings → Connections → Control this Mac or PC → Set up/Add**. Approve the connection and scan the QR code with the phone. Use the same ChatGPT account and workspace. In the mobile app open Codex (or Remote if that is the displayed label), select this PC and this project. Availability depends on account/workspace rollout. This sign-in/device authorization must be completed by the owner.

Official instructions: https://learn.chatgpt.com/docs/mobile and https://learn.chatgpt.com/docs/remote-connections .

Example prompt after pairing:

> In stackedfantasy, read AGENTS.md and docs/decisions/0001-starter-foundation.md. Make [specific feature]. Keep the Angular web preview working, run relevant checks, and report how to test on my phone. Do not deploy or begin another ticket.

## Private preview away from home

1. Install Tailscale on Windows and your phone: https://tailscale.com/download . If absent on Windows, `winget install --id Tailscale.Tailscale --exact` installs it. Sign both devices into the same tailnet. Owner sign-in/device approval is required.
2. Run `.\scripts\phone-preview.ps1`. It checks Tailscale state, configures private Serve for port 4200, and prints your exact hostname and the startup command. If prompted, enable tailnet HTTPS using the Tailscale link. Serve is private to devices permitted by your tailnet policy.
3. Stop the current dev terminal with Ctrl+C, then run the printed command, for example `.\scripts\dev-start.ps1 -PreviewHost your-pc.your-tailnet.ts.net` (replace with your actual hostname). No `https://` or trailing path in `-PreviewHost`.
   After a successful phone-preview setup the hostname is saved only in ignored `.dev/preview.json`; later `dev-start.ps1` runs pick it up automatically.
4. Keep Tailscale connected on the phone. Open the printed **https://** URL in Safari/Chrome. Check backend connectivity, toggle Day/Night, reload and navigate all four tabs.
5. Turn off Wi-Fi and repeat over cellular. This is the required real remote-device check; local browser tests do not prove it.
6. In iPhone Safari use Share → Add to Home Screen. This starter supplies a manifest/icons and intentionally has no service-worker cache. The PC must stay awake and running; this is not a hosted playtest deployment.

Only the consumer dev server is served. Gateway/League remain on loopback. No public Funnel, infrastructure dashboards, admin actions or router forwarding. Narrow tailnet ACLs to your own devices if the tailnet has other members. To remove this Serve entry later use `tailscale serve --https=443 off`; review `tailscale serve status` first if you use Serve for other applications. See https://tailscale.com/kb/1312/serve .

## Optional same-Wi-Fi preview

Run `.\scripts\dev-start.ps1 -Lan`. It prints candidate PC network addresses. Open the correct `http://PC-IP:4200` from your phone on the same trusted network. Windows Firewall may require a private-network rule; do not permit public networks. This is HTTP only, may lack home-screen/PWA capabilities and does not work away from your network. Tailscale HTTPS is the preferred remote path.

## Everyday commands

```powershell
.\scripts\dev-start.ps1       # Build and run all three processes; Ctrl+C stops them
.\scripts\dev-status.ps1      # Real health and same-origin BFF checks
.\scripts\dev-stop.ps1        # Stop only the verified repo process tree
.\scripts\build.ps1           # Compile Angular and both .NET services
.\scripts\test-all.ps1        # Build + Playwright; keep dev-start running in another terminal
```

Frontend edits reload automatically. After backend edits, stop and rerun dev-start so the DLLs rebuild; hot backend restart is not implemented. Do not build backend DLLs while they are in use: stop the stack first if Windows reports a locked file. For browser tests on a new checkout, run `node apps/gameplay/node_modules/@playwright/test/cli.js install chromium` with `PLAYWRIGHT_BROWSERS_PATH` set to the repo's `.tools/playwright` directory. Tests use two phone widths and save Day/Night screenshots in ignored `apps/gameplay/test-results`.

## What is and is not running

The starter is an actual Angular → .NET gateway → independent League service path. It has no accounts, saved leagues, football data, scoring, cards, database or multiplayer game yet. Its placeholder routes are labeled. The complete handoff and 12 visual references are in this repo. No external Git remote or deployed site is configured.
