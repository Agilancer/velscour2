# New bodies for the monsters: where the job stands

The running page of one job. Whoever goes on with it reads this first, and writes here **after every group**, before the pull request. Last written: 31 December 2026.

## What the owner asked for

- Look at every monster of Velscour 2, begin with the ugliest enemies and guardians, and give them new bodies with the credits of their Tripo Studio (all of them may go into it).
- Every body goes before the three critics, seen from sixteen sides. What fails is cured in Blender and by our own tools; only what cannot be saved is made again.
- Recoloured and rebuilt variants are welcome: each with a skin **and** an outline of its own.
- Plenty of zombies. Then the rest of the monsters of `bm`, then those of `velscourtactics`, all of them through the critics, all of them with animations of their own. **No zombie children, ever.**
- Show before and after. Write this page and the handoff all the time, and **push, open and merge a pull request group by group**: computing time is short.

## Start here: where it was left, and the next ten steps

**145 new bodies are in the game; 71 are approved by all three critics.** Nothing is half done in the tree: every body named here is built, installed, passes `skins.py` and `paint.py`, and plays. What is missing is the critics' second look, and what they ask for then.

1. **Draw the sheets of what was cured and not looked at again**: `bash tools/review/ring.sh <folder> <names>` (a minute a body, two side by side at most). The lists are under "Cured, waiting" below. Those of the 12 dead, 9 bands, 7 beasts and the minotaur were drawn on 31 December, but they lay outside the repository: draw them again.
2. **Hold rounds 49 to 52** with [`briefs/bodies_round.md`](briefs/bodies_round.md), at most twenty bodies each: 49 = 7 beasts, minotaur, cinderhand, liar, 9 bands; 50 = the 12 dead; 51 = the 17 of the household; 52 = the 15 of the Long Watch. Verdicts into `docs/critics/round<N>/`.
3. Whoever has 8 or more and APPROVE from all three goes into the list below. **Two sheets of a round count together; one critic's old yes stays a yes only if the body has not been changed in what they judge.**
4. Cure the three dead nobody has touched yet: `dead_buoyed`, `dead_dryking`, `dead_noose` (table below).
5. Cure the household's and the watch's motion that was left open (table below).
6. The 8 beasts that are not ready, then the nine variants that share their bodies.
7. The next family of `bm`, by the list in "Group 4".
8. After **every** group: this page, STATUS, HANDOFF 10, 11, 14, [BESTIARY.md](BESTIARY.md), tests of the skill `ship`, pull request, merge. Do not wait for the critics to merge: what stands in the game is better than what it replaced, as long as this page says who is not approved.
9. No more credits: about 35 are left in the Studio and a body costs 50. Free Retry can only be pressed by the owner, in the Studio's window; no body has needed it.
10. Never: zombie children; the soundtrack; writing into the sister repositories.

## The groups

| Group | How many | In the game | Approved by all three | Next |
|---|---|---|---|---|
| 1. Bodies from the Tripo Studio | 46 | yes | **28** (rounds 34 to 36, 43, 45) | 10 cured and waiting, 8 not ready |
| 2. The walking dead | 41 | yes, `src/lands/walking_dead`, bodies `tools/borrow/deadbook.py` | **26** (rounds 37 to 41, 44) | 12 cured and waiting, 3 untouched |
| 3. Variants on bodies of group 1 | 9 | no, recipes stand in `tools/tripo/bodies.py` (`like=`) | not judged | after group 1, because they share its bodies |
| 4a. The war bands (`bm`: goblins, kobolds, goat-men) | 17 | yes, `src/lands/war_bands`, bodies `tools/borrow/bandbook.py` | **8** (rounds 42, 46) | 9 cured and waiting |
| 4b. The household (`bm`: `court_*`) | 21 | yes, `src/lands/household`, bodies `tools/borrow/housebook.py` | **4** (round 47) | 17 cured in part and waiting |
| 4c. The Long Watch (`bm`: `dawn_*`) | 20 | yes, `src/lands/long_watch`, bodies `tools/borrow/watchbook.py` | **5** (round 48) | 15 cured in part and waiting |
| 4d. The rest of `bm` | about 70 | no | not judged | see "Group 4" |
| 5. `velscourtactics` | 2 that `bm` does not have | no | | with group 4 |

