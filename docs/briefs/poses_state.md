# Everybody stands and moves anew: where it is, and how to go on

*Stands merged into `main` (pull request 103); work goes on on `claude/pose-deeds`. Begun on branch `claude/pose-overhaul`, 28 December 2026 from `main` c7caaca. Written so that somebody who has never seen this work can go on with it. The state of each body is in the table at the end; correct it whenever you stop.*

## 1. What the owner wants

Every character's stand, walk, blows and small deeds made new **from zero**: "Completely restart, do not use any of the original pose." "New written everything." "Make sure every single animation for every character is redone." "Make sure their hips and shoulders are placed properly." "Watch frame by frame on the swinging and stabbing animations." "The Dragoon shouldn't have a shield: the spear as a two-handed weapon, spinning it and throwing it and doing huge leaps." "Just make sure it looks good in the end." Of the Ranger, the first one done this way: "She's looking so much better!"

- Before and after pictures as it goes, **large and from the front**. That view decides; tests and critics' votes prove nothing to the owner.
- Nobody crouches. A weapon is used as it is really used. The sword hand sits under the crossguard.
- **In two parts** (the owner, 28 December: "Once all the characters are done, push PR and merge, then continue on with the rest"): first the twenty heroes, critics, tests, pull request, merge; then foes, guardians, townspeople and beasts on a new branch from `main`, the same way. Commit, push, pull request and merge are allowed for each part **once it is done and checked**. Not allowed without a yes for that very call: any paid generator. Any add-on for Blender: ask first (none was needed).

The owner's own long brief (`velscour2_3d_models_poses_overhaul_prompt.md`) lies on their machine beside the main checkout and is not in this public repository. Its essence:

| Thing | Number |
|---|---|
| Weight | 60 to 75 % on one leg; pit of the neck, pelvis and that ankle on one plumb line |
| Hips against chest | hips roll 4 to 9 degrees, chest answers with 5 to 11 the other way, 15 to 30 turned against each other; pitch at most 12 |
| Head | level within 3 degrees, nose at most 14 down |
| Legs | ankles 26 to 48 cm apart (more than 55 is wrong); the free knee forward over the second toe |
| Arms | upper arm .14 to .42 out; elbows 20 to 65 degrees |
| Symmetry | the Monk alone |
| Time | small deeds every 6 to 14 s; each part 65 to 130 ms after the one that carries it; boots locked to the floor |
| Foes | six kinds (dead, devout, heavy, iron, hunters, floating); 13 guardians each their own, heaving in 5 to 7 s; townspeople shift their weight every 6 to 8 s and are tired; paws on the ground |
| Critics | two, Viktor Kovalenko (bodies, anatomy) and Elena Morales (motion), words in that file; twenty views a body; **both 8.5 or more and nothing critical**, Elena on standing and on the whole. Records: [`critics/overhaul-2026-12/`](../critics/overhaul-2026-12) |

If `poses.mjs` flags a pose that is plainly better to the eye, the limit is changed and the reason written into [`posing.md`](../style/posing.md).

## 2. The mechanism (done, tried)

- **A written stand**: `src/anim/stand/<hero>.js` = `{ armed, peace }`, read by `src/anim/stand.js`, shown by `rig.js`. An empty file means: still the old stand. How to write one: [`posing.md`](../style/posing.md), "The written stand".
- **Foes and folk**: `stand: { … }` in the line of `src/anim/lines/*.js` (`carriage.js` explains the rest of a line). Tried on `briar_knight`; the headstone in its left hand still tilts (forearm and `hL` further forward).
- `src/anim/bearing.js` lies over every hero's own file and **wins**: if a new walk or stance does not show, empty that hero's row there (`gunner: {}`).
- `rig.js`: a deed ends straight in the new stand; `leaned()`, last of all, holds the foot of a planted staff on one spot.
- Tools: `node tools/review/bench.mjs <dir> <names> rows=front` (four large views and the face; `bones=1` draws hips, shoulders and legs over it; `peace=1`) · `rows=film clips=swing1,atk skills=Jump` (every picture of a blow, 30 a second) · `rows=twenty` (what the critics get) · `node tools/motion/deedlist.mjs <hero>` and `foedeeds.mjs <foe>` (all their animations: the list to tick off) · `node tools/motion/tips.mjs check=1 <foe>` (does the staff stand on the floor) · `tools/forge/shaft.py` (makes a staff longer below the fist).
- On Windows the browser tools want `NODE_PATH="$(cygpath -w "$(npm root -g)")"`. Never more than eight browsers at once.

