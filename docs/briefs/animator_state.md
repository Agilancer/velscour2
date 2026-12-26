# The animator's bench: what is cured, what is open, how to go on

> **Out of date since round 5 of the critics.** All twenty heroes have been animated again since; where they stand is in HANDOFF 10.2 and `docs/critics/round5`. Kept for what it says about shared code and traps.

Work: the points about **movement** from round three (`docs/critics/round3/heroes_animator.md`) on the twenty heroes, the bow and its string, what dead hands drop, two enemies with a jump cut.
**No critic has seen this state.** What is written here was measured in the running rig or looked at in pictures of the game's renderer, and it says which. The next step is a new round: `node tools/review/judge.js <outdir> <class>… clips=walk,run,swing1,swing2,swing3,cast,throw,guard,hurt,hurtB,hurtL,hurtR,die`, then `docs/critics/BRIEF.md`.

## For all twenty

| What | Before | Now |
|---|---|---|
| foot that slides in the walk (`motion.mjs`) | necromancer 1.24 m/s, ranger and wizard .53, monk .49, paladin .36 | .03 at most; run .07 at most |
| the same, mean over 95 bodies with the enemies | .299 | .052 |
| one round of the walk | .60 to 1.0 s | .74 to 1.05 s. **Only barbarian, ninja and vampire are inside the 1.0 to 1.15 s of the style guide**; necromancer is at .79 |
| death knight's run | .68 s | .64 s |
| standing part of a fall | feet up to 15 cm in the floor | 0 to 4 cm, for about the first .5 s |
| **the collapse and the corpse** | flesh up to 30 cm in the floor | **not cured**: 5 to 37 cm at the worst moment, mean of the lowest point of 180 corpses -.22 m before and after |
| what a dead hand drops | sank, turned slowly | falls with weight, one short bounce, flat within .43 s (`src/game/body.js`: `letGo`, `tumble`) |
| skirts, sashes, coat tails | stood out level in front | at most 19 to 29 degrees in front, 26 to 41 at the side, 31 to 50 behind, by joint |
| a blow broken off by another | jumped | goes on from where it is (`rig.js`: `stop`) |
| turns over 60 degrees in one frame | heroes 164 | heroes 158. **That is no gain**: two runs of the same state differ by as much |
| hit from behind, left, right | the same three clips for all | ranger, gunner, wizard, necromancer, carrion witch, arcane sorcerer, bard, monk, ninja, vampire have their own; the other ten share |

## Hero by hero

