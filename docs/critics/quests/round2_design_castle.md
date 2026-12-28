# Round two, the quest designer: the Castle

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** Hardly any of these places is built, so most scores are on paper.

**Judged: 19. Approved: 19. Rejected: 0.**
Not judged again, passed in round one and hardly touched since: `k_sit` (8), `k_posy` (9), `k_breath` (9), `k_plate` (8), `k_page` (8).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `k_eleventh` | 8 | APPROVE | The onions belong to soldiers now. Then the right order. | the quest |
| `k_kind` | 8 | APPROVE | Putting the pencil down costs me the card. | the quest |
| `k_down` | 8 | APPROVE | Out through the rest of the pits, with her talking. | a little |
| `k_string` | 8 | APPROVE | I cut the rope, and the gate comes down. | the quest |
| `k_shod` | 9 | APPROVE | She has the other handle, through soldiers. | the quest |
| `k_miss` | 8 | APPROVE | A turnip on my head, and axes that miss. | the quest |
| `k_general` | 8 | APPROVE | He goes under and comes up. Dig lengthways. | the quest |
| `k_three` | 8 | APPROVE | New. He fumbles, and then the truth costs something. | new |
| `k_vacancy` | 8 | APPROVE | Old Marl is safe while his ladder stands. | the quest |
| `k_middle` | 8 | APPROVE | Who is in the middle? Find out with an axe. | the quest |
| `k_cold` | 8 | APPROVE | A jar that hums while people try to kill me. | the quest |
| `k_boots` | 8 | APPROVE | The man who kept both climbs out, and runs. | the quest |
| `k_last` | 8 | APPROVE | New. He is ordered to lose, with music. | new |
| `k_short` | 8 | APPROVE | One blow that I have to let through. | the quest |
| `k_third` | 8 | APPROVE | I light the last two, and something comes for it. | the quest |
| `k_plumb` | 8 | APPROVE | A cork as big as a cow, half a street. | the quest |
| `k_steward` | 8 | APPROVE | His night on trial first, then I am asked. | the quest |
| `k_supper` | 9 | APPROVE | On paper: tell, fetch, stand watch. Three deeds, one supper. | the quest |
| `k_lamp` | 8 | APPROVE | My light in the window, and Mag walks home by it. | the quest |

## 2. The cures

Nothing is rejected. Four things are wanted all the same.

- `k_supper`: **nobody can be offered it.** Its second step is the lair `elder_dragons`, which is not in `src/data/lairs.js`, and `playable` (`src/quest/ledger.js`, line 23) leaves such a quest out. The nine is for the page.
- `k_string`: the gate is the deed, the three labels in the town are a talk with three pauses. Let the second be cut down by hand: `as: 'cut'` with *"The string is rope, unpicked. Two inches of it."*
- `k_plumb`: from the way back to the gate the ground is already cleared. Two packs should get up when the cork is lifted. The line is there: *"Something has bitten a piece out. It spits."*
- `k_lamp`: her years in the west tower and *"just gone up"* in `c_pit` do not go together. The canon decides; the deed does not mind.

## 3. The three best

- **`k_posy`**: a small thing carried into a room where nobody would look for one.
- **`k_breath`**: I pump, and they come on my own breath.
- **`k_shod`**: a carry in which the other person is the point. Every two-handed carry should be measured by it.

## 4. The book as a whole

Thirteen of twenty-two were rejected in round one, and none of the cures is a patch. This is the best cured book of the fourteen. A corridor here now has a name in it: eight, where there were three.
**The two most alike:** `k_third` and `k_steward`: hold the wall of the March by night while somebody sees to a light. `k_lamp` ends there as well, and so does `k_supper`. Four last stands on one wall; send one of them to another gate.

## 5. What got most better, and what is still lacking

Most better: **`k_shod`** (6 to 9), **`k_third`** (6 to 8), **`k_vacancy`** (6 to 8).
Still lacking: a way back that meets anybody. Whatever is carried to the gate is carried over my own dead.
