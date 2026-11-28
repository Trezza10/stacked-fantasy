# Stacked Fantasy — initial card catalog

Revision 1.0 · Companion to the system specification. All numerical effects, frequency and rarity/power decisions are proposed balance values, not finalized or tested. This is a design catalog, not a mandate to implement every card now. Card category colors communicate function, not rarity. No permanent sabotage; permanent abilities are beneficial and cannot be permanently removed by another manager's attack.

## Shared rules

- Weekly means the configured competition round, which may be a week or a shorter Showdown session. Temporary effects expire at round end unless consumed sooner. Permanent means through the configured season/progression lifetime, not necessarily forever; Dynasty may persist upgrades. Assignment is to a roster asset and uses an explicit transfer/reset policy.
- `Base points` excludes other card bonuses. Percentage boost applies to positive eligible base event points, with an accumulated cap; negative events still count normally. Percentage sabotage reduces only positive eligible base event points, not an existing negative score. Caps are per card instance per round unless specified. Values are additive, not recursive. For other cards, eligible events are those after activation by default; projection/round-total bets require pregame activation. No full score erasure or forced benching.
- Proposed live rule: a card can be applied before kickoff or during a game only if its activation policy permits; no application after final. Pregame-only cards use locked projection or round baseline, never changed by later projections. Permanent upgrades assign/upgrade before target kickoff or for next round. Targets are accepted eligible lineup entries unless otherwise stated. Sabotage targets opposing starters or mode-authorized rivals; support can be expanded by policy. Defenses affect targeted player(s); no permanent penalties. Invalid/locked/occupied targets have clear reason codes. Cards with no valid target cannot be consumed. All availability checks rerun on authoritative commit.
- Protection intercepts incoming sabotage before it creates an effect. MVP Shield is preemptive, single use; Recovery stops future losses only. More complex reactive counter windows/reflections are future. Limit and ordering rules need explicit configuration. One boost and one sabotage per roster asset per round; permanent abilities separate. Default three plays per round including counters, max seven held weekly cards, max two permanent abilities. Strong cards are not necessarily rare; visual editions are cosmetic. No pay-to-win. All caps and activation conditions testable.
- For combined threshold/percentage rules, use ledger and event IDs, deterministic fixed precision, once-only threshold crossing, no repeated reward on later plays. Correction rebuilds derived state and cap usage. Position-specific upgrades use eligible effective-dated position. K/DST cards require supported data. `Touches` = rushing attempts + receptions; no double count. `TD` for non-QB offense means scored rushing/receiving TD; passing TD is explicit unless card definition says otherwise. QB TD Specialist may include passing and rushing TD if configured. Long play lengths use official credited yards. All cards must define exact target kind, timing, effect order, cap, and supported data before release.

## 1. Weekly offensive boosts

| Card | Effect / description | Eligible target / timing |
|---|---|---|
| **Hot Hand** ★ | +25% eligible positive base points, max +6 | Own starter; future events |
| **Red Zone Reaper** ★ | +2 per offensive TD, max +6 | Own offensive starter; future events; include passing TD only if specified |
| **Target Boost** ★ | +0.5 per reception, max +4 | Own eligible receiver/RB/TE; future events |
| **Ground Game** ★ | +0.25 per rushing attempt, max +5 | Own offensive starter; future events |
| Prime Time | +10% positive base points for a designated prime-time game, max +3 | Own starter; game schedule designation; future only |
| Second Wind | +25% eligible second-half positive base points, max +5 | Own starter; Q3/Q4 future events, OT separate policy |
| Air Raid | +0.5 per completed pass credited 20+ yards, max +5 | Own QB; future events |
| Clutch | +50% eligible fourth-quarter positive base points, max +5 | Own starter; Q4 future events |
| Breakout | +5 if full-round base score exceeds 125% of locked positive projection | Own starter; pregame only |
| Dynamic Duo | +2 per TD connection between selected QB and receiver, max +6 | Own paired starters; future events; award once to team ledger |
| Double Trouble | Double credited base TD points for first qualifying scored TD (not yards), max +6 | Own offensive starter; first future TD |
| Comeback King | +1 per rush/reception when player's NFL team trails by 14+ at snap, max +6 | Own starter; future events; requires pre-play score |
| Kingmaker | +50% eligible positive base points, max +10 | Own starter; future events; limited-power slot |
| King of the Week | +7 if target is top at position in configured round player pool | Own starter; pregame; defined tie policy and complete round data |
| Catch Machine | +2 at 8 receptions after activation, once | Own receiver/TE/RB; future only |
| First Strike | +3 if player scores team's first offensive TD of the NFL game | Own offensive starter; pregame |
| Long Haul | +2 for a rush/reception of 30+ credited yards, max +4 | Own skill player; future events |
| Captain | +3 if base score reaches 15 | Own starter; pregame |

