# Round two, the quest designer: the Deep

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** The Express is built, the rest of the line is not. `hundred_legs` exists, so `d_inside` waits only for its land.

**Judged: 8. Approved: 7. Rejected: 1 (`d_pony`).**
Not judged again, passed in round one and hardly touched since: `d_bag` (8), `d_door` (8), `d_hand` (8), `d_regret` (8; now to the end), `d_left` (8), `d_cat` (9), `d_beside` (8), `d_quarter` (9), `d_kettle` (8), `d_friend` (9), `d_stone` (8), `d_trumpet` (9).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `d_dont` | 8 | APPROVE | A word in edgeways, at a stove, in a fight. | the quest |
| `d_coats` | 8 | APPROVE | Every blow goes through one of the coats. | the quest |
| `d_stopped` | 8 | APPROVE | I stand on the bridge while it counts. | the quest |
| `d_lost` | 8 | APPROVE | Make a man sit still while they come. | the quest |
| `d_inside` | 8 | APPROVE | A lair, and then her lamp comes out alight. | the quest |
| `d_pony` | 7 | REJECT | First there was no pony. Now there is no Enoch. | half |
| `d_ledger` | 8 | APPROVE | He is still counting, and grows with the count. | the quest |
| `d_three` | 8 | APPROVE | The one who held the wool can be found. | the quest |

## 2. The cures

### `d_pony`, 7
*"Bring Duchess to the lift, and Enoch with her."* `lead` moves one body (`src/quest/steps.js`, line 63). In round one that was Enoch, and there was no pony. Now it is Duchess, and Enoch is a voice: *"Walk on, Duchess. She likes it if you talk."* He says that from the gate, where I left him, all the way to the lift. *"She has put herself in front of him"*: of whom? At the end he stands there and has come by himself, blind, through a mine. My cure said *Enoch with a hand on her collar*; that is the picture, and half of it is missing again.
**Cure:** a second follower, one field and a few lines in `lead`:
```js
{ do: 'lead', who: 'duchess', with: 'enoch_tarn', where: 'gate', to: 'end', /* the rest as it stands */ }
```
He walks one metre behind her left shoulder, and stops when she stops. When somebody comes she steps between. **A nine on that day**, also with the doe for a body, though a pony is wanted. `p_toomany` and `l_supper` can use the same field.
Until then honestly: lead Enoch, let Duchess be heard, and change the label to *"Bring Enoch to the lift. She knows the way"*. That is an eight, and a smaller one.

### Eights that want one thing
- `d_inside`: the lamp comes out alight. If it goes out, the feet should be heard, as in `n_candles`.
- `d_stopped`: *"Go and stand on the bridge they held"*: forty-four seconds, eleven minutes. A line that counts them (*"That was three."*) makes one feel the rest.
- `wilf_waits`, `quill_knows`, `larkin_knows`: the best choices of any book, and still read by nobody.

## 3. The three best

- **`d_trumpet`**: listen, silence it, and take it out of his hand.
- **`d_quarter`**: hold the gate for somebody who is a quarter of an hour late.
- **`d_cat`**: a guardian, then a small lid.

## 4. The book as a whole

A book of messages has become a book of deeds between trains. The stove, the coats, the bridge: each is a place one remembers by what one did there.
**The two most alike:** `d_dont` and `d_lost`: three quarters of a minute beside somebody who will not listen. `d_ledger` and `d_three` have become the two halves of one idea, as hoped.

## 5. What got most better, and what is still lacking

Most better: **`d_coats`** (6 to 8), **`d_ledger`** (7 to 8), **`d_dont`** (7 to 8).
Still lacking: the white line. The rule of the platform takes somebody every few minutes, and no quest has ever stood me on the wrong side of it.
