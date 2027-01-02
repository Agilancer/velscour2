# What the game looks like today

Pictures to hold new work against. All were taken from the game's own renderer. They show what **is**, faults and all; what it should be is in [`../style/`](../style/README.md).
When something large changes, take the picture again with the command beside it, in the same size, and replace the file. Nothing here is loaded by the game.

| Picture | Shows | Look for | Made with |
|---|---|---|---|
| [`heroes_1.jpg`](heroes_1.jpg), [`heroes_2.jpg`](heroes_2.jpg) | the twenty heroes in their first suit | twenty outlines, one light colour each, dark ground, wear | `tools/review/judge.js <dir> <class> rows=stand,cam z=1.5`, the first picture from the game's camera and the back put together |
| [`foes_1.jpg`](foes_1.jpg), [`foes_2.jpg`](foes_2.jpg) | 63 of the 69 common kinds, in the order of `src/data/foes.js` (Thornwood Barrow's six are in `barrow.jpg`) | first row: the Ruined Temple, the standard for horror. Later rows are plainer; that is the direction to improve in | `lineup.js` |
| [`lairs_1.jpg`](lairs_1.jpg), [`lairs_2.jpg`](lairs_2.jpg), [`grateful.jpg`](grateful.jpg), [`throne.jpg`](throne.jpg) | nine lairs, five of the Grateful, the last battle and its endings, on an upright phone, 28 December. **Not approved**: how they stand, not a standard | where the great fights are, and what is still wrong with them | `lairs.js`, `grateful.js`, `throne.js` |
| [`guardians.jpg`](guardians.jpg) | eleven guardians (the twelfth is in `barrow.jpg`) | one shape nobody forgets | `lineup.js` |
| [`lands_portrait.jpg`](lands_portrait.jpg) | all sixteen open places on an upright phone, nobody fighting, nothing of the interface in the way | each has its own ground colour, light and air; a new one must be told from all of them at a glance | `tools/review/neighbours.js` |
| [`barrow.jpg`](barrow.jpg) | Thornwood Barrow, the newest place, and its people | a torn wedding gown on thorns; seven bodies made without a single credit (the last figure is the Mourner of the temple, as a neighbour) | `survey.js`, `lineup.js` |
| [`great_strokes.jpg`](great_strokes.jpg) | five classes across, the signature above the great stroke | forty moments from the Ruined Temple, level 30, low setting, 1 January 2027. The names and time of each sample are on the pictures | `node tools/review/skills.js class=<class> skills=signs q=low` |
| [`pop.jpg`](pop.jpg) | four frozen fights on a phone without and with the light only the living have, 2 January 2027 | find the hero in one glance; nobody chalky, nothing grey over black | `node tools/tests/pop.js areas=... pics=<dir>` |
| [`interface.jpg`](interface.jpg) | the screens, upright and on their side | iron frames, one red button, free middle | `tools/review/ui.js`, `tools/ui/sheet.py` |
| [`bands.json`](bands.json) | how dark, dull, rough and heavy approved models of each kind are | the numbers `paint.py` compares with | `. tools/meshy/env.sh; $PY tools/tests/paint.py --write` |

```bash
node tools/review/lineup.js /tmp/x.jpg "m=hymn_husk,wax_priest,my_new_foe,mourner&cols=4"     # the neighbour test: put the new one between two old ones
```