## 3. How to go on, cheapest first

1. `git log --oneline main..` and the table in section 5. Then **one** hero: `rows=front`, look; `rows=film` for the blows, look; correct; next. One body costs one helper half an hour or so of work; do not start all of them if the allowance is short.
2. Briefs ready to hand to a helper, word for word: [`poses/heroes.md`](poses/heroes.md), [`poses/foes.md`](poses/foes.md). What each has done, one line an animation: `docs/briefs/poses/redone/`.
3. Foes in this order: guardians, then those the critics marked down (section 4), then the rest by file: `undead` 21, `church` 21, `wild` 18, `iron` 14, `company` 48, `folk` about 75, 17 beasts. The first four files and the guardians alone have 716 animations. Common hurts and deaths (`SMALL`, `DEATHS` in `src/anim/cuts.js`) are shared by many: doing them once serves everybody.
4. The two critics on twenty views; cure; again.
5. Tests: the list in `CLAUDE.md`, and `hilts hafts elbows inside wrists whips looks armoury skins paint relief pack`, `quests.js` alone (it once lost its browser: no verdict yet). Pictures of the running game at 390x844, 844x390, 1280x720.
6. Papers: this one, `STATUS.md`, `HANDOFF.md` 10, 11, 14, `python tools/index.py`. Then the pull request, its checks, the merge.

**A stopping point that can be shipped earlier**: heroes finished and tests green, foes as they are now (their first pass, `lines/*`, is in and better than `main`).

## 4. Known faults

- Limits of `poses.mjs` to be changed with a reason: Ranger bend 5 and bow 43 % (natural, liked by the owner); Vampire bend 4; Bard bend 3; whoever carries the weapon close to the leg (Necromancer, Slime Lord, Rogue) shows less than 45 %.
- Staffs too short for their hand, length wanted below the fist: lost_pilgrim 1.10 m, grave_pike 1.08, tallow_vicar 1.10, red_cardinal 1.18, hollow_abbot 1.85.
- Ranger, Supernova Barrage: right boot 6 cm in the air for .3 s after the blow.
- Barbarian: cured, both axes point nearly straight ahead with the edge down, as the owner asked ([picture](../look/poses/barbarian.jpg)).
- Models: uc_crossbow holds an ice axe; v_mercy_householder has green tufts (`tools/blend/sunken_village.py`, about line 212); a gap in slag_bone; open hands of lost_pilgrim, kobold_digger, goblin_drummer; folk_marrin and folk_lisandra: a gap between boot and coat; v_quay_hatch, v_quay_wed, v_quay_late stand tilted; no line yet: v_trek_despot, v_chair_bower.
- Marked down by the critics in round 1 (foes: Viktor passed 47 of 87, Elena 58), the worst: hammer_itself, hollow_abbot (censer upside down), ice_bride, orchard_skin, lintel_god, mortheus, barrow_bridegroom, third_pallbearer, spore_bride, goblin_drummer, lost_pilgrim, flayed_watchman, goblin_sapper, press_brute, kobold_digger, turnkey, tomb_shield, briar_knight, kiln_husk, hymn_husk, casket_hand, grave_lord, tallow_vicar, red_cardinal, root_crawler, black_tongue.
- `tools/motion/cover.mjs` does not parse.
- Files ending in `_old`, `_was` or beginning with `_old_`, `_P_` are helpers' notes for comparison: delete before the merge.
- Papers **not** read, so never to be quoted as read: Guay 2013, Egges 2004, Fonseca's thesis (their sites refuse; the owner could save them by hand).

## 5. State of each body (all helpers stopped on 28 December, 98 % of the week's allowance used)

**The stands went into `main` at the owner's word, before any critic and with these tests red** (all green on `main` before): `home` (death_knight swing3 15 m/s; vampire and ninja throw 13 and 21), `inside` (vampire wake 4 cm, wizard cast 2, paladin Sweep 3), `landed` (ranger, totem_master, dragoon), `wrists` 1, and the limits of `poses` in section 4. **Nothing is running.** The helpers were stopped in the middle of their work, so nobody has checked their last edits: every module parses and every hero stands, but no blow of theirs has been looked at by a second pair of eyes. **Go on alone or with one helper at a time.** One hero wholly, then the next.

