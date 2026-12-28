# Round two, the quest designer: the Fen

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** Six of its places are not built; those scores are on paper.

**Judged: 14. Approved: 13. Rejected: 1 (`n_year`).**
Not judged again, passed in round one and hardly touched since: `n_candles` (9), `n_forty` (9), `n_rope` (8), `n_wheel` (9), `n_dry` (8), `n_arm` (8).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `n_deaf` | 8 | APPROVE | I squeeze an arm, and Jory falls in. | the quest |
| `n_lamp` | 8 | APPROVE | Something minds now when I take the lamp. | a little |
| `n_plates` | 9 | APPROVE | Crockery down to the drowned, and an answer in crockery. | same, was good |
| `n_parcel` | 8 | APPROVE | One word read aloud, and it leads him through a marsh. | the quest |
| `n_nights` | 8 | APPROVE | One of his nights, done by me. Then the key. | the quest |
| `n_late` | 8 | APPROVE | I step aside, or I do not. Two different griefs. | the quest |
| `n_door` | 8 | APPROVE | I hold the door myself, and then am asked. | the quest |
| `n_year` | 7 | REJECT | "Dig through the load", and the load is three rooms apart. | half: better idea, wrong ground |
| `n_bottle` | 8 | APPROVE | Barely. Knee-deep heroism; two boots tell the joke. | the lines, and a better way home |
| `n_bed` | 8 | APPROVE | He is under it. And what do I tell her? | a little |
| `n_tibby` | 8 | APPROVE | Begins and ends where she stands. The filler is gone. | the quest |
| `n_flowers` | 8 | APPROVE | I throw them myself, and they come up. | the quest |
| `n_hat` | 8 | APPROVE | A cook who drops everything, and a floor that sighs. | the quest |
| `n_rent` | 8 | APPROVE | On paper: a lair, then a hole that is not her mouth. | a little |

## 2. The cures

### `n_year`, 7
*"Dig through the load: {n} of {of}"*. A load of peat lies on the road, with a man in it who has asked me something. The three stacks I dig are `where: 'side'`, `n: 3`, and `find` deals those over **all** side rooms of the heath. So I walk through half the heath from stack to stack, and at the third he says *"You have gone quiet. Was it?"* from three rooms away. The line is about standing still over one hole.
**Cure, today:** one stack, dug for half a minute, while those come who do not want it dug:
```js
{ do: 'hold', what: 'v_peatstack', where: 'side', sec: 30, of: ['lost_pilgrim'], label: 'Dig through the load', lines: ['A sack of barley, burst. It was a very good year.', 'The next piece has a hand as well. So has the one under it.', 'Sixty-one men, one for every year. The last cord was tied in a hurry.'], then: [['peat_man', 'You have gone quiet. Was it?']] }
```
**Cure, right, and four other books need it:** `where: 'here'`, the place where the last step was, or where the asking thing lies; and with `n` all of them within four metres of it.

### Eights that want one thing
- `n_deaf`: *"It knocks. Three times, just under your boots."* That is only text, though the engine can knock now, and the card then tells me the answer (*"It was three."*). Let it be felt: `knock: 3` on the `stay` (`thud` in `src/quest/steps.js`, line 60, always gives two), and the card says: *"She will say what you tell her."* Then I have to have counted.
- `n_parcel`: is not offered until the Reedmaze stands, as every option has to be playable. The note in the source that it can be played today is out of date.

## 3. The three best

- **`n_candles`**: I am the culprit, and nobody says so.
- **`n_wheel`**: evidence that one can turn with one's hands.
- **`n_plates`**: the drowned wash up, and send it back.

## 4. The book as a whole

Stiltwick no longer talks all day: three of its people send me out to do something for them in the water. There is a deed at the heart of every quest but `n_bottle`, which lives by its last line.
**The two most alike:** `n_nights` and `n_tibby`: keep a watch for a minute at Mourncross, then something small and sad. They are far enough apart in the story, and not in the hands.

## 5. What got most better, and what is still lacking

Most better: **`n_tibby`** (6 to 8), **`n_late`** (7 to 8), **`n_flowers`** (7 to 8).
Still lacking: the water. It is up to my knees in every line, and never slows me, never takes anything from me. One carry through it would do.
