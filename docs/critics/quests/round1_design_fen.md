# Round 1, the quest designer: the Drowned Fen

20 quests: **12 approved, 8 rejected.** The best book of the five to play. The good ones have found what the others only talk about: the thing I carry is the crime (n_candles), the thing I hold is the murder weapon (n_wheel), the thing I bring down is a debt (n_plates).

How I looked: every quest as written, every step as it runs, distances measured (a main way is about 265 m; from `far` to the gate about 45 seconds each way; `to: 'gate'` turns auto-play round at once, through rooms that are already empty; `to: 'end'` takes the escort through the guardian).

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| n_deaf | 7 | REJECT | "Squeeze my arm, once for each", and I am never let |
| n_lamp | 8 | APPROVE | I walk her list, door, cat, shutters, lamp; it proves her right |
| n_plates | 9 | APPROVE | Hot supper over drowned roofs, and somebody hands me clean plates |
| n_parcel | 7 | REJECT | Read a label, cross a room, turn a plate; no decision |
| n_nights | 7 | REJECT | Four signs in a heap; the shift nobody lets me do |
| n_candles | 9 | APPROVE | I carry the light that shows me whom I have killed |
| n_late | 7 | REJECT | I promise to stand in front of him, and do not |
| n_door | 8 | APPROVE | A door that opens with one finger; wants holding |
| n_forty | 9 | APPROVE | Two answers, both kind, one name; I hold the rope's end |
| n_rope | 8 | APPROVE | Trying nooses that are in use; the tenant is well tied |
| n_wheel | 9 | APPROVE | Forty seconds at the wheel tell me what forty men did |
| n_dry | 8 | APPROVE | Fight somebody who wants it, then guard a happy gravedigger |
| n_year | 7 | REJECT | To another land for three rolls, and back to a talk |
| n_bottle | 7 | REJECT | One letter and an empty walk; the good joke is a line |
| n_arm | 8 | APPROVE | A trail of clean things that turns round; fast and silly |
| n_bed | 8 | APPROVE | Evict a corpse, find a card, keep it or not |
| n_tibby | 6 | REJECT | Fifteen kills glued between two halves of one good scene |
| n_flowers | 7 | REJECT | "You throw them": the only deed, and it is told |
| n_hat | 8 | APPROVE | Escort, table manners with teeth, and he eats it |
| n_rent | 8 | APPROVE | Down the warm hole; the coin that tilts a table |

## 2. What is wrong, and the cure

### n_deaf (REJECT, 7)
*"When it knocks, squeeze my arm. Once for each. Could you do that?"* Then I stand for sixteen seconds and the squeezing is done for me. The one act of the quest is a sentence. After the `stay` (which then ends with the knocking):
```js
{ do: 'choose', title: 'How many was that?', lines: [['it', 'It knocks, just under your boots. She holds out her arm.']], opts: [
  { name: 'Squeeze three times', line: 'It was three. She will say so, and the town will answer.', usual: true, say: ['Three. You are quick.', ['hero', 'That was not me.']] },
  { name: 'Squeeze four times', line: 'It was three. You will see what they do about it.', say: ['Four? The stool said three. ...Four, if you say so.'],
    end: ['Eleven people have just stamped a fourth time, to be on the safe side.', 'Jory fell in. Do that again on Sunday.', 'Nine years they have stamped for me, and think I have not noticed.'],
    pay: { gold: .6, xp: 1.4 } } ] }
```
The wrong answer is the funny one, it tells the truth early to whoever is wicked enough to lie to a deaf woman, and it makes the player own the scene.

### n_parcel (REJECT, 7)
Letter, talk, turn a brass plate. I hold the word *Refused* in my hand and nobody asks me what I will do with it. After the `letter`:
```js
{ do: 'choose', title: 'What does it say?', lines: ['Well? You have gone quiet. Is it the postage?'], opts: [
  { name: 'Keep. Fourteen times', line: 'It is there in pencil. He will want to know whose hand it is.', usual: true, steps: [ /* meet and find as they stand */ ] },
  { name: 'Refused', line: 'It is there in red. He will not wait any longer.', say: ['Refused. I see. Then I go back to the sender. That is me.'],
    steps: [ { do: 'lead', at: ['reedmaze', 'leechwater'], where: 'gate', who: 'septimus_penny', to: 'end', label: 'See the parcel off', lines: {
      up: 'Mind the string. I am still addressed.', on: ['She brought me soup at six. Fourteen years of it. I never asked why.', 'One does not like to ask. Not through a counter.'],
      fear: 'THIS SIDE UP! THIS SIDE UP!', out: 'Somebody is running after us. She has a stamp in her hand.' } } ],
    end: [['postmistress_aud', 'He is not going anywhere. I have not stamped him.'], ['postmistress_aud', 'There. Delivered. Now get off my road, both of you.']],
    pay: { gold: 1.3, xp: 1.6 }, book: 'Septimus Penny got as far as the end of the marsh. His daughter caught him, and has not let him out of the office since.' } ] }
```
A man with string round him, carried through a swamp full of teeth, shouting THIS SIDE UP. That is a quest.

