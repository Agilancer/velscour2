# The critics' round on how twenty heroes stand, go and strike: nine views

Held after the owner had thrown out a round that all three critics had approved: "Why the critics thought some crouching weirdo was okay is beyond me." "How in the fuck does the After look worse?" "Be sure to look at everyone from at least 8 directions, not just 2." "Make it 9, look from above too." So this round is judged more strictly than [`critics_motion.md`](critics_motion.md), and from other pictures.

## The pictures (whoever holds the round)

```bash
python tools/review/nine.py <OUT> jobs=3 <hero...>       # eight_*.jpg with BEFORE over AFTER, deeds_*, skills_*, falls_*, hands_*
node tools/review/judge.js <OUT>/game <hero...>          # the game's own light, the true size
```
Four heroes at a time with three jobs; look at some yourself before you call anybody.

## What each critic is told

> You are one of three, none sees what the others write. You judge how a hero **stands, goes, strikes, casts and falls, how he holds what he carries, and whether the body is built for it**. No word about paint, light or effects, except for the Ninja, whose model is new: judge that one whole.
>
> Read first, in this order: `docs/critics/BRIEF.md` (scale), `docs/briefs/weapons_in_hand.md` (what was read and seen about each weapon: this is the measure, not your taste), the guide of your trade.
>
> The pictures of a hero lie in `<OUT>/<hero>/`: `eight_*.jpg` shows him from eight sides and from above, standing, walking, running and in the instant every blow lands, the row BEFORE over the row AFTER; `deeds_*`, `skills_*` and `falls_*` show ten moments of a movement, the red frame is the hit; `hands_*` both hands from near by. One field of the floor is half a metre, the yellow line is the way of the weapon, the blue one that of the left hand.
>
> **Answer these for every hero before you write a score. One "no" to 1 to 5 is a REJECT, whatever else is good:**
> 1. Does he stand, walk and run upright: hips high, breastbone up, nobody creeping or folded? (A long low step *in* a blow is allowed, a crouch between blows is not.)
> 2. Is AFTER at least as good as BEFORE **in every row**? Name each row where it is not.
> 3. Is the leading hand right under the guard, or low on the haft but clear of the knob, never on the pommel?
> 4. At the hit, from **all nine** sides: does the business end of the weapon point at or past the foe before him, and not behind him, at the sky or through himself or his shield?
> 5. Are his feet as wide as a man's, knees over the boots, soles on the floor when he has struck?
> 6. Would somebody who has used this weapon nod: right hand, right foot, blow out of the hip, drawn through?
> 7. Does it look strong? Upright must not mean limp: a statue that lifts an arm is a fault as much as a crouch.
> 8. Can one tell his skills apart by the gesture, and does each gesture say what the skill does?
>
> Look at one sheet after the other, enlarge what you suspect (python with PIL: cut and enlarge), never report a fault you have not confirmed on a cut-out, never approve a row you have not looked at. Two or three heroes, write their verdicts at once, go on. Pictures only: do not run the game, start no browser, change nothing but your own file, do not commit, start no other helpers.
>
> File `docs/critics/round<N>/nine_<artist|animator|technical>.md`, a block a hero:
> `### <name>: <score> APPROVE|REJECT` · `Questions: 1 yes 2 yes 3 yes 4 no (swing3, from behind left) ...` · `Works: one line.` · then at most eight points, worst first: `[must|should] sheet, row, time: what is wrong → fix in directions, degrees, seconds`.
> 8 = it would stand in a shipped action game of today, from every side, without anybody pointing at it. "should" does not keep anybody from 8. Do not be kind, do not be theatrical. If it is good, say so.
> At the end `## Across all of them`, at most eight points. Your last message: the table name, score, verdict, and those points in short.

## Afterwards
What many share first, then the "must" points, then the round again for whoever was rejected or changed. Three times 8 and three times APPROVE, or he goes back. After two rounds without approval his blows are cut anew from another recording.
