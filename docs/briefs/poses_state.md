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

Written from nothing; `anew.mjs` finds nothing old under any. **Next: foes, guardians, company, townspeople, beasts (`poses/foes.md`), then the two critics.**

- **Bard:** the lute hangs on his breast and the left hand never leaves its neck, so `u()` is called with `lute: true`: the right arm is told by the breast, not by the floor.
- **Ninja:** the scabbard across his back and his walk with it are the `peace` block of his own file. Forget it, and he goes about in town with the sword drawn.
- **Monk:** a recorded kick must be played at about the speed it was kicked, else the foot lands after the hit.
- **`rig.js`, layers:** what a deed tells an arm now takes exactly the room its own recording made (`over`). Before, half-way through a fade a quarter of the raw recorded arm showed, and blades swerved up to 60 degrees for .05 s at the start and end of every deed. Compared over the other fifteen: weapons through their owner 26 to 21, ways home smoother or the same nearly everywhere, ankles unchanged.

What was not green then is cured or listed in the next chapter.

## The faults of all twenty, 28 December 2026 (branch `claude/pose-faults`)

The owner: "Fix the faults and make sure you wrote detailed handoff notes and wired everything in". Every motion test was run over all twenty, each fault traced picture by picture, and the cure put where the cause was: in `rig.js` when several heroes had it, else in the hero's own file.

**Rules that changed in `src/anim/rig.js`** (heroes with `moves.ankle` / `moves.tread`; `draw` is for everybody who holds a haft in two hands, two-handed foes too):

| Where | What was wrong | What it does now |
|---|---|---|
| `bootInAir`, `clear` (end of `ankle`) | the search for a sound ankle was made for a boot on the floor; one in the air was folded to fit a floor that is not there | in the air a boot hangs in its joint: toes down 62 degrees at most, up 40, with a little inertia |
| kneeling (in `ankle`) | the back boot lay flat and broke | with the hips under .84 of a leg's length the heel comes up, to 66 degrees |
| `steps`, `treads` | a boot moved forward before it had left the floor, and the toe dragged on long steps | up first, then forward; the further, the higher; a boot that was in the air when the last blow was cut short goes on from that height (`raised`, `flown`) |
| `hold` | the second hand held on until its wrist broke, then never took hold again | it lets go as the wrist nears its limit (`sore`) and closes again when it can |
| `draw` | with a pull of next to nothing the elbow was sent to a fixed place, sprang 20 cm to and fro from picture to picture, and the spear shivered | the elbow stays where the pose has it and goes over as the pull grows |

`src/anim/arms.js`: a shield put on while it is already on the back threw `S.sleeve is not iterable` (seen on the Lancer in portcullis); what the board needs to know of the sleeve is now fetched at both places. `src/anim/travel.js`: the Dragoon's stowed spear hangs clear of his thigh in every suit.

**What to look for first when a blow looks hurried: a pirouette in the recording.** The Paladin's second blow and Falling Sword each hid a whole turn of the body, pressed into a tenth of a second or added after the landing. No test names it; it shows as slides and trembling boots. Print the way the hips look (`rig.hipY`) over the deed, and begin or end the recording beside the turn.

Other lessons: `flat: true` presses both boots to the floor and pulls the hips after them, never use it to cure a leap · `soles: [[from, to, 'R', heel]]` puts one boot down for a while (a kneeler: heel 50 to 58) · a weapon on its way home rises first and then goes past the man; straight home it passes through his ribs, and `clearBody` then throws it aside in one picture (weight: SNATCHED) · a deed too fast on its way home wants more seconds after the hit, not other keys.

