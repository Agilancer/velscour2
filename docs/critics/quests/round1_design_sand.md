# Round 1, the quest designer: the Sea of Sand

20 quests: **13 approved, 7 rejected.** When this book is good it is the best designed of the five, because the hero's failure is allowed to be the point (s_tick, s_button, s_parasol). When it is weak it sends me over an empty road with a thing in my arms.

How I looked: every quest as written, every step as it runs, distances measured (a main way is about 265 m; `to: 'gate'` turns auto-play round at once and it walks back through rooms it has emptied; `to: 'end'` takes the escort through the guardian).

**One fault is not a matter of taste:** in **s_rings** the order of steps is broken, and the walk that the quest consists of does not take place (see below). `tools/tests/quests.mjs` reports the book as faultless; it does not look for this.

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| s_mouthful | 8 | APPROVE | Following a man who cannot ask the way; then escorting "Mmf" |
| s_bones | 7 | REJECT | One hand dug up, handed over; choice good, digging nothing |
| s_eye | 8 | APPROVE | Pick up an eye that looks back; then decide who watches |
| s_parasol | 9 | APPROVE | I hold the pole for forty-five seconds, then for ever or not |
| s_rest | 8 | APPROVE | Armour in three pieces, then a man meets his shadow |
| s_bill | 8 | APPROVE | A purse that keeps accounts is the right enemy for a bill |
| s_supper | 8 | APPROVE | Told that nothing will happen, and laying the table fast |
| s_directly_2 | 6 | REJECT | Hand over a paper, read it, go back |
| s_late | 8 | APPROVE | Cut through the ushers, stop the church, object to nothing |
| s_evening | 7 | REJECT | A laid table through goblin country, after the goblins are dead |
| s_directly | 8 | APPROVE | Sitting down on the wrong cushion is a deed |
| s_goose | 7 | REJECT | I walk about as always, and am told what it was |
| s_crowns | 8 | APPROVE | Three crowns, one lie; whoever swallowed the stone wants a name |
| s_ice | 7 | REJECT | The fourth fragile thing carried through that same ossuary |
| s_button | 9 | APPROVE | One word, found on a dead man, and then stand back |
| s_purse | 7 | REJECT | "He kept it": the hero tells the lie, I am not asked |
| s_rings | 6 | REJECT | Told to walk beside her, and there is no walk |
| s_tick | 9 | APPROVE | I am to count, they come, I lose count: perfect |
| s_note | 8 | APPROVE | Stand where lightning strikes, on purpose, to hear the end |
| s_directly_3 | 9 | APPROVE | Ten kings put to bed, then I stand in for him |

## 2. What is wrong, and the cure

### s_mouthful and s_rest (8 each, want one word)
Both lead from a side room to the gate, through nothing. In a `lead` the talk survives that (the shadow in s_rest is lovely); **"MMF!"** and **"Get behind the shield!"** do not, because no foe is ever within seven metres. `to: 'end'` in both. In s_rest the red sky then comes after the sun's own guardian has fallen, which is what it is about.

### s_bones (REJECT, 7)
*"A right hand, with a ring. All the fingers point away from the town."* The rule (bones lie the way they were going) is a wonderful instrument, and I use it once, on the right answer, in the farthest room. Let me read the road with it:
```js
{ do: 'find', at: 'caravan_road', where: 'way', what: 'v_bones', n: 4, as: 'dig', wakes: 'any road foe:2', label: 'Right hands along the road: {n} of {of}', lines: [
  'A right hand. It points to the town. No ring.',
  'Another. It has hold of a wooden camel, for somebody at home.',
  'Two at once, and they were going the same way. No ring.',
  'A ring. This one points the other way. It had been running.'],
  then: [['hero', 'He was leaving.']] }
```
(`wakes` takes a foe that lives on the Caravan Road, once it is built.) Three who were on their way home, and then hers. Now the choice *"Towards the town"* is a lie I have seen the truth of four times.

### s_eye (8, wants one thing)
A choice in which one answer leaves the third well unwatched, and nothing in the game remembers which I gave: `eye_broken` and `eye_kept` are read by nobody. One line in `HALTS`: with `eye_kept`, the man from the wheel sits beside Vetch at night; with `eye_broken`, *there is nobody at the third well, and somebody has pulled up the bucket.*

