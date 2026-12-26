# Where things stand

Kept true by whoever worked last. If it says done, it was tested and looked at. If it was not, it says so.

## Playable now

The way in (title, hall of twenty heroes), a map of 13 lands, and **fourteen of its 235 areas**, each rolled from a seed and walked through on auto-play: the Ruined Temple, Gallows Road, the Weeping Orchard, Thornwood Barrow, the Forsaken Wilds, the Charnel Vaults,
the Skull-Lined Catacombs, Thornwick Motte (a night's siege of a castle), the Moonlit Necropolis, the Desecrated Cathedral, the Fungal Grotto, the Iron Express (a train at full speed), the Infernal Forge, the Frozen Ossuary, and the town. 101 kinds of foe, 14 of them guardians. After a guardian: go on, or stay for the next Night.

| Part | State |
|---|---|
| Twenty classes | All playable, 36 skills each, every one with its own look, gesture and sound (`unique.mjs --all` says 0). Own blows, falls, guards and walks (`own_a.js`, `own_b.js`) |
| Hero models | Critics' round 4 (`critics/round4/`): artist approves 17 of 20, technical lead 18 of 20 (round 3: 4 and 9). Open there: Death Knight, Dragoon, Slime Lord. The black steps round every outline and the flashing insides of coats are cured for everybody; the paint points that are left are being worked off, then round 5 |
| Armour | 180 suits of six interchangeable pieces, nine for each class, 61 of them kitbashed (`tools/forge/armourer.py`, `suitbook.py`). Not judged yet |
| Rings and amulets | Seven of each, sculpted, chosen by rarity. Seen as pictures and on the floor of the game; no critic has judged them |
| Interface | Critics' round 1: the title passes, the other screens do not yet (5.5 to 7.5); cures under way, then round 2 |
| Weapons, shields, off-hands | About 150. One round of critics: 17 of 188 had all three votes |
| Foes, beasts, pets | All with skeletons and recorded or written motion; every skin cut apart where it was fused. Not judged since |
| Numbers | Hold from level 1 to 100 and past it on Nights (`scale.mjs`, `builds.mjs`) |
| Things to do | The Vigil (now with the Unseen Hand that throws enemies, and the Bookmaker), the Laws, the Duel ([`SYSTEMS.md`](SYSTEMS.md)) |
| Staying alive on auto | The Forge no longer kills those who fight from afar over and over; the Arcane Sorcerer, once the weakest, goes through the whole Forge at its own level (45) with 2 deaths |
| Thornwood Barrow | New: a thorn wood and the inside of a burial mound, six foes, the Barrow Bridegroom, thorns that close behind you. Played to the end by three classes without an error; no critic has seen its models, most of its deeds were seen only in the fight, 472 thousand triangles in a crowd where the guide wants 320 ([`briefs/lands_state.md`](briefs/lands_state.md)) |
| Forsaken Wilds | New: open moor with a burnt inn, a goblin camp, a dig, a den, a bog and an empty pilgrims' camp; six foes and Old Tuskfather, the first ones on four legs; wolves that howl for the next pack, spears one throws back. Nine whole walks (three classes, three seeds) without an error; no critic has seen it ([`briefs/lands_state.md`](briefs/lands_state.md)) |
| Thornwick Motte | New: one night in a castle. Seven assaults of eight in a rolled order, a gate that breaks and is mended, an army in the field, three touch deeds, the Split-Plate Marshal, a dawn. Six classes reached the dawn on auto-play without an error. Nothing bought, all bodies borrowed; no critic has seen it, nobody has listened to it, 1.5 MB over the fetching limit on low ([`briefs/siege_state.md`](briefs/siege_state.md)) |
| Guides | One for each craft in [`style/`](style/README.md) with numbers and checklists, reference pictures in [`look/`](look/README.md), ready-made ways of working in `.claude/skills`, the critics in `.claude/agents`; `paint.py` and `style.mjs` check against them |
| Tree, builds, relics | One giant tree, 80 builds (four per class), 60 relics |
| Highlights | An option for foes, hero, pets and loot, colour and strength |
| Title | Sculpted, "2", with a heart that beats and an eye that looks; its blood gathers, falls and splashes in the pool, two flayed arms haul the ring of thorns down. Critics' round 3 (`critics/title/round3/`): 8.5, 8 and 8.5, three times APPROVE |
| Herrington Hollow | Built, peopled, trading, shut all round (`town.js`) |
| Walls | Every edge of every land has one (`walls.mjs`) |
| What a picture costs (phone, a fight) | About 270 thousand triangles and 110 to 130 draws, from 1,139 thousand and 188; starts after 41 MB instead of 52. Phone frame rate still unmeasured |

## Not done, and known

- **Rule 1 is open** for everything that ships: two of the three critics approve 17 and 18 of the twenty heroes, the animator's round is under way; suits, props, areas, pets and spells have not had their round. **Foes, round 1, first 22:** artist 2, technical lead 6, animator 0. Their worst common fault, torn far levels, is cured for 133 models (`resheet.py`); 11 of 180 suits still lose more than 3% of their skin on a phone (Ranger's Owl Hour 11%); 77 foes and beasts are still to be judged.
- **Signatures and great strokes:** all twenty classes have both, and no two scenes look alike, nor like a skill (`unique.mjs --all` fails if they do). Five great strokes still move like another skill and 25 signs have no gesture in their book; the animators have them. No critic has judged any of them.
- 41 of 719 models have more triangles than their guide allows (`paint.py`).
- Sound has been checked for errors, not by ear. Frame rate has not been measured on a real phone. Whether the page is served has not been seen from here.
- Big flat orange crescents close to the camera in a few Paladin skills; hard edges near necropolis statues; the forge's cracks end in nothing here and there.
- The aura and totem ring is shared by several classes; `cast.js` does not call `land` for walls.
- The gatehouse of Herrington Hollow looks ragged where it is cut open for the camera.
- The train (the Iron Express) can be played; what it still lacks is in `briefs/train_state.md`. The siege, Thornwick Motte, can be played from the bell to the dawn; what it still lacks is in `briefs/siege_state.md`. Airship: brief written. Climb, hunt: on the map, not built.
- The interface is new (sculpted frames, portraits, the living hero in the bag); all fourteen screens have been looked at in three sizes, no critic has seen it yet.

## Next

In this order, with every detail: [`HANDOFF.md`](HANDOFF.md), section 10.
