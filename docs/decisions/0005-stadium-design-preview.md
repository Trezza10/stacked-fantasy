# ADR 0005: Stadium presentation preview

The owner requested a navigable skeleton matching the original mockups without requiring backend integration. They supplied all twelve Stadium images on November 28, 2026; their SHA-256 hashes match the existing `design/references` files. This explicitly selected presentation task follows M0 and is a scoped exception to the normal implementation order, not completion of the later gameplay tickets.

The existing Angular shell now routes to League Home, Roster, Matchup, Cards, Standings, Waivers, Trade Center, Activity and Profile presentation views. Reusable native components render cards, player portraits, icons and selection sheets. Angular Material supplies dialogs, bottom sheets and buttons; semantic Stadium tokens provide the visual identity. Warm ivory Day surfaces and deeper forest Night surfaces follow the supplied references, with text colors adjusted for accessibility.

Sample fixtures live exclusively in `apps/gameplay/src/app/preview`. The header and screen notes identify the design preview. Selecting a target, inspecting an attachment, opening a claim or reviewing a trade sends no domain command, changes no inventory and reports no successful transaction. Scores are illustrative, not a live football feed. Settings continues to expose real foundation connection checks separately. Theme choices persist; other profile switches are local preview state only.

Two exact reference PNG copies supply temporary athlete artwork through SVG view boxes. Names, effects, controls, labels, navigation and scores remain real HTML/SVG UI. Reference art is not licensed production art; replacing the temporary source images with approved individual assets remains Art Studio work. Original references are preserved unchanged. Card names and descriptions follow the written catalog instead of the mockup's placeholder names and numbers.

This is visual groundwork for B026/B027 and B040–B043. Their service contracts, server targeting, inventory, persisted roster commands, live scoring, progression and multiplayer acceptance criteria remain outstanding. No service, gateway contract, domain rule or deployment is changed. No Jira status is automatically advanced. Review this as one presentation change before selecting another ticket.

Validation and phone-preview steps are recorded in `docs/STADIUM_PREVIEW.md`. Browser emulation does not substitute for a physical-device review.
