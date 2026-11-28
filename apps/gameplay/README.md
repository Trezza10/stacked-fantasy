# Gameplay frontend

Run the complete stack from the repository root using `scripts/dev-start.ps1`. It starts the backend services, Angular and same-origin API proxy. See the root README and `docs/PHONE_SETUP.md`.

This standalone Angular app uses strict TypeScript, lazy routes, Material controls and Stadium Day/Night semantic tokens. The home page calls `/api/ui/status`; other routes are explicit placeholders. Tests live in `e2e/` and require the running stack. No service worker or production offline mode is configured.
