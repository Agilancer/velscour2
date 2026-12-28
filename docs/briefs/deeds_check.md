# Every deed of a hero, looked at and put right

For whoever goes over the skills, signs and other deeds of a hero. The blows, the stand, the walk and the run are done (`src/anim/bearing.js`, the `swing` lines in `src/anim/own/<hero>.js`); this is about all the rest: `cast throw push raise slam roar drink pray wake dash leap whirl channel charge hurt guard die`, the 35 skills and the two signs.

## What the owner said, and it binds
- **Nobody crouches.** Not walking, not standing, not in the middle of a spell. Low is allowed for a blink where the deed itself is low (a landing, a slam into the ground, a sweep at the ankles), and then he comes up again at once. Upright is not limp: chest open, weight on the legs, the whole body behind the deed.
- **It has to make sense.** One look without the name must say what he does. At the moment of the hit or the cast the business end of the weapon, or the open hand, is at the foe, in front of him. Not behind him, not straight up, not at his own feet, unless the deed is exactly that (calling something down, planting a totem).
- **As the weapon is really used**: feet set, hips first, then chest, arm, weapon; one hand's weapon with one hand, two hands' with two; the shield never leaves him bare for longer than the blow.
- **From nine sides.** Two were not enough. What looks well from the front floats, crosses or passes through him from behind.
- **It must be better than it was.** Beside the Before (`rev=1b6c5ed`), large. If the After is not plainly better, it is not done.
- Nothing is given up for effort: if a typed deed cannot be saved with two or three keys, it gets a recording (`docs/briefs/motion_method.md`).

## How
1. `node tools/review/bench.mjs <out> <hero> rows=deeds clips=cast,throw,... n=10 a=35`, then `skills=0-8`, `9-17`, `18-26`, `27-34`, `skills=signature,great_stroke`. About ten rows a picture, or nothing can be seen in it.
2. Write down for every row: good, or what is wrong. Everything that is not good goes on a list; nothing is waved through.
3. What is wrong or doubtful: `rows=eight clips=<name>` or the deed with `round=1`, and see where it comes from: a typed pose, a wrong cut, a weapon that points along the bent back.
4. Cure in `src/anim/own/<hero>.js`, only there. The tools for it: `act(recording, [[second, second of the recording], ...], events, { aim, keys, steps, depth, keep })`. `aim: [[t, { hR: [outwards, up, forwards] }]]` points weapon and arms against the floor whatever the back does; use it instead of guessing in `keys`. `depth: .1` keeps a recording that sits down from sitting down. `node tools/motion/strikes.mjs <set>` says when and which way every recording strikes. Typed deeds are straightened once by `upright()` in `bearing.js`; `deep: true` spares a deed from that, `late`-made ones are not reached by it and have to be straightened by hand.
5. Look again, nine sides, beside the Before.
6. Shield carriers (paladin, dragoon, lancer, dragon_knight): `node tools/motion/ward.mjs <hero>` after the last change.
7. The body tests for your heroes, side by side: `door.mjs`, `forearm.mjs`, `ankles.mjs`, `landed.mjs`, `glide.mjs`, `home.mjs`, `stance.mjs`, `seams.mjs`, `weight.mjs`, `feet.mjs`, `stowed.mjs`, each with the hero's name (`all=1` / `skills=1` where they take it), then `poses.mjs`, `unique.mjs --all`, `syntax.mjs`. A fault that was there before is reported as such, not hidden.

## Rules of the house
No commit, no push, no other hero's file, nothing from the paid generators, nothing downloaded. No more than two browsers at a time per helper; a command that takes longer than a minute or so is cut into parts. Pictures and temporary files go to the folder you were given, not into the repository. Never write names of AI models anywhere in the repository.

## Measured, not only seen
`node tools/tests/folded.mjs <heroes> table=1` measures in a second a hero how far the trunk leans, how low the hips come, where the face looks at the hit and whether anything of him is before him. It must be clean for your heroes before you hand them over. What is really meant to lie, kneel or crouch (a prayer, a trap that is set on the ground, a landing) says `deep: true` in its clip, and then it is up again quickly; "it is recorded like that" is no reason. `node tools/tests/upright.mjs` does the same for standing, walking and running.
