# Stadium skeleton preview

The current owner-approved compact trial supersedes the layout/navigation details below; see [Compact UI preview](COMPACT_UI_PREVIEW.md). Its five tabs are League / Team / Matchup / Players / Cards, Matchup pairs opposing slots, and Players replaces the separate waiver layout. This page retains the original skeleton scope/history.

Owner refinement: product page names are available to screen readers without visible title blocks. Tabs and content provide visual orientation; meaningful section headings and league/round context remain. The Cards and Roster promotional subtitles are removed as well.

Open the running private development preview at <https://desktop-j3ig6cf.tail6b4280.ts.net/league> while connected to Tailscale. For local startup, run `./scripts/dev-start.ps1` as documented in DEVELOPMENT.md. This is the existing Angular web/PWA workflow; Expo is not used.

- League: sample matchup, illustrated card trio, lineup, standings and links to secondary pages.
- Roster: Starters/Bench, illustrated player rows and a layered player-stack dialog.
- Matchup: sample scoreboard, active effects, All/Mine/Theirs filters and expandable scoring rows.
- Cards: swipeable snap shelf, previous/next alternatives, availability/category filters, effect descriptions and a target-selection bottom sheet. Confirming only displays a preview message.
- Secondary league pages: standings podium/table, searchable waiver list, trade layout, activity filters and profile/settings layout.
- Settings: header gear opens the existing developer page. Connection diagnostics and Day/Night controls remain outside gameplay; Profile also offers appearance preferences.

All players, scores, attachments and league records on these product screens are illustrative. Claims, trades and card previews do not send commands. Active/History show sample subsets; categories without sample cards show an empty state. Profile switches are local sample controls, not saved account preferences. The real foundation API connection check remains on the developer page.

## Review on phone

Check the four bottom tabs in portrait, swipe Cards and use its arrow alternatives, filter Boosts, preview a target and dismiss the sheet. Open Barkley's stack from Roster, inspect Bench, then follow League links to the secondary pages. Switch Day/Night in Settings or Profile. Confirm readable controls and unobstructed content while scrolling, especially in iOS Safari and Android Chrome.

Automated evidence covers 360/430 CSS-pixel viewports, both themes across ten routes, WCAG AA scans, page overflow, keyboard/theme persistence, card filtering and local-only targeting, player dialogs, secondary navigation, real foundation API/WebSocket transport and API failure recovery. Screenshots are captured by the foundation test and uploaded by CI. Actual physical-device review of this new presentation remains an owner check.

Temporary artwork is cropped at render time from the supplied reference PNGs; see ADR 0005. Original concepts are in `design/references` and remain unchanged. Backend gameplay and licensed production art are outside this preview.
