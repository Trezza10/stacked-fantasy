# Stadium — design system and visual references

## Approved visual direction
Stadium day/night + vector-like sports editorial illustration + physical card interactions. Modern, simple and distinctly athletic, not an early-2000s grunge UI or gacha game. Graffiti is explicitly paused. The cards are the signature, not extra decoration. Use a clean interface around expressive card artwork, same art across themes. References are static concept images, not final data or exact layout measurements. This document defines the intended direction; do not copy inconsistent mockup values or oversized headings blindly.

## Tokens
Use semantic CSS custom properties shared with Angular Material custom theme, configured via supported theming APIs. Verify contrast and component states; adjust semantic text colors when necessary. Proposed exact values carry forward from the design studies.

| Semantic role | Stadium Day | Stadium Night |
|---|---|---|
| Background | #E9EDE7 (Field Mist) | #14221E (Deep night) |
| Surface / sheet | #F6F7F2 (Chalk) | #22342D |
| Primary text | #182F2B (Deep Forest) | #F6F7F2 |
| Secondary text | #637772 (Sage) | #A7BBAF |
| Primary brand | #254E43 (Stadium Green) | #254E43 |
| Primary action | #254E43 | #C9DC91 (Fresh Cut) |
| Text on primary | #FFFFFF | #182F2B |
| Accent | #C9DC91 | #C9DC91 |
| Border | #CFD8CF | #35473E |
| Negative accent (illustrative) | #C97760 (Clay) | #E6A18D |
| Positive text | #254E43 | #C9DC91 |

Use muted palette and restrained elevation. Negative accent may not pass small-text contrast: use a darker red/brown text token on light surfaces and never rely on color alone. Light mockups lean warm ivory; retain that as an optional surface tint, not heavy paper texture. Dark mockups lean near-black forest; avoid neon and excessive glowing borders. Support system preference, explicit Day/Night override and persisted preference; no flash of wrong theme. Card art identical in both themes.

Typography: Barlow Condensed bold/italic for logo, occasional display/card titles; Inter for everyday controls, player lists, descriptions and stats with tabular figures. Fonts are proposed, verify licenses and self-host permitted web assets; use system fallback. Wordmark “STACKED.” bold/slanted, simple crown/underline optional (not mandatory repeated ornament). Use one main heading per screen and predictable hierarchy. Suggested CSS mobile sizes: page 28–32, section 18–22, body 14–16, secondary 12–14, score 28–36; 4/8 spacing grid, 16px page gutters, radius 12–16 surfaces, 8–12 cards, 44–48px touch targets, safe-area insets. Avoid heavy shadows everywhere. WCAG AA contrast, screen reader labels, visible focus, reduced motion and non-gesture alternatives. Do not lock browser zoom. Test widths 360, 375, 390, 430 CSS px and smaller 320 when feasible; vertical scroll for long content. No sideways page overflow except deliberate shelf/filter scroll. Standard mobile viewport and fixed/safe-area bottom navigation.

## Illustration system
- Player cards: realistic human proportions, flat/vector-like sports editorial shading, clean silhouette, limited tonal bands, restrained geometry, team-colored palette, cream border, consistent typography. No heavy graffiti/splatter, no polygon mesh look, no generic headshot-only default when illustration exists. Art can be raster, not required SVG. One base artwork per approved athlete version; repeat in compact thumbnails.
- Power-up cards: use same visual grammar, but distinct symbolic sports illustrations (flaming football, chain/lock, helmet/shield, cleats, dice) or generic athletic poses. The existing mockups use players on power-ups; conceptual illustrations are a proposed improvement to avoid implying the card is tied to that specific player. No overfilled text on card faces. UI below card holds full effect/cap/duration/target eligibility.
- Category colors (proposed): boost #E1E9D7 / #254E43; sabotage #E9D9D1 / #713D34; permanent upgrade #EAE5D7 / #67573A; defense #DDE6E8 / #365461; wildcard #E5DFEB / #61506E. Color represents category not rarity. Use labels/icons for accessibility. Player team colors may vary; maintain contrast and consistent frame. Editions optional cosmetics, no power-by-foil implication.
- Reusable card proportion approximately 5:7 or 2.5:3.5; stable card ID, type, artwork, player name/number/position or effect title and short label. Keep live scoring, projections and temporary stats in real UI outside art. Use custom CSS/SVG layout and responsive type; no rendering player names inside generated artwork. No custom artwork generation per card usage. See main spec §10 for Art Studio, automation, rights and review.

## Signature flows
**Card shelf:** dedicated Cards tab, horizontal snap carousel of portrait cards, centered card ~65–76% screen width with neighbors peeking at sides, modest depth/scale, swipe momentum, taps, previous/next accessible alternatives. Available / Active / History segments; horizontal category filter All / Upgrades / Boosts / Sabotage / Defense / Wildcards as needed. Show count and current index. Filter only compatible cards (mockups showing mixed categories while Boosts selected are not authoritative). Tap centered card or Play Card button opens a selection sheet. No drag requirement. Virtualize large collections and offer compact list/grid if needed.

