# Where things stand

Kept true by whoever worked last. If it says done, it was tested and looked at. If it was not, it says so.

## Playable now

The way in (title, hall of twenty heroes), a map of 13 lands, and **ten of its 235 areas**, each rolled from a seed and walked through on auto-play: the Ruined Temple, Gallows Road, the Weeping Orchard, the Charnel Vaults,
the Skull-Lined Catacombs, the Moonlit Necropolis, the Desecrated Cathedral, the Fungal Grotto, the Infernal Forge, the Frozen Ossuary. 66 kinds of foe, 11 of them guardians. After a guardian: go on, or stay for the next Night.

| Part | State |
|---|---|
| Twenty classes | All playable, 36 skills each, every one with its own look, gesture and sound (`unique.mjs --all` says 0). Own blows, falls, guards and walks: being written (`own_a.js`, `own_b.js`) |
| Hero models | Critics' round 2: **all twenty rejected**, 5 to 7.5 (`critics/round2/`). The shared faults are fixed since; round 3 is next |
| Armour | 180 suits of six interchangeable pieces, nine for each class, 61 of them kitbashed (`tools/forge/armourer.py`, `suitbook.py`). Not judged yet |
| Weapons, shields, off-hands | About 150. One round of critics: 17 of 188 had all three votes |
| Foes, beasts, pets | All with skeletons and recorded or written motion; every skin cut apart where it was fused. Not judged since |
| Numbers | Hold from level 1 to 100 and past it on Nights (`scale.mjs`, `builds.mjs`) |
| Things to do | The Vigil, the Laws, the Duel ([`SYSTEMS.md`](SYSTEMS.md)) |
| Tree, builds, relics | One giant tree, 80 builds (four per class), 60 relics |
| Highlights | An option for foes, hero, pets and loot, colour and strength |
| Title | Sculpted, bleeding, "2" |
| Herrington Hollow | Built, peopled, trading, shut all round (`town.js`) |
| Walls | Every edge of every land has one (`walls.mjs`) |
| What a picture costs (phone, a fight) | About 270 thousand triangles and 110 to 130 draws, from 1,139 thousand and 188; starts after 41 MB instead of 52. Phone frame rate still unmeasured |

## Not done, and known

- **Rule 1 is open** for everything that ships: no hero has all three votes yet; foes, suits, props, areas, pets and spells have not had their round.
- Sound has been checked for errors, not by ear. Frame rate has not been measured on a real phone. Whether the page is served has not been seen from here.
- Big flat orange crescents close to the camera in a few Paladin skills; hard edges near necropolis statues; the forge's cracks end in nothing here and there.
- The aura and totem ring is shared by several classes; `cast.js` does not call `land` for walls.
- The gatehouse of Herrington Hollow looks ragged where it is cut open for the camera.
- The train (the Iron Express) is being built and can be walked through; airship, siege, climb, hunt: on the map, not built.
- The interface is being redrawn.

## Next

1. Heroes until all three critics approve all twenty; then foes and beasts; then suits, pets, props, spells.
2. The interface: every screen, three sizes.
3. The train finished, then the airship and the next lands.
4. The Vigil's second batch.
