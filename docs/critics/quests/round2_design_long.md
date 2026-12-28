# Round two, the quest designer: the long line

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** Where a step ends at once or cannot do what its line says, the place in the engine is named. Scores of quests whose land is not built are scores on paper.

**Judged: 26. Approved: 20. Rejected: 6 (`l_name`, `l_handles`, `l_end`, `l_supper`, `l_thursday`, `l_sleeve`).**
Not judged again, passed in round one and hardly touched since: `l_rain` (9), `l_coat` (8).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `l_face` | 8 | APPROVE | My finger draws the stroke. The first deed is mine. | the quest |
| `l_buckles` | 8 | APPROVE | Kill the verger, try his buckle on. It fits me. | hardly changed |
| `l_weigh` | 9 | APPROVE | A fight for coats, then a letter runs from me. | the quest |
| `l_stump` | 8 | APPROVE | I hold the paper up, and the wood comes for it. | the quest |
| `l_name` | 7 | REJECT | "Catch Old Tobin", and Tobin is sitting down. He stays. | only the lines, the way it runs today |
| `l_handles` | 7 | REJECT | Right deed, wrong place: today it is over at once. | the quest, but it cannot be felt yet |
| `l_last` | 8 | APPROVE | A walled-in man, and a king put to bed. | the quest |
| `l_sure` | 8 | APPROVE | The letter must arrive dry. My advice has an answer. | a little |
| `l_rail` | 8 | APPROVE | A real choice about other people's prayers. The warmth is told. | the quest |
| `l_hear` | 8 | APPROVE | I lie on my back and look up. Enough. | the quest |
| `l_wire` | 9 | APPROVE | Stand before him, take his feet. He weighs nothing. | same, was good |
| `l_over` | 8 | APPROVE | A letter without a stain, and it kills him. | new |
| `l_hour` | 8 | APPROVE | She would sooner break my leg. Losing goes on, too. | the quest |
| `l_through` | 9 | APPROVE | He loses on orders, proudly. The rule is the joke. | the quest |
| `l_evening` | 9 | APPROVE | Twelve lamps and two hands. The hands understand first. | same, clearer |
| `l_hands` | 9 | APPROVE | What I learnt from the lamps comes back, and costs. | a little |
| `l_tuesday` | 9 | APPROVE | Quiet, short, exact. It needs nothing from me but presence. | a little |
| `l_box` | 8 | APPROVE | Hang up my coat, take it back. That is felt. | the quest |
| `l_rota` | 9 | APPROVE | The same lamps, and people come. The game's best answer. | the quest |
| `l_stair` | 9 | APPROVE | The sum is walked and not explained. | a little |
| `l_end` | 5 | REJECT | Whoever sits down never fights him, and is paid. | worse: broken |
| `l_supper` | 7 | REJECT | The table is wonderful. "Bring a chair" lasts two steps. | the quest, but for its first step |
| `l_thursday` | 7 | REJECT | Listen, ask, sit. Three talks and no deed. | new |
| `l_sleeve` | 7 | REJECT | I hand her a page and stand still. No more. | new |
| `l_watch` | 9 | APPROVE | It knocks in my hand, and I knock back. | the quest |
| `l_ink` | 8 | APPROVE | Small, dark, over before it tires. | hardly changed |

## 2. The cures

### `l_end`, 5: this one stops the game from having an end
*"Sit down"* / *"You said that you would."* The option has `steps` with one `letter` in it. `src/quest/ledger.js`, line 17 (`stepsOf`), puts an option's steps **in place of everything after the choice**: `[...L.slice(0, i + 1), ...c.steps]`. So the `guardian` step is gone. Whoever sits down reads a letter, is paid, the quest is done, `l_supper` opens, and Lord Velscour is still in his chair. It is the better answer of the two, and the one a player tries first.
**Cure, today:** the last step again, inside the option, after the letter:
```js
{ do: 'guardian', at: 'throne_above', names: true, label: 'Get Lord Velscour out of the chair' }
```
**Cure, right:** a word for it in the ledger (`then: true` on the option: its steps come first, and the others follow), and a line in `tools/tests/quests.mjs` that reports every option that drops a `guardian`, a `give` or a `home`.

### `l_supper`, 7
*"Every door in the street is open. There is nobody in any of them."* That street is never walked. In a town everything is put down 4 to 17 m from the way in (`src/quest/quests.js`, line 32, `spot`), and `to: 'gate'` is a circle of 4.5 m round the same point (`src/quest/steps.js`, line 77, `carry`). The chair is taken up and has arrived.
**Cure:** `to: 'house'` for `carry` and `lead`; `Q.house()` is there already. Then I carry one end of a bench through the whole Hollow, to the door I was nailed out of, and the line is true:
```js
{ do: 'carry', what: 'h_bench', name: 'a chair', both: true, where: 'gate', to: 'house', label: 'Bring a chair', lines: { up: ['It is Tobin\'s. He says that he stands better.'], out: ['Every door in the street is open. There is nobody in any of them.'] } }
```
With that it is a nine.

