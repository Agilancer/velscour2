# New bodies for the monsters: where the job stands

The running page of one job. Whoever goes on with it reads this first, and writes here **after every group**, before the pull request. Last written: 31 December 2026.

## What the owner asked for

- Look at every monster of Velscour 2, begin with the ugliest enemies and guardians, and give them new bodies with the credits of their Tripo Studio (all of them may go into it).
- Every body goes before the three critics, seen from sixteen sides. What fails is cured in Blender and by our own tools; only what cannot be saved is made again.
- Recoloured and rebuilt variants are welcome: each with a skin **and** an outline of its own.
- Plenty of zombies. Then the rest of the monsters of `bm`, then those of `velscourtactics`, all of them through the critics, all of them with animations of their own. **No zombie children, ever.**
- Show before and after. Write this page and the handoff all the time, and **push, open and merge a pull request group by group**: computing time is short.

## The groups

| Group | How many | In the game | Critics | Next |
|---|---|---|---|---|
| 1. Bodies from the Tripo Studio | 46 | yes | rounds 34 to 36 and 43: **21 approved by all three**. Of the 16 with two legs three are left: cinderhand (splinters at the hem), minotaur (new fall, not looked at), liar (the lantern needs a bone of its own, as Black Tom's censer has). 14 of the beasts are cured and wait for their second look | judge the 14; then the 8 beasts named below |
| 2. The walking dead | 41 | yes | rounds 37 to 41: **21 approved by all three**, 20 sent back. Those 20 have been cured once more and are before the critics (round 44) | read round 44 |
| 3. Variants on bodies of group 1 | 9 | no, recipes stand in `tools/tripo/bodies.py` (`like=`) | not judged | after group 1, because they share its bodies |
| 4a. The war bands (`bm`: goblins, kobolds, goat-men) | 17 | yes, `src/lands/war_bands`, bodies `tools/borrow/bandbook.py` | round 42: 3 approved by all three (burner, standard, nightram), 14 sent back and cured the same day: shields on the right side of the arm, blows with the hand that holds the weapon, teeth that lie on the neck | judge the 14 again |
| 4b. The household (`bm`: the court) | 21 | yes, `src/lands/household`, bodies `tools/borrow/housebook.py` | not judged | sheets, then a round |
| 4c. The rest of `bm` | about 110 | no | not judged | see below |
| 5. The rest of `velscourtactics` | about 85, to be counted | no | not judged | after group 4 |

**Approved by all three so far (45):** `v_buoy_eater`, `v_char_golem`, `v_court_knight`, `v_heart_warden`, `v_heart_witch`, `v_keel_marrow`, `v_king_hollow`, `v_mercy_tallyman`, `v_moth_archbishop`, `v_root_mole`, `v_root_sexton`, `v_tom_black`, `v_wood_horned`; `band_burner`, `band_standard`, `band_nightram`; `v_heart_hart`, `v_hedge_lion`, `v_hexen_cat`, `v_sluice_beaver`, `v_tom_dog`, `v_wood_thornback`, `v_cove_crab`, `v_hunt_tick`; `dead_` barrowman, bearer, butcher, caller, cinder, digger, driftling, drowner, fork, glutton, gnawer, groom, hatchet, husk, legless, miller, rimewalker, sergeant, shambler, sleeper, tuesday. **All the others stand in the game although the critics sent them back or have not seen them.** They are better than what they replaced, but they are not finished, and nobody is to call them so. Every verdict, word for word: `docs/critics/round34` onwards.

**What is still open on the twenty dead** (cured, not looked at again): abbess (bars between the shins), buoyed (rope, hand), dryking (fingers round the haft: not touched), icicle (ice without a picture now), leechmother (skirt when she lies), lid, lurker, smelter (new words), noose (rope hangs), nurse (cap, colours), open (face), potter (heads smaller), purser (hat, trouser leg), shroud (hem, splinters), slagback (hand on the pick: not touched), stoker (boot), tallow (flames), webbed (silk lies on the skin), wednesday (mushrooms), wife (veil, roses).

**Beasts of group 1 that are not ready:** wisp_toad (tongue not seen in his deed), chitin_emperor (stays a dome when he dies), azimuth_mantis (does not lie on its side), grate_gnawer (tail stands up in rise and fall), hunt_calf (elbow over the back, sinks when it rises), cure_cow (barrel in the floor when it rises), court_hound (eye hollows lost in the veil), trial_alpha (pale; glow of the eyes not looked at from afar). Sisters that share a body and were not built again: gulch_jackal, ebb_jackal, lapis_ear, trial_wolf, erg_king, khep_khepra, abbey_mule, char_hen (erg_king and khep_khepra fail with "the sheet is too small").

**Known at the root, not cured:** the word `stab` in `src/anim/quickfolk.js` is dealt a punch of the left hand, `bash` one of the right hand although the shield is on the left, `stomp` counts before the boot is down. The bands and the household say it in full instead (`'hopb+~jab@.42'`, `'thump+~hook@.54'`, `'thump+quake@.8'`); whoever changes the words themselves must look at everybody who uses them again (round 42, animator).

## Guests: how people without a land get into the game

`src/lands/bring.js`: `COMERS` names the three kinds (`walking_dead`, `war_bands`, `household`). Each has a `guests.js` that says for every land which parties may be there, a `foes.js` (deeds, names, words for moves, voices) and an `index.js`. On a visit at most two parties come, however many kinds could, because every body costs a phone memory; the seed chooses. The next family of `bm`: a book beside `tools/borrow/housebook.py`, a folder like `src/lands/household`, one line in `LATER`, one in `COMERS`, one in `tools/bestiary.mjs`.

## What the zombies' critics want, and what is being done

1. **What names him must be seen on a phone.** Coffin, noose, hayfork, candles, silk, ice, shovel, ladle, mushrooms, crow, flour sack, nurse's cap, leeches: each becomes a real thing of its own (`tools/blend/walking_dead.py`) and keeps its own paint.
2. **An armed man's walk on empty hands** (`puppet`, `totter`, `stalk`, `march`): another walk, or `rest: .95`.
3. **The cast does what its words say**: the hand goes to the thing first, then it throws. No deed shares its word with a blow, and every `atk2` has a word of its own.
4. **Skirts and trouser legs** follow the shins, no boards between the knees, no shards on the floor when they rise.
5. **Whoever has struck does not turn his back** (`lay` with `turn`), wind-ups creep on instead of freezing, `bash` is not for long weapons.
6. **The dead lie still**: heads stay down, nobody rears again.

## How a group goes from raw to merged

1. Build: Tripo bodies `$PY tools/tripo/bake.py <name>`, then `$PY tools/tripo/into.py <name>`; the dead `$PY tools/borrow/deadbook.py <names> --out <dir> --jobs 3`; bodies of the sister games `tools/borrow/monsters.py`. Copy into `assets/models`, then `relief.py --add`, `pack.py`, `skins.py`, `paint.py` for those names. Recipes and words: [FORGE.md](FORGE.md), [ENGINE.md](ENGINE.md).
2. Move: words of `src/anim/quickfolk.js` for whoever has two legs, `quickbeasts.js` for the rest, in the `foes.js` of the land.
3. Look: `node tools/review/judge.js <dir> <names>`, then the three critics on at most twenty bodies a round (`.claude/skills/critics-round`). Eight and APPROVE from each, or it is cured and judged again.
4. Papers (this page, STATUS, HANDOFF 10, 11 and 14, [BESTIARY.md](BESTIARY.md)), `node tools/bestiary.mjs`, portraits `node tools/review/foefaces.js`, tests of the skill `ship`, pull request, merge.

Blender is on this machine only as a Python module (`/opt/bl/venv/bin/python`, `import bpy`). A tool that wants the program itself gets a small stand-in through `BLENDER=<script>` that runs `-P script -- args` under that module.

**Free Retry** exists only in the Studio's own window. If a body cannot be saved, the owner is told which one and why and presses it; we never pay for a second version unasked. So far no body has needed it.

## Group 4, `bm`: what is known

150 of its bodies were fit for use and not in this game; 38 are in now (17 war bands, 21 household); 80 have 65 bones, most of the rest 45 to 60. Dragons have 109 to 115 bones at 57,000 triangles and must be thinned to 21,000 (foes) or 27,000 (guardians). Left out for good: `zombie_boy_*`, `zombie_girl_*`. Next: `dawn_*` (walks out of the box like the court did), `legend_*` (guardians), knights and necromancers (standing with arms out, like the dead), night demons, mannequins, then what has no human skeleton: worms, spiders, werebat, harpies, dragons. The sister repositories are only read, never written to.

**Room:** the public page may weigh 1 GB. Possible without loss: ambience at a lower rate (18 MB, done), `docs` and `tools` off the public page (44 MB, needs a setting of the repository: ask the owner). The soundtrack is not touched without asking.