## 2. Weekly sabotage (temporary only)

| Card | Effect / description | Eligible target / timing |
|---|---|---|
| **Lockdown** ★ | −25% eligible positive base points, max −5 | Rival starter; future events |
| **Butterfingers** ★ | Additional −2 per fumble lost, max −4 | Rival offensive starter; future events |
| Under Pressure | Additional −2 per thrown INT, max −4 | Rival QB; future events |
| Jammed | −0.5 per reception, max −4 | Rival receiver/RB/TE; future events |
| Stuffed | −0.2 per rushing attempt, max −4 | Rival offensive starter; future events |
| Cold Streak | −30% eligible first-half positive base points, max −5 | Rival starter; future Q1/Q2 events |
| Shutdown | Reduce first future TD's credited base TD points by 50%, max −3 | Rival offensive starter; future events |
| No Fly Zone | −30% eligible positive passing-yard points, max −5 | Rival QB; future events |
| Exhaustion | −40% eligible fourth-quarter positive base points, max −5 | Rival starter; future Q4 events |
| Silence | Temporarily disable future permanent-upgrade contributions until round end | Rival with active upgrade(s); no deletion or prior-point clawback |
| Power Drain | Remove an existing weekly boost prospectively | Rival with active boost; earned bonuses retained |
| Kryptonite | −50% eligible positive base points, max −8 | Rival starter; future events; limited-power slot |
| Short Circuit | −1 per sack taken, max −4 | Rival QB; future events; requires sack attribution |
| Tight Coverage | −2 when rival first reaches 6 future receptions | Rival receiver/TE/RB; threshold once |

## 3. Weekly protection and counter cards

| Card | Effect / description | Eligible target / timing |
|---|---|---|
| **Shield** ★ | Block next valid incoming sabotage targeting player; consumed on interception | Own starter; proactive, before sabotage |
| **Recovery** ★ | End a current sabotage's future effects; no restoration of past losses | Own affected starter |
| Insurance | Reimburse up to 3 actual sabotage points lost after activation | Own starter; future accounting; no over-refund |
| Reinforcements | Shield two selected players once each | Two own eligible starters |
| Unbreakable | Prevent incoming sabotage for rest of round | Own starter; future only; does not clear existing effect |
| Counterspell | Cancel a pending rival card during explicit counter window | Future mechanic; needs reaction protocol and timeout |
| Reflection | Block and redirect one eligible sabotage to attacker-side eligible target | Future; specify deterministic target, consent/rules and no loops |
| Absorption | Block incoming sabotage and gain +2 team points once | Own starter; proactive |
| Fortress | Block next two qualifying sabotages against lineup | Own team; shared charge count |

## 4. Permanent positive upgrades

The following are rank I. Proposed levels: 1 base; 2 first ability; 3 first ability rank II; 4 second ability; 5 second ability rank II. Rank II either raises bonus (e.g. +1 → +1.5) or changes threshold (e.g. 20 → 18 touches), explicitly defined per card, not both automatically. Total permanent bonus cap suggested +5 per player/round. No permanent sabotage cards. Future rank costs, assignment and reset/trade policies are configurable and must be agreed. Bonuses reset counters each round; abilities persist.

