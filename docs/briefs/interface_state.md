# The interface: where it stands

27 December 2026. The rules: [`style/interface.md`](../style/interface.md). What the critics said: `docs/critics/interface/`. The long list of what was cured after each round: [`HANDOFF.md`](../HANDOFF.md), 10.1. This page is for whoever holds round 3.

## New since round 2, judged by nobody
| Screen | What is new | Picture |
|---|---|---|
| Bag | a paper doll: the living hero in a vaulted chamber, places for gear round them; touch a thing and the hero wears it; one list of differences; segments Gear, Gems (with the goods for the crafts), All numbers | `tools/review/bag.js <out> 390x844` |
| Hall of heroes | the chosen hero large, the logo in a place of its own, all twenty faces in sight | `tools/review/hall.js <out> 390x844 paladin,lancer` |
| The six ways | a bar in the foot (upright), a rail (lying) or a column (desk): Bag, Skills, The God, Debts, Map, Settings. Not in a shop | every panel in `ui.js` |
| Skills, God, Debts, Map, Settings | made to fit beside the bar | `tools/review/ui_all.sh <out>` |
| First visit to the Hollow | who sees a new hero off, and what they say | `tools/tests/first.js <out> paladin` |
| Things to tap | a word the first two times ("Jars, crates, saints: tap one and it breaks") | `tools/tests/smash.js` |

## How the ways work
`WAYS` in `src/ui/hud.js` lists them; `nav.ways` is the bar, `css/ways.css` its three shapes; `open`, `close` and `owes` in `hud.js`. `#ui.tabbed .panel` gives way to the bar. `tools/tests/panels.js` goes from every panel to every other one and counts what is left behind.

## Tested
`panels.js`: no fault at 390x844 and 844x390; not run at 1280x720 and 390x664. `ui.js` said 0 wrong for bag, skills and settings at 390x844 and for the bag at 1280x720 **before** the last helpers' work was merged; the numbers after the merge are in HANDOFF 10.1.

## For round 3
1. `bash tools/review/ui_all.sh <out>`, then `bag.js` and `hall.js` at four sizes, `python3 tools/ui/sheet.py`; three critics, pictures only.
2. Look first at: the skills lying down (the six places used to wrap), small pictures in the bag at three pixels to one, a long weapon that swings to the rim, the hero half hidden in the first second of the Hollow.
3. Then `docs/look/interface.jpg` anew.
4. Wished for and not begun: **sockets shown on the gear itself**, with a shard dragged or tapped into them (the owner: "gems for socketed gear"); the great skill in the book of skills; skulls of one size on the demons' cards; what +5, +10 and +20 bring at the hammer; the small sheets of things shot again under the new lamps.
