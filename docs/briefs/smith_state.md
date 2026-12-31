# Homunculus and his smithy: where it stands

27 December 2026. The owner's words are in [`STYLE_DIRECTIVE.md`](../STYLE_DIRECTIVE.md), section 1: he is a Black man, as in the sister games, with the same pink scarf, and may be taken from Bellmourn with all his animations and his smithing station. So he was. He is proud, kind and solemn, a paladin of the Light who keeps a smithy; he is never the butt of a joke about how he looks.

## What there is
- **The man himself** (`npc_smith.glb`): bald, black beard, brown skin, pink scarf, linen shirt, leather apron. He keeps the skeleton he came with, 53 bones and every finger, and plays 27 whole clips on it, bent until each tool meets what it is for to within 9 mm.
- **His yard**: the hearth with bellows, anvil, tub, a filing bench, the grindstone, and Varrow, his great axe, on a rack.
- **His day**: iron out of the fire, on to the anvil, under the hammer, into the tub; a blade filed and ground; the axe polished and wished good morning. Whoever comes to trade is waited on: the work is put down, he comes to the front and talks.
- **He is in the game** since 27 December 2026. The old smith comes back for one visit with `?smith=0`. The switch is `NEW_SMITH` in `src/data/smithy.js`; when he has been judged, take out the switch and the old model (`npc_upgrade.glb`).

## Where it is
| File | What |
|---|---|
| `src/data/smithy.js` | where he stands, how large things are, how he holds them. Three read it: the game, the clip maker, the builder of the yard |
| `src/live/smithy.js` | his day, his tools, what glows, steams and rings |
| `src/anim/smithrig.js`, `assets/smith/clips.bin` | the rig that plays his clips |
| `src/data/hollow.js` | what he says at work (`WORK`, `AXE`) |
| `tools/borrow/smith.py`, `smithclips.mjs`, `smithy.py` | body, clips and yard made again from the sister game's folder (read only). `smithclips.mjs --check` says how near every tool comes |
| `tools/review/smithy.js`, `ground.js`, `lightness.py` | pictures of every station; where one can walk in his yard, as text; how light a model's paint is |

## Tested
`town.js` upright and lying, two classes: no error, no fault, every keeper trades, a tap finds him. `first.js`: a new hero is blessed by him and leaves by themselves. Looked at by the one who merged him: anvil, fire, front, bench, wheel, the yard at the game's distance, the shop on a phone lying down.

## Open
1. **His gestures are approved (round 34); his model and his work are not.** His gestures got 7 from all three in [round 32](../critics/round32/animator.md) and were cured; on 31 December his work was solved again so that no wrist or shoulder goes beyond what a body can (`bounds.mjs npc_smith`). Round 33 gave his gestures 7.5, 7, 7 and 7.0 for boots that walked while he talked and a hand before his face; both are cured (`smithrig.js`: a gesture is laid from the spine up). Round 34 approved his gestures: 8, 8, 8 and 8.2. His model and his work: all three, on `smithy.js` sheets.
2. From the game's distance the hearth's hood stands before him when he is at the axe and partly at the fire: turn the hearth or cut the hood away as roofs are.
3. In the yard he is small and the ground round him dark: the scarf is what one sees first, which is right, but the hammer hardly reads.
4. His sounds (`smith_*`) have not been heard by anybody.
5. `paint.py` calls one thing too heavy: `h_smith_kit`, 16.5 thousand triangles where a prop may have 9. It is seven tools in one file.
6. Not looked at: the tub enlarged, a phone held upright at every station.