### s_supper (8, wants one thing)
*"Cut into the rim: the cloth, the bread, the cup. The light last."* With something knocking from below, a wrong order costs nothing. No foes in a town: then a sound. Each wrong thing: *"It knocks again. It has come up a step."* That is all it needs.

### s_directly_2 (REJECT, 6)
The middle of the best chain in the book is a man who holds up half the town, and all I do is carry his paper to a lady. *"I am standing in for a tent peg. Before that it was a donkey."* Let me give people back their own work, in an order in which nothing falls down. First step:
```js
{ do: 'order', things: ['p_leashpost', 'h_signpost', 'h_stall_red'], label: 'Give them back what he is holding',
  rhyme: 'Goats first, then the queue. The awning last, or it falls on her.',
  then: [['directly', 'How light one is. An hour, then. How does one hold an hour?']] },
{ do: 'give', what: 'a paper, folded very small', who: 'hesper_slant', /* as it stands */ }
```
and at the end he is holding the awning again: *"She only wanted to see to her hair. It will not be for long."* The hero must **not** offer to stand in for him here: that belongs to s_directly_3 and is worth waiting for.

### s_evening (REJECT, 7)
*"Bring the table back, and spill nothing."* A laid table on one's head through a wood full of goblins is the funniest carry in the game. As it runs, the table stands in a side room whose goblins are dead before I touch it, and `to: 'gate'` leads me back over their bodies. *"The soup!"* is written for nobody. `where: 'way'`, `to: 'end'`:
```js
{ do: 'carry', where: 'way', what: 'p_table', name: 'A table, laid', rule: 'whole', to: 'end', label: 'Bring the table through, and spill nothing', lines: {
  up: 'The bread is gone. Somebody has left a tooth for it.', hurt: 'The soup!', out: 'One spoon short. It is in a goblin, and he may keep it.' } }
```
With Old Tuskfather at the end and the soup still level this is a nine.

### s_goose (REJECT, 7)
*"You are spoiling the line."* The whole joke is that my running about draws something, and I never see the drawing nor bend the line. I go away twice and am told the end. Put the drawing on the floor of the place where I am:
```js
{ do: 'order', things: ['v_marker', 'v_marker', 'v_marker', 'v_marker'], wrong: 'grave_lord:1', label: 'Walk him a beak',
  rhyme: 'Left of the angel. Round the king. Back. Hold still at the end.',
  then: [['isidore_plumb', 'That was not a beak. That was a third foot.']] },
{ do: 'wait', places: 1, label: 'Go on as you were. He is drawing' },
```
and in the `listen` in the Hollow there must be a sheet one can look at: a red line, very nearly a hand. Without that sheet the end does not work, however well it is written.

### s_crowns (8, wants one thing)
*"One of them has swallowed it."* Then he is somebody:
```js
{ do: 'slay', where: 'way', foe: 'slag_giant', name: 'He Who Knows What You Are Worth', size: 1.4, trait: 'grows', label: 'Get the touchstone out of him',
  rise: 'Copper. Copper. Tin. And you? Come here. I want to bite you.', fall: 'Oh. I had thought that I was gold.' }
```

### s_ice (REJECT, 7)
A thing in ice, in one piece, from a side room to the gate of the Frozen Ossuary: after p_sunday, p_late and p_count this is the fourth thing carried in that house, and the only one in which nothing can go wrong. And it has the one content none of the others has: **somebody asleep.** There is a rule for that which nobody has used:
```js
{ do: 'carry', where: 'side', what: 'p_ice_b', name: 'A block with nobody in it', rule: 'asleep', to: 'end', label: 'Bring it through, and quietly', lines: {
  up: 'It is as clear as a window. The bubble in it is warm.',
  hurt: 'Something in there has turned over. The others have heard.',
  out: ['wim_dipper', 'I have put my coat round it. Is it... is it snoring?'] } }
```
Every blow I take wakes two of those who lie about. Then *"is it later yet?"* at the end is a voice I have already half heard.

