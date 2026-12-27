# Round 1, the quest designer: the Hollow Vale

29 quests, 66 steps, and the best designed book of the four. Nine quests have a fight of their own, seven give the guardian of a place a new meaning (a trick others should steal), five carry or lead somebody, and only eight are walking and reading. Where it fails, it fails in one way: **the person asks for a deed, and the step is a different one.** *Keep the noise down* is "kill fourteen". *Make it quick* has no clock. *I shut it* was a button on a card.

19 approved, 10 rejected. Steps marked **(new)** are explained at the end of [`round1_design_forest.md`](round1_design_forest.md); beside most of them stands what can be done today.

## 1. The table

| id | score | | why, in ten words |
|---|---|---|---|
| `v_next` | 8 | APPROVE | Kindness that comes round. But I give away a found lamp |
| `v_amen` | 8 | APPROVE | One closes a dead man's hand and four hundred years stop |
| `v_list` | 8 | APPROVE | Shopping for a dead man. The list is the plot |
| `v_late` | 8 | APPROVE | Toll receipts that add up to a horror, then its bearer |
| `v_stone` | 7 | REJECT | A letter and a card. The smuggling happens without me |
| `v_sheaf` | 9 | APPROVE | One choice, two different fights, no right answer. Model quest |
| `v_posy` | 9 | APPROVE | A kind touch, and I have made the boss myself |
| `v_bread` | 8 | APPROVE | Carrying Harold. Then the game says that he has a crack |
| `v_hens` | 7 | REJECT | The one deed of it is the button "Shut it" |
| `v_lean` | 7 | REJECT | Protect a tree from a pruner who ignores the tree |
| `v_hair` | 8 | APPROVE | Shouted excuses, cut in stone. Let me shout one |
| `v_band` | 8 | APPROVE | Escort with a fiddle, and a tune that comes whole |
| `v_ebb` | 7 | REJECT | Touch three things in the order just told. Bread never arrives |
| `v_word` | 7 | REJECT | It hunts by ear, says everybody. It hunts like a wolf |
| `v_bend` | 7 | REJECT | I go and look, and he, who must, stays behind |
| `v_four` | 8 | APPROVE | "Make it quick", and nobody holds a watch |
| `v_noise` | 6 | REJECT | To keep it quiet, kill fourteen. Nothing is louder |
| `v_water` | 9 | APPROVE | Escort a coward with a full bucket. I walk differently |
| `v_dig` | 9 | APPROVE | Silence, listen, dig. Three steps that tighten like a screw |
| `v_sleeve` | 8 | APPROVE | Foe, culprit, choice. The rule of the foe does not work |
| `v_buttons` | 8 | APPROVE | Three pegs, and one in my size. Then the loom |
| `v_skin` | 8 | APPROVE | One carries a husband without a crease. Nobody else has that |
| `v_debt` | 8 | APPROVE | The debtor pays in the fight. He should pay in coins |
| `v_names` | 7 | REJECT | Nine collars off the dead. The names do nothing |
| `v_deep` | 8 | APPROVE | One walks in front of three dead men and stands guard |
| `v_door` | 8 | APPROVE | Follow short legs from light to light. Dark must be dark |
| `v_red` | 8 | APPROVE | A gallery of my own deaths. Then make them mine |
| `v_lamp` | 6 | REJECT | End of a chain of three: blow out a candle |
| `v_ticket` | 6 | REJECT | He takes my coat, and I still have it on |

## 2. The cures of the rejected

### `v_stone` 7

**Wrong:** read an order, tap a card. And there on the paper stands a quest nobody has ever played: *"Do not bring it in by the gate. Somebody might be about."* The hero should carry it. **Cure:** the third step.

```js
{ do: 'carry', at: 'herrington_hollow', what: 't_gravestone', name: 'a gravestone', both: true, where: 'gate', to: 'side', label: 'Bring it in by night. Let nobody see you',
  lines: { up: ["It is heavier than a stone ought to be that says nothing."],
           on: [['folk_gorm', "I have seen nothing. I have put down: nothing, one."], ['it', "Somebody opens a window, sees the stone, and shuts it."]],
           out: ["You lean it where the paper says. Somebody has swept there for it."] } }
```

