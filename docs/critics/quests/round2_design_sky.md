# Round two, the quest designer: the Sky

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** **The duel in a town (`y_brawl`): see section 2. Cloudharbour, where nearly half the book is played, is not built.**

**Judged: 12. Approved: 11. Rejected: 1 (`y_weight`).**
Not judged again, passed in round one and hardly touched since: `y_oak` (9), `y_anchor` (8), `y_number` (9), `y_wadding` (8), `y_moneyback` (8), `y_quilt` (9; `silent_throne` exists).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `y_scare` | 8 | APPROVE | Crows while he eats, and then the one that minds. | the quest |
| `y_forty` | 8 | APPROVE | I decide where to stop reading. | the quest |
| `y_weight` | 7 | REJECT | Take her across the town: over after two steps. | the quest, but it does not happen |
| `y_fluke` | 8 | APPROVE | I stand under the sheets when he comes down. | the quest |
| `y_tea` | 8 | APPROVE | A pirate for a mile of air, then the valves. | hardly changed |
| `y_rope` | 8 | APPROVE | She goes over the rail, and I hold on. | the quest |
| `y_brawl` | 8 | APPROVE | On paper: a friendly beating with a dead man's chair. | the quest |
| `y_feathers` | 8 | APPROVE | The wing burns while I stand there. | the quest |
| `y_holds` | 8 | APPROVE | A stone, and one sentence to a frightened priest. | hardly changed |
| `y_queue` | 8 | APPROVE | A knight in pieces pushes in. Of course he does. | a little |
| `y_star` | 8 | APPROVE | Be worth looking at. Then sit down beside her. | hardly changed |
| `y_wish` | 8 | APPROVE | Three wishes in one piece of ice, and only one road. | the quest |

## 2. The cures

### `y_weight`, 7
*"The wind has turned. Take her across with him"* / *"You take the head. I know what the feet are like."* A magnificent idea: the whole town tips unless his dead wife is carried over to the other rail. But `to: 'gate'` in a town is a circle of 4.5 m round the way in, and the bundle was put down 4 to 17 m from it (`src/quest/steps.js`, line 77; `src/quest/quests.js`, line 32). *"There. She was never any trouble"* comes on the heels of *"You take the head."*
**Cure:** the same word as for `l_supper`: `to: 'house'`, the far end of the town. And on the way one line, because he would say something:
```js
lines: { up: 'You take the head. I know what the feet are like.', on: ['Twenty steps yet. She used to do it in a temper.'], out: 'There. She was never any trouble. She was a terrible cook.' }
```
(`carry` has no `on` yet; `lead` has.) With the walk it is a nine.

### `y_brawl`: does the code allow a duel inside a town?
**Yes, it runs. No, it is not right yet.**
- `duel` (`src/quest/steps.js`, line 95) hides the person and puts a foe in their place through `G.spawn`. Nowhere does it ask whether this is a town, and auto-play goes for any foe that is near before it goes on with an errand. Winning and losing both go on. So the step can be finished.
- **The hero never leaves the peace.** `wary()` in `src/game/hero.js` (about line 67) keeps `war` false while `G.town`. He would fight with his weapon on his hip and his shield on his back. That needs one exception: a foe of a quest is alive.
- **He may stand there twice.** Only a quest actor has `hide()`. Burl Bramley is one today. If he becomes a resident of the town when Cloudharbour is built, `p.hide?.()` does nothing, and he watches himself fight.
- Nobody has seen it. It has to be played once at 390 by 844 before it is called done; the tables and the chair must not shut the two of them in.

### Eights that want one thing
- `y_tea`: the town goes a mile down, and only the narrator notices. The clouds must come up past the rail while the valves are turned.

## 3. The three best

- **`y_number`**: a polite horror with a number in its hand.
- **`y_quilt`**: nobody bursts, and it hurts.
- **`y_oak`**: hold, open, walk with it. The simplest shape in the book and the best.

## 4. The book as a whole

Too much of it was the pleasure of being talked to at Cloudharbour. Four of those quests now go out and come back with something on their hands. The pirates have a face: Black Tolland.
**The two most alike:** still `y_wadding` and `y_forty`: one ship, one guardian, one letter from the pocket. The choice in the second one helps. Do not offer both on one visit.

## 5. What got most better, and what is still lacking

Most better: **`y_brawl`** (6 to 8), **`y_feathers`** (6 to 8), **`y_scare`** (7 to 8).
Still lacking: that the hero falls. Once. Everybody up there talks about it.