| Hero | Cured | Still open |
|---|---|---|
| ranger | bow in the palm (1.2 to 2.1 cm, all six bows); the string bends to the fingers and an arrow lies on it only while drawn; guard canted out of the face | `throw` turns the right forearm 108 degrees in a frame, as before; the bow is edge-on in the walk |
| necromancer | walk with low feet; third blow ends on the floor; guard off the brow; own hurts | in the fall the left shin spins about 80 degrees a frame from 1.32 to 1.37 s, under the coat; four other foot positions were tried and did not help |
| carrion witch | the crook is set down once a round in the walk; guard and lantern off the face | in the run the crook passes in front of the lantern as seen from the side (24 cm clear in truth); in `hurt` the lantern swings up before her face about .1 s |
| bard | lute held out in both hands as a guard; a real hurt with a step back | `throw` and Plucked Note over 60 degrees a frame |
| boomerang knight | new stance, face free; left arm pulls back in the blows; one loss of balance in the fall | release in `throw` 113 degrees a frame |
| monk | book and staff off the face; swing3 is a straight kick (knee 7 degrees, ankle .96 m up and .87 m ahead) | from the front the kick is foreshortened and still reads as a knee |
| gunner | shots from hips and shoulders; pistols lower in the cast; arms swing | `throw` 93 degrees a frame |
| vampire | swing2 and guard from hips and shoulders; arms swing | |
| wizard | staff walks with him; guard with the star beside the face | book before the face up to .2 s in swing1, swing2, cast |
| totem master | pole walks with him; left hand on the pole in swing2 and swing3 | the idol changes to the belt at once |
| dragoon | falls backwards: no suit stands higher than .38 m (cliffporter .67, fallingstar .94 before) | **the price: wings and back lie deeper in the floor**, .22 to .35 m, fallingstar .68 m (before .11 to .28) |
| death knight | run .64 s; the blade swings low in both hurts | blade before the face in guard (.45 s), swing1, swing2, hurt (.20 s), hurtR |
| paladin, barbarian | nothing before the face in the throw while it is let go | barbarian guard and hurts |
| rogue, dragon knight, ninja | arms swing (the ninja's only 3 to 6 degrees in the upper arm); rogue's right dagger further out | ninja 26 turns over 60 degrees |
| arcane sorcerer | own hurts | 17 to 21 turns over 60 degrees |
| slime lord, lancer | only what is done for all | slime lord: long things before the face in ten clips; the critic's "should" points of both |

Corpses with something standing .50 m or higher (21 of 180; 24 before): ninja ninetails, stagbeetle, blackparasol; slime_lord reefking; rogue ratcatcher, magpie; carrion_witch scarecrow, silkwidow, plaguebell; necromancer skeletonkeys, borrowedhands, canopic; barbarian tusker; wizard burntatlas, lightningrod; monk sunscroll, shrinegate, rainhat; totem_master raindrummer; vampire nativesoil, emptymirror.

Common to all: `leap` turns a hand up to 110 degrees a frame at .57 s. Not touched.

## Enemies
- **express_chief**: `atk` 95 degrees in one frame before, now nothing over 44. A slow blow goes over from its wind-up in up to .26 s (`cuts.js`: `splice`). **coal_wraith**: worst 54 to 56, none over 60. Measured only, not seen in a picture.
- `snow_blind` slides 1.3 m/s, as before; `cordyceps_keeper`, `coal_wraith`, `graft_man`, `slag_giant`, `tallow_vicar` still .46 to .93.
- The recording `dead/dying` is torn at 2.1 s. `fall()` mends it for all who die with it.

## New words a clip or a gait may use

| Word | Where | What it does |
|---|---|---|
| `late: {hips: .6}` | clip with recorded parts | the written channel comes in only from that second on (over .3 s) |
| `soon: {arms: .4}` | the same | the written channel leaves from that second on |
| `till` | a part of a clip | the recording is read only up to that second |
| `two: [-.34, .03, .66]` | clip, staff with an idol | left hand on the pole that far below the right one, from when to when |
| `out3: [[x, y, z], [turn], from, to]` | clip of the bard | the lute held out in both hands, in the frame of the chest |
| `cane: -.30` | gait | a staff to walk with; how far the fist slides along it in the run |
| `low: .55` | moves | how high the feet are lifted in the walk |
| `step`, `runStep` | gait | length of a step against the recording's |

## Traps
- A `//` in the middle of one of the long lines swallows the rest of it. Use `/* */`.
- `hR`, `hL` steer the weapon's own up, not the hand.
- A track holds its first key from the first moment. Write a channel only if it shall rule from the start, or use `late`.
- `limp()` measures a standing foot from its sole. Its table of radii is for what lies, and it knows nothing of wings, packs or skirts: that is why corpses lie in the floor.
- `motion.mjs` opens a browser although it ends in `.mjs`, and its count of turns over 60 varies by about nine between two runs. Compare states only by running both.
- A sheet begun before an edit does not show the edit.

## Tests of the day (26 December 2026, 00:44 UTC)
- `syntax.mjs` 129 modules, 0 faults. `unique.mjs --all` 0 alike among 769. `motion.mjs` errors 0.
- `play.js class=ranger secs=30 shots=12,28 size=390x844`: errors 0.
- **`grips.js` crashes as it stands in the repository**: since commit 1cf3998 `Wardrobe` needs `stage.sight`, which the test's stand-in stage does not have. A copy outside the repository with `sight: { jobs: new Set(), casts: () => true }` added: 118 things held, 0 wrong. The file itself still has to be mended.
