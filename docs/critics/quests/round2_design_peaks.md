# Round two, the quest designer: the Frozen Peaks

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** The Waste, the Mountainside and what lies above are not built; those scores are on paper.

**Judged: 28. Approved: 26. Rejected: 2 (`p_goats`, `p_toomany`).**
Not judged again, passed in round one and hardly touched since: `p_breath` (9), `p_jam` (9), `p_quarter` (8), `p_count` (8), `p_ticket` (8), `p_late` (9), `p_door` (8), `p_horn` (8 in both rounds; now with a named foe).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `p_matthis` | 8 | APPROVE | I take his rope, so that he can sit. Small, right. | a little |
| `p_change` | 8 | APPROVE | Six bells die away, and I have two hands. | the quest |
| `p_own` | 8 | APPROVE | The page is torn out. Go and get it. | the quest |
| `p_lining` | 8 | APPROVE | A dead watchman, sung to by three. | the quest |
| `p_suitor` | 8 | APPROVE | Firewood that is somebody's. Then he sees her right. | the quest |
| `p_hook` | 8 | APPROVE | The sentry is tied to his post. So is the coat. | the lines |
| `p_cousin` | 8 | APPROVE | Two papers, and a man who has not finished. | the quest |
| `p_spelling` | 8 | APPROVE | One letter more, and a clerk can lie down. | the quest |
| `p_hangman` | 9 | APPROVE | I meet him, in three hoods, and then his mother. | the quest |
| `p_half` | 8 | APPROVE | The cutters have to be asked. One is a tongue. | the quest |
| `p_aunt` | 8 | APPROVE | Her admirer in person. He drops everything. | the quest |
| `p_goats` | 7 | REJECT | Two talks, and a ladder laid down somewhere. | worse to play, better to read |
| `p_rope` | 8 | APPROVE | He fights to keep his lie. | the quest |
| `p_quiet` | 8 | APPROVE | On paper: his murder, and a jaw. | the lines |
| `p_sorry` | 8 | APPROVE | Two doors to shut, each a hand wide. | a little |
| `p_voss` | 8 | APPROVE | The key goes to the lady, or up to Tilly. | the quest |
| `p_confess` | 8 | APPROVE | Leave the drops, or stand on a road for them. | the quest |
| `p_boots` | 8 | APPROVE | I fetch him, and I see him in at the door. | the quest |
| `p_south` | 9 | APPROVE | They hold her by the sleeve on the way home. | the quest |
| `p_sunday` | 9 | APPROVE | Carry him unbroken through everybody, into the wedding. | the quest |
| `p_captain` | 8 | APPROVE | The dead come to listen, and I may not strike. | the quest |
| `p_toomany` | 7 | REJECT | "Jens Falk and his six" is one man walking. | half |
| `p_remarks` | 8 | APPROVE | A trail of rude remarks, and an urn. | the lines |
| `p_first` | 8 | APPROVE | Take the flag or drink the tea. Both fight. | the quest |
| `p_wait` | 8 | APPROVE | She goes out through the ball she ran from. | the quest |
| `p_choosy` | 8 | APPROVE | At last the birds come down for him. | the quest |
| `p_dog` | 8 | APPROVE | The dog walks beside me. Nine lamps. | a little |
| `p_slates` | 9 | APPROVE | Out, in silence, past the man who said no. | the quest |

## 2. The cures

### `p_goats`, 7. It was an 8. It has got worse in the hands
*"Get him down off the roof"*: a ladder is laid down in the square, 4 to 17 m from the way in, against nothing. *"Frozen to the chimney, one fist round a hind leg"* is a sentence. Before it are two talks about who said what. The quest has gained a dead husband, and I do nothing with him. The house first, and then a question that fits this widow:
```js
{ do: 'find', what: 'v_bellm_ladder', where: 'house', as: 'lay', label: 'Get him down off the roof', lines: ['Frozen to the chimney, one fist round a hind leg. The goat is well.'], then: [['it', 'The other goats have had his hat, and one ear.']] },
{ do: 'choose', title: 'The fist will not open', lines: [['it', 'He has one end of the goat. She wants to go home.']], opts: [
  { name: 'Break the fingers', usual: true, line: 'The goat goes free. He goes into the ground alone.', say: [['it', 'They snap one at a time. The goat does not look round.']] },
  { name: 'Bury them together', line: 'It is Emil\'s best goat. She will ask you why.', say: [['gudrun_tamm', 'He never held on to me like that.']], end: ['I wore the hat to bury the two of them.', 'Emil says that he had been meaning to ask me something.'] } ] }
```
`Q.house()` looks for a prop called `house_cottage`. Bellmourn's houses have other names, so today it would fall back on the way in: let it take the houses of that town as well.

### `p_toomany`, 7
*"Walk behind Jens Falk and his six."* `lead` moves one body. So one man walks through the snow, and I am asked to *"Count."* There is nothing to count, and the whole horror of the quest is a number. The first step (backs together) works, because one looks outwards. The second has to be told by the ground, which can count:
```js
{ do: 'follow', label: 'Count their tracks: {n} of {of}', signs: [['v_marker', 'Seven pairs of boots in deep snow. One of them has left no dent.'], ['v_marker', 'Here he dropped back. He walks behind the slowest one now.'], ['v_marker', 'Six pairs go on. One has turned round.']] }
```
Then the last post and the wolves, as they stand. Or the engine gets a party that walks together. Then `v_deep` and `d_pony` gain by it as well.

### Eights that want one thing
- `p_change`: a bell that is kept going **burns**: `rota` lights whatever it is given, and a lit thing has flames on it (`src/quest/actors.js`, `Thing.update`). Bells should swing and hum. One field: `as: 'ring'`.
- `p_captain`: say in the label that nobody may be struck. It is learnt too late from the line.

## 3. The three best

- **`p_south`**: the choice, and now the way home that it costs.
- **`p_late`**: a fragile thing carried into the guardian's arms.
- **`p_slates`**: silence as a way out.

## 4. The book as a whole

Twenty-seven of thirty-six had no fight of their own; now it is seventeen, and four of those go through everybody with something in their hands. That is the largest change in any book. The price: the Frozen Ossuary. Seventeen quests touch it now, and seven named foes live there. Until the Mountainside is built, no more than two of them should be open at once.
**The two most alike:** `p_sunday` and `p_late`: something breakable from the gate into the end. They are the two best carries, and stand in one hall.

## 5. What got most better, and what is still lacking

Most better: **`p_boots`** (6 to 8), **`p_slates`** (7 to 9), **`p_hangman`** (7 to 9).
Still lacking: height. In a book about a mountain nobody climbs, slips or falls, and the one ladder lies on the ground.
