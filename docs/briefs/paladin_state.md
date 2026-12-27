# The Paladin's motion, made afresh: what was done, and how to do the same for the next hero

26 December 2026. The owner's words are in [`STYLE_DIRECTIVE.md`](../STYLE_DIRECTIVE.md), section 1: start completely fresh with his animations, use the sword and shield pack for him, change his rigging where it is needed, make the animations fit his body, let the critics judge until they approve, and take notes, because the same will be done for others. This page is those notes.

## What there is
- **One man, one pack.** Every stand, step, blow, fall, skill and sign of the Paladin (75 moves) is cut from the recordings of *Pro Sword and Shield*. No recording from any other pack is left in him. They lie in a set of his own, `assets/motion/paladin.bin` (238 KB, 49 recordings), fitted to his body.
- **His skeleton** was put right in all nine suits: joints in the middle of the limbs they turn, left and right alike, spine and chest where a back bends. The skin was hung on it anew.
- **His own file** `src/anim/own/paladin.js` was written from an empty page. The old one is in git before commit 7ce6927.
- **Before and after**, side by side in two armouries, same move, same camera, same moment: `node tools/review/compare.mjs`, then http://localhost:8131.

Other heroes and some foes still use recordings of the same pack out of the older set `sword.bin` (Lancer, Monk, Ninja, Wizard, Dragon Knight). `unique.mjs` and `twins.mjs` say that none of their moves looks like one of his.

## The way, step by step
1. **Read** the FBX files into plain numbers (in Blender): `$PY -I tools/motion/read.py <folder of packs> <npz>`. The FBX files never go into the repository.
2. **Look at every recording** before a word is written: what is in it, at which second. `node tools/motion/say.mjs <class> <set/name@second>` says a moment in the words of the hero's file. Write the good seconds down; half of a deed is choosing them.
3. **Look at the skeleton in the body.** If elbows, knees or shoulders sit beside the limb they turn, mend that first (`tools/rig/rerig.py fit`, `mannequin.py`, `rerig.py skin`): no recording looks right on a crooked joint. Then `skins.py`, `poses.mjs`, `elbows.mjs`.
4. **Fit** the recordings to the body: a new entry in `HERO` in `tools/motion/fit.py`. It straightens the back, lifts the hips and the nose, and puts the hands where they were against the breastbone. Then `pack.py`; add the set to `SETS` and `OWN` there.
5. **Write the file**, stand first, then walk and run, then the three blows, then the rest. A deed is `U('recording', [[second of the deed, second of the recording], ...], events, options)`. The wind-up is shortened but seen, the blow quick, the way home slow.
6. **Let the shield make way**: `node tools/motion/ward.mjs <class>`, after every change of a deed. Only for those who carry a shield.
7. **All body tests side by side**, then the sheets, then the game, then the critics.

## What was learnt (true for everybody)
- **Turns are not places.** A recording made by a slim man puts the hands of a broad one somewhere else. The shield hung beside the ribs until the hands were fitted against the breastbone, not against the shoulder.
- **The camera looks down fifty degrees.** What looks heroic from the front (a deep crouch, the chin down) is a hood on a heap from up there. Walk and run may not lean; at the blow the chest comes up 10 degrees and the nose 14 (`up()` in his file).
- **A fighter in a studio looks past his enemy.** He stands sideways and his head goes with him. `gaze` in the rig gives back what the recording turns away.
- **A thing in the hand is not in the recording.** The mannequin had no shield as tall as a door: in 24 of 75 moves the mace went through it. Nobody saw it on the small sheets; a test did (`tools/tests/door.mjs`). Whatever a hero holds needs a test of its own before the critics come.
- **A shield hangs in its straps.** Forearms slope, shields should not: `plumb` turns it towards upright.
- **The last picture before the stand gives a deed away.** If the weapon is snatched home, the deed needs `home: <second>` and a longer `out`. `home.mjs all=1` finds them.
- **A pose that is held goes on.** One frame held for half a second is a statue: `live: [from, to, strength]` lets him sink, breathe and strain.
- **Two deeds from one stretch of a recording are twins**, however differently they are written on top: `unique.mjs` counts the recorded part only.

## The rules the rig got (each only for those who ask for it, in `moves`)
| Word | What it does |
|---|---|
| `plumb: { by, most }` | the hanging shield turns towards upright, by a share, never more than so many degrees |
| `gaze: { by, most }` | neck and head give back what the recording looks away from straight ahead; not in a spin, a fall, or a clip that says `away` |
| `ward: true` | the shield arm makes way for the weapon as worked out in `<class>_ward.js`; `warded()` in `kit.js` hangs it on the deeds |

## Tested
See the table at the end of this page; it is brought up to date after every round.

## Open