**Approved by all three (71):**
- Studio (28): `v_` beak_crow, buoy_eater, char_golem, court_hart, court_knight, cove_crab, heart_hart, heart_warden, heart_witch, hedge_lion, hexen_cat, hunt_tick, keel_marrow, king_hollow, mercy_tallyman, mire_mother, moth_archbishop, root_mole, root_sexton, sluice_beaver, tom_black, tom_dog, trek_camel, trek_jackal, wood_horned, wood_thornback, wood_wolf, zigg_bull.
- Dead (26): `dead_` barrowman, bearer, butcher, caller, cinder, digger, driftling, drowner, fork, glutton, gnawer, groom, hatchet, husk, legless, lid, lurker, miller, open, rimewalker, sergeant, shambler, sleeper, smelter, tuesday, wednesday.
- Bands (8): `band_` burner, fuse, gilded, javeliner, nightram, standard, toothreader, tunneler.
- Household (4): `house_` feast, glass, marshal, matron.
- Long Watch (5): `watch_` bastion, chime, jack, lockbook, orderly.

**All the others stand in the game although the critics sent them back.** They are better than what they replaced, but they are not finished, and nobody is to call them so. Every verdict, word for word: `docs/critics/round34` to `round48`.

### Cured, waiting for their next look

What was changed after the verdict. "Seen" means that the author looked at it afterwards; no critic has.

| Who | What was done |
|---|---|
| `v_resin_frill`, `v_hunt_moon_eater`, `v_djinn_tortoise`, `v_redoubt_elephant`, `v_crater_scorpion`, `v_mire_pony` | round 45: windows of resin painted instead of cut; torn pale throat and uneven ribs; deaths taken from another side where the body tipped (`lies.as`), blows of their own (`TREAD`, `STING`), no limb under the floor (`laid` in `corpse.js`) |
| `v_silk_duchess` | three deaths of her own; she stays down now (seen); collar stiff, husbands darker |
| `v_hedge_minotaur` | another fall |
| `v_char_cinderhand` | **not cured**: round 43 saw black splinters beside the hem on the side of the burnt arm. The sweep for loose splinters (`swept` in `tools/tripo/into.py`) found none, so they hang on the body: look at a crop first |
| `v_cove_liar` | his lantern has two bones of its own and swings from his fingers (`chains` in `bodies.py`, `hangs` in `src/lands/wreckers_cove/foes.js`); not seen yet |
| `dead_` abbess, icicle, leechmother, nurse, potter, purser, shroud, slagback, stoker, tallow, webbed, wife | rebuilt after round 44: hems split by two strides, ice in its own colours, veil in 27 folds, thinner silk, other falls |
| `band_` bailiff, doorman, knocker, nanny, pike, piper, snatcher, templebuck, wick | rebuilt after round 46: grips, deeds, falls, a sack instead of guts, the cage on the belt |
| all of `house_` but the four approved | round 47: **held by the grip** (see "Known at the root"), whatever they hold is duller and darker than the head, the ladle right way up, a wooden pail for the painter, jars outside the belly, a chain for the Keeper, a wheel-headed mace and a wheel on the back for the Clockmaker, moss a third as much, new words for five blows (seen: captain, framer, kennelmaster, star reader, great work: every one strikes before himself now) |
| all of `watch_` but the five approved | round 48: the same grips and the same dulling, bucket in ox-blood, the glass man dark with pale crown and fists, grey iron for the butcher, the jailer in three colours, grooves between the three faces, new words for seven blows (seen: bridgeman, brine, garrow, mask duke, warrant) |

The four and five that are approved were built again too, with the better grips and duller weapons; nothing else about them was changed.

### Still open, with the cure the critic named