**Apply:** selected card lifts/shrinks; bottom sheet presents server-computed targets (name, illustration thumbnail, team/position, projected/base score, eligibility reason, check mark). Targeting own/rival/multiple/group determined by rules. Sticky confirm button, clearly stated consumption and expiry. For multi-target cards use accessible multi-select. Disabled players have a reason, not just gray. Confirm once, await authoritative response; success snap into player stack, update inventory, toast/recent history, failure preserves selection. Don't falsely show success if connection lost. Portrait only; allow modal sheet to fill screen if needed. Earlier mockups show browse and target simultaneously; production should use separate states rather than force everything into one viewport.

**Player-first:** from roster or player profile, Apply Card opens shelf filtered to cards compatible with target. Same confirmation flow. **Player stack:** central base card, permanent upgrade and active boost/sabotage/defense cards offset/fanned behind; tap to expand/inspect individual cards; scoring breakdown base + permanent + temporary + penalties = total; weekly cards slide away on expiry, permanent stay. Avoid hiding scoring behind artwork. Motion: natural spring/snap, transform/opacity, modest shadow and rotation, short ~180–300ms suggested, optional light haptic on native-supported devices, reduced-motion fallback. No particle explosions or reward slot machine effects.

## Screen inventory / UX acceptance
| Screen | Main components |
|---|---|
| Auth / onboarding | Secure sign-in, league join code, create/select league and preset, intro to cards |
| League home | Current contest/round overview, actionable cards, lineup preview, standings, activity |
| Roster | Starters/bench, positional slots, illustrated thumbnails, points/proj, injury/game lock, apply/view stack, move player |
| Competition | Live matchup with paired sides or Mine/Theirs, scores, points breakdown, active effects, NFL status; interchangeable leaderboard/bracket/shared objective |
| Cards | Shelf, category/availability filters, full descriptions, active/history, inventory |
| Target/confirm | Bottom sheet, eligible targets, effect preview and explicit confirmation |
| Player profile/stack | Full-size athlete illustration, attachments, stats, game log, upgrades and card actions |
| Progression | Positive ability choices, rank, cost, cap, season lifetime |
| Standings | Rank, W/L where relevant, points, streak, playoffs/elimination line; compact for portrait |
| Waivers/player directory | Search, position filter, availability, projections, bid/priority as appropriate |
| Trade center | Send/receive players/assets, upgrade transfer policy, offer status, compare projected totals without calling that a fairness guarantee |
| Draft | Draft room, pick order, timer, available player list, queue, roster needs |
| Activity/notifications | Card plays, scoring triggers, trades, waivers, outcome; permissions for hidden data |
| Profile/settings | Account/team, theme, scoring rules, notification/reduced motion preferences |
| Commissioner | Mode setup, schedule, roster seed, invites, replay controls, game monitor, scenario injection, audit |
| Art Studio | Batch upload, image previews, stylize, review and approve, card template preview, retry |

Owner-approved compact trial: bottom tabs League / Team / Matchup / Players / Cards, with Team retaining the roster route. See ADR 0007 and `docs/COMPACT_UI_PREVIEW.md`. Adapt via server capabilities in future modes (tournament Bracket, elimination Survival). Other screens reachable from relevant tab/menu. Reuse Angular Material tabs, buttons, chips, bottom sheet/dialog, form fields, lists and CDK overlay/a11y. Custom card shelf, card renderer, avatar/illustration, stack and scoring components. Use shared semantic design tokens, no brittle internal Material selectors. Preserve navigation state and allow back gestures. Test real iOS Safari and Android Chrome, both themes, screen readers, reduced motion, offline/reconnect and error states. No code/mockups need to be exact at the expense of usability.

## Included reference images
`references/` contains the latest Stadium artwork/mockups from the conversation, not the older graffiti concepts. Use as visual context only. All views should have matching Day and Night variants; only some modes are depicted here. Actual player/team info and projections are fake sample UI data, and images/logos are not licensed production assets by virtue of inclusion.

- [01-card-shelf-day.png](references/01-card-shelf-day.png)
- [02-card-shelf-night.png](references/02-card-shelf-night.png)
- [03-league-home.png](references/03-league-home.png)
- [04-roster.png](references/04-roster.png)
- [05-live-matchup.png](references/05-live-matchup.png)
- [06-card-target-selection.png](references/06-card-target-selection.png)
- [07-player-stack.png](references/07-player-stack.png)
- [08-standings.png](references/08-standings.png)
- [09-waiver-wire.png](references/09-waiver-wire.png)
- [10-trade-center.png](references/10-trade-center.png)
- [11-league-activity.png](references/11-league-activity.png)
- [12-profile-settings.png](references/12-profile-settings.png)