| Who | Stand | Walk, run, blows, skills |
|---|---|---|
| All twenty heroes | new, seen from the front ([1](../look/poses/cast0.jpg), [2](../look/poses/cast1.jpg), [3](../look/poses/cast2.jpg), [Dragoon](../look/poses/dragoon.jpg)). Ranger liked by the owner. No critic yet | next lines |
| Dragoon, Barbarian, Paladin, Rogue, Slime Lord, Gunner, Lancer, Wizard, Totem Master, Ranger, Dragon Knight, Death Knight | new | **new from zero**; what is left stands in the three chapters below |
| Dragoon | both fists on the spear, no shield | in `main` with his new grip; blows **not finished**: 22 movements touch his own body, swing2 and throw snap home (47 and 20 m/s), no own spin, throw or leap yet. **Do him first** |
| Death Knight, Dragon Knight, Totem Master, Carrion Witch, Arcane Sorcerer, Vampire, Necromancer, Monk, Ninja, Bard, Boomerang Knight | | as good as untouched: the old deeds, ending in the new stand |
| Faces | | only the Ranger's is confirmed; `tools/forge/coarse.py` keeps faces and collars whole, the other suits may be half done |
| briar_knight | new, headstone to be tuned | old |
| guardians, foes, company, folk, beasts | first pass (`lines/*`), not from zero | old |

**Next step:** `node tools/review/bench.mjs <dir> paladin rows=film clips=swing1,swing2,swing3`, look, correct. If a rewritten file turns out worse than before, the old one is `git show origin/main:src/anim/own/<hero>.js`.
**The Rogue's helper had just found**: her arms are told to end in the stand, but in the pictures they do not; something later in the rig moves them. Measure the last pictures of a deed.

## Five heroes finished from zero, 28 December 2026: Dragoon, Barbarian, Paladin, Rogue, Slime Lord

**The owner's rule: "There should be NO OLD FILE TO LEAN ON", for everybody.** A hero is finished when `node tools/tests/anew.mjs <hero>` says *new from zero*: no line of his old file, no old cover or ward, no old row in `bearing.js`, and nothing borrowed from the clips all share (stow, fetch, hurt, die, pray, whirl, wake, both signs ...). Every five finished heroes: push and merge, no need to ask.

How a hero is done: (1) copy nothing; `tools/motion/peaks.mjs <hero> <recording>...` tells when a recording strikes; (2) write `own/<hero>.js` against the new stand in `stand/<hero>.js` with `act`, the Rogue's `deeds.js`, or for a shaft in both hands `dragoon_pike.js`; (3) make `stow` and `fetch`, and `calm` (how he goes when nobody is about); (4) film with `tools/review/bench.mjs` and LOOK; (5) the tests in the table.

| Tool or part | What for |
|---|---|
| `sure()`, `legs` (`own/deeds.js`) | knees follow the hip, toes the knee, a lifted boot its shin. Without it recorded kicks and spins turned boots by up to 177 degrees. In `straight()`: `{ f: legs }` |
| `loose: true` on a deed | for whirls and leaps: no boot is nailed down while the man turns over it |
| `anim/edge.js`, `moves: { edge: true }`, `tools/tests/edges.mjs` | axes: the haft turns in the fist, so that the edge hangs plumb and leads in every blow. Before, nearly every blow of the Barbarian landed with the flat or the back. After any change of his blows: `edges.mjs write=1`, twice |
| `beside()` (`dragoon_pike.js`) | the butt of the spear goes past his ribs |
| `cites` on a clip | a recording that a made clip reads must be named, or it is never fetched and the game stops |
| `Object.assign(D(...), { stay: true })` | never `{ ...D(...) }`: the spread works out the keys before the recordings are there, and the arms are lost |