The square at night, one lamp in every window. Each window goes dark as I come past with it: **they** hide from **me**. Ten chapters later the player finds out whose stone they carried. The grave of the hero, in the hero's own arms: that is worth forty quests about necromancers. (Only the choice stays as it is; and he charges by the letter, so take the eightpence.)

### `v_hens` 7

**Wrong:** the whole quest rests on *"I shut it"*, and one never did: the shutting is the button by which the quest is accepted. **Cure:** the hand first, and the lie at the end.

```js
steps: [
  { do: 'find', what: /* the henhouse door */, where: 'side', as: 'close', label: 'Shut the door of the henhouse', lines: ["You drop the latch. It holds. One walks on, and looks back once."] },
  { do: 'wait', places: 2, /* as it stands */ },
  { do: 'meet', who: 'ham_purkiss', /* as it stands */ },
  { do: 'choose', title: 'And the gate?', lines: ["And the gate? You will have looked at the gate."],
    opts: [
      { name: 'It is shut', line: "It very probably is.", usual: true, say: ["Probably.", ['it', "He has one foot in the boat."]] },
      { name: 'I did not look', line: "That is the truth.", say: ["No. No, of course not. After you, then."],
        steps: [{ do: 'find', at: 'drownmill', what: 'h_gate_post', as: 'touch', label: 'Look at the gate', lines: ["It was shut. It has been shut for nineteen years."] }],
        book: 'The ferry has reached the far bank. He is asking there about a stove.' } ] } ]
```

A lie that sets a man free, against a truth that costs a walk back. And everybody who plays it will look at their stove.

### `v_lean` 7

**Wrong:** *"It all comes off"*, and the Estate Pruner comes for me. The apples, which I have just counted, are in no danger, and his armour (`shell`) has nothing to do with hedges. **Cure, today:**

```js
{ do: 'hold', what: 'h_oak_crooked', where: 'side', sec: 35, of: ['pruner'], label: 'Keep the shears off their father',
  lines: ["Overhanging on both sides, somebody says. It all comes off.", "He rustles. He is trying to stand up straight.", "Nineteen. And on the other side, nineteen."] }
```

**Right:** foes with **`wants: 'it'` (new, and overdue for every `hold`)**: they walk past the hero to the tree and cut. Each cut, an apple falls. The end counts: `"Nineteen each"` only if it is; otherwise *"Eighteen each. I evened it out."*, and the hero has eaten one. The pride goal and the joke are the same.

### `v_ebb` 7

**Wrong:** the rule over the door says *light, then the bell, then work*, and I touch light, bell, work. No thought, no risk. Then I read. And the quest is about a man who **went out for the bread**, who has twelve warm loaves round his neck, and I go down without them. **Cure:** take the bread in, fifty-two years late.

```js
steps: [
  { do: 'letter', /* the abbot's book, first: it lies by the door */ },
  { do: 'order', /* light, bell, work, as it stands: now they come */ wrong: 'ink_hermit:2' },
  { do: 'find', what: 'v_ink_desk', n: 4, where: 'far', as: 'lay', label: 'A loaf to every desk: {n} of {of}',
    lines: ["Brother Paul. He sniffs. He has stopped writing.", "Brother Giles has moved over, so that there is room for a plate.",
            "This one holds it against his cheek. It is still warm.", "The eleventh takes up his pen, and writes one word: bread."] } ]
```

All eleven pages stop at *"give us this day our daily"*. I bring the word. That is a 10, and it was lying in the quest all the time.

### `v_word` 7

**Wrong:** *"They hunt by ear"*, *"Lift your feet"*, *"It has heard you breathe"*. Then a wolf with the trait `runs`, who hunts by sight and flees at half his life, for three seconds, to nowhere. **Cure:** `trait: 'blind'` **(new, the same as the hero in the pot, played in earnest)**: grey, eyeless, its ears turn. It goes for the last blow it heard. Two seconds without moving, and it passes so close that the screen shakes with its nose. Strike, step aside, stand. Auto-play can do that in a line of code, and it would look clever. And the guests: `stay` without a word on the whole glass: no lines but the slate, no music, until the salt has been pushed across.

