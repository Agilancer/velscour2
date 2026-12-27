# Where things stand

Kept true by whoever worked last. If it says done, it was tested and looked at. If it was not, it says so.

## Playable now

The way in (title, hall of twenty heroes), a map of 13 lands, and **fourteen of its 235 areas**, each rolled from a seed and walked through on auto-play: the Ruined Temple, Gallows Road, the Weeping Orchard, Thornwood Barrow, the Forsaken Wilds, the Charnel Vaults,
the Skull-Lined Catacombs, Thornwick Motte (a night's siege of a castle), the Moonlit Necropolis, the Desecrated Cathedral, the Fungal Grotto, the Iron Express (a train at full speed), the Infernal Forge, the Frozen Ossuary, and the town. 101 kinds of foe, 14 of them guardians. After a guardian: go on, or stay for the next Night.

| Part | State |
|---|---|
| Twenty classes | All playable, 36 skills each, every one with its own look, gesture and sound (`unique.mjs --all` says 0). Own blows, falls, guards and walks (`src/anim/own/<class>.js`) |
| Hero models | **All twenty approved by all three critics in what they do** (the Paladin, made afresh, since round 13: next line): poses, walks, blows, falls, hands (round 6, `critics/round6/`, 8 to 9) and the forty signs (round 7, `critics/round7/`, 8 to 9). **How they stand** was done anew after a study of the craft (`style/posing.md`) and approved by all three (rounds 8 and 9, `critics/round9/`, 8 to 8.5); what is left is listed in HANDOFF 10.2b. Paint: round 5 (`critics/round5/heroes_paint_*`): artist and technical lead approved 19 of 20 each; the Bard's brooch and the Monk's dust, for which each was sent back, were cured and approved in round 12 (8 each): **the paint of all twenty is approved** |
| The Paladin, moving afresh | At the owner's word: all his deeds new, out of one pack of sword and shield fitted to his body, joints and skin new in nine suits, no mace through the shield any more. Mace on the hip and shield on the back when nobody fights. **Seven plain blows instead of three**, a second death, another guard, another hurt and a ram at the end of the charge, out of free recordings (Mesh2Motion, CC0) brought over with Rokoko in Blender. **Approved in round 13** (`critics/round13/`): 8, 8, 8, no must, after 7.5, 7.5 and 8 in round 12. What is left are shoulds, first of them his left knee, which goes through the shield in the run ([`briefs/paladin_state.md`](briefs/paladin_state.md)) |
| Armour | 180 suits of six interchangeable pieces, nine for each class, 61 of them kitbashed (`tools/forge/armourer.py`, `suitbook.py`). Not judged yet |
| The armoury | New: `armoury.html`, a page of its own beside the game. All twenty heroes, 180 suits whole or in pieces, every weapon, about 68 moves each, slowed down, stopped, stepped through, near or far; the address keeps the picture. All of it opened without a fault (`armoury.js`); the effects of skills are not in it; not tried on a real phone |
| Rings and amulets | Seven of each, sculpted, chosen by rarity. Seen as pictures and on the floor of the game; no critic has judged them |
| Interface | Critics' round 2 (`critics/interface/round2_*`): of 14 screens the artist approves 7, the technical lead 7, motion 11; title, hall, death, options and map by all three. Every [must] of the rest is cured on the code's side and seen by its maker only (HANDOFF 10.1); **round 3 is due** |
| Bag, hall of heroes | New, 27 December: a paper doll with the living hero, who puts on what is touched; the logo never over a hero; all twenty faces at once; six ways between the panels. `ui.js` finds no fault in four sizes; looked at by its maker, no critic yet |
| Things that break | New: 98 models (crates, jars, carts, statues, ice ...) break into pieces of themselves that fall, bounce and lie. 15 to 26 in a room. A finger always breaks what it touches; the hero alone breaks little. Loot, shards and six goods for the crafts fly into the bag. Tested; no critic, no ears yet ([`briefs/smash_state.md`](briefs/smash_state.md)) |
| Homunculus | New: the Black man with the pink scarf from the sister game, with all his work at fire, anvil, tub, bench, grindstone and axe; he trades, blesses and goes back to work. No critic yet ([`briefs/smith_state.md`](briefs/smith_state.md)) |
| The first quarter of an hour | A new hero begins in Herrington Hollow: Homunculus blesses the weapon, the captain gives the first task and a few coins, the alchemist two flasks; on auto 40 seconds, then the Ruined Temple (`first.js`) |
| Weapons, shields, off-hands | About 150. One round of critics: 17 of 188 had all three votes |
| Foes, beasts, pets | All with skeletons and recorded or written motion. Critics' round 2 on the first 22 (`critics/foes/`): artist approves 4, technical lead 6; first round on the next 20: artist 8, technical lead 3. Since then, seen by nobody but their makers: movements of their own for the first 42 (fists that close, faces that look up, own hurts and rises), then for the other 39 as well, stiff loads that no longer stretch, and fourteen of the second twenty mended in the sculpt (a censer on its chain, burning candles, bone wings, a widow's skirt, a coffin lid, threads, flat soles). Ten of the first land have new paint. 57 more wait for their first round |
| Numbers | Hold from level 1 to 100 and past it on Nights (`scale.mjs`, `builds.mjs`) |
| Things to do | The Vigil (now with the Unseen Hand that throws enemies, and the Bookmaker), the Laws, the Duel ([`SYSTEMS.md`](SYSTEMS.md)) |
| Staying alive on auto | The Forge no longer kills those who fight from afar over and over; the Arcane Sorcerer, once the weakest, goes through the whole Forge at its own level (45) with 2 deaths |
| Thornwood Barrow | New: a thorn wood and the inside of a burial mound, six foes, the Barrow Bridegroom, thorns that close behind you. Played to the end by three classes without an error; no critic has seen its models, most of its deeds were seen only in the fight, 472 thousand triangles in a crowd where the guide wants 320 ([`briefs/lands_state.md`](briefs/lands_state.md)) |
| Forsaken Wilds | New: open moor with a burnt inn, a goblin camp, a dig, a den, a bog and an empty pilgrims' camp; six foes and Old Tuskfather, the first ones on four legs; wolves that howl for the next pack, spears one throws back. Nine whole walks (three classes, three seeds) without an error; no critic has seen it ([`briefs/lands_state.md`](briefs/lands_state.md)) |
| Thornwick Motte | New: one night in a castle. Seven assaults of eight in a rolled order, a gate that breaks and is mended, an army in the field, three touch deeds, the Split-Plate Marshal, a dawn. Six classes reached the dawn on auto-play without an error. Nothing bought, all bodies borrowed; no critic has seen it, nobody has listened to it ([`briefs/siege_state.md`](briefs/siege_state.md)) |
| The Sky Lanes | New: five minutes on the deck of a flying cathedral. Nine acts, three tales, four weathers, boats at the rail, a white flag, a duel of the guns, the Red Sky Reckoner who cuts her ropes and takes her wheel. Eight classes were moored on auto-play with 0 to 5 falls. No critic has seen it yet |
| Guides | One for each craft in [`style/`](style/README.md) with numbers and checklists, reference pictures in [`look/`](look/README.md), ready-made ways of working in `.claude/skills`, the critics in `.claude/agents`; `paint.py` and `style.mjs` check against them |
| Tree, builds, relics | One giant tree, 80 builds (four per class), 60 relics |
| Highlights | An option for foes, hero, pets and loot, colour and strength |
| Title | Sculpted, "2", with a heart that beats and an eye that looks; its blood gathers, falls and splashes in the pool. One man under the blood holds the ring of thorns low down with both hands and hauls at it: the Barbarian's own arms, one torn open to both bones, one nailed through with the elbow broken out. Critics' round 5 (`critics/title/round5/`): 8, 8 and 8, three times APPROVE |
| Herrington Hollow | Built, peopled, trading, shut all round (`town.js`) |
| Walls | Every edge of every land has one (`walls.mjs`) |
| What a picture costs (phone, a fight) | About 270 thousand triangles and 110 to 130 draws, from 1,139 thousand and 188; starts after 41 MB instead of 52. Phone frame rate still unmeasured |

