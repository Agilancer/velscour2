# Round two, the quest designer: the Forest

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** Most of it lies in places that are not built; those scores are on paper.

**Judged: 15. Approved: 13. Rejected: 2 (`f_mittens`, `f_six`).**
Not judged again, passed in round one and hardly touched since: `f_shoes` (9 in round one, untouched; I would say 10 today), `f_agree` (9), `f_soup` (8), `f_nose` (8), `f_socks` (8).

## 1. The table

| id | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|
| `f_string` | 8 | APPROVE | The wolf runs, and the string runs with him. | the quest |
| `f_under` | 8 | APPROVE | Roots come up behind him. An escort with a body. | the quest |
| `f_wrist` | 8 | APPROVE | At last the string is in my hand. | the quest |
| `f_voice` | 8 | APPROVE | Fight a voice in the light. The choice still hurts. | hardly changed |
| `f_here` | 8 | APPROVE | A boy asks whether Father forgot him. I hold on. | the lines; the deed was good |
| `f_house` | 8 | APPROVE | A wrong step wakes something. He goes to the end. | a little |
| `f_boot` | 8 | APPROVE | On paper. A lair that nobody has built yet. | a little |
| `f_teeth` | 8 | APPROVE | From courier to butcher to judge. | the quest |
| `f_mittens` | 7 | REJECT | I give my gloves away and am handed gloves. | worse where it was meant to be better |
| `f_six` | 7 | REJECT | The arrow takes my helm, and I am paid a helm. | the quest, and then it is taken back |
| `f_gone` | 8 | APPROVE | Tied to its tree, and then a plain sentence. | the lines |
| `f_prey` | 9 | APPROVE | They wait, I may not strike, and then he runs ahead. | the quest |
| `f_bread` | 9 | APPROVE | A light into the dark. Four steps, none too many. | the quest, by cutting |
| `f_bees` | 8 | APPROVE | Tell it to every hive, then to her. | the quest |
| `f_evening` | 8 | APPROVE | I stand by the lantern that I put out. | the quest |

## 2. The cures

### `f_mittens`, 7
*"Give him your gloves"* / *"They are far too big. They are nobody's child."* A lovely price, and it is refunded over the same counter: `pawn: 'gloves'`, and the gift is *Wool, and It Itches*, slot `gloves`. The hands are bare for one second. My own pair comes back after the next guardian and finds the place taken, so it lands in the bag (`redeem`, `src/quest/quests.js`, line 60).
**Cure:** a gift of its own for that answer, in another slot:
```js
pay: { gold: 1, xp: 1, thing: { name: 'His First Thumb', slot: 'amulet', text: 'It was to be a mitten. He has got as far as the thumb, and it would fit a horse. You may keep it until he can do the rest.' } }
```

### `f_six`, 7
The same fault: *"It takes whatever you had on your head"*, and the gift is *By the Width of a Hand*, slot `helm`. For whoever ducked:
```js
pay: { gold: 1, xp: 1, thing: { name: 'The Eye of the Duck', slot: 'ring', text: 'Glass. It saw that arrow coming every evening for years, and could do nothing about it.' } }
```
And one line in the examiner: a quest may not pay in the slot that it pawns. (`v_ticket` in the Vale does so rightly: there a guardian stands between.)

### Eights that want one thing
- `f_under`: *"It goes all the way back."* It stops after fourteen roots, some 84 m, because `lead` lays no more (`src/quest/steps.js`, line 65, `< 14`). When he looks round at the end there is nothing behind him. Lay the fourteen over the whole way: the distance between two is the length of the way by fourteen.
- `f_evening`: `f_lantern_out` is set, and nobody in the town is a face too few. One `HALTS` line would do.

## 3. The three best

- **`f_shoes`**: the fight first, and it was wrong.
- **`f_bread`**: suspense, then a question, then a wait. It got better by losing a step.
- **`f_prey`**: a hold in which my own sword is the danger, then an escort in which the hunted man leads.

## 4. The book as a whole

There is an axe in it now: Old Gob, the arrow, the riders, the wolf with the string. What I called reading for a bishop's breakfast is down to two quests. Lanternrest still gives nine of twenty.
**The two most alike:** `f_wrist` and `f_here`: hold on to something in the dark until somebody has been told the truth. Both are good; do not put them on one evening.

## 5. What got most better, and what is still lacking

Most better: **`f_prey`** (7 to 9), **`f_teeth`** (6 to 8), **`f_wrist`** (7 to 8).
Still lacking: getting lost. It is a wood about nobody ever being lost again, and I always know the way.
