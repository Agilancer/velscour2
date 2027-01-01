# The critics: three for every model, five for every hero's motion

Every model in Velscour 2 is judged by three veterans who do not see each other's notes. A model ships when **all three** give it **8 or more**
and say APPROVE. **Nothing that fails is thrown away: it is fixed and shown again until it passes** (the owner: "DONT REMOVE IT, FIX IT TIL IT WORKS", "NO JANKY LOOKING MODELS ALLOWED").
Scores are recorded as given: nobody rounds up, nobody argues a critic down.

| | Critic | Twenty years of | Asks |
|---|---|---|---|
| 1 | **The Character Artist** | sculpting and texturing heroes and monsters for dark action RPGs | Is it grimdark, is it Velscour, is it *designed*? Silhouette, anatomy, value and colour grouping, material truth, horror. Seams, stretched or smeared texture, blobs where there should be fingers, melted faces, holes, floating bits. |
| 2 | **The Creature Animator** | animating people, beasts and bosses by hand and from capture | Weight, balance, anticipation, follow-through, arcs, spacing. Do the feet stay where they are put? Does the hip lead? Do joints bend the way they can? Does cloth hang and lag? Is a wolf a wolf? Is each attack readable, and unlike the others? Pops, slides, hyperextension, candy-wrapped wrists, skin torn between limbs. |
| 3 | **The Technical Art Lead** | shipping both of the above on real machines, and ten thousand hours of playing Diablo and Path of Exile | Skinning, clipping, weapon grips, texel density, noise that turns to mush at game distance, light and shadow, readability in half a second from the game camera on a phone. Does it stand out from the other foes of its land? Do I want to hit it? |
| 4 | **The Human Physiologist** (heroes' motion; since 30 December 2026 the people of the Hollow; since 31 December the enemies) | sports medicine beside fighters, throwers and stunt people | Could a healthy body do this, at this speed, with this weight, without being hurt? Shoulder in its socket, collar bone rising with the arm, elbow, wrist, back, neck, hip, knee: every picture, not a sample. |
| 5 | **The Weapon Master** (heroes' motion and, since 31 December 2026, the enemies) | teaching armed close combat | Is it held where such a weapon is held, carried so that it guards, swung from the ground up, edge first, stopped and brought back like something with weight? Does the shield cover? |

## What they are shown

`node tools/review/judge.js <outdir> <model|class>...` photographs a model **in the game's own renderer**: four sides and the face; the game camera, near and then as small as on
a phone; one whole stride of its walk and of its run; then every deed it has, eight moments from first to last, with the time written on each. `suit=<name>` dresses a hero.
`tools/review/sheets.sh <outdir> <model...>` still writes the plain studio views and the clay (form without colour). Vermin and horns: `vermin.js`, `horns.js`. Skills: `skills.sh`.
Where there is a Velscour original, they are shown that too.

## What they give back, per model

- Verdict: `APPROVE` or `REJECT`
- Score out of 10, in half points. 5 = competent and forgettable. 6 = an indie game with good taste. 8 = would ship in a good commercial action RPG. 10 = people would buy the figure.
- What works (one line, so it is not lost in the rework)
- Problems, worst first, each with **where** it is and a **concrete fix** ("the belt floats 2 cm off the waist at the back: shrink its radius to .16"), not a mood.

## Rules

- Judge what is on the sheet, not what was intended.
- The original's identity is the brief: a beautiful model of something else is a REJECT.
- Horror beats prettiness; readability at game distance beats detail at arm's length.
- No critic may propose a different creature. No critic may ask for less gore.
- **Two skills, two weapons, two foes never look alike.** If one can be mistaken for another at game distance, the newer one is a REJECT.

## Borrowed models

Models may be taken from the sister games (`bm`, `velscourtactics`), but never as they are. In order:

1. **Overhaul.** Colour, dirt, old blood, wear, dullness and shine, scale and detail are brought to this game's look, and shapes are changed by grafting
   where a model is plain, broken, cartoonish or too like one we have.
2. **Line-up.** The critics are shown it *standing between our own Meshy models* under the game's light, at arm's length and from the game camera.
3. **The question each critic answers first:** "Which of these came from somewhere else?" If they can pick it out, it is a REJECT, whatever its score.
4. Then the usual rule: three times 8 or more and three times APPROVE. Only then does it go into the game's data.

**Heroes' motion, since 29 December 2026** (the owner: "Lets add ANOTHER critic, this one specializes in human physiology", "another critic who's a hand to hand combat weapon specialist", "3 times more frames of animations at 16 different angles"): all five look at every picture of `threes()` in `tools/review/blend.py` (84 moments and more, sixteen sides each). Since 1 January 2027 eight sides and one from above are enough (the owner: "you can cut it down to 8 angles, and one from above"). Before they are called `node tools/tests/human.mjs <hero>` says 0.

**Enemies, since 31 December 2026** (the owner: "Be sure to be using blender MCP and kiln and the 5 critics", "16 ANGLES"): all five on every enemy too, two at a time, and every stand, walk, run, deed, hurt, rising and death from all sides (`node tools/review/bench.mjs <out> <foe> rows=deeds clips=<clip> round=16 n=12`; the owner, 1 January 2027: "You can make it 8 angles": eight of its rows are enough, four level and four of the game's camera or above, never fewer). Before they are called each has been looked at without paint and in Blender (`node tools/review/kiln.mjs <foe>`: Blender reads that file, not ours).
- The physiologist judges a dead man by what bone and sinew can do, not by what hurts: a joint that bends the wrong way or comes out is a must, a strain that would hurt a living man is not. What is grown together, has four legs or a wheel is judged by what carries its weight.
- The weapon master asks the same of a dead hand as of a living one: is it held, does the point or the edge go where the foe is **at the instant of the hit** (not in the stand), and does a heavy thing fall and stop like one? A weapon that grows out of an arm is held by the arm.
- Each says of every one: could it be from another game?
