# Where things stand

Kept true by whoever worked last. If it says done, it was tested and looked at. If it was not, it says so.

## Playable now

The way in (title, hall of twenty heroes), the **Ruined Temple** rolled from a seed, ten kinds of enemy, the God Under the Lintel, loot, levels, skills, saves, auto-play, phone portrait and landscape, PC.
From level 1 the Paladin clears the temple alone in about five and a half minutes, 250 kills, no deaths, and kills the god in 42 seconds (`balance.js classes=paladin`).

| Part | State |
|---|---|
| Paladin | All 36 skills with their own look, gesture and sound; the Halo (iron candle wheel) and Divine Smite (stone angel) are his alone |
| Ranger, Necromancer, Dragoon | All 36 looks written; signature and great stroke still generic; 8 pairs of skills across classes are still too alike (`unique.mjs --all`) and one Dragoon look names a material that does not exist |
| The other sixteen classes | Playable, balanced by `bal.sh`, all with their own stances and signature; their skills still use the shared effects in `vfx.js`, which is **against rule 3** and is being replaced book by book |
| Vampire | Playable, 36 skills, model and six suits. Icons are drawn by code until they are painted |
| Armour | 180 suits of six interchangeable pieces, nine for each class. Sixty of them are put together from older pieces by `tools/forge/armourer.py` (recipes: `suitbook.py`, bolted shapes: `bolts.py`) and cost nothing; **the critics have not judged them** |
| Weapons, shields, off-hands | 150 models |
| World map | 13 lands, 235 areas, all of the first game's areas and scenarios placed. Only the Ruined Temple can be entered |
| Title | Sculpted, bleeding, "2" |

## Not done, and known

- **The three critics have not yet judged** the heroes, suits, enemies, temple props, townsfolk or the logo. The weapons had one round: of 188, 17 had all three votes. Rule 1 is therefore open for everything that ships today.
- Borrowed weapons (sister games) are **not in the game**: the critics could still pick them out. Their second overhaul (`tools/borrow/finish.py`) was interrupted and has not been judged.
- Sound has been checked for errors, not by ear. Frame rate has not been measured on a real phone.
- First load of an area is about 44 MB.
- Herrington Hollow: the models of 16 houses, 36 pieces of furniture and 58 of its people are made; the town itself is not built.

## Next

1. Research and design of the big systems: the passive tree, sets and builds, things to do while it plays itself, scaling without end.
2. Those systems in the game, for the Paladin first.
3. The remaining sixteen skill books; every class's signature and great stroke.
4. Critics for every model.
5. Herrington Hollow, then the Hollow Vale area by area.
