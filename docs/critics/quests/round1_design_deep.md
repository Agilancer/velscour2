# Round 1, the quest designer: the Deep

20 quests: **12 approved, 8 rejected.** Four of them (d_trumpet, d_quarter, d_cat, d_friend) understand better than anything else I have read this week that the deed and the meaning must be the same thing. The rest of the book is a railway timetable: a great many people telling one another things across a platform.

How I looked: every quest as written, every step as it runs, distances measured (a main way is about 265 m; `to: 'gate'` turns auto-play round at once and it walks back through rooms it has emptied; `to: 'end'` takes the escort through the guardian; on the Iron Express every spot lies three to nine metres from where one starts).

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| d_bag | 8 | APPROVE | Three coats off a thief who cries; then hang up the bag |
| d_door | 8 | APPROVE | A letter that runs away from being read. Good chase |
| d_dont | 7 | REJECT | Ask on a train, answer in a town: postman |
| d_hand | 8 | APPROVE | I stand to win, then I bet to keep him standing |
| d_coats | 6 | REJECT | Hand in coats, open a crate, stand and listen |
| d_regret | 8 | APPROVE | Overhear a man arranging his own death; take a side |
| d_left | 8 | APPROVE | I dig up a hand, and put the earth back |
| d_stopped | 7 | REJECT | Ask, read a stone, decide; the eleven minutes are a number |
| d_cat | 9 | APPROVE | I kill her, and then I open her desk |
| d_lost | 7 | REJECT | The comic scene is standing still, and nothing makes it hard |
| d_inside | 7 | REJECT | A lamp nobody can blow out, 460 m through a dead beast |
| d_pony | 7 | REJECT | A quest about a pony, and no pony in the picture |
| d_ledger | 7 | REJECT | Four signs in one land, a cap delivered to another |
| d_beside | 8 | APPROVE | Walking out the way the mirror goes: the right escort |
| d_quarter | 9 | APPROVE | I hold a chain so that a man can sit |
| d_three | 7 | REJECT | Four clues and a chat; he is frightened, I am not |
| d_kettle | 8 | APPROVE | Helmets tried for leaks; heat it, hit it, drown it |
| d_friend | 9 | APPROVE | Beat him, guard the forging, hang him beside his friend |
| d_stone | 8 | APPROVE | Somebody's mother in both arms over a crust of fire |
| d_trumpet | 9 | APPROVE | Thirty on the counter, and one of them is the answer |

## 2. What is wrong, and the cure

### d_dont (REJECT, 7)
The choice is a small jewel (*"please"* or *"don't"*). The way to it is: run to a cook, hear nine lines, run back. Let the cook be busy. First step, before the `meet`:
```js
{ do: 'hold', at: 'iron_express', where: 'gate', who: 'nora_pardoe', sec: 40, of: ['rail_raider', 'coal_wraith'], label: "Get a word in at Nora Pardoe's stove", lines: [
  'You want a word? So do they. Take the big ladle.',
  'Not the soup! Anybody else, but NOT THE SOUP!',
  'There. Now. What was it that could not wait?'] }
```
Nothing that matters is said during the fight; then she answers, out of breath, with somebody's hat in the pot.

### d_coats (REJECT, 6)
*"Eleven coats"* given to the first person inside the door of the train. There are eleven people in that car and I meet one. And the coats, which are the whole man, are an item on a list. In place of the `give`:
```js
{ do: 'carry', at: 'iron_express', what: 'v_bales', name: 'Eleven coats, cleaned', rule: 'whole', to: 'end', label: 'Take the coats forward to the last car', lines: {
  up: 'Eleven coats, pressed. The smallest has a milk stain he could not get out.',
  hurt: 'That one had just been mended.',
  out: ['nora_pardoe', 'The green one is mine. He was no longer than my arm.'] },
  then: [['nora_pardoe', 'There were twelve of us in that car.'], ['hero', 'There are eleven coats.'], ['nora_pardoe', 'She had hers on. She went out after him.'], ['nora_pardoe', 'Is he warm?']] }
```
On that roof, in that wind, every blow goes through somebody's coat. The question at the end is then one I have paid for.

