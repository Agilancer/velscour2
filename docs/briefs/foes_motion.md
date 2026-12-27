# The motion of the foes: brief for the animator's helper

**Why:** critics' round 1, the animator: 0 of 22 ([verdicts](../critics/foes/round1_animator.md)). The heroes went the same way from 2 of 20 to 20 of 20: every one got clips of their own. Now the foes.

**Read first:** [`style/animation.md`](../style/animation.md), [`style/enemies.md`](../style/enemies.md), the verdicts, `src/anim/own/<class>.js` (how the heroes were cured: `act(recording, moments, events, keys)`), `src/anim/cuts.js`, `creatures.js`, `brood.js`.

**Whose is what:** foes, beasts and pets are yours. `rig.js`, `own/*.js`, `heroes.js`, `arms.js`, `fist.js`, `bow.js` belong to the heroes' animation session: ask before you change a line there, or put what you need behind a flag in the foe's own table. New clips go into a file of their own (`src/anim/own_foes.js`), one block per foe, so that nobody's work collides.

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

## Where it stands

Everything below is in `src/anim/own_foes.js`, laid over the common moves of `creatures.js`, `brood.js` and `foes_moves.js`. The files of the models are untouched: weapons are seated in the fist when a body is built.

**For all 81 foes:** hurts from four sides by seven builds instead of two folds; rises by build, guardians their own; the face turned to the victim round the blow (`gaze`) and never further down than `eyes` degrees while standing, going and being hit; blows turned so that hand and chest go at the victim (`AIM`, measured); the breast to the front in every stance (`STAND`); a closed fist round whatever is held (`fist`), the blade turned into the line of the forearm at the hit as far as a wrist bends (60 degrees).

"Seen" means in the sheet of `judge.js` or `bench.mjs`; "measured" by `motion.mjs`, `wrists.mjs`. **No critic has judged any of this yet.**

| foe | cured | still open |
|---|---|---|
| Hymn Husk | tell from the first moment, blow falls on the victim, end sags; own hurt (seen) | |
| Black Tongue | head up 30 degrees, lash with the mouth foremost, second blow, hurt without the fold (seen) | the tongue has no bones of its own |
| Mandible Chanter | sings with open arms and chest, bells swing in the walk (seen) | |
| Wax Priest | shuffles, stiff hurt like a candle, one push with both hands (seen) | the hurt is modest |
| Bell Acolyte | ringer's pull with three swings, staggers under the load, shoulders turn 17 degrees each way (seen, measured) | arms cannot go higher than 48 degrees without tearing the skin, so the pull is told by the knees; quiet from .7 to 1.6 s |
| Cantilever Hand | heave, late fist, lands before the front foot; stone arm stays down when hit (seen) | the arm holds .3 s after `atk2` |
| Wicker Porter | quick little steps, stamp with both knees, fuse trembles faster and faster (seen) | walk slides 5 cm a second (measured) |
| Mourner | both hands out of the hair, wail with the face up, thrown backwards (seen) | |
| Inward Crown | tell, both blows end facing the victim (seen) | feet drag in the quick crawl: .16 to .26 m a second, was .45 (measured); it goes on its hands |
| Lintel God | breath with both feet down, stagger with two tries to rise, shoulders 18 degrees instead of 34, comes to rest flat behind his stone (seen, measured) | he hardly winces: rule for guardians |
| Hook Pallbearer | staff in the fist, casts and hauls, both hands on the staff, own hurt, head up (seen) | upper arm rolls 70 degrees in one picture at the end of `hook` and `atk2` (measured) |
| Rope Piper | arm out at the hit, hauls the rope hand over hand, shoulders answer the step (seen) | |
| Hookjaw | hook in the fist, feet forward in the walk, feet no longer jump (seen) | |
| Red Bailiff | barrel level at the shot, arm drawn back after the writ, kick as it was (seen) | |
| Flayed Watchman | charge behind the levelled lance, lantern swings three times, lance pulled back after the blow; the blow goes at the victim, not across him (seen, measured) | |
| Third Pallbearer | sword in the fist, long raise before the blow, shout with both feet down, rise of 3 s on his sword (seen) | |
| Graft Man | raised arm is the tell, then rakes down; flick at the throw (seen) | |
| Root Crawler | crawls on all fours in walk and run with the face up, strikes from the crawl, one arm gives way when hit, knees no longer spin (seen, measured) | feet slide 6 to 13 cm a second (measured) |
| Thorn Midwife | hop, then a slash at breast height; snaps backwards when hit (seen) | |
| Press Brute | axe in the fist, throws with both arms at the victim, rear foot stays down (seen) | upper arm rolls 93 degrees in one picture at the throw |
| Pruner | one full turn with the blade out, faces the victim before and after (seen) | |
| Orchard Under the Skin | charge on his feet, birth on one knee and one hand, death in stages with the crown above the floor, own rise (seen) | |

