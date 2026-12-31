# What the owner wrote on the heroes in Kiln Studio, and what became of it

How notes get here: [`../kiln.md`](../kiln.md). The owner's own words, with the pictures they were written on: one folder a hero.

## Barbarian, 30 December 2026: fifteen notes ([word for word, with pictures](barbarian/notes.md))

| Note | Move and second | What the owner says | State |
|---|---|---|---|
| 1, 11 | swing1 / Bash .53, .59 | the side of the axe meets the foe, not the blade | cured: the cut ends on him, edge on the foe from the hit (.39) to .60; the arm that struck is held there instead of flying on to the hip |
| 2, 12 | swing1 / Bash .53, .59 | the right arm is "all kinds of messed up", "janky" | cured: the arm is stretched towards the foe, elbow under the shoulder; by the same means |
| 3 | swing2 / Bash b .38 | he punches; the axe hangs under the fist | cured: the haft stands across the forearm, the head is 40 cm before the fist and comes down on the foe (hit .33) |
| 4, 5 | swing3 / Bash c .29 | the blade does not meet the foe; the other axe points at nothing | cured: the right edge is 23 degrees off the foe at the hit (.285); the left axe is a guard before the belly and no counterweight that points at nothing |
| 6 | swing4 / Bash d .33 | "janky arm", the left one | cured: the arm goes forward and lower, haft upright, edge on the foe until .56 |
| 7, 8 | swing5 / Bash e .49, .59 | what is going on here, what are these even hitting | cured: both axes come down on the same man, 22 cm apart, and stay in him; hit at .45 |
| 9, 10 | whirl .24 | the pose as a whole; what is he hitting, why does the axe point that way | changed: both axes lie level in the turn, edges first; the left arm is set by hand. The critics still find the arms stiff ("scarecrow") |
| 13, 14 | Leap Attack .79 | "so many attacks ending with the hatchet blade facing the wrong way"; the right arm | cured: the edge stays on the foe through the landing, the arm is stretched, the hips turn with the breast (the back was wrung by 59 degrees, now 42) |
| 15 | Rending Chop .48 | "make sure the axe is facing the right way" | cured: edge on the foe at the hit and after it |

**What was behind it.** `edges.mjs` asked only whether the edge leads the way the axe flies. It never asked whether the blade looks at the **foe**, so a level sweep past him and an axe that hangs under a fist both passed, and all five critics judged by the same measure. Asked anew (`node tools/tests/bites.mjs barbarian v=1`), 25 blows of his do not land with the blade; in swing2 and Frenzy the **back** of the axe goes in.

**The law from now on, for every axe, hatchet, hammer and mace of all twenty.** The foe stands before him.
1. At the hit the head is well out before the fist, the haft stands across the forearm to where the axe comes from, never under the fist and never pointing straight at the foe.
2. At the hit the edge looks at the foe **and** the way it flies: the blow is counted where both are true.
3. After the hit, as long as the axe is still before him, the blade does not turn its flat to the foe.
4. The arm that struck does not end folded across his body with the elbow turned out.

## Where the cure stands (31 December 2026): done, on `main`

Judged by four critics in [round 13](../../critics/ual_overhaul/round13), who first rejected it (7.5, 7.5, 6.8, 7.4) for things no test had seen: two axes to the left and right of a foe between whom nobody stood, a back wrung in the leap, a blade that showed its broad side. All four approve now (8.0, 8.0, 8.1, 8.2). What was done about each stands there. Only the owner closes a note.

**How it was done.** (1) `tools/motion/bite.mjs` turns the forearm so that the haft stands across it and the head comes at the foe; `edges.mjs write=1`, twice, turns the haft in the fist. (2) The arm that has struck is **held on the foe** for .1 to .2 s: the clips are cuts with a light sword and fly on to the hip. (3) The hit is counted when the head crosses the foe. (4) Single blows have a word of their own, `heed` (nearer to the middle, apart, longer there, edge more on the foe). The law in numbers and the chain of commands: [`../../HEROES_HANDOFF_PROMPT.md`](../../HEROES_HANDOFF_PROMPT.md), section 8.

**Set by hand, not out of a clip:** the turn of the forearms and of the hafts, the bow in some blows, how low and how long the arm is held, the moments of the hits, the turn of the hips in Leap Attack, the left arm in the whirl. Legs, trunk, striking arm and rhythm are the clips'.

**Counted anew with a stricter measure** (it now also asks how far beside the foe and how high the head is, so it cannot be compared with the 25 of the first count): **every blow lands with the blade, none is left out.** Critics' wishes that are left ("should"): the verdicts of round 13 have them with numbers.