## Not done, and known

- **Rule 1 is met by the motion and the paint of all twenty heroes and by their signs; it is open for the rest that ships**: the town's people with the new smith, things that break, suits, props, areas, pets and spells have not had their round. **Foes, round 1, first 22:** artist 2, technical lead 6, animator 0. Their worst common fault, torn far levels, is cured for 133 models (`resheet.py`); 11 of 180 suits still lose more than 3% of their skin on a phone (Ranger's Owl Hour 11%); 57 foes and beasts are still to be judged. **The motion of all 81 upright foes has been gone over since** (`src/anim/own_foes.js`; table in `briefs/foes_motion.md`); no critic has seen it yet.
- **Two heroes strike through their own shields:** the Lancer in 3 of 70 deeds, the Dragon Knight in 5 of 72 (`door.mjs`; HANDOFF 11). Known since the Paladin was measured, not cured.
- **Only the Paladin is to put his weapons away so far.** The owner wants it when he is not in combat; the other nineteen walk through peace with weapon in hand, and nothing is begun for them.
- **Signatures and great strokes:** all twenty classes have both, a scene and a movement of their own for each; no two look or move alike, nor like a skill (`unique.mjs --all` fails if they do; nothing is owed any more). The movements have three approvals each (round 7), the Paladin's two new ones since round 13; the effects round them have been judged by no critic.
- 41 of 810 models have more triangles than their guide allows (`paint.py`), the Carrion Witch's first suit among them.
- **Nobody but its makers has seen:** the bag, the hall, the six ways, the things that break, Homunculus, the Barrow, the Forsaken Wilds, the siege, the Sky Lanes, the armoury, the new motion of 81 foes, the new paint of ten.
- **Gems have no sockets on the gear itself.** Shards fall and are set at Jamie's; the owner asked for "gems for socketed gear".
- Sound has been checked for errors, not by ear. Frame rate has not been measured on a real phone. Whether the page is served has not been seen from here.
- Big flat orange crescents close to the camera in a few Paladin skills; hard edges near necropolis statues; the forge's cracks end in nothing here and there.
- The aura and totem ring is shared by several classes; `cast.js` does not call `land` for walls.
- The gatehouse of Herrington Hollow looks ragged where it is cut open for the camera.
- The train (the Iron Express) can be played; what it still lacks is in `briefs/train_state.md`. The siege, Thornwick Motte, can be played from the bell to the dawn; what it still lacks is in `briefs/siege_state.md`. The airship, the Sky Lanes, can be flown from the tower to the tower; what it still lacks is in `briefs/airship_state.md`. Climb, hunt: on the map, not built.
- The interface: fourteen screens, two rounds of three critics (`critics/interface/`). Approved by all three: title, hall, death, options, map. Fight, questions, guardian, doors, bag, skills, tree, book and shop were changed after round 2 and have not been judged since.

## Next

In this order, with every detail: [`HANDOFF.md`](HANDOFF.md), section 10.
