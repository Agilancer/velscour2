# What the owner wrote on the heroes in Kiln Studio, and what became of it

How notes get here: [`../kiln.md`](../kiln.md). The owner's own words, with the pictures they were written on: one folder a hero.

## Barbarian, 30 December 2026: fifteen notes ([word for word, with pictures](barbarian/notes.md))

| Note | Move and second | What the owner says | State |
|---|---|---|---|
| 1, 11 | swing1 / Bash .53, .59 | the side of the axe meets the foe, not the blade | open |
| 2, 12 | swing1 / Bash .53, .59 | the right arm is "all kinds of messed up", "janky" | open |
| 3 | swing2 / Bash b .38 | he punches; the axe hangs under the fist | open |
| 4, 5 | swing3 / Bash c .29 | the blade does not meet the foe; the other axe points at nothing | open |
| 6 | swing4 / Bash d .33 | "janky arm", the left one | open |
| 7, 8 | swing5 / Bash e .49, .59 | what is going on here, what are these even hitting | open |
| 9, 10 | whirl .24 | the pose as a whole; what is he hitting, why does the axe point that way | open |
| 13, 14 | Leap Attack .79 | "so many attacks ending with the hatchet blade facing the wrong way"; the right arm | open |
| 15 | Rending Chop .48 | "make sure the axe is facing the right way" | open |

**What was behind it.** `edges.mjs` asked only whether the edge leads the way the axe flies. It never asked whether the blade looks at the **foe**, so a level sweep past him and an axe that hangs under a fist both passed, and all five critics judged by the same measure. Asked anew (`node tools/tests/bites.mjs barbarian v=1`), 25 blows of his do not land with the blade; in swing2 and Frenzy the **back** of the axe goes in.

**The law from now on, for every axe, hatchet, hammer and mace of all twenty.** The foe stands before him.
1. At the hit the head is well out before the fist, the haft stands across the forearm to where the axe comes from, never under the fist and never pointing straight at the foe.
2. At the hit the edge looks at the foe **and** the way it flies: the blow is counted where both are true.
3. After the hit, as long as the axe is still before him, the blade does not turn its flat to the foe.
4. The arm that struck does not end folded across his body with the elbow turned out.