### `l_name`, 7
*"Catch Old Tobin, who has seen you."* He has a `seat` (`src/data/hollow.js`, line 34), and `send` (`src/quest/quests.js`, line 57) moves nobody who sits. He stays on his bench, and I go up to him: the old step, under a new label.
**Cure:** somebody with legs. Ulf has no seat, carries what he is told, and is the only person in the Hollow who could be outrun by a guilty conscience:
```js
{ do: 'meet', who: 'folk_ulf', shy: true, at: 'herrington_hollow', label: 'Catch Ulf, who has seen you', lines: ['Your name? It is.', ['it', 'He opens his mouth. He puts his cap in it.'], 'It is a good one, and not heavy. That is all I know.'] }
```
Or `send` gets sitters up, as the supper does. Then Tobin may stay, and an old man of eighty who runs is better still.

### `l_handles`, 7 today, 9 on the day the Fen is built
`at: ['leechwater', 'reedmaze', 'stiltwick']`: neither marsh is there, so it falls back on the platforms of a town. The stretcher is carried four metres, nobody comes, and *"Set down: {n} times"* stays at nought. The best carry in the game is played as a formality.
**Cure:** never fall back on a town for a carry. Give the step a place of its own that exists: `at: ['leechwater', 'reedmaze', 'drownmill'], where: 'gate', to: 'end'`.

### `l_thursday`, 7
*"You sit down on the floor beside him."* The game does that for me. The whole quest is about one hand that lies on one row, and I never touch it. After the `stay`:
```js
{ do: 'choose', title: 'His hand lies on the Thursday', lines: [['it', 'He has not noticed. The cloth is worn white under it.']], opts: [
  { name: 'Lay yours beside it', usual: true, line: 'He need not hold that row by himself.', say: [['it', 'He moves over. There is room for two hands. There always was.']] },
  { name: 'Lift it off', line: 'Then he will have to see what is written there.', say: ['Nothing. I thought so. I have been keeping it free for them.'], book: 'The captain holds his cup with both hands on Thursdays. The row is empty, and everybody can see it.' } ] }
```
The end (*"Put: vacant. Somebody is sure to turn up."*) stands after both.

### `l_sleeve`, 7
*"It has been done for years. I unpick it on Fridays."* A magnificent line, and I am a tailor's dummy. She has stopped; it is my arm; ask me:
```js
{ do: 'choose', title: 'The needle has stopped', lines: [['it', 'One stitch is open. It is a small one.']], opts: [
  { name: 'Let her close it', usual: true, line: 'Then she has nothing left to do on Fridays.', say: ['There. It will outlast you. They all have.'] },
  { name: 'Take the arm away', line: 'You would have to come back for the last stitch.', flag: 'l_sleeve_open', say: ['On Friday, then.', ['it', 'She has written it down before you are out of the door.']], book: 'One stitch is open in your left sleeve. Nobody goes up a hundred floors with that, unless they mean to come down again.' } ] }
```

### Eights that want one thing
- `l_buckles`: *"The fourth fell off him"*, and it lies in a side room, he in one of the last two. `where: 'far'` for the last `find`.
- `l_over`: *"Whoever brought this held it so carefully"* is said after three bloodstains as well. A `broken` line would do: *"One corner has gone. The three words are still there."*
- `l_stump`: he who asks is not in the ring that I hold. `who:`, not only `what:`.

## 3. The three best

- **`l_rota`**: the lamps of `l_evening` again, impossible alone, easy with people. The rule is the moral, and nobody says it.
- **`l_wire`**: the deed first, the lines after.
- **`l_watch`**: two blows in the palm of the hand. The quietest quest in the game is the one with the body in it.

## 4. The book as a whole

The long line had three deeds that happen once, and now has eleven: the stroke, the paper held up, the stretcher, lying down, the arms, the coat, the lamps twice, the duel, the order to lose, the knock. That is a main story. The names on the cloth do come up in the last fight (`src/lands/throne_above/crew.js`), so the promise is kept.
Three flags are set and read by nobody: `l_sat`, `let_fly`, `l_emmet_sat`. Whoever sat down in that chair ought to hear about it once.
**The two most alike:** `l_thursday` and `l_sleeve`: go to somebody, hear one thing, stand still. With the choices above they part.

## 5. What got most better, and what is still lacking

Most better: **`l_weigh`** (6 to 9), **`l_watch`** (6 to 9), **`l_rota`** (7 to 9).
Still lacking: that the two new quests trust the hands as the old ones have learnt to. And an end that cannot be missed by sitting down.
