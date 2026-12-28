# Round two, the quest designer: the Marches

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** The camp, No King's Land and most of the front are not built; those scores are on paper. `m_horn` can be played today.

**Judged: 11. Approved: 10. Rejected: 1 (`m_horn`).**
Not judged again, passed in round one and hardly touched since: `m_varley` (8), `m_relief` (9), `m_place` (8), `m_egg` (8), `m_news` (9), `m_hands` (8), `m_wave` (9), `m_earlier` (8), `m_front` (9).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `m_boot` | 8 | APPROVE | I load, she fires. Forty-five seconds of marriage. | the quest |
| `m_horn` | 7 | REJECT | I blow it, and wolves come. | the quest, but the wrong dead answer |
| `m_over` | 8 | APPROVE | A shirt, off a colonel who boasts. | the quest |
| `m_button` | 8 | APPROVE | Dig where he digs. Things get up. | the quest |
| `m_onions` | 8 | APPROVE | I kill the horse, then learn whose it was. | the quest |
| `m_grave` | 8 | APPROVE | I lie in it first. It is damp. | the quest |
| `m_sum` | 8 | APPROVE | The clerk grows with everybody who falls. | the quest |
| `m_post` | 8 | APPROVE | Sixteen for Joan, then what does she say? | the quest |
| `m_five` | 8 | APPROVE | He leaves the gap, and I may answer. | the quest |
| `m_stake` | 8 | APPROVE | They deal me in. The queen costs a fight. | the quest |
| `m_cart` | 8 | APPROVE | Cover two carts that hate one another. | the quest |

## 2. The cures

### `m_horn`, 7, and a nine for one field
*"You blow. All along the hill the cairns fall over, from the inside."* *"Forty dead men come down in line. They have waited for that horn."* The `hold` has no `of`, so the engine sends what lives there (`locals`, `src/quest/steps.js`, line 20): wolves and goblins of the heath, who go for the horn. I read about forty dead men, and hit a goblin. The best moment in the book is a caption over the wrong picture.
**Cure:**
```js
{ do: 'hold', what: 'p_warhorn', at: 'forsaken_wilds', where: 'far', sec: 45, of: ['uc_footman', 'uc_pikeman'], spare: true, label: 'It is five to six. Blow it', lines: [ /* as they stand */ ] }
```
With `spare` they come up to me, do not strike, and must not be struck: forty men who only want to know where he was. If that is too quiet after `v_names` and `h_regret`, leave `spare` out, and they are angry with whoever blows it now. Both are right.

### Eights that want one thing
- `m_cart`: the same field. *"Dead for years, and they have brought plates!"* The Phobos road has archers and hags. `of: ['uc_footman']`.
- `m_post`: sixteen in one place is long. Twelve.
- `m_five`: whoever leaves the gap should hear somebody else fill it.

## 3. The three best

- **`m_front`**: wash, and then be asked.
- **`m_wave`**: give, read, hold. The third is what the second said.
- **`m_relief`**: the guardian first, then the small order that matters.

## 4. The book as a whole

Ten of twenty were rejected, and the camp fire with its next bench has been left behind. There are now five named enemies in a book about six armies. `m_onions` is the cruellest cure in the fourteen books, and the best: I am told his name when he is dead.
**The two most alike:** still `m_over` and `m_onions`: a named foe in No King's Land, then somebody on a bench tells me who it was.

## 5. What got most better, and what is still lacking

Most better: **`m_onions`** (6 to 8), **`m_stake`** (6 to 8), **`m_grave`** (6 to 8).
Still lacking: a line that breaks. This is a front, and I have never yet had to run from it.
