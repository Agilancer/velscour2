# Round two, the quest designer: the Sand

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** Most of the desert is not built; those scores are on paper. `s_goose` can be played today, and should not be.

**Judged: 10. Approved: 8. Rejected: 2 (`s_directly_2`, `s_goose`).**
Not judged again, passed in round one and hardly touched since: `s_eye` (8), `s_parasol` (9), `s_bill` (8), `s_late` (8), `s_directly` (8), `s_crowns` (8), `s_button` (9), `s_tick` (9), `s_note` (8), `s_directly_3` (9).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `s_mouthful` | 8 | APPROVE | He is led on, and not back through nothing. | a little |
| `s_bones` | 8 | APPROVE | Four hands along a road, and something wakes. | the quest |
| `s_rest` | 8 | APPROVE | Break the noon watch, then sit in the dusk. | a little |
| `s_supper` | 8 | APPROVE | It has come up a step. Lay the table. | a little |
| `s_directly_2` | 7 | REJECT | The lie is told for me. I carry paper. | half |
| `s_evening` | 8 | APPROVE | A laid table through whoever is hungry. | the quest |
| `s_goose` | 7 | REJECT | Four posts alike: I guess, and am scolded for succeeding. | worse to play than it reads |
| `s_ice` | 8 | APPROVE | A block that must not wake. | the quest |
| `s_purse` | 8 | APPROVE | I run back and am the twelfth. | the quest |
| `s_rings` | 8 | APPROVE | Now there is a walk, and he is at its end. | the quest |

## 2. The cures

### `s_directly_2`, 7
*"Did she find the address?"* / the hero: *"There was a cloud."* That is the hardest sentence in this story: a kind lie to a man who has stood under a gallows for somebody else for longer than anybody remembers. The game says it for me. Before that I touch three things and hand over a paper. As the last step:
```js
{ do: 'choose', title: 'Did she find the address?', lines: [['it', 'He cannot turn his head. He is asking the signpost.']], opts: [
  { name: 'Say that there was a cloud', usual: true, line: 'It is what she told you to say.', say: ['Ah. There so often is.'] },
  { name: 'Read it to him', line: 'Send nobody. Say that we have. Make it sound kind.', flag: 'd_told', say: ['...', 'That is very like him. He would not want me to worry.'], end: ['Then nobody was sent. I see.', ['it', 'He holds the noose as if somebody might still need it.'], 'Would you mind if I waited until the forenoon? In case.'] } ] }
```
Both go with `s_directly_3`, in which he knows what was on the sheet. The two lines of the present end that ask about the address move into the first answer.

### `s_goose`, 7. Half of the fault is mine
*"Left of the angel. Round the king. Back. Hold still at the end."* Round me stand four `v_marker`, all alike, in a ring that is thrown by dice (`order`, `src/quest/steps.js`, line 90). There is no angel and no king. So one tries: four, three, two. Every wrong post says *"Not that one"*, wakes a grave lord and begins again. Auto-play knows the order and walks it like a machine. And whoever gets it right is told: *"That is not a beak. That is last month's picture all over again!"* My cure of round one had four markers in it. It was wrong.
**Cure:** things one can tell apart, and a word that fits:
```js
{ do: 'order', things: ['t_angel_statue', 'p_throne', 'v_marker', 'p_cairn'], where: 'side', wrong: 'grave_lord:1', rhyme: ['isidore_plumb', 'The angel first. Then the king. Back to the post. Stop at the stones.'], label: 'Walk him a beak', then: ['That is a beak! A very long one. It has a nail on it.'] }
```
*A nail on it* also gives the hand away, two steps early, to whoever listens. And the examiner should refuse an `order` in which two things are the same.

### Eights that want one thing
- `s_supper`: a wrong thing on the table ought to have a sound from below. `thud` exists.

## 3. The three best

- **`s_tick`**: hold on, then be asked. Nothing is over.
- **`s_parasol`**: shade as something that one can defend.
- **`s_directly_3`**: the guardian, and then I stand beside him. It has earned its silence.

## 4. The book as a whole

The four empty walks back to a gate are gone, and with them the only dull thing in this book. Named foes: four, where there were two.
**The two most alike:** `s_mouthful` and `s_rest`: somebody dried out is led to water, and I stand by. `s_evening` and `s_ice` have parted company: one breaks, one wakes.

## 5. What got most better, and what is still lacking

Most better: **`s_rings`** (6 to 8), **`s_bones`** (7 to 8), **`s_purse`** (7 to 8).
Still lacking: heat. It is noon in every line, and I am never in a hurry to get into the shade except in `s_parasol`.
