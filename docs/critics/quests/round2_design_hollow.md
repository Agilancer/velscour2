# Round two, the quest designer: the Hollow

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** This is the book whose town is built, so the engine is judged with the page.

**Judged: 24. Approved: 20. Rejected: 4 (`h_wake`, `h_glass`, `h_boat`, `h_note`).**
Not judged again, passed in round one and hardly touched since: `h_forty` (9), `h_red` (8), `h_nails` (8), `h_bucket` (9), `h_line` (8), `h_candle` (9), `h_saint` (8), `h_relief` (8), `h_exam` (8), `h_grief` (8).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `h_pot` | 8 | APPROVE | He is still in it, and he is still boasting. | the quest |
| `h_excuse` | 8 | APPROVE | I teach a big man to write his name. | the quest |
| `h_wake` | 7 | REJECT | Three dogs are fed. There is no dog there. | the lines |
| `h_boots` | 8 | APPROVE | Boots for the hanged, and one kicks. | the lines, and a bearer |
| `h_poem` | 8 | APPROVE | The third axe has a customer attached. | the quest |
| `h_well` | 8 | APPROVE | It knocks, and I answer. Felt, not told. | the quest |
| `h_shroud` | 8 | APPROVE | Take them round means that I take them round. | the quest |
| `h_toll` | 8 | APPROVE | Tracks, a wait, and somebody wipes his feet. | the quest |
| `h_funeral` | 8 | APPROVE | I lie down and am dead for the children. | the quest |
| `h_castle` | 8 | APPROVE | Two stones, and one has a king's hand on it. | the quest |
| `h_count` | 8 | APPROVE | A sleeping rabbit through wolves. | the quest |
| `h_duchy` | 8 | APPROVE | Notice is served on a tenant who eats bailiffs. | the quest |
| `h_regret` | 9 | APPROVE | They read, and I must not strike. | the quest |
| `h_stone` | 8 | APPROVE | I cut the letter. The mason hears the rest. | hardly changed |
| `h_spoon` | 8 | APPROVE | It grows on its sleepers. Take the spoon away. | the quest |
| `h_half` | 8 | APPROVE | A duel in which losing is the kind answer. | the quest |
| `h_dent` | 8 | APPROVE | Let a king hit you. No other game asks. | the quest |
| `h_glass` | 7 | REJECT | Fetch three, hand over, listen, and a free choice. | the lines |
| `h_sleep` | 8 | APPROVE | I take the door for an hour. | the quest |
| `h_boat` | 7 | REJECT | The small coffin is carried four steps. | not changed; I missed it in round one |
| `h_roses` | 8 | APPROVE | Pick it up, and it bites. Then tell her. | the quest |
| `h_lamp` | 8 | APPROVE | Her husband comes along and chooses. | the quest |
| `h_note` | 7 | REJECT | Kill, pick up paper. The good morning is not mine. | the lines, and two knights |
| `h_floor` | 8 | APPROVE | Help him up, or kneel as well. | the quest |

## 2. The cures

### `h_wake`, 7
*"Barley eats it, and the paper. Then he looks behind you for somebody."* The step is `find` with three knucklebones in three places near the gate. I lay a bone on empty ground, and the narrator tells me about a dog. **Barley, Scamp and Shep are in the town, with bodies and places of their own** (`src/data/hollow.js`, line 65). In round one I asked for the dog models at those places; the lines were made and the dogs were not.
**Cure:** three steps, each with its own dog as the thing one goes up to, set beside the real one, or better, `near: 'Barley'` and the real one eats:
```js
{ do: 'find', what: 'l_knucklebone', near: ['Barley', 'Scamp', 'Shep'], n: 3, as: 'lay', label: 'Take his biscuits round: {n} of {of}', lines: [ /* as they stand */ ] }
```
(`near` is new: the place of the resident with that name, 1 m in front of it.) Then it is a nine, and the only quest in the game in which a dog tells me who has died.

### `h_glass`, 7
*"Carry it in for him"* / *"It is a heavy sack for a king."* I press the button, and he says his line. Nothing is carried; the choice weighs nothing. And before it stands the old errand: three of a thing, hand over, listen. One of the two has to become a deed; it should be the sack:
```js
{ name: 'Carry it in for him', line: 'It is a heavy sack for a king.', say: [['folk_edric', 'We have never seen that sack before in our life.']],
  steps: [{ do: 'give', who: 'folk_bess', what: 'a sack of flour, from nobody', label: 'Carry the flour in for him', lines: ['From nobody? That is the third sack this month.', 'Tell nobody that the crust is better. And that his crown is in it.'] }] }
```

### `h_boat`, 7. It was an 8, and I was wrong
*"Take the small coffin away"* / *"It is very well made. It weighs next to nothing."* The coffin stands near the way in, and the way in is where it goes: 4.5 m round `A.start`. *"Four people who come up to your belt take it out of your arms"* before I have felt that it is in them. A child's coffin through a whole town, past everybody who thinks what one thinks, is the point.
**Cure:** `to: 'house'` (see `l_supper`), and somebody takes his hat off on the way.

### `h_note`, 7
*"What have I been doing?"* A guardian I owed anyway, and a piece of paper. The two knights are filler. The deed of this quest is to say good morning to an axe, and I am not allowed to. *"One cannot walk up to the axe"*, says the cure. One need not: a choice opens wherever one stands. As the last step, at home:
```js
{ do: 'choose', at: 'herrington_hollow', title: 'The axe hums on its hook', lines: [['it', 'It is morning. Nobody has said so yet.']], opts: [
  { name: 'Say good morning', usual: true, line: 'Two hundred years. It is not much to ask.', say: [['varrow', '...good... morning...'], ['it', 'The rime on the left blade has gone soft.']] },
  { name: 'Say nothing', line: 'Let the smith find out what he forgot.', say: [['it', 'It hums a little louder, in case you had not heard.']], end: ['He has asked for you, hero. By your first name.', 'I said good morning to him. He said: ...at last...'] } ] }
```

### Eights that want one thing
- `h_toll`: *"Something is laid on the plank."* Then let me pick it up: a last `find` of `v_oss_coil` at the gate, *"It is dry. He has had it by a fire."*
- `h_pot`: *"Why is it always dark?"* A man with a pot over his eyes should hit walls. `trait: 'fumbles'` exists.
- `h_half`: she duels in the body of a `briar_knight`. Elsabet has a body; the duel ought to use it.

## 3. The three best

- **`h_forty`**: lead, touch, stay. Nothing is explained.
- **`h_bucket`**: one fight, and the joke is in the armour.
- **`h_candle`**: a light down to somebody who has a letter ready.

## 4. The book as a whole

Nine rows of captions in round one; now four, and each has a kick in it. Six of the engine's new words were first used here (`struck`, `spare`, `pose`, `knock`, `debt`, the duel that may be lost), and they are used well. Where the book still fails, it fails in the built town: things are put down round the gate instead of where they belong.
**The two most alike:** `h_red` and `h_glass`: things that remember, back to a counter, a scene at it.

## 5. What got most better, and what is still lacking

Most better: **`h_regret`** (7 to 9), **`h_dent`** (7 to 8), **`h_toll`** (6 to 8).
Still lacking: that anything of it can be *seen* afterwards. The coil on the toll plank, Pip's castle, the crooked letter. I said so in round one; it is still the one thing I would build.
