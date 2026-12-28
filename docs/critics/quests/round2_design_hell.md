# Round two, the quest designer: Hell

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** `kragmaul` exists, so `e_seven` can be played as soon as its land can. The Last Candle and most of the pits are not built.

**Judged: 13. Approved: 12. Rejected: 1 (`e_minute`).**
Not judged again, passed in round one and hardly touched since: `e_night` (9), `e_seven` (9), `e_tap` (9), `e_hand` (8), `e_sheet` (9).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `e_minute` | 7 | REJECT | His waistcoat, his arm and his face, streets apart. | the quest; the digging is broken |
| `e_table` | 8 | APPROVE | Walk him home past his old desk. | the quest |
| `e_dark` | 8 | APPROVE | I put the last candle out with my own hand. | a little |
| `e_comma` | 8 | APPROVE | Forty seconds of guarding one wet step. | the quest |
| `e_soap` | 8 | APPROVE | Soap through the Halls of Blood. It foams pink. | the quest |
| `e_cat` | 8 | APPROVE | Let nobody disturb her. The duke stands. | a little |
| `e_slips` | 8 | APPROVE | A third answer: sell them a day of mine. | a little |
| `e_receipt` | 8 | APPROVE | They come to collect. I read out what I paid. | hardly changed |
| `e_licence` | 8 | APPROVE | An inspector on my sleeve, taking notes. | the quest |
| `e_scarf` | 8 | APPROVE | Give her my arm, or show her the long way. | the quest |
| `e_visit` | 8 | APPROVE | A dead baron pushes in. I ring for somebody else. | the quest |
| `e_count` | 8 | APPROVE | Somebody has him down for Wednesday. Not now. | the quest |
| `e_china` | 8 | APPROVE | One cup, carried down, and a truth that saves. | the quest |

## 2. The cures

### `e_minute`, 7
*"Dig him out of the wax: {n} of {of}"*. In round one it could not be finished; it can now. But `find` with `n: 3` in a town puts the three pieces 4 to 17 m from the way in, each by itself. So his waistcoat is by one wall, his arm by another, and *"A face. It is pleased to see you, and cannot turn its head"* by a third. The man is in three places before I meet him in a fourth. The boot that asked me is in a fifth.
**Cure, today:** one place, one heap, half a minute:
```js
{ do: 'hold', what: 'p_candle', where: 'side', sec: 24, quiet: true, label: 'Dig him out of the wax', lines: ['A waistcoat. Something has nested in the pocket, and died of old age.', 'An arm, straight up, and in the hand at the top, the candle.', 'A face. It is pleased to see you, and cannot turn its head.'] }
```
**Cure, right:** `where: 'here'` (see `n_year`), where the boot is, all three within an arm's length. That the rest of the quest is worth it needs no saying: *"AMBROSE!"* is the best use of capitals in the game.

### Eights that want one thing
- `e_scarf`: she goes to the gate over cleared ground, so *"Do not mind me. Is he wearing his vest?"* is never said by anybody who has something to be afraid of. Two sleepers by the way that get up as she comes.
- `e_slips`: `hero_sold_a_day` is set and nobody ever comes for the day. One `HALTS` line: he is told on some evening that today is not his.

## 3. The three best

- **`e_tap`**: signs, a guardian, and then the order that the signs taught me.
- **`e_seven`**: breakfast first.
- **`e_sheet`**: carried, held, asked. Three deeds, one bed.

## 4. The book as a whole

Hell has got its teeth back: the Baron, Whoever Boils Fitch, the boots on the wet step. I no longer stand behind the furniture and listen all evening. Paper is down to four quests, which is what it can bear.
**The two most alike:** `e_comma` and `e_cat`: follow something small through the same palace, then keep everybody off it for forty seconds. Give one of them another place.

## 5. What got most better, and what is still lacking

Most better: **`e_soap`** (6 to 8), **`e_china`** (7 to 8), **`e_comma`** (7 to 8).
Still lacking: a price that I pay myself and see. Everybody down here has paid for something. I am a visitor.
