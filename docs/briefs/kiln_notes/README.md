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

## Where the cure stands (30 December 2026, evening): half done, NOT for main

On `claude/ual-heroes` only. All fifteen notes are still open; nothing has been answered in Studio.

- New: `tools/motion/bite.mjs barbarian` turns the forearm so that the haft stands across the arm and the blade meets the foe (writes `src/anim/own/barbarian_bite.js`, read as `lays` in `src/anim/rig.js`). Then twice `node tools/tests/edges.mjs barbarian write=1`; its edge now looks at the foe as well as along its flight. Proof: `node tools/tests/bites.mjs barbarian v=1`; `when=1` says at which second a blow would land best. Hits of several blows were moved to that second.
- `bites.mjs`: 25 blows wrong before, 11 wrong now: swing3, swing5 (left), Frenzy 1 and 2, Fissure (left), Rending Chop 2, Crimson Cleave, Massacre (.545), sign great, and the Bash copies of swing3 and swing5.
- Its rules were changed on the way (stricter on flight and reach, milder where the head goes to the ground, and an arm that flies back as counterweight is not counted), so 25 and 11 are not measured with quite the same rule.
- Red: `edges.mjs skills=1` 4, `flesh.mjs` 1 deed. Green: home, hops, wrists, human, inside. Not run since: hafts, jerk, landed, weight, whips, whole, arrives, folded, shiver.
- Filmed from sixteen angles since the change: swing1, swing2, swing4 only. In the viewer from about the owner's angles: swing1 to swing5. Better: swing1 after the hit, swing2, swing3. Still bad: swing4 at .33 and swing5 at .49, the arm folded across the body.
- Not begun: the janky arms (swing1, swing4, Leap Attack), whirl .24, Leap Attack .79. Rending Chop .48 was measured, not looked at.
