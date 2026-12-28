# Round three, the quest designer: the twenty-one I had rejected

Judged from the page and from the code that runs the steps (`src/quest/`). **Nothing was played.** Rows marked *paper* belong to lands that are not built.

**Judged: 21. Approved: 20. Rejected: 1 (`e_minute`).**

## 1. The table

| id | was | score | verdict | in ten words: why | did the quest get better, or only the lines? |
|---|---|---|---|---|---|
| `l_end` | 5 | 9 | APPROVE | I sit down, and still have to get up and fight. | the quest; it was broken |
| `l_name` | 7 | 8 | APPROVE | An old man gets up from his bench and runs. | the quest: he runs now |
| `l_handles` | 7 | 9 | APPROVE | The end of it is carried, through people who object. | the quest |
| `l_supper` | 7 | 8 | APPROVE | The chair is heavy all the way to the door. | the quest, its first step |
| `l_thursday` | 7 | 8 | APPROVE | Now I answer her, and the answer costs me something. | the quest |
| `l_sleeve` | 7 | 8 | APPROVE | One open stitch: I decide whether I come back. | the quest; nobody reads the stitch yet |
| `f_mittens` | 7 | 8 | APPROVE | My gloves are gone, and my hands stay bare. | the pay only, and the pay was the fault |
| `f_six` | 7 | 8 | APPROVE | The helm is lost and not handed back. | the pay only, as above |
| `n_year` | 7 | 8 | APPROVE | One heap, half a minute, his own people against me. | the quest |
| `p_goats` | 7 | 8 | APPROVE | "The fist will not open." I have to open it. | the quest |
| `p_toomany` | 7 | 8 | APPROVE | I count them as we walk. Five. Then the tracks. (*paper*) | the quest |
| `y_weight` | 7 | 8 | APPROVE | Across the whole town with her, if there is one. (*paper*) | the quest |
| `e_minute` | 7 | 7 | REJECT | I dig him out, and he stands three streets away. (*paper*) | half: the digging is cured, the rest is not |
| `m_horn` | 7 | 9 | APPROVE | I blow for help, and forty dead men think I attack. | the quest |
| `h_wake` | 7 | 9 | APPROVE | Three real dogs, and each has to be found. | the quest |
| `h_glass` | 7 | 8 | APPROVE | The sack goes to somebody who did not ask for it. | the quest |
| `h_boat` | 7 | 8 | APPROVE | The small coffin goes the whole length of the lane. | the quest |
| `h_note` | 7 | 8 | APPROVE | Say good morning, or say nothing. The forge goes out. | the quest |
| `s_directly_2` | 7 | 8 | APPROVE | I tell the lie myself, and it comes back. | the quest |
| `s_goose` | 7 | 8 | APPROVE | Four different things, and one of them has a beak. | the quest |
| `d_pony` | 7 | 9 | APPROVE | Enoch walks along and is wrong the whole way. | the quest |

None got worse.

## 2. The one that is rejected

### `e_minute`, 7

What was asked for is done: the three finds lie together (`where: 'here'`). The two steps after it were not looked at, and break the same way.

1. The `stay` (*"Do what he asks"*) has no `where`. In a town that means somewhere between four and seventeen metres from the way in. I uncover *"A face. It is pleased to see you, and cannot turn its head"*, and the man with the face is standing in another street.
2. The candlesticks are `where: 'here'`, but the step before them is at the smith's. So they stand beside Hester. The label says *"Move the flame from his hand to the iron"*, and his hand is not there.

He is the one person in the whole game who cannot have moved. The cure is one word and one step:

```js
{ do: 'stay', who: 'wilfred_tallis', where: 'here', sec: 12, label: 'Do what he asks', lines: [ /* as they are */ ] },
// ... the choice and the smith, as they are ...
{ do: 'give', who: 'wilfred_tallis', what: 'two iron candlesticks', label: 'Bring him the iron',
  lines: ['Iron. How modern. May I let go now? Nobody told me how.'] },
{ do: 'find', what: 't_candelabra', where: 'here', n: 2, as: 'light', /* as it is */ },
```

He must stay where the `stay` put him until the end: `give` has to find the same body and not place a new one at the gate. With that it is a nine. The joke, the choice and the last two lines are already there.

The story editor gave it a nine because it reads well. It does. It cannot be played as it reads.

## 3. Eights that want one thing

- **`l_sleeve`**: `l_sleeve_open` is set and read by nobody. One line in the last fight, from Him, is enough: *"Somebody left a stitch open. She expects you back."*
- **`h_boat`**: *"All down the lane they take off their hats"* is said and not seen. Let whoever stands within six metres of the coffin turn to it and bow. The bow exists.
- **`y_weight`**: Cloudharbour must get one `house_cottage` on the far side, or `to: 'house'` has nowhere to go and the walk is two steps again. Bellmourn and Stiltwick have theirs.
- **`d_pony`**: the pony is a doe. It wants a body of its own.
- **`f_mittens`, `f_six`**: cured by hand. Nothing stops the next quest from paying in the slot that it has just emptied. One line in the examiner would: a quest with `pawn` may not pay in that slot.
- **`p_toomany`**: five people behind me on a phone have to be countable. When the White Waste stands, look at it at 390x844 before anything else.
- **`e_minute`**, too: `wilfred_knows` is read by nobody.

## 4. The three best

1. **`l_end`**. From the worst of the round to one of the best. *"Then the chair lets go of you. It has to."* The one who gives in gets to feel it, and does not get out of the fight.
2. **`m_horn`**. The rescue is the attack. It needs no explanation while it happens.
3. **`d_pony`**. The joke walks beside me and is alive for three rooms.

## 5. The whole

In round two these twenty-one had one fault between them: the line promised a deed, and the ground did not give room for it. That is cured nearly everywhere, and with four small things in the engine (`then`, `'here'`, `'house'`, `with`), not with twenty-one special cases. That is the right way to cure.

The two most alike now: `h_boat` and `l_supper`. Both carry something large to the last house. One is a coffin and one is a chair, and the ends are nothing like each other, so both may stay. A third one should not be written.
