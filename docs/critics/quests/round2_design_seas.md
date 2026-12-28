# Round two, the quest designer: the Seas

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** None of these waters is built. All scores are on paper.

**Judged: 11. Approved: 11. Rejected: 0.**
Not judged again, passed in round one and hardly touched since: `t_came_home` (8), `t_ministry` (8), `t_penny` (8), `t_one_bad` (9), `t_nice_song` (8), `t_tonight` (9), `t_butter` (8), `t_launch` (8), `t_washing` (8).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `t_still` | 8 | APPROVE | He stood quite still. Now he does not. | the quest |
| `t_heath` | 8 | APPROVE | Out as far as the light goes, and in by it. | hardly changed |
| `t_barrel` | 8 | APPROVE | A barrel upright, among boarders. | the quest |
| `t_supper` | 8 | APPROVE | Eat all of it, or leave the turnips. | the quest |
| `t_seventeen` | 8 | APPROVE | The drowned have signed. I collect the signatures. | the quest |
| `t_how_late` | 8 | APPROVE | Seventeen seconds on a rope with a deaf man. | same; the pay is right |
| `t_seals` | 8 | APPROVE | Can be finished, and forty seals count. | the quest |
| `t_told_apart` | 8 | APPROVE | The other one is found, with the wrong name on. | the quest |
| `t_lifeboat` | 8 | APPROVE | The box goes through the whole congregation. | the quest |
| `t_stops` | 8 | APPROVE | She walks in a straight line, and it stops. | the quest, by cutting |
| `t_smoke` | 8 | APPROVE | A lit lamp to the man who puts them out. | the quest, by cutting |

## 2. The cures

Nothing is rejected. One thing has to be watched by whoever builds the ship:

- `t_smoke`: *"He takes out the scissors. His burns are all on the inside of the hand."* The guardian of the Lightless **is** Admiral Brask (`src/data/world.js`, line 134). A `carry` with `to: 'end'` is over when that fight is over (`src/quest/steps.js`, line 77), and then he speaks and trims the wick. So he may not be dead. Either his guardian has an end in which he sits down, or the Dread Lightless itself is what one fights, and he stands behind it. Without that a corpse trims the lamp, and it is a five. With it, a nine.
- `t_seventeen` and `t_how_late`: the same rope and the same deaf man. They are in the right order now; keep a day between them.
- `t_barrel`: `hold` keeps the barrel from being broken, not from falling over. *"Keep the barrel upright"* should tip it a little at every blow.
- Flags that wait for a reader: `t_boat_went`, `t_boat_burnt`, `t_arm_held`, `t_arm_cut`.

## 3. The three best

- **`t_tonight`**: shut the lights, fight in the dark, hold the gate. One evening, three deeds.
- **`t_one_bad`**: the best chained man in the game.
- **`t_washing`**: a cut that is a decision.

## 4. The book as a whole

The worst broken book of round one can now be finished from end to end, and four quests got better by losing a step. The standing about has gone down from six to four.
**The two most alike:** `t_seventeen` and `t_how_late` by the rope; in the hands now `t_barrel` and `t_seals`: a barrel, and somebody who wants what is in it.

## 5. What got most better, and what is still lacking

Most better: **`t_seals`** (5 to 8), **`t_stops`** (6 to 8), **`t_supper`** (7 to 8).
Still lacking: being wet. Nobody in this book has ever been in the water while I watched.
