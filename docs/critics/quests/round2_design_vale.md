# Round two, the quest designer: the Vale

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** Nearly all of this land can be played today.

**Judged: 14. Approved: 14. Rejected: 0.**
Not judged again, passed in round one and hardly touched since: `v_amen` (8), `v_list` (8), `v_late` (8), `v_sheaf` (9), `v_posy` (9), `v_bread` (8), `v_hair` (8), `v_band` (8), `v_four` (8), `v_water` (9), `v_dig` (9), `v_buttons` (8), `v_skin` (8), `v_deep` (8), `v_door` (8).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `v_next` | 8 | APPROVE | I leave something, and later something is left for me. | the quest |
| `v_stone` | 8 | APPROVE | We carry his stone to the last house. | the quest |
| `v_hens` | 8 | APPROVE | I shut the door against something. Then I hear. | the quest |
| `v_lean` | 8 | APPROVE | Keep the shears off a father who is a tree. | the quest |
| `v_ebb` | 8 | APPROVE | Read the day, live it, a loaf to every desk. | the quest |
| `v_word` | 8 | APPROVE | It listens before it leaps. Then the salt is passed. | the quest |
| `v_bend` | 8 | APPROVE | Eli goes himself, and sees. | the quest |
| `v_noise` | 8 | APPROVE | Cut a drum, and one drummer with it. | the quest |
| `v_sleeve` | 8 | APPROVE | Tied to her loom; and what do I tell him? | hardly changed |
| `v_debt` | 8 | APPROVE | A debtor who pays in teeth. | the lines |
| `v_names` | 9 | APPROVE | She reads the names, and I lower my hands. | the quest |
| `v_red` | 8 | APPROVE | Red on the north side, from those who wear it. | the lines |
| `v_lamp` | 8 | APPROVE | Cough, or push him. | the quest |
| `v_ticket` | 8 | APPROVE | He takes my coat, and I go in without it. | the quest |

## 2. The cures

Nothing is rejected. What is wanted:

- `v_word`: the wolf lies *"across the doorstep"*, and the door is in another room: two steps with `where: 'side'` are two different side rooms (`src/quest/quests.js`, line 37). *"Behind the door somebody moves a chair"* is said where there is no door. `where: 'here'` for the second step. This is the nearest to a seven in the book.
- `v_ticket`: my coat comes back when the guardian dies (`redeem`, `src/quest/quests.js`, line 60), before Mr Tidd can say *"Four hundred and thirteen. One coat. There."* The moment of his life happens in a message in the corner. Let `redeem` wait for the last word of a quest that has pawned something and ends with `home`.
- `v_debt`: he should pay as he is hit: a coin at every third blow. `trait: 'debt'` has the count already.

## 3. The three best

- **`v_sheaf`**: a walk and a choice, and one of the two is cut down.
- **`v_posy`**: laid down before the fight, understood after it.
- **`v_dig`**: shut, wait, hold. The lid is the whole story.

## 4. The book as a whole

The soundest book. Its people are polite and its dead are politer, and there is now a debtor who is a swine and is hit for it, as I asked. The cures are the smallest of all the books, and each of them is a deed.
**The two most alike:** still `v_sleeve` and `v_buttons`; now the second has to come first, which helps.

## 5. What got most better, and what is still lacking

Most better: **`v_names`** (7 to 9), **`v_noise`** (6 to 8), **`v_bend`** (7 to 8).
Still lacking: that somebody deceives me. In twenty-nine quests nobody lies to my harm.