| Who | What | Cure |
|---|---|---|
| dead_buoyed | right hand behind the shoulder when he walks; blunt rope ends | keep the hand before the hip; fray the ends |
| dead_dryking | flat hand on the haft | close the fingers (`I.fingers`) |
| dead_noose | the ring hangs loose behind the skull; the rope flies up when he turns | ring on the neck; limit the chain to 35 and 60 degrees |
| house_keeper, clockmaker, lector, marshal | what the dead hold hovers over them or stands up out of them | drop it at .60 to .90 s, flat beside them: no word for this exists yet, `src/anim/load.js` (what comes off when he falls) is the nearest |
| house_striker | corpse holds its fists up | from 1.20 both forearms and hands at `[.80, -.12, .58]` |
| house_jarmother | right arm frozen at shoulder height in walk and run | upper arm `[.50, -.84, .10]`, forearm `[.20, -.55, .80]`, held .75 |
| house_indexer | the paper fans stretch when the arms go up | both fans wholly on `chest` |
| house_quartermaster | knee plates hang on the other leg | `legs=1.6` is set; look whether it was enough, then `node tools/tests/webs.mjs` |
| house_clockmaker | a brown hand and a red patch lie on the back of the cloak | clone plain cloth over them |
| great work, clockmaker, duchess, jarmother, painter, striker; chime, dune, sinker, maskduke, garrow | they turn on past the foe after the hit | stop the hips within .10 s (`lay: { atk: { turn: 50..70 } }`) |
| watch_crab | the trunk stands up again in `dieB` | `falls: 'B4 B2,...'`, no lean after 1.2 s |
| watch_lens | the telescope stands upright on the corpse | neck and head along the trunk from 1.2 s, rolled to one side |
| watch_sinker | a dead forearm holds the iron ball 50 cm up | forearm and hand along the floor from `'fall'` on |
| watch_pinion | right arm wrung backwards when he walks | `keep: { right: .9, left: .9 }` with `aR: [.44, -.86, .06]`, `fR: [.26, -.62, .72]` |
| watch_warden | the stump of a neck stands up behind the head | cut it at the collar and close the hole |
| portraits | the picture in the bestiary cuts off the heads of `watch_lens`, `house_clockmaker` and `house_quartermaster`, because something wide or high stands on them | a wider frame for them in `tools/review/foefaces.js`, then `ids=...` |
| watch_dune | the eyes were smeared shut | sockets with a small light are painted in; look whether they read |

**Beasts of group 1 that are not ready (8):** wisp_toad (tongue not seen in his deed), chitin_emperor (stays a dome when he dies), azimuth_mantis (does not lie on its side), grate_gnawer (tail stands up in rise and fall), hunt_calf (elbow over the back, sinks when it rises), cure_cow (barrel in the floor when it rises), court_hound (eye hollows lost in the veil), trial_alpha (pale; glow of the eyes not looked at from afar). Sisters that share a body and were not built again: gulch_jackal, ebb_jackal, lapis_ear, trial_wolf, erg_king, khep_khepra, abbey_mule, char_hen (erg_king and khep_khepra fail with "the sheet is too small").

**Known at the root:**
- **Our own weapons (`w_...`) have their nought where the hand goes; the borrowed ones (`maces/...`, `axes/...`) at their lower end.** `grip` and `pole` in `tools/borrow/bandbook.py` know the difference since round 48. Before that fists sat on blades and among the prongs of tridents.
- The word `stab` in `src/anim/quickfolk.js` is dealt a punch of the left hand, `bash` one of the right hand although the shield is on the left, `stomp` counts before the boot is down, `lance` rolls a shield arm over, the gait `glide` makes whoever has legs float. Say it in full instead (`'hopb+~jab@.42'`, `'thump+~hook@.54'`, `'thump+quake@.8'`); whoever changes the words themselves must look at everybody who uses them again.
- `crush` and the last part of `war2` run on into the next leap of their recording: the hero hangs in the air after the hit (round 48). Cut their ends in `src/anim/foes_moves.js`, then look at everybody who uses them.

## Guests: how people without a land get into the game

`src/lands/bring.js`: `COMERS` names the four kinds (`walking_dead`, `war_bands`, `household`, `long_watch`). Each has a `guests.js` that says for every land which parties may be there, a `foes.js` (deeds, names, words for moves, voices) and an `index.js`. On a visit at most two parties come, however many kinds could, because every body costs a phone memory; the seed chooses. The next family of `bm`: a book beside `tools/borrow/watchbook.py`, a folder like `src/lands/long_watch`, one line in `LATER`, one in `COMERS`, one in `tools/bestiary.mjs`.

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
3. Look: `DIR=<dir> $PY tools/review/turns.py out.jpg <names>` right after the build (seconds, no browser), then `bash tools/review/ring.sh <dir> <names>` for the sheets, then the three critics on at most twenty bodies a round (`.claude/skills/critics-round`). Eight and APPROVE from each, or it is cured and judged again.
4. Papers (this page, STATUS, HANDOFF 10, 11 and 14, [BESTIARY.md](BESTIARY.md)), `node tools/bestiary.mjs`, portraits `node tools/review/foefaces.js`, tests of the skill `ship`, pull request, merge.

