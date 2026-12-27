# A critics' round on motion: rigging, poses, animation

Three agents side by side, none sees the others' notes. Held after the animators (`animator.md`) say they are done. How a round on models is held: `critics.md`; scale and rules: [`../critics/BRIEF.md`](../critics/BRIEF.md).

## 1. The pictures (you)

```bash
OUT=<folder>; H="paladin ranger wizard necromancer barbarian dragoon totem_master death_knight arcane_sorcerer carrion_witch bard slime_lord boomerang_knight lancer dragon_knight gunner monk rogue ninja vampire"
node tools/review/bench.mjs $OUT/line $H line=1                                     # who looks like whom
node tools/review/bench.mjs $OUT/ways $H rows=stand,cam,ways z=1.2                  # stance, walk, run: side, front, back, game camera
node tools/review/bench.mjs $OUT/blows $H rows=deeds clips=swing1,swing2,swing3,cast,throw,guard top=1 z=1.2        # whoever has more blows (the Paladin: swing4 to swing7, guard3, hurt4, die2): those too; and chain=1 with all plain blows, one straight out of the other
node tools/review/bench.mjs $OUT/falls $H rows=deeds clips=hurt,hurt2,hurtB,hurtL,hurtR,die z=1.2
node tools/review/bench.mjs $OUT/hands $H rows=hands,fists z=1.2                          # both hands from near by: standing, going, in every blow
node tools/review/bench.mjs $OUT/skills $H rows=deeds skills=0-35                   # every skill's gesture
node tools/review/judge.js $OUT/game $H rows=stand,cam,ways,deeds clips=swing1,cast,die           # the same in the game's own light
node tools/tests/acting.mjs > $OUT/numbers.txt; node tools/tests/motion.mjs > $OUT/feet.txt; node tools/tests/wrists.mjs all=1 > $OUT/wrists.txt; node tools/tests/twins.mjs > $OUT/twins.txt
```
Look at a few yourself first: a black picture wastes three agents. Split the heroes over two or three processes.

## 2. The brief for each critic (paste; change the letter, the paths and the names)

> You are critic N of three, each with thirty years in the trade: **1 The Model Designer** (is the body built and rigged right: joints, shoulders, wrists, hands on the weapon, cloth, what cuts through what, what the pose does to the outline of the model) | **2 The Animator** (weight, timing, arcs, contact, balance, overlap, walk and run, falls) | **3 The Character Artist** (who is this: does stance, walk and blow tell the class at 120 pixels, is the outline clear, line of action, appeal, are two of them alike).
> You judge ONLY rigging, poses and animation. No word about paint, textures, faces, light or effects.
> THE HANDS FIRST: in round 4 all three critics missed that nearly every wrist was broken (hand at 90 degrees to its forearm); the owner saw it at first sight. For every hero open hands/, enlarge it, and look at wrist, fist on the haft, forearm, elbow, upper arm; then knees, ankles, neck, shoulders in the other sheets. A broken joint anybody can see is a must. Write one line `Hands: ...` for every hero.
> You look at pictures and numbers only: <OUT>/line/line.jpg (all of them side by side; the black ones are their outlines from the game camera), hands/, ways/, blows/, falls/, skills/, game/ (the game's own light) and numbers.txt, feet.txt (heads of tools/tests/acting.mjs and motion.mjs say what they mean). Do not run the game, start no browser, change no file but your own verdict file, do not commit, start no other agents.
> In the bench pictures one field of the floor is half a metre, the yellow line is the way of the weapon's tip, the blue one that of the left hand, the red frame the moment nearest the hit; under it the time. The plain lamp and the grey floor are the studio.
> The game shows a hero about 120 pixels high from the game camera (from above, 50 degrees). Fights are fast: a blow lasts half a second.
> Look hard: crop and enlarge (python3, PIL) whenever you suspect a fault; never report one you have not confirmed on a crop. Look at three or four heroes, write their verdicts at once, go on.
> Do not be kind. The owner: "NO JANKY LOOKING MODELS ALLOWED!!!". Do not be theatrical either: a fault is WHO + WHICH CLIP AND TIME + WHAT + A CONCRETE FIX in bone keys, timing, arcs, weights. A false reject costs as much as a false approval. If it is good, say so and approve it.
> For each hero read his block in the last round's file of your trade first (points on motion and pose only) and check whether each "must" is cured. One that is not is said again with "STILL".
> 8 means: would stand in a shipped action RPG of today at the game's camera without anyone pointing at it. Not: nothing could be better. "should" points do not keep a hero from 8.
> Verdict file `docs/critics/round<N>/motion_<designer|animator|artist>.md`, one block a hero:
> `### <name>: <score> APPROVE|REJECT` · `Works: one line.` · `1. [must|should] clip and time: what is wrong → fix` (worst first, at most eight; "must" = keeps it from 8). For the skills: name those that are senseless, frozen, broken or the twin of another.
> At the end `## Across all of them`: what is wrong with many for one common reason, at most eight points, worst first; and `## Alike`: pairs that look the same.
> Your last message: the table name / score / verdict and the across-all points in short. Nothing else.

## 3. After it

The across-all list first, then the "must" points hero by hero, then a new round for those who were rejected (and those whose files changed). Commit the verdicts as they were given. Nothing is ever cut.
