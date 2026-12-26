# The motion of the foes: brief for the animator's helper

**Why:** critics' round 1, the animator: 0 of 22 ([verdicts](../critics/foes/round1_animator.md)). The heroes went the same way from 2 of 20 to 20 of 20: every one got clips of their own. Now the foes.

**Read first:** [`style/animation.md`](../style/animation.md), [`style/enemies.md`](../style/enemies.md), the verdicts, `src/anim/own_a.js` and `own_b.js` (how the heroes were cured: `act(recording, moments, events, keys)`), `src/anim/cuts.js`, `creatures.js`, `brood.js`.

**Whose is what:** foes, beasts and pets are yours. `rig.js`, `own_*.js`, `heroes.js`, `arms.js`, `fist.js`, `bow.js` belong to the heroes' animation session: ask before you change a line there, or put what you need behind a flag in the foe's own table. New clips go into a file of their own (`src/anim/own_foes.js`), one block per foe, so that nobody's work collides.

## In this order (one cause, many faults)

1. **Hands close round what they hold**, in every clip: Hook Pallbearer, Hookjaw, Third Pallbearer, Press Brute, Red Bailiff, Flayed Watchman. The grip lies in the palm, the fingers bend 60 degrees or more, the barrel of the pistol lies along the forearm in the shot.
2. **Hurts.** The fold to the horizontal goes altogether. At least five by build: light ones are thrown back a step; heavy ones only give with the shoulders; crawlers lose an arm; load-bearers stagger sideways; guardians turn the head. From front, back, left and right they are really different.
3. **Every blow goes at the victim**: at the hit chest, eyes and hand face them, the hand ahead of the front foot.
4. **No recording twice.** The pairs are in the verdicts, point 4. A guardian's shout is its own.
5. **No pose held over .15 s without life in it**: a tremble, a breath, a slow sag; what hangs swings on.
6. **Rises**: each guardian its own; for the rest three by build.
7. **Upper bodies move in the walk**: 8 to 15 degrees of counter-swing, wrists late. Stride by creature, cadence to match; shufflers do not lunge.
8. **Heads up** by 15 to 30 degrees where the game's camera sees only a hump: Black Tongue, Wax Priest, Bell Acolyte, Mourner, Inward Crown, Rope Piper, Pruner, Orchard Under the Skin, Hook Pallbearer.
9. **Stiff things on one bone** (weights, `tools/forge`): the Lintel God's beam, the Wicker Porter's cage, the Third Pallbearer's cage with two straps one can see. A model with `ownfar` in its extras has had its far levels made anew: change weights on all points, they carry the same bones.

## When it is done
`unique.mjs --all` 0; `motion.mjs` not worse; `grips.js` 0 wrong; `syntax`, `style`, `play.js`; sheets with `judge.js` of all 22, looked at by yourself first, then all three critics. What fails is worked on again, never taken out.