Blender is on this machine only as a Python module (`/opt/bl/venv/bin/python`, `import bpy`). A tool that wants the program itself gets the stand-in: `BLENDER=$PWD/tools/blend/window.py`. The things the dead and the bands carry: `BLENDER=$PWD/tools/blend/window.py /opt/bl/venv/bin/python tools/blend/quickplace.py walking_dead <names> --out <dir> --raw <dir2> --things <dir>/things.js`, then copy into `tools/borrow/props/` (`war_bands` likewise).

**Free Retry** exists only in the Studio's own window. If a body cannot be saved, the owner is told which one and why and presses it; we never pay for a second version unasked. So far no body has needed it.

## What a new machine needs for this job

- **The sister repositories** (`Agilancer/bm`, `Agilancer/velscourtactics`, `Agilancer/velscour`), read only, side by side in one folder: `SISTERS=<folder>` (`/home/user/agilancer` here). Without `bm` no body of groups 2 and 4 can be built again; their finished models are in `assets/models`.
- **The raw bodies from the Studio** (46, 750 MB) are not in the repository. Their numbers are in `tools/meshy/ledger.json` (`tripo.id`): with the owner's Tripo account connected, `tripo_get_model_task` with that number gives the model, `tripo_export_model` and `tripo_get_model_export` the file; both are free. Then `$PY tools/tripo/open.py raw.glb plain.glb` into `$TRIPO/<name>/`, `$PY tools/tripo/bake.py <name>` (makes `low.npz`, 40 s) and `$PY tools/tripo/into.py <name> --out <dir>`. **Signed links are never written down.**
- Python: `. tools/meshy/env.sh` gives `$PY`; Blender's module lives in `/opt/bl/venv` (`tools/setup.sh`).

## Group 4, `bm`: what is left, by name

156 bodies there; 59 are used. The zombie children (5) are left out for good. In `assets/monsters` of `bm`:

| Family | Bodies | Remarks |
|---|---|---|
| more of the Long Watch | `dawn_` coronet, hrymgar, maldrec, oswin, pitrat, rift, roadpox, skrat, skrit, sortie, sorvane, stonejaw | same skeleton as the twenty: a line each in `watchbook.py`. **Take these first: an hour's work** |
| guardians | `legend_` castellan, gorehorn, gravewarden, greatworm, grubnash, heart, moon_eater, mother_pox, rothgar, sleeper, spiderqueen, storm_mother | guardians (up to 27,000 triangles); not all are people |
| the black order | necromancer, _2, _3, _f1, _f2, _lord, _lord_2; evil_wizard; possessed_knight_1 to 3; plague_knight_black, _red; skeleton_knight_giant | stand with arms out, like the dead: `deadbook.py` is the pattern |
| demons and dolls | night_demon_black, _blue, _red; mannequin_1 to 3; gate_flayer, gut_cook, eye_collector, wax_scholar, brine_walker, salt_lobber, lamplighter, toll_eater | most have two legs |
| wings and many legs | harpy_queen, harpy_warrior, harpy_undead_1, _2; werebat; spider_black, _red; flesh_spider_demon; glass_widow; crab_monster; cinder_mantis; brass_strider; iron_parasite; crown_leech | `quickbeasts.js`; kinds `flyer`, `crawler` in `tools/tripo/bodies.py` show how |
| beasts and worms | worm_1, _2; chain_mastiff; fen_bellmaw; lanternjaw; sporeback; gravehart; abyssal_mouth; bone_hydra; barrow_wheel | |
| dragons | dragon_black, _green, _red, _undead; dragonling_black, _undead | 109 to 115 bones, 57,000 triangles: thin to 21,000 or 27,000 |
| not enemies | velscour_knight_1 to 6, velscour_lancer, _2, _3; zombie_rig | heroes' bodies and an empty skeleton: leave them, or ask |

## Group 5, `velscourtactics`

`assets/models/foes` holds 88 files. Compared by name on 31 December: 79 of them are bodies of `bm` under the same name, six ghouls and the ogre are in this game already, and only **two are new: `magus_necromancer` and `crab`**. So this group is two bodies, once group 4 is done; do them with the black order and with the many-legged. (Four of the same name were opened, dragon_black, harpy_queen, worm_1, spider_red: the same number of triangles in both. The others were not opened.) Its `zombie_boy_*` and `zombie_girl_*` stay out.

**Room:** the public page may weigh 1 GB. Possible without loss: ambience at a lower rate (18 MB, done), `docs` and `tools` off the public page (44 MB, needs a setting of the repository: ask the owner). The soundtrack is not touched without asking.