### n_nights (REJECT, 7)
At Mourncross every spot lies a few metres from where one starts, so the four signs are four things in one heap. And the key I was sent with (*"Would you hang it back for me?"*) is never hung. The story is that somebody has done his shift for eleven years. Let me do one:
```js
{ do: 'hold', at: 'swamp_abbey', where: 'gate', what: 'v_ink_cot', sec: 60, label: "Do one night of Emmeran's", lines: [
  'Two hundred and twelve sits up. She asks whether it is dry yet.',
  'Somebody hands you a basin, and says: thank you, Emmeran.',
  'It gets light. All of them are still here. They always are.'] },
{ do: 'find', where: 'gate', what: 'v_oss_hooks', as: 'lay', label: 'Hang the key on its hook', lines: ['Eleven hooks, eleven names. The one for Emmeran has been dusted.'] },
{ do: 'letter', /* as it stands */ }
```
*"Cold no better"* read after sixty seconds of that ward is worth twice what it is now.

### n_late (REJECT, 7)
*"Nobody is to see it. Stand in front of me at four."* / **[ I will stand in front. ]** And then the game has me stand beside him and watch with the rest. I break my word without being asked. Instead of the last `stay`:
```js
{ do: 'choose', at: 'stiltwick', title: 'It is four o\'clock', lines: [['it', 'In the water it is seven. Here he comes, with a sack.']], opts: [
  { name: 'Step aside', line: 'Everybody will see it. He asked you for one thing.', usual: true, steps: [ { do: 'stay', /* as it stands */ } ] },
  { name: 'Stand in front of him', line: 'It is what you promised. They will go on hating him.', say: [['it', 'You are wide enough. One sees only a sack, and your boots.']],
    end: ['Somebody spat at me on the bridge. It was beautiful.', 'Here is your money. You are the first who ever got any.', 'Tell the clock woman that I shall want it back by noon.'],
    pay: { gold: 2.5, xp: 1 }, hour: 'Six in the morning. I am out. Do not ask where.',
    book: 'Absalom Crick is still the most hated man in Stiltwick. In the mornings things turn up on window sills, and nobody can explain it.' } ] }
```
Keep him hated and rich, or loved and ruined. That is a choice.

### n_door (8, wants one thing)
*"It was never locked. It opens with one finger."* The boy's whole life is that he did not hold a door. Let me hold it. In place of the `find`:
```js
{ do: 'hold', where: 'side', what: 't_arch_door', sec: 40, label: 'Hold the ballroom door', lines: [
  'It was never locked. It opens with one finger.',
  'Whatever has lived in here would like it shut again.',
  'Nobody comes out. They are waiting to be shown.'] }
```

### n_rope (8, wants one thing)
*"Frayed. The man on it thanks you for the thought."* Then let him come down. `wakes: 'flayed_watchman:1'` on the `find`. It costs one word.

### n_year (REJECT, 7)
*"Was it a good year?"* is the question of the book, and I go to another land to look it up in a library, and come back over the same moor. The answer lies in the cart. Whoever cut this peat cut fifty-eight men. Instead of the `find` in the Crypts and the `meet`:
```js
{ do: 'find', at: 'here', where: 'side', what: 'v_peatstack', n: 3, as: 'dig', wakes: 'lost_pilgrim:2', label: 'Look through the load: {n} of {of}', lines: [
  'A sack of barley, burst with its own weight. A very good year.',
  'The next turf has a hand as well. So has the one under it.',
  'Fifty-eight. The last cord is tied in a hurry. One gets used to it.'],
  then: [['peat_man', 'You have gone quiet. Was it?']] }
```
Then the `choose`. One place, my own hands in it, and the truth comes up turf by turf. In the second option `to: 'end'` in place of `'gate'`. This is then a nine, and the grimmest four minutes in the first half of the game.