### s_purse (REJECT, 7)
Linus: *"He will not have it? Nor will I. Run back, and say..."* Hero: *"He kept it."* That lie kills a friendship and saves everybody who would have come after me, and the game tells it without asking. It is the quest. In place of the last lines of the `meet`:
```js
{ do: 'choose', where: 'far', title: 'A copper, for the twelfth time', lines: [['linus_coll', 'He will not have it? Nor will I! Run back, and say...']], opts: [
  { name: 'He kept it', line: 'It is a lie. They will never speak again. Nobody else will fall.', usual: true, say: ['Kept it?', 'I see. One thinks that one knows a man.'] },
  { name: 'Very well. I will run back', line: 'They are fond of each other. It is one more time over the bridge.',
    steps: [ { do: 'carry', where: 'far', what: 'v_satchel', name: 'One copper', rule: 'whole', to: 'end', label: 'Take it back over the gorge', lines: {
      up: 'It is a rope and eleven boards. There used to be twelve.', hurt: 'There goes a board.', out: 'He is waving already. He has put another copper to it.' } } ],
    end: [['ambrose_dale', 'Has he? The dear man! I could not possibly. Take it over to him.'], ['hero', 'I am the twelfth.'], ['ambrose_dale', 'Are you? How the time goes.']],
    pay: { gold: 1, xp: 1.6 }, book: 'Ambrose and Linus are still the best of friends. There is a purse lying on the bridge again, held out before somebody.' } ] }
```

### s_rings (REJECT, 6): the walk does not happen
*"Walk beside her, very close"* is the quest: my rings in the water are taken for hers. The steps are `meet.far` (Noll), then `lead.gate to: 'end'` (Letty). After the talk with Noll the gate is more than sixty metres behind me, so the errand waits until the guardian has fallen; then I run back the whole way, and at the first word the step sees that the guardian is dead and closes. **She is "there" before she has taken a step**, and *"There are rings in the water now"* is spoken, if at all, to nobody. Turn it round:
```js
{ do: 'lead', where: 'gate', who: 'letty_brack', to: 'end', label: 'Walk beside her, very close', lines: {
  up: 'I will come with you, then. He can say it to my face.',
  on: [['it', 'You leave rings in the water. She does not.'], 'You walk very close. I am a married woman.', ['it', 'Now there are rings on both sides. They are all yours.']],
  fear: 'Mind my skirts!', out: 'There. Look at him. Up to the belt, now.' } },
{ do: 'meet', where: 'end', who: 'noll_brack', label: 'Tell him to come home', lines: [
  'There you are. I heard you coming.',
  'Did you look at the water? She went for help, and never got there.',
  'If I go, who will she be cross with? Do not tell her.', ['hero', 'I shall not.']] }
```
First the player notices it, then the player is told. It is an eight the moment it runs, and perhaps a nine.

### s_directly_3 (9, one fault)
He asks at the gate, the guardian falls 265 m further on, and `where: 'end'` does not bring him there (`person()` leaves whoever already stands in a place where they are). So the great scene, *"Sit down. I will stand"*, begins with a run back through ten empty tombs. Set him down at the thrones: he is standing in for the nail of the dial, and the dial is there.

### s_late, s_note, s_bill, s_directly (8 each)
Nothing asked. s_note: the thirty seconds must really end with the hero on the floor, white, silent, one heartbeat; if the strike is only an effect the quest is a six. That is judged in the game.

## 3. The three best

- **s_tick**: I am given a job that the fight makes impossible, and my failing *is* the evidence. Others can learn: let the player fail at something on purpose.
- **s_button**: three steps, each smaller than the last (a surgeon, a slip of paper, one word), and then eight metres of joy. Others can learn: a guardian who means well.
- **s_parasol**: the hands know what the choice costs before the head does. Others can learn: hold first, then choose.

## 4. The book as a whole

- **Too much**: carrying and leading back to a gate (s_mouthful, s_rest, s_evening, s_ice): the same empty forty-five seconds four times. **Too little**: named enemies (2 in 20 quests), and consequences: only `amber_kept`, `amber_down` and `perkin_told` are read by anything.
- **Pay**: s_supper and s_bill both pay 2 and 2. s_bill is two lands, an order, a fight and ten kings; s_supper is a table laid beside a well. s_supper: 1 and 1.
- **The Directly chain** is the best argument in the game for a chain: sit in his place, fail him, take his place. Its middle must be played, or the end is only told.
- **Most alike in what one does**: **s_ice and s_evening** (something that must not break, from a side room to the gate, then a talk far away about what became of it). With `'asleep'` in one and a full wood in the other they part company. Next: s_mouthful and s_rest.
- **All talk and no blood**: **Sunscorch Oasis.** s_eye, s_supper and s_directly_2 never leave it, and of the nine who ask there only s_parasol, s_rest, s_bill and s_late send one to a fight. The third well is the one thing in this town with teeth. It may knock harder.
