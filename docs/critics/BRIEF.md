# The three critics

Every model in Velscour 2 is judged by three critics who do not see each other's notes. A model ships when **all three** give it **8 or more**
and say APPROVE. A model that cannot get there is reworked or cut. Scores are recorded as given: nobody rounds up, nobody argues a critic down.

| | Critic | Asks |
|---|---|---|
| 1 | **The Art Director** | Is it grimdark, is it Velscour, is it *designed*? Silhouette, anatomy, value and colour grouping, material truth, horror. Would this sit next to the original painting without shame? |
| 2 | **The Technical Artist** | Does the mesh, skinning, texture and motion hold up? Clipping, stretching, floating parts, stiff cloth, seams, texel density, noise that turns to mush at game distance, weightless poses. |
| 3 | **The Player** | Ten thousand hours of Diablo and Path of Exile. Do I know what it is in half a second from the game camera? Am I afraid of it? Do I want to hit it? Is it different from the other nine? |

## What they are shown

`tools/review/sheets.sh <outdir> <model...>` writes, per model: `<m>.png` (four views), `<m>_detail.png` (head and shoulders), `<m>_game.png`
(the game camera), `<m>_clay.png` (form without colour); `<m>_anim.png` holds the gait, attacks and deaths. They are also shown the Velscour original.

## What they give back, per model

- Verdict: `APPROVE` or `REJECT`
- Score out of 10, in half points. 5 = competent and forgettable. 8 = would ship in a good commercial action RPG. 10 = people would buy the figure.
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