| Card / ability | Eligible position | Rank I effect (positive only) |
|---|---|---|
| **Workhorse** ★ | RB | +1 when reaching 20 touches, once/round |
| **TD Specialist / End Zone Specialist** ★ | Offensive starters | +1 per qualifying TD, max +2; configure passing TD eligibility |
| **Route Technician** ★ | WR/TE | +1 when reaching 6 receptions |
| Ground & Pound | RB | +1 at 80 rushing yards |
| Dual Threat | QB | +1 at 40 rushing yards |
| Gunslinger | QB | +1 at 275 passing yards |
| Field General | QB | +1 for 2+ passing TDs and no INTs; settle after final |
| Deep Threat | WR/TE | +1 for first 30+ yard reception |
| Safety Blanket | TE | +1 at 5 receptions |
| Big Play Machine | Offensive skill player | +1 for first TD of 40+ yards |
| Clutch Gene | Offensive skill player | +1 for first fourth-quarter TD |
| Automatic | K | +1 for first made FG from 50+ yards |
| Brick Wall | D/ST | +1 for allowing 14 or fewer configured points; settle at final |
| Ball Hawk | D/ST | +1 at 2 takeaways |
| Mr. Reliable | All eligible starters | +1 when final base score reaches 10 |
| Underdog | All eligible starters | +1 when locked projection below 10 and final base score at least 8 |
| Chain Mover | RB/WR/TE | +1 for 4 credited first downs (requires source support) |
| Precision | QB | +1 for at least 20 attempts and 70% completions; final only |
| Home Run Hitter | RB/WR | +1 for 2 gains of 20+ yards |
| Reliable Hands | WR/TE | +1 for 5+ receptions and no fumbles lost; final only |
| Next Level | Eligible player with available progression slot | Generic positive upgrade token; select supported ability or rank increase, no direct undefined point bonus |

## 5. Optional wildcards and utility cards (consumable)

These can be excluded by mode. No permanent negative effects. Random outcomes are seeded/audited; no real money. A wildcard that grants upgrade currency is not a permanent sabotage or an automatic upgrade to an opponent.

| Card | Effect / description | Target / timing |
|---|---|---|
| Mulligan | Discard chosen card and draw replacement from allowed pool | Own inventory; pre-round or live as policy allows |
| Scouting Report | Reveal allowed subset of rival's unplayed hand | Rival; only if league enables hidden-hand reveal |
| Investment | Exchange card for one earned upgrade point | Own progression resource |
| Bench Boost | +25% of selected bench player's eligible positive base score, max +5 | Own designated bench asset; pregame, no double counting lineup |
| Double Down | Seeded +5 or −5 team points at settlement | Own team; optional risk mechanic |
| Bounty Hunter | +5 if selected eligible player scores a qualifying TD after activation | Own starter; future events |
| Contrarian | +5 if lowest-projected locked starter beats positive projection by 50% | Own team; pregame |
| **High Roller** ★ | +8 for target's final base score ≥20; −3 if <10; otherwise 0 | Own starter; pregame; negative downside is temporary/self-imposed |
| Mimic | Copy allowed previously played boost as a new effect, subject to caps | Own eligible player; future only; cannot copy itself |
| Pickpocket | Steal a random eligible unplayed low-power card, if allowed | Rival inventory; atomic transfer and anti-abuse policy |
| Recycler | Recover one eligible previously consumed basic card | Own inventory; restricted pool and once-per-instance limits |
| Overclock | Double one permanent ability's future bonus for this round, within configured cap | Own upgraded player |
| Point Thief | Transfer up to 4 future positive base points from rival to own team | Rival starter; paired ledger entries; one transfer, not double debit |
| Resurrection | Recover one eligible non-limited consumed card | Own inventory; no recursive recovery loops |
| Gambler's Paradise | Draw three eligible cards and choose one; discard others | Own inventory; seed and max hand rules |

★ = initial 12-card suggested MVP pool (4 boosts, 2 sabotage, 2 defenses, 3 permanent upgrades, 1 wildcard). All other cards are backlog, and more complex effects should follow the simplest supported handlers. Do not implement arbitrary scripts to support them. Provide small typed effect and activation policy descriptors. Version each definition and handler, seed tests for caps, correction, timing, target, and negative/positive scoring. No visual rarity system is required.