### n_bottle (REJECT, 7)
A letter, and then I bring a man from the side room to the gate through nothing at all. *"To the knee"* is a great answer; make him wade. `to: 'end'`, and the way out has company:
```js
{ do: 'lead', at: ['reedmaze', 'fungal_grotto'], where: 'side', who: 'tobias_meek', to: 'end', label: 'Take Tobias Meek for a walk', lines: {
  up: /* as it stands */, on: ['I had a garden there. One onion.', 'They would have fetched me, I am sure. They looked so busy.'],
  fear: 'Do not put yourself out! I can come back later!', out: 'Seven years. The first week I called, and somebody said: in a moment.' } }
```

### n_tibby (REJECT, 6)
A lesson in sitting still at Blackfen; fifteen dead at Mourncross; then the scene. The middle is filler, and the first and the last are the same scene cut in two by a journey. Tibby is at her gate already: let the quest begin there.
```js
at: 'swamp_abbey', by: { who: 'tibby_dabb', where: 'gate' },
steps: [ { do: 'stay', where: 'gate', who: 'tibby_dabb', sec: 11, /* as it stands */ },
         { do: 'hold', where: 'gate', who: 'tibby_dabb', sec: 60, label: 'Sit with her until they have gone', lines: [
           'Tighter. That is five. That is five, and nobody is saying anything.',
           'Why do they always come to MINE? Hit that one, it is being rude!',
           'They have stopped. I never moved my hands. You saw.'] } ]
```
No `kill`. Better still, one look for whoever builds the ward: each wave of the `hold` begins with the sound of a shoe under a bench. A player who listens gets the end before it is told.

### n_flowers (REJECT, 7)
*"Are you any good at throwing?"* I carry marigolds through the whole crypt, and the throw is a line of text; then I run all the way back, 265 m through empty halls, to say that something came down. Two repairs:
```js
{ do: 'carry', what: 'p_flowers', name: 'Marigolds', rule: 'whole', to: 'end', lines: { up: /* as is */, hurt: /* as is */, out: 'Here the water hangs so low that it drips on you.' } },
{ do: 'find', where: 'end', what: 't_sarcophagus', as: 'touch', label: 'Get up on it, and throw', lines: ['They go into the black, and they stay there.'],
  then: [['it', 'A little later something comes down. It is wet, and tied with blue thread.'], ['hero', 'These are violets.']] },
{ do: 'stay', where: 'end', who: 'drusilla_tern', sec: 9, on: ['I came after you. I wanted to see how far up they go.'], /* lines as they stand */ }
```
She has walked behind me with her cushion (this needs the small thing in the engine described under p_sunday in the peaks: somebody who asked at the gate may turn up at the end). Nobody has to run anywhere, and both women are in one picture: that is the picture.

### n_arm, n_bed, n_dry, n_hat, n_lamp, n_rent (8 each)
Nothing asked. n_rent is judged on paper: the lair decides it. n_lamp stays an eight and no more because in four signs and a lamp nothing in a drowned village minds my being there: `wakes: 'mill_eel:2'` on the lamp, if somebody has an evening to spare.

## 3. The three best

- **n_candles**: the rule of the carry (*"In the dark a great many small feet stop, and wait for you"*) is the story, and I am the culprit, and nobody says so. Others can learn: let the player do the thing before telling them what it was.
- **n_wheel**: a `hold` whose object explains the crime by how it feels in the hand. Others can learn: evidence one can turn.
- **n_plates**: rough way down, and at the end an answer in crockery. Others can learn: something is handed back.

## 4. The book as a whole

- **Too much**: eight quests end in one standing still while two people finish the story. **Too little**: things that wake, and prices. Of the four choices three leave a mark one meets later (`n_said_rolf`, `n_waited`, `n_told_peat` are read by `HALTS`): the other four books should copy that. n_bed leaves none (Dorcas behind her wall, knocking, is one line in `HALTS`), and not one of the four pays differently for the harder answer.
- **Traits**: `hides` twice, `tether` once, in 20 quests. The Fen is the land for `grows` (what the water keeps adding to) and `choir` (the rats, before the last of them).
- **Walking back**: n_flowers, n_hat (well: the end is at the end), n_bottle, n_year. Cured above.
- **Most alike in what one does**: **n_plates and n_flowers**. Both carry something that must not break from the gate to the far end for the drowned, and something comes back. Both may stay once n_flowers has its throw; n_plates goes down, n_flowers goes *up*, and then one feels it.
- **All talk and no blood**: **Stiltwick.** Four of its nine never leave the platforms (n_deaf, n_parcel, n_late, n_forty), and three more go out into places where nothing is asked of a blade (n_lamp, n_nights, n_door). n_forty has earned it. The others are cured above.