**The next twenty** (artist and technical lead, round 1b): Casket Hand, Slag Bone (blade twice as stout in the hand), Bog Crown, Shroud Warden, Grave Pike, Grave Lord, Spine Lancer, Mortheus: fists closed, weapon in the palm (seen). Spine Lancer, Mortheus, Kneeling Reliquary, Candle Lich, Pale Dowager, Shelf Breaker, Bone Tallyman, Shroud Warden: 12 to 20 degrees higher, also when hit. Loom Doll faces the front. Tomb Shield turns the clean face of the stone to the enemy (`plate`). Tallow Vicar stands and walks upright with his candles up. Censer Cantor: fist round the ring; in `atk` he swings the censer once round himself, the chain follows by its own weight. Kneeling Reliquary, Slag Bone, Mortheus: another 14 to 18 degrees up since they have real skulls. All seen in `judge.js`.

**After the critics' second list for these twenty:** Shelf Breaker and Talon Monk another 10 degrees up; Grave Pike has both hands on the shaft from the hit on; Mortheus swings and mows with both hands on the shaft; Spine Lancer no longer folds in two before his blow; the thrusts of Grave Pike, Spine Lancer, Flayed Watchman, Briar Knight and Barrow Bridegroom go where they look (they pointed 45 to 70 degrees aside; 25 to 40 now) (measured, seen).

**Walked sidelong, breast to the wall, and turn it to where they go now:** Loom Doll, Bellows Priest, Veil Spinner, Casket Hand, Bone Matron, Dead Letter, Breath Thief, the Hammer Itself, Veil Maid, Rime Bones, Turnkey, Cinder Widow, Hollow Abbot, Express Chief, Forge Knight, Incense Deacon (in the run). The Frost Lich no longer looks round him while he glides. (Measured; ten of them seen on the bench.)

**The other 39:** the same fists, hurts, rises, aims and gazes; 31 of them with the head 5 to 15 degrees higher (measured: none looks further down than 11 degrees in the stance, but the Ice Ibex, 17). All 39 were looked at by their maker in the game's renderer; the last retakes of the Briar Knight and the Cinder Widow were not. **No critic has seen any of the 81.**

**Weak, all foes:** hurts of guardians are small by rule; upper arms that roll more than 60 degrees in one picture on 21 foes (list: `node tools/tests/motion.mjs`, column "over 60"; most: Press Brute 93, Turnkey 84, Cleaver Saint 77), which is how `rig.js` turns an arm over; feet that slide more than 8 cm a second in the run: Inward Crown, Rime Bones, Slag Bone, Black Tongue, Root Crawler.

**How a foe is worked on:** its line in `own_foes.js` (what each word does stands at the head of the file), then `node tools/review/bench.mjs <dir> <foe> rows=stand,cam,ways,deeds,hands`, `wrists.mjs foes=1`, `motion.mjs`, `unique.mjs --all`, and `judge.js` last.