### d_stopped (REJECT, 7)
*"It took him eleven minutes."* For the player it takes one line. Two hundred people waited at a bridge for a train that had stopped for a wheel: let me wait there with them. In place of the `find` behind the signal box:
```js
{ do: 'hold', at: ['rail_mines', 'iron_express'], where: 'gate', what: 'v_markstone', sec: 44, label: 'Go and look at the bridge they held', lines: [
  'Two hundred names. "They held the bridge, and were to be relieved."',
  'Seven. Eight. Something in the stone is counting the minutes.',
  'Eleven. Far off a train whistles. It does not hurry.'],
  then: [['it', 'Below, in another hand: "E. Carrow, driver. He was not on the bridge."']] }
```
Forty-four seconds, four to the minute. After that the choice between *"glad to do it"* and *the stone* is the hardest in the book, and a cheerful man asking *"Well? Is he coming?"* is unbearable. It would be a nine.

### d_lost (REJECT, 7)
*"It is harder than looking. Being found."* The best joke of the quest is that a man cannot sit still, and he sits still for twenty seconds with nothing happening. The same scene as a `hold`:
```js
{ do: 'hold', where: 'far', who: 'walter_spry', sec: 45, label: 'Make him sit still', lines: [
  'Just sit? With THAT coming? And what do I do?',
  'I could go as far as the corner! No? Behind you, then! No?',
  'It is harder than looking. Being found.'] }
```

### d_inside (REJECT, 7)
The `lair` is a whole hunt; then a lamp must be brought *"still burning"* from the far end to the gate of a beast that is dead: 460 m, an empty inside, and a rule that nothing can break. *"It is out. She did leave it on"* is a good line that nobody will read. Put the lamp before the king and not after him:
```js
{ do: 'carry', at: 'hundred_legs_hunt', where: 'way', what: 'v_barr_lantern', name: "Mrs Pym's lamp", rule: 'lit', to: 'end', label: 'Find the lamp she left on, and keep it so', lines: {
  up: 'Curtains, a lamp, a small grave. It has been on the whole time.', hurt: 'It is out. She did leave it on.', out: 'Still burning. The floor has stopped moving.' },
  then: [['it', 'All at once a hundred feet stand still.']] }
```
One step in place of two. I fight a house by the light of its own lamp.

### d_pony (REJECT, 7)
*"This is Duchess. No eyes."* `lead` moves one body, and it is Enoch's. The pony is not there. The quest is about a pony. In p_dog the dog has a body of its own and walks beside one, so it can be done:
```js
{ do: 'lead', where: 'gate', who: 'duchess', to: 'end', label: 'Bring Enoch and the pony to the shaft', lines: {
  up: [['enoch_tarn', 'Walk on, Duchess. She likes it if one talks.']],
  on: [['enoch_tarn', 'Good evening. ...A prop. I beg its pardon.'], ['enoch_tarn', 'She says there is a step. There. She is never wrong.']],
  fear: 'She has put herself between them and him.', out: [['enoch_tarn', 'It is cooler here. Go on. Tell her what it looks like.']] } }
```
It wants a model (a pit pony without eyes stands in the brief for the Rail Mines anyway) and Enoch with one hand on her collar. Until then: do not ship it.

### d_ledger (REJECT, 7)
The reveal is among the best in the game: *"I was holding her nose, so that she should not make a noise."* What I do for it: walk from hook to hook, then run to another place with a cap. Somebody is still counting. Three signs, then:
```js
{ do: 'slay', where: 'far', foe: 'slag_giant', name: 'He Who Is Counting the Ponies', size: 1.4, trait: 'grows', label: 'See who is still counting',
  rise: 'Thirty-nine. Thirty-nine. Thirty-nine. One of you is hiding.', fall: 'Forty.' },
{ do: 'find', where: 'far', what: 'v_oss_hooks', as: 'take', label: 'Look at the fortieth hook', lines: ['A cap hangs on it. Inside it says: Wat Tarn.'] },
{ do: 'meet', where: 'end', who: 'enoch_tarn', label: 'He has followed you down', lines: [ /* as they stand in the give */ ] }
```
`grows` with every body that falls near him: he puts each of them on the bill. And Enoch comes himself: he has known for years where that chain leads.