**Walks and runs.** The owner, on the first ones: "Do you seriously think the walking animation looks good?" They did not: slow strolls (.85 to 1.2 m/s) were played at 2.2 m/s, walk and run were mixed half and half (a lope), and old tables in `bearing.js` (`TRACK`, `STEPS`, `STAND`, `STRAIGHT`, `READY` ...) still overruled the new files. Now: a recording walked at 1.4 to 2 m/s and run at 4.5 to 5.3, `step: 1`; `walkTo`/`runAt` in `heroes.js` keep the two apart for all twenty; no row of a finished hero in any table but `SQUARE` (measured, `node tools/motion/balance.mjs <hero>`). `anew.mjs` finds such rows. The other fifteen have true walks and runs too, out of the table `GOES` in `bearing.js`, until each is made anew and leaves it. Film `bench.mjs <out> <hero> rows=ways`, with and without `peace=1`, and look.

**Left on these five, all small:** the Paladin's mace touches his shield for .07 s in `swing7` (`door.mjs`); the Dragoon's shaft grazes him in 12 of 72 moves, for a tenth to a fifth of a second (before: 29 of 63), his left wrist bends too far in three dives, and Dragonfall ends quickly (15 m/s at the tip); one ankle in the Rogue's leap and one in the Slime Lord's prayer; the Rogue keeps one boot up for .2 s after Between the Eyes; the first step from one blow to the next pushes a boot 27 to 49 cm in six places (`seams.mjs`); in 16 of the Paladin's moves a leg comes past the edge of his shield (`forearm.mjs`). **No critic has judged any of it.**

## The second five, 28 December 2026: Gunner, Lancer, Wizard, Totem Master, Ranger

All five are *new from zero* (`anew.mjs`). Before and after, from the front: [Gunner](../look/poses/gunner.jpg), [Lancer](../look/poses/lancer.jpg), [Wizard](../look/poses/wizard.jpg), [Totem Master](../look/poses/totem_master.jpg), [Ranger](../look/poses/ranger.jpg).

**The shortest way to a new hero, as these were made:** name a dozen poses for each hand (`R(...)`, `L(...)`), then write every deed with `u(dur, recording, [[second of the deed, second of the recording] ...], events, keys, options)` of `own/deeds.js`: legs and trunk come from the recording, both arms are told by the floor. Read `own/wizard.js` for a staff and a book, `own/lancer.js` for a big shield, `own/ranger.js` for a bow.

- **Give `home` a time** just after the last key. Without it the hand sets out for the stand .36 s before the end, and a long weapon sweeps across the man.
- `own/behind.js`: the shield arm for whoever hides behind a door (Lancer; meant for the Dragon Knight too).
- The Ranger's `arrow(...)`: every arrow is drawn to one place at the jaw. `travel.mjs` measures it in all suits (within 5 cm and 5 degrees; now 4.6 and 4.6). `at` moves the drawing hand in cm, `to` turns the bow arm in degrees.
- Recordings that turn the back to the foe or squat, not to be used: `great/slash3`, `axe/360-low`, `axe/backhand`, `paladin/idle`, `paladin/attack3`, `great/jump-attack`, `plain/idle4`, `plain/idle5`, `strike/attack-sword-regular-combo`, `strike/attack-sword-dash-rm`, `boomerangknight/stoop`, `deathknight/attack-heavy`, `rokoko/block-dash`. For a leap: `paladin/jump`.