### `v_bend` 7

**Wrong:** *"I have never liked to look. How far did they get?"* He has stood there for fifty-three years, and the quest is that somebody else looks. The right deed is four hundred steps long, and it is his. **Cure:** take him along.

```js
steps: [
  { do: 'lead', who: 'eli_thorpe', to: 'end', label: 'Go with Eli as far as the bend',
    lines: { up: ["I have hung my coat on the stone. With one arm out."],
             on: ["Seven pairs of feet. They stood here for quite a while.", "Raisins. Seven, in a row. Just where I would have found them."],
             fear: "Left! Left! No. That was a wolf.",
             out: ["Their shoes. All seven point back the way they came."] } },
  { do: 'letter', /* the journal, read to him on the spot */ } ],
end: [ "They saw me?", "I was holding my breath. I thought that I was so quiet.", "Read me the bit about the disappointment again." ]
```

Same words, one actor moved. And *"With one arm out"* is the laugh this quest did not have.

### `v_noise` 6

**Wrong:** *"Would you keep that lot quiet?"* / *kill 14*. It is the quest every parody of this genre has in it, and it contradicts its own joke. **Cure:** make the noise the enemy.

```js
{ do: 'find', what: 'v_barr_drums', n: 3, where: 'side', as: 'cut', wakes: 'belly_drummer:1', label: 'Keep the noise down: {n} of {of}',
  lines: ["You cut the skin. It says one last, low word.", "The bugle. You put a sock in it. It is a large sock.", "The bell for getting up. You take the tongue home with you."] }
```

Each thing really goes silent in the mix, so that after the third one hears the wind, and a voice far off: *"Tuckett!"* The next step has called itself.

### `v_names` 7

**Wrong:** kill nine, cut nine collars, kill the guardian; then, at the end, *"Below the wall they have all stopped, and are listening"*. That is the idea, and it is told when the fight is over. **Cure:** the names are the weapon. `take` five instead of nine; then

```js
{ do: 'guardian', calls: 5, label: 'Hold the gate. Names left to call: {n}',
  call: ["Thomas Dyer!", "John Penny!", "The other Penny!", "William Oates, the short one!", "Martin Arkle!"] }
```

`calls` **(new)**: a button with the number of collars one has. A tap, and Sib reads one out from the wall, and *one of the storming men stops, lets go of the ladder, and walks home through the others*. The fifth is hers. Auto-play calls whenever a ladder touches the wall. In five words: names stop them, not swords. (It is also the first lesson for the last fight of the game.)

### `v_lamp` 6

**Wrong:** the third part of the Lulls, paid three times as well as anything else in the Vale, and I bend down to a candle and then eavesdrop. **Cure:** I am behind the pillar too. After the candle:

```js
{ do: 'choose', title: 'He has stood here since noon',
  lines: [['clarence_lull', "Forgive me. I have got as far as: good evening."]],
  opts: [
    { name: 'Cough', line: "Somebody has to.", usual: true, say: [['clarence_lull', "That was not me."], ['adeline_lull', "Clarence."]] },
    { name: 'Push him', line: "He weighs very little.",
      say: [['it', "He comes out from behind the pillar faster than he had meant to."], ['clarence_lull', "Good evening."]] } ] }
```

then the talk as it stands, and it *is* earned: *"I did cough, at the fourth milestone. Nobody turned round."* He says that on every street corner in the book. This time somebody turns round.

### `v_ticket` 6

**Wrong:** one step, `guardian`. *"Here is your ticket. Do not lose it."* and my coat stays on. **Cure:** he takes it. `{ do: 'guardian', pawn: 'chest', label: 'Come back for your coat' }`, `pawn` **(new)**: what one wears on the chest hangs on his rail, one *sees* that it is gone, the ticket is in the corner of the glass with its number, and one goes in to the last guardian of the Vale in shirt sleeves. When one comes back it has been brushed, and is a tenth better than it was: the pocket is mended. The "no" card is an honest one for the first time: *"I will keep my coat on"*, and he says `"Quite right. Nobody ever leaves me a good one."` A farewell to the Vale **is** that fight.

## 3. The eights that want one thing