### d_three (REJECT, 7)
A frightened man, a voice that counts, and I look at an onion jar. The voice is the machine this quest was built round, and it speaks once, before I come. Let it count while I fight. Three signs, then:
```js
{ do: 'hold', where: 'gate', who: 'jem_pocket', sec: 45, label: 'Stand by him while it counts', lines: [
  'Seven! It says seven! It is counting THEM as well!',
  'Eleven! Dolly, do sit down, you have gone green!',
  'They are all dead. Now it will say two. ...It says three.'] }
```
Then Dolly and the sock. When everything that came in lies on the floor in pieces and the voice still says *three*, the player is ahead of Jem by exactly one second. That is a nine, and the only joke in the game told by a body count.

### d_regret (8, wants one word)
*"If they get me, say that it was the roof"* needs somebody who might get him: `to: 'end'` in place of `'gate'`. He is to be brought *up*, and the guardian of the mines sits in the winding cage.

### d_hand (8, wants one thing)
*"Twenty that she is late, one evening."* I hand over twenty gold and nothing leaves my purse. Take it. It is the only bet in the game, and a bet that costs nothing is a sentence.

### d_bag (8, wants one thing)
*"Take it forward to the mail hook"* is only the guardian under another name. If the bag hung on the hero's back until then, and one heard it (his own mother, every night the same words, too low to catch), this would be a nine.

### d_kettle, d_left, d_door, d_beside, d_stone (8 each)
Nothing asked. d_kettle has the best three words of instruction in the game (*heat it, hit it, drown it*), and husks out of the kiln for whoever drowns it first.

## 3. The three best

- **d_trumpet**: the most ordinary step there is, *kill thirty*, and the counter itself is the guilt. Others can learn: before inventing a mechanism, look at what the player no longer looks at.
- **d_quarter**: everything I know about such stories tells me that he will not come back, and I hold the chain knowing it. He is three minutes early. Others can learn: hold *for* somebody.
- **d_cat**: first the guardian, as always, then her desk. Others can learn: let the finding come after the killing.

(d_friend is a hair behind: a duel, a forging and a funeral in ninety seconds, and all three are happy.)

## 4. The book as a whole

- **Too much**: messages carried between a train and a platform (d_door, d_dont, d_coats, d_hand, d_cat). **Too little**: named foes (3 in 20), anything that wakes (none), and consequences: `wilf_waits`, `wilf_went_home`, `joss_home`, `joss_quiet`, `larkin_happy`, `larkin_knows`, `quill_knows`, `quill_writes` are read by nobody. This is the book with the best choices, and none of them is ever seen again. Wilf on the platform or not on the platform is one line in `HALTS`. The cat that comes to *me* with a paper on her collar is another, and I would play the whole land again for it.
- **Order of the chain**: d_door, d_dont, d_coats, and d_hand, d_stopped, d_cat, hang one behind the other in one small town. On auto-play that is five visits of standing about. With the cures only d_hand still stays at home.
- **Most alike in what one does**: **d_ledger and d_three** (four signs that add up to somebody, then tell the one whom it concerns). Both are cured by letting the counting happen aloud, once as a giant and once as a voice; then they are the two halves of one idea, and may stand in one book.
- **All talk and no blood**: **Blackwick Junction.** d_hand, d_left and d_stopped never leave it, and of the nine that begin there only d_cat and d_inside meet an enemy because of what they are about (with the cures also d_dont, d_coats, d_stopped, d_lost and d_regret). The rule of the town, *behind the white line when she comes*, takes a hat from the platform every few minutes, and in nine quests nobody is ever one step too far forward.