**New or changed tests:** `shiver.mjs` (new: does the point of a weapon go to and fro from picture to picture?) · `seams.mjs` (a boot that turns on its ball does not slide) · `landed.mjs` (Archon Form, Hero's Ascension and three dives leave the floor on purpose) · `poses.mjs` (bend 4.5 instead of 6: they stand upright by order).

**Green over all twenty:** ankles, landed, seams (none over 25 cm; there were 14), inside (none; there were 17), wrists (0 of 1288), weight, home, stance, feet, unique, anew, pace, syntax, style. Skill looks: Dragoon, Paladin, Ninja. Ninety seconds of auto-play: Dragoon twice, Lancer once, no error.

**Still open, all small:**

- `glide`: the Ninja's third blow drags the right boot 53 to 66 cm while he winds up (limit 50); the recording (`falling-leaf`) turns on both feet, and every step tried twisted the other ankle by 127 degrees. Another recording would be the cure. (`glide.mjs` says 1 of 17 but exits 0: read its lines.)
- `door`: Asked by name it also measures two hands without a shield: Vampire 7 of 75, Monk 6 of 72, Necromancer 4 of 75, Boomerang Knight 4 of 76. The Vampire's wake (arms crossed as in a coffin) and the Boomerang Knight's prayer (weapons crossed) are meant.
- `stowed`: Paladin ossuarian with pilgrim_shield stands 14.8 cm off his back; reliquary with the same shield, 2.3 cm of cloth through it while he runs (limit 2).
- `poses`: how much of the weapon is seen beside him is under 45 for a few who hold it close to the body. Look at the picture before you move a weapon for it.
- Foes: only the mourner was filmed after these changes. `draw` also moves two-handed foes: film them first when you begin on `poses/foes.md`.
- No critic has judged any of it.

## The two critics judge the heroes, 28 December 2026 (branch `claude/pose-critics`)

The owner: "Judge the heroes first". Two critics, Viktor Kovalenko (sculpt, joints, hands) and Elena Morales (weight, breath, motion), looked at all twenty: twenty views each, walk, run, three blows, cast, hit, and with the weapon put away. A hero passes at 8.5 with both and nothing critical. **Round 1: only the Gunner and the Dragon Knight passed both.** Words and scores: `docs/critics/overhaul-2026-12/round1_kovalenko.md`, `round1_morales.md`. What they rejected was made anew; **round 2 is on record too.** **Round 2** (`round2_kovalenko.md`, `round2_morales.md`): Kovalenko passes 15, Morales 6. **Both pass five: Paladin, Gunner, Totem Master, Vampire, Dragon Knight.** See the end of this chapter for what was cured since.

**What changed**

- **Stands:** weight clearly on one leg in the second pose too (`over .63`, hips 5 degrees and more, breast 3 the other way) · staffs, spear, cup, skull and jar carried beside the body, faces free · the Ninja has a new guard, the hilt at the right shoulder, the blade up · the Witch folds her hands when the crook is put away.
- **Blows:** new ways for about thirty blows and casts; the Dragoon faces his foe when the spin hits; the Barbarian's third blow carries both axes through to the knees.
- **Being hit:** `SHOVE` in `heroes.js` is stronger where a man hardly moved. A value may be `[bow, back]`.
- **`rig.js`:** the sideways tilt of the stand fades out as he begins to walk; nobody goes leaning any more. `gait.breath` 1.7 where nothing is said.

**New words**

| Word | Where | What it does |
|---|---|---|
| `elbow: [out, up, ahead]` | a hero's own file | where the elbow of the second arm looks when that hand holds the haft too (Bard, Dragoon, Death Knight) |
| `moves.lies: 40` | own file | turns a broad blade that many degrees flat on the shoulder (`edge.js`, `flat()`) |
| `TURN` | `src/data/hands.js` | turns one weapon in the fist about its own haft (the compass staff, 100) |

**Lessons:** a new stand gives every deed a new way home. After changing one run `inside`, `stowed`, `home` and `unique --all`: this time a sword and a spear went through their owners, the Witch's lantern came off her belt and two gestures became alike, and none of it showed in a standing picture. An arm across the breast pulls the mantle, and what hangs on the back with it.

**Still open:** `glide` Ninja's third blow 60 cm, Lancer's guard 51 · `poses` eight values under the wish (weapon close to the body: Ranger, Necromancer, Slime Lord, Rogue, Ninja; other hand: Witch, Gunner; bend: Bard) · of the critics' smaller points: armpit and fingers of the Barbarian, the Paladin's baldric, the Vampire's cup hangs upside down when put away, the grip on the Necromancer's and Arcane Sorcerer's wands · `relief.py` and `skins.py` cannot run on this machine.

**Weapon follow-up, 28 December.** The Vampire's rapier has a clearer way out of its sheath, and the Rogue angles the knives apart on dash. The Dragon Knight draws clear, sweeps in front and opens the shield earlier in Draconic Roar and gives Blood Frenzy more space beside the shield. Event times stay the same. Keep the Lancer from #113. `shiver.mjs vampire lancer rogue dragon_knight` is clean. `door.mjs` sees no failed contacts or between-frame crossings in 78 Lancer and 79 Dragon Knight movements.

### After round 2 (seen by their maker only, no critic yet)

- **Ranger:** the bow went through hip and cloak (my own fault of round 1, live on main for some hours): it stands outside the left thigh now, standing and walking.
- **Dragoon:** the spear stays off his face while he walks; the rags at his left hip no longer stand up beside him.
- **Bard:** the right hand stays on the lute while he runs, and the cape stays whole.
- **Arcane Sorcerer:** the hand under the orb is open, the orb hangs further out and leaves his face free in the third blow and the cast.
- **Barbarian:** the axes at two heights, still straight ahead; the corner of bare skin at the back of the armpit is drawn up under the fur.

**New: `src/anim/cloth.js`.** Small cures on a model as it is loaded; the files stay as they are. `LOOSE`: a rag bound partly to the arm lets go of it. `FUR`: a corner of skin goes up under the fur. How to find which triangle a fault is: shoot rays at it from the camera's side and print each triangle's points and its colour in the picture; five guesses by eye were wrong, the map was right at once. Tried on the Bard's cape as well: holes at the elbow; a whole cape is no rag.

### Morales' list, worked through (seen by their maker only; round 3 is due)

- **Blows with the whole body** (Monk, Necromancer, Wizard, Arcane Sorcerer, Witch, Bard; the first blow of the Boomerang Knight; the Ninja's cast): new word `drive` for whatever goes through `own/borne.js`. The pelvis draws back, goes forward into the blow and down a little, the hips turn .035 s before the breast. `{ drive: {} }` is enough; numbers: `hit, back, ahead, down, gain, hips`. Give the blow a `step()` with it, or the boots stand like posts. Below about .15 leg lengths (`ahead`) nobody sees it at the size of the game.
- **Staffs nearer** (Monk, Wizard, Witch), the elbow by the ribs. **Slime Lord:** the jar lies against hip and ribs, the body goes into the first blow, and after the second he no longer turns his back on the foe. **Lancer:** the door hangs from the shoulder. **Rogue:** walks low and long (`plain/walkingb`), no more marching. **Death Knight:** new second half of the second blow, a longer guard (it snapped home). **Ninja:** the cast leaves the blade low and lifts the free hand. **Boomerang Knight:** the low boomerang further out. **Barbarian:** comes home softly after Rallying Cry.
- **The flinch is not small:** measured, the head goes back 19 to 40 cm. From the front one looks along it. Film `hurt` from the side (`a=90`) for the critics.
- **Not done:** wind-ups of Ninja and Rogue in the blows, the Ninja's tangled way home after the first blow, the Death Knight's held pose when hit, a shared walking stride under everybody who uses `plain/walkingb` (look whether they are too alike).
- **`door`, new or worse than before the critics, a tenth of a second:** Barbarian guard, roar, slam, Cleave (axe over axe) .07 s each; Arcane Sorcerer Heaven's Map .27 s (wand past the orb).
- **`home`:** Dragoon leap 9.1 m/s in one hand, as before.

### Round 3 of Morales, and what came of it (28 December 2026)

`round3_morales.md`: of the fourteen she had rejected eight pass (Ranger, Necromancer, Wizard, Rogue, Dragoon, Monk, Arcane Sorcerer, Bard), six do not (Slime Lord, Lancer, Ninja, Boomerang Knight, Carrion Witch, Death Knight). Those six were worked over after it. **Round 4 of Morales on the six and round 3 of Kovalenko (his five rejected: Ranger, Barbarian, Arcane Sorcerer, Dragoon, Bard, and a second look at the six) were still being judged when this was merged.**

- **Both fists on the hilt.** The left hand of Death Knight and Ninja had let go through about half of some blows. `node tools/tests/both.mjs <hero> [swing1 ...]` prints how firmly it holds (1 holds, 0 let go, ! the wrist would break). `node tools/motion/both.mjs <hero> <swing1> [rounds=3000] [write=1]` tries small changes of the arm directions over the whole blow until the hand holds, the tip goes round its corners and nobody snatches the weapon home. It only knows blows written with `two()`. Afterwards run `inside`, `home`, `weight`, `wrists`, `unique --all`, and look.
- Death Knight: all five blows hold. Ninja: 1, 4 and 6 hold; 2 and 5 still let go, 3 is a `cut()` and not done.
- Slime Lord: the jar on hip and ribs. Witch: face free, more body in the first blow, the crook led round her in Fly-Blown Fog and Witch's Cauldron (the nearer staff went through her). Lancer: draws the lance back. Boomerang Knight: left wood outside the leg, right arm no longer frozen.

## Round 4 and 5, and the owner's notes of 29 December 2026 (branch `claude/hero-review`)

The owner: "a quick twice over of these models with critic review using blender mcp", "view the model from 16 different angles", "look at all animations", and, while it ran: no hand on the weapon when it is put away; sharper faces and lighter paint on ALL characters; no weapon or limb through a body, no body bent or twisted as no body is; every weapon held right, the Barbarian's axes striking with the edge; more animations for whoever comes after Homunculus; a viewer with one box for Before and After. Their words: [`STYLE_DIRECTIVE.md`](../STYLE_DIRECTIVE.md), section 1.

**How it was looked at.** The models hold no animation, so the game's own rig was played in node and laid on each hero's own model in the owner's Blender (`tools/review/blend.mjs`, `blend.py`, `blend_names.py`: HANDOFF, "Seeing"). For all twenty: the armed stand and the stand at peace from sixteen sides, and all 1,547 animations (walk, run, every clip, every skill, both signs), six moments each. The sheets lay in a scratch folder and are not in the repository; three minutes make them again.

**The verdicts**, as given, in [`critics/overhaul-2026-12/`](../critics/overhaul-2026-12): `round4_kovalenko.md`, `round4_morales_1.md` to `_4.md`, `round5_kovalenko.md`. A hero passes at 8.5 with nothing critical.

| | Kovalenko (stand, armed and at peace) | Morales, standing | Morales, the whole |
|---|---|---|---|
| Round 4 | **17 of 20 pass** at 8.5; sent back: Paladin 8.0, Vampire 8.0, Carrion Witch 7.5, each for a hand or a thing at peace | 17 at 8.5 to 9.0; Paladin 8.0 (his hand on the mace), Totem Master 8.0 (the idol on an open palm at chin height), Carrion Witch 8.0 (at peace the back rounded 20 degrees, the chin on the breast) | **0 of 20 pass**: 7.0 (Dragon Knight) to 8.0 (Gunner, Rogue, Ninja, Vampire, Boomerang Knight, Arcane Sorcerer) |
| Round 5 (second look at what was cured) | Vampire 8.5 and Carrion Witch 8.5 **pass**; Paladin 8.0, still: from behind the hanging fist reads as carrying the mace; Wenna's acts 6.0 | not held | not held |

**What Morales found in every book of skills**, and it is the work that is left, hero by hero in her four files:
1. **Twins at the hit.** Families of skills that end in one picture (a weapon at the sky, both arms spread, the stand with one forearm moved), the two signs often among them: no sign of the Ranger, the Death Knight, the Gunner, the Necromancer or the Dragon Knight has a picture of its own. `twins.mjs` asks for 14 cm between two deeds; her eye asks for another idea.
2. **Frozen skills**: the picture of the event is the stand. Bard 18 of 40, Totem Master about 14, and four or five in most others.
3. **A weapon before the own face or at the own body at the event**: the Witch's crook (hook round her own neck in swing2 and cast), the Totem Master's pole, the Boomerang Knight's wood, the Sorcerer's wand (Disintegrate: across mouth and nose for the whole channel), the Slime Lord's mace, the Dragoon's shaft, the Wizard's staff in four casts, the Gunner's pistol in Rail Shot.
4. **Great strokes without weight**: landed on straight legs (Dragoon and nine more of his deeds, Lancer, Monk, Totem Master, Ninja hanging on his toes).
5. **Being hit from the left folds a man forward** by 80 degrees and has him upright .13 s later (Paladin, Lancer; `flinch.mjs paladin` says the same: 5 wrong).
6. **Death**: what the hand held stands up out of the corpse (Monk's staff, Bard's lute). Not looked at in the game, where the hand lets go: look there first.

**What on those sheets was the sheets' fault, not the heroes'.** (a) The first two sittings (ten heroes: Paladin, Barbarian, Ranger, Wizard, Necromancer, Death Knight, Dragon Knight, Dragoon, Lancer, Gunner) had thirty pictures a second, and the red frame was the picture before the hit: "the event falls where no weapon is" is to be checked with `node tools/tests/arrives.mjs <hero> v=1` before it is believed. That test finds 11 true cases over all twenty (Wizard swing4, swing5, great; Necromancer great; Barbarian swing4; Totem Master swing4; Arcane Sorcerer swing3; Carrion Witch swing4, great; Dragon Knight swing4; the Paladin's swing6 is a blow of the shield, and its two lines about the Dragoon's pole are from when he had one). The last two sittings had sixty. (b) **A whirl is turned by the game** (`c.spin` in `cast.js`), not by the clip, and the sheet keeps the figure on the spot: "a T on planted boots" is true of the boots and not of the turn. (c) Weapons are plain grey, and a dead hand still holds.

**Cured this day** (seen by their maker in Blender from sixteen sides and in the bench; the critics saw only what the table says):
- **Paladin at peace**: no hand on the mace (`peace.rests` in `arms.js`, said by nobody). The mace hangs down the front of the left thigh (`peace.hip.way`), the arm hangs behind it; walking it is kept still (`peace.moves.keep`), running it is carried bent and out (`peace.runPose`). `stowed.mjs paladin`: 2 of 109, both there before (one shield off a mixed suit's back, one scrap of cloth through a shield in the run).
- **Paladin's great stroke** goes down after its mace (`deep: true` and a back that follows): the head stood 40 cm over the stones, now 15, in a long low step. `landed`, `home`, `inside`, `door`, `glide`, `weight` are green for him.
- **Barbarian**: four hits fell with the flat or the back of the axe (swing3 by 71 and 125 degrees, Bloodbath by 91): `edges.mjs barbarian write=1`, twice, after his third blow had been changed and nobody had run it. Now every blow and skill strikes with the edge, and the axes point 1 to 7 degrees off straight ahead in stand, walk and run.
- **Vampire at peace**: the right hand lies on the waistcoat. **Carrion Witch at peace**: both hands folded low on the skirt, the chest at 9 degrees, the stowed crook nearer her back (`travel.js`, sixth number of her mount). Both passed Kovalenko's second look.
- **Wenna Tolliver** (`folk_rowena`), read as "the character that you interact with after Homunculus": twelve acts of her own in `src/live/folk.js` (weigh, rummage, sort, squint, strap, tally, wring, heft while she waits; tell, aside, no, hand while she speaks; `scale` waits for a model that carries one), used line by line in her first quest (`l_weigh`). Kovalenko gave the first version 6.0 with a list (limp wrists, three acts in one picture, a hand in the skirt, a strap on the wrong shoulder); every point of it was worked in, and nobody has judged the second version.
- **Paint**: `FINE` in `src/core/glb.js` ([`FORGE.md`](../FORGE.md), "The paint pass").

**Still open, by the tests** (all there before this day unless it says so):
- `whips.mjs`: an arm that turns more than 70 degrees between two pictures, in 4 to 22 moves of nearly every hero (Ninja 22 of 71, Boomerang Knight 21, Dragoon 18, Dragon Knight 17, Vampire 15). The worst are `stow` and `fetch` of almost everybody (up to 176 degrees, the hand as the weapon leaves it: one cause, to be looked for in `travel.js` and in how a hand is told while it lets go) and Ninja swing3, Monk Fiery Ascent, Vampire Chains of the Host.
- `hafts.mjs`: 23 of 165: the second hand lets go in Ninja swing2 and swing3, Death Knight swing2, several of the Dragoon's; the Witch's crook beside the fist. `tools/motion/both.mjs` was run on Death Knight swing2 and Ninja swing2 and found nothing better: what it wrote was put back.
- `folded.mjs`: 24 times somebody folds or squats in a deed (Lancer Solar Lancestorm 57 degrees for .9 s, Witch Nevermore and roar 46).
- `flinch.mjs paladin`: 5. `twins.mjs paladin`: Crusade and Beacon of Valor, 13.8 cm.
- `travel.mjs carrion_witch`: in the suit plaguedoctor the crook stands 4.8 cm off her (the lantern 4.5 before): new this day by 3 mm.
- `poses.mjs`: the eight values of the earlier chapters.
- **No critic has seen**: the cured Paladin (third look), Wenna's second version, anything of the paint pass, anything in the running game.

**Next, in this order:** (1) the list of Morales, one hero wholly and then the next, beginning with the signs (two pictures a hero that are his alone) and the frozen skills; film each with `blend.py` `strip()` from the side and with `bench.mjs rows=film`, and run `arrives`, `twins`, `inside`, `home`, `unique --all` after it; (2) the one cause behind `stow` and `fetch` in `whips.mjs`; (3) foes, guardians, company, townspeople, beasts as [`poses/foes.md`](poses/foes.md) says; `blend.mjs folk=1` already shows a townsperson's acts.

## Everybody gone over again, begun 29 December 2026 (branch `claude/hero-review`)

The owner, after rounds 4 and 5: "Go on the internet and research how to properly draw characters for action RPGs", "THOROUGH RESEARCH. READ PAPERS, ARTICLES, AND JOURNALS", "research all the weapon types and how to animate them", then "Go over everyone again now that you've done research and FIX everything" and "Fix all the 'still wrong, by the tests'".

- **The reading** is [`research/weapons_in_motion.md`](../research/weapons_in_motion.md): rules for every blow and every weapon, and a checklist. Nobody touches a blow before reading its part one.
- **The way of working**: one helper a hero, two at a time, each with the brief [`poses/again.md`](poses/again.md) and the animator's block for that hero; each owns only that hero's files and writes a ledger in `poses/redone/<hero>.md`. Whoever holds the round looks at what comes back (Blender: `tools/review/blend.mjs` and `blend.py`; the game: `bench.mjs rows=film`), runs the tests over all twenty, commits, and only then starts the next two.
- **Done so far, 2 of 20: Paladin and Barbarian** (29 December; ledgers `poses/redone/paladin.md` and `barbarian.md`, each with what is still wrong; seen by their maker in the bench and by whoever held the round in Blender, by no critic). Paladin: flinch 5 to 0, twins 1 to 0, folded 2 to 0, the mace head of the great stroke 4 to 6 cm over the floor (it was 14 to 21). Barbarian: arrives 1 to 0, twins 3 pairs to 0, folded 8 to 2, flinch 2 to 0, a whirl that leans and steps, edges clean. Neither's stow and fetch is cured: `whips` 6 each. **The account's limit for five hours was reached after these two (two helpers cost about a fifth of it): the next two start when it has come back.**
- **Order**: then Ranger, Wizard; Necromancer, Death Knight; Dragon Knight, Dragoon; Lancer, Gunner; Monk, Rogue; Ninja, Vampire; Bard, Slime Lord; Boomerang Knight, Totem Master; Arcane Sorcerer, Carrion Witch. The animator's lists: `round4_morales_1.md` (the first five named here and in the order of her file), `_2` (Death Knight, Dragon Knight, Dragoon, Lancer, Gunner), `_3` (Monk, Rogue, Ninja, Vampire, Bard), `_4` (Slime Lord, Boomerang Knight, Totem Master, Arcane Sorcerer, Carrion Witch).
- **The arm that was thrown about in stow and fetch: found and cured, 29 December** (`whips.mjs`; the owner: "Find the cause of the arm flip on stow and draw before more heroes"). Measured as swing and roll apart, picture by picture: it was never the way of the hand. **In the very picture in which a fist opens, a shield's strap lets go or the man changes over to his peace, whatever had been telling that arm stopped telling it, with nothing in between**: the weapon no longer set the roll of hand and forearm (the Paladin's forearm rolled 170 degrees and swung 12), the strap no longer turned the shield arm (114 degrees), and an arm that had lagged behind its pose was let go to it at once (the Wizard's hand came down 45 cm from behind his head in one picture). Three cures, all shared: `loosed()` in `rig.js`, last of all on the finished turns (collarbone, shoulder, elbow, wrist go on from where they were and reach the new pose in a fifth of a second, only when a fist opens, a staff leaves the floor or he changes over; at peace and on the way there also a net for any of those joints that turns more than about 75 degrees in one picture, measured on what was worked out and not on what was shown); the strap in `arms.js` gives the forearm back over a fifth of a second; and `whips.mjs` now draws out of his peace as the game does (played over a man who already held his weapon, every draw was a flicker the game never shows). **Before: stow or fetch of 16 heroes over the limit, up to 176 degrees a picture. After: none over 113, most between 71 and 85** (the limit is 70); `wrists` 0, `inside` 0, `hafts` 23, `home` 1, `elbows` 0, `door` 0, `stowed paladin` 2 of 109: all as before. Tried and thrown out: the same ease for the second hand on a haft (three broken wrists) and the net in a fight (thirteen wrung sleeves: there an elbow that changes sides at once is the lesser evil). What is left over 70 is each hero's own way of the hand: Lancer fetch 113, Dragon Knight fetch 106, Ranger stow 105.
- **Found by the two helpers in shared files, none of it done**: `tools/tests/edges.mjs` never lays the game's turn over a whirl, so a whirl that strikes with the flat passes (the Barbarian's was cured in his own file, `led()`); `floored()` in `own/kit.js` reckons `aim` with the keyed trunk but not with the turn of the recording itself, so on a recording that turns "forward" lands up to 125 degrees aside; in `rig.js` a key on hips, spine or chest replaces the recorded trunk (`up:` then makes a post with waving arms); `stones()` in `rig.js` leaves a mace head 4 cm over the floor at a steep haft; the second opinion on stow and fetch (the roll as the fist lets go) was the right one: cured, see above.
- **Shared, and not yet done**: struck from the left or from behind several heroes fold forward by 80 to 90 degrees and are upright a tenth of a second later (`flinch.mjs`; `THROWN` and `SHOVE` in `heroes.js`).
- When all twenty are through: both critics again on fresh sheets (sixty pictures a second, and say in the brief that a whirl is turned by the game), then STATUS, HANDOFF 10, 11, 14.