- **`v_next`**: one finds a lantern and gives it away. That costs nothing. Let me leave **something out of my own bag**, my choice of three. And the next hero this player ever starts, wakes on that altar and finds exactly this thing beside the blanket, with my hero's trade on the note: *for whoever is next*. No other game does this. See the last file.
- **`v_amen`**: the F must be *heard* from the gate on, louder in every room; the fingers fold one tap at a time; and with the fifth it stops. If one does not notice the silence the quest has failed.
- **`v_bread`**, **`v_skin`**: whoever is hit reads, over a loaf and over a husband, *"It has a crack"* (`steps.js`, the same words for everything that is `whole`). Give `carry` its own word: `crack: "Mind his head."`, `crack: "Mind the rigging."`; and let the fourth crack have a price, for today the counter jumps back to nothing.
- **`v_hair`**: *"Tell him the truth"* is the card for *no*. It should be the choice: before the guardian I shout something in. `SHE HAS LOST THE OTHER SHOE!` (he stays on his chair a while longer, and one has ten seconds) or `SHE IS NOT COMING!` (he gets up at once, thanks me, and fights without his briar). It also stops this quest from having the same row as `v_posy`.
- **`v_four`**: *"Would you make it quick?"* A `guardian` has no proud goal at all. `hard: 'in under twenty seconds'`, and if it took longer, Rafe says nothing about it, and looks at the gate.
- **`v_sleeve`**: the foe has the trait `tether` and takes a fifth of the harm while she hangs on her loom; auto-play has never been told to go to the loom. That is a minute of hitting a mattress. One line of code.
- **`v_buttons`**: the third peg has a coat in my size. Let me take it down and hold it against me. Nobody has to say anything.
- **`v_debt`**: he pays while he fights: every blow of mine should knock pennies out of him, counted aloud, `"Eleven. Twelve. Give me a moment."`; at forty he is done, however much life he has left.
- **`v_door`**: *"They stopped at every light, and ran to the next."* Then put the lights out between, and let the player do it too.
- **`v_red`**: the save knows where and by whom one was killed. The panes should show **those**: `"That was the {killer}, at {place}. The colours are very good."` Whoever has never died gets three clear ones, and Sidony is put out.
- **`v_band`**: it stands and falls with sixteen bars and another sixteen. If the second half is not written and played, cut the quest.

## 4. The three best

- **`v_sheaf`**: the choice comes *before* the fight and changes it (whom one guards, for how long, against whom), and both ends are right and wrong. Every `choose` in these books should be measured against it.
- **`v_posy`**: the player does something nice, unasked, with one finger, and has built the boss. No text explains it. Cause and effect is the best storyteller there is.
- **`v_dig`**: three different steps, each of which makes the next one possible: silence the bells, now one can hear, now one must dig. An order of steps that could not be another.

## 5. The book as a whole

**Too much:** letters that explain at the end. `v_ebb`, `v_bend`, `v_bread`, `v_stone`, `v_debt`, `v_next`: somebody wrote it all down, in good English, on their last evening. Twice is a treat. **Too much** symmetry of tone: the dead of this book are, without exception, polite. One of them should be a swine, and be hit for it.

**Too little:** things that stay changed in the place. After `v_amen` the front row still sings; after `v_sheaf` the field must be cut, for good; after `v_bend` there should be a man walking to the bend at dusk whenever one comes through. The book sentences promise all this. The areas are generated anew each time, so it costs a flag and one prop each.

**Too much** asking in one way: in 22 of 29 the offer ends in *"Would you…?"*, *"Will you…?"*. Let them already be at it when one comes by, let them bet, lie, order, or run.

**Too little** danger in the asking. In 29 quests nobody lies to me to my harm, nobody runs off with the pay, no trap closes. Give one of the ten rejected ones that: `v_word` could be it, if for once what sits behind the door were *not* alive.

**The two most alike:** `v_sleeve` and `v_buttons`: the same vault, the same loom, the same shrouds, one woman who waits for hers and one who measures for it. They are both good, so put a chapter between them or let the second one notice the first (Arthur, under the loom, has seen Cora's figures go by). In their rows: `v_late` and `v_buttons`, three papers and then the guardian.
