# ADR 0007: Compact fantasy presentation trial

The owner approved trying the compact fantasy-app changes after reviewing the Stadium skeleton and comparative UX analysis. This is one bounded presentation task, extending ADR 0005. It does not complete or reorder domain backlog tickets, introduce services or change agreed game rules.

The trial uses five bottom destinations: League, Team, Matchup, Players and Cards. Team retains the `/roster` URL. The original Stadium reference images, approved brand artwork, card shelf and Day/Night identity remain the visual foundation. Smaller shell spacing, continuous player rows and optional standings artwork replace repeated large panels. Product page headings remain available to assistive technology without visible title blocks.

Players combines search, position/sort controls, availability filters, a device-local watchlist and shared player detail. Its explicitly labeled League preview contains illustrative roster and free-agent records. Directory is a separate source backed by the existing PlayerDirectory BFF. Directory owns identity, not fantasy ownership, projections or acquisition eligibility; those values remain unavailable rather than inferred. Universe/date inspection moves to Settings → Inspect player directory. No BFF or service contract changes.

Add and Claim are distinct preview dialogs with an optional drop and a claim bid field. Saving only creates a reorderable, cancellable in-memory draft for the current Angular session. It submits no command, changes no roster and deducts no budget. Draft order is a presentation choice, not validated waiver priority. Game log and News show honest disconnected states. Device-local watch keys separate fixture records from directory universe/identity keys.

Persisted acquisition, eligibility, budgets, locks, league ownership, player statistics, news and multiplayer synchronization require the appropriate owning services and authorized versioned contracts. Competition rules remain outside the client/gateway. This trial does not scaffold unused services or claim B026/B027/B055/B057 acceptance. See `docs/COMPACT_UI_PREVIEW.md` for validation and remaining owner review.