**Left on these five:** the Lancer's lance touches his door for .07 to .08 s in the charge, Shield Slam and Lance Barrage; the Wizard's staff grazes his thigh in Charged Bolt b and Chain Lightning, the Gunner's gun his arm in Napalm Zone (.07 to .10 s each); one ankle or two in each hero's leap or prayer (the Ranger's trembles in the leap); the Gunner and the Lancer each push a boot 27 to 28 cm at one seam; a boot hangs too long in the Gunner's Repair Kit (kneeling) and Snipe and in a few of the Lancer's deeds. **No critic has judged any of it.**

## Dragon Knight and Death Knight, 28 December 2026

Both *new from zero*. Before and after: [Dragon Knight](../look/poses/dragon_knight.jpg), [Death Knight](../look/poses/death_knight.jpg).

- `node tools/motion/frame.mjs <hero>` measures a skeleton and prints the line that `deeds(...)` wants. Start every hero with it.
- `own/death_knight.js` is the pattern for **both fists on one hilt**: `two(...)` is `u(...)` with `on: 1`, `free(...)` lets the left hand go.
- **A long blade never goes from one shoulder to the other behind the head.** Set `TOWER` (upright before him) between them; from point-down to point-up go through `MID` (straight out). Otherwise it cuts through his neck or folds the left wrist.
- More recordings that turn away, stoop or squat: `great/slash4`, `great/slash2`, `sword/slash`, `sword/slash4`, `rokoko/slash-b`, `axe/melee-combo-attack2`, `axe/melee-combo-attack3`, `axe/downward`, `axe/360-high`, `strike/attack-overhandthrow`, `totemmaster/attack-root-up`. `paladin/walk` keeps the arms bent: not for peace.

**Left on these two:** the fourth blow of each is brought back too fast (36 and 40 m/s); the Death Knight's slab lies 4 to 5 cm in his shoulder for .2 s after the fourth and fifth blow and 2 cm in his thigh in Remorseless Winter; his left wrist folds in Blood Boil and Obliterate and a little in three more; one ankle in his leap; the Dragon Knight comes down 6 to 7 cm too high for .15 s in her two leaps.

Next (the three before them are done, see the chapter below), the last five, done as well (last chapter). Then foes, guardians, townspeople, beasts (`poses/foes.md`).

## Necromancer, Arcane Sorcerer, Boomerang Knight, 28 December 2026

Written from nothing (`src/anim/own/<hero>.js`); `anew.mjs` finds nothing old under any. The pattern to copy: for a wand and a thing in the other hand `necromancer.js` or `arcane_sorcerer.js`; for two weapons alike `boomerang_knight.js`, where one table (`AT`) names every place of a fist for either hand.

- **Arcane Sorcerer:** a conductor. The wand gives the beat, the orb hovers over the open left palm.
- **Boomerang Knight:** one wood over the shoulder, one low. A throw is `gone: { R: [from, to] }`; `back()` in the file is the hand that waits, takes and gives way.
- `arms.js` no longer turns a boomerang over in the fist when its hero sets off: made for the old posture, it laid both woods across the breast in walk and run.
- Recordings that turn a man away or squat him, found this time: `magic/idle2`, `magic/2h-attack2`, `magic/2h-attack3` late, `paladin/power-up`, `~rokoko/attack-single`, `strike/attack-sword-attack` late, `gunner/mend`, `barbarian/lift-boulder`, `beast/roaring`.

Not green: Necromancer's leap bends the left ankle to 43 degrees for .13 s; `door` finds the wand touching the skull or the skull's hand in 4 of 75 moves, the Sorcerer's in 1 of 75, and the two woods touching in 4 of 76 (three of those four are poses in which they are meant to cross). No critic has judged any of it.

## Vampire, Carrion Witch, Monk, Ninja, Bard, 28 December 2026: all twenty are done

Written from nothing; `anew.mjs` finds nothing old under any. **Next: foes, guardians, company, townspeople, beasts (`poses/foes.md`), then the open faults below and the two critics.**

- **Bard:** the lute hangs on his breast and the left hand never leaves its neck, so `u()` is called with `lute: true`: the right arm is told by the breast, not by the floor.
- **Ninja:** the scabbard across his back and his walk with it are the `peace` block of his own file. Forget it, and he goes about in town with the sword drawn.
- **Monk:** a recorded kick must be played at about the speed it was kicked, else the foot lands after the hit.
- **`rig.js`, layers:** what a deed tells an arm now takes exactly the room its own recording made (`over`). Before, half-way through a fade a quarter of the raw recorded arm showed, and blades swerved up to 60 degrees for .05 s at the start and end of every deed. Compared over the other fifteen: weapons through their owner 26 to 21, ways home smoother or the same nearly everywhere, ankles unchanged.

Not green: Ninja, `weight`: two blows brought home too fast (swing3 48, swing1 43 m/s, limit 34); `ankles`: Backflip Scatter 72 degrees sideways for .13 s, the great stroke's right boot trembles; four wrists of 65; one seam 47 cm. Monk: Dragon Strike's right boot twisted for .12 s, the leap's left ankle 45 degrees, three trembling boots, the staff passes the book in 6 of 72 moves, one seam 43 cm. Vampire: blade and cup touch in 7 of 75 moves (in some they are meant to). Bard: Swashbuckle's boot trembles, one seam 28 cm. Death Knight, new since the mixing: the slab touches the trunk at the start of Pestilence (.23 s) and Icebound Fortitude (.07 s). No critic has judged any of it.
