# Round one, the quest designer: Hell

Judged from the page and from the code that runs the steps (`src/quest/steps.js`, `traits.js`). **Nothing was played**: most of these places are not built yet. My question is only this: *what do I do, and is it any fun?* A cure stands as it would stand in the data; what is not named stays as it is.

**First, a fault, not an opinion: e_minute cannot be finished, and e_dark waits for it for ever.** Step 4 is a `carry` in The Last Candle without `to`. That means `to: 'end'`, and the end of an area counts only when the area is over (`G.over`). A town is never over. `node tools/tests/quests.mjs hell` says "0 faults", because it only looks at the ledger, not at the ground. The examiner should refuse a `carry` or `lead` in a town whose `to` is not `'gate'`.

A cure that brings three lines or more names what goes out for them. `both` and `pose` are steps' fields the engine has only just learnt (they lie in `src/quest/steps.js`, not yet in `QUESTS.md` or in the examiner).

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| e_night | 9 | APPROVE | A last stand in which nobody comes. My own habit mocked. |
| e_minute | 6 | REJECT | Cannot be finished. And after the digging, a trip for iron. |
| e_table | 6 | REJECT | Go to the Hollow, wait, come back, listen. |
| e_dark | 8 | APPROVE | One lays a table, then sits in the dark. Earned. |
| e_comma | 7 | REJECT | A message there and back; the horror is never seen. |
| e_soap | 6 | REJECT | Fetch soap. An errand with a wonderful customer. |
| e_cat | 8 | APPROVE | Follow a cat to the bottom of the world. |
| e_slips | 8 | APPROVE | The cruellest choice in the book, and quite unarmed. |
| e_receipt | 8 | APPROVE | Pay in, fight through, read aloud: a laugh and a wound. |
| e_licence | 7 | REJECT | Three bills, and a guardian I kill in any case. |
| e_scarf | 8 | APPROVE | I walk his death to him on my arm. |
| e_visit | 8 | APPROVE | A queue-jumper, a visit, and four minutes for the porter. |
| e_seven | 9 | APPROVE | Breakfast without a sound, for a thing I then wake. |
| e_tap | 9 | APPROVE | I kill her, and then tap her good night. |
| e_count | 7 | REJECT | Hell is off by one; I walk a man home. |
| e_hand | 8 | APPROVE | Her letters attack me. Then she has to read one. |
| e_china | 7 | REJECT | The cup goes down when the way down is over. |
| e_sheet | 9 | APPROVE | I hold a white sheet out over a siege. |

Eleven in, seven back.

## 2. The cures

### e_minute, 6
The digging is splendid: a waistcoat, an arm, a face. Then it is a trip to the smith and a carry that never ends. The flame need not travel. It only has to change hands, and the white glove does the rest. Replace step 4; its `then` stays:

```js
steps: [
  { do: 'find', what: 't_candelabra', n: 2, as: 'light', where: 'side', label: 'Move the flame from his hand to the iron', lines: ['It leans. It goes out. A white glove lights it, and is gone again.', 'It stands by itself. Nobody says anything.'], then: [['ambrose_tallis', 'I said a minute. Then somebody wanted a room.'], ['wilfred_tallis', 'Did they like it?']] },
]
```
With this it can be finished, and it is an 8: the first two steps carry it.

### e_table, 6
Malakor was let go over a cow, three hundred years ago, and he has to come home through the front door. That is a walk of shame past all his old colleagues, and the quest says "wait two places" instead. Replace the wait:

```js
steps: [
  { do: 'lead', who: 'npc_infernal', at: 'infernal_plain', where: 'way', to: 'end', label: 'Walk him home, past his old colleagues', lines: { up: 'Stay close. I was popular here.', on: ['That is my desk! He has put a plant on it. Kill the plant.'], fear: 'Good evening, Sergeant. Yes. Still the cow.', out: 'Her light. I have brought a napkin. I am going to be sick.' } },
]
```
Out: the line about somebody tall with a napkin, and "There is only the one flame" in the offer. From a six to a nine. It is also the only escort in five books in which everybody knows the man.

### e_dark, 8, wants one thing
"Wilfred puts two fingers to it." No. The most forbidden thing in this town is to put that candle out, and somebody else does it. Between the table and the minute of dark:

```js
steps: [
  { do: 'find', what: 'p_candle', as: 'close', label: 'Put it out. Somebody has to', lines: ['Everybody holds on to somebody.'] },
]
```
The first line of the hold then begins: "It is out. A chair is drawn up." That is a nine.

### e_comma, 7
I am told that she scrubs round an open door, in Hell, and I am told it in a quiet corner. Let me stand on the stair with her while they come up it in their boots. Before the talk with her:

```js
steps: [
  { do: 'hold', who: 'bridie_ginn', at: 'pandemonium', where: 'side', sec: 40, label: 'Keep their boots off her wet step', lines: ['Mind the wet. I have only just done that one.', 'You have bled on the ninth. No, leave it. I will see to it.', 'There. They have gone round. They always could, you know.'] },
]
```
Out: "Then you could go."

### e_soap, 6
One cake of soap, taken from a font, handed over: that is the errand the rules forbid. But soap foams. Carry it through the Halls of Blood, of all places, and keep it dry.

```js
steps: [
  { do: 'carry', what: 't_clay_jar', name: 'a cake of lavender soap', rule: 'whole', at: 'halls_of_blood', where: 'gate', to: 'end', label: 'Get the soap through without a splash', lines: { up: 'Lavender. It is the only thing in the house nobody has used.', hurt: 'It has begun to foam. The foam is pink.', out: 'Two thirds of a cake. It is still lavender.' } },
]
```
Then straight to Friday behind the towels; the `give` is not needed. A small cake of soap would have to be modelled. The jar stands in for it.

### e_cat, 8, wants one thing
She is what keeps the thing under Hell asleep, and I sit beside her for fifteen quiet seconds. Let me earn my seat: `hold` instead of `stay`, and Hell objects to the draught.

```js
steps: [
  { do: 'hold', who: 'the_cat', at: 'pandemonium', where: 'far', sec: 40, label: 'Let nobody disturb her', lines: ['She looks into it the way they look at a mouse hole.', 'Something down there knocks. She puts a paw on the place.', 'It stops. She washes the paw.'] },
]
```

### e_slips, 8, wants one thing
Two answers, both paid by others. Give me a third that I pay for myself; it is the sort of offer Hell would make.

```js
opts: [
  { name: 'Sell them a day of yours', line: 'They take it out of your purse. He keeps his day, and her name.', flag: 'hero_sold_a_day', pay: { gold: .2, xp: 1 }, say: [['hester_dunt', 'You do not even know which one they took.']], end: [['hester_dunt', 'He called me by my name at breakfast. Then he asked who I was.']], hour: 'Tomorrow. There is a tomorrow.', book: 'You are a day short. It was a Tuesday, by the look of it. Hester Dunt says that you were very kind on it.' },
]
```

### e_licence, 7
The turn is excellent: Hell is ashamed of us. But the demon who has standards stands at the gate, and I meet the forge without him. Take him along. Between the bills and the guardian:

```js
steps: [
  { do: 'lead', who: 'ephraim_loomis', where: 'way', to: 'end', label: 'Take the inspector through it', lines: { up: 'I shall need to hold on to your sleeve. For the form.', on: ['Who passed this? There is no guard on that. I could lose a hand!'], fear: 'Is that one of ours? It is not one of ours.', out: 'I have run out of boxes to tick. Hold my hat.' } },
]
```
The `guardian` step can go: the way to the end leads through it. Its line ("Nobody runs it. It was only ever ordered.") moves to the end of the lead. Out: "Only see who asked for it. Somebody always asks." He says it to the first bill instead of to me.

### e_scarf, 8, wants one thing
At the end I am holding a man's death by the arm, and nobody asks whether I want to. One question before the lead:

```js
opts: [
  { name: 'Give her your arm', usual: true, line: 'She will get there. He will be warm, and that will be the end of him.', },
  { name: 'Show her the long way round', line: 'He gets another winter of running. She will not complain.', flag: 'ned_runs', end: [['ned_purslow', 'Has she been by? You look as if she has been by.']], hour: 'I cannot stop. Has she been by?', book: 'Ned Purslow is still running. Somewhere behind him a small stick goes into the snow.' },
]
```
The lead then stands inside the first answer. (Its way to the gate is empty; two packs on it, and "Is he wearing his vest?" is heard at the right moment.)

### e_visit, 8, wants one thing
A bowing grave lord again, the same as General Vey (k_general), with the same rule. A baron who has "some mistake" to complain of has people for that:

```js
steps: [
  { do: 'slay', foe: 'grave_lord', name: 'The Late Baron of Ull', title: 'With All His Names', with: 'tomb_shield:3', trait: 'choir', where: 'way', label: 'Somebody has pushed to the front', rise: 'There is some mistake. The visitor is for me.', fall: 'Did they at least give a name?' },
]
```
As long as his people call him, he heals. I like the idea that one has to kill his titles first.

### e_count, 7
"Send Fitch. He is the only one here who is sorry." After that I walk a sorry man over empty ground. Hell should not let go of its Wednesday. Between the two steps:

```js
steps: [
  { do: 'slay', foe: 'ember_stoker', name: 'Whoever Boils Fitch', title: 'Wednesdays', size: 1.3, trait: 'debt', where: 'side', label: 'Somebody has him down for Wednesday', rise: 'Wednesdays are mine! Put him back in the pot!', fall: 'Who will see to the water?' },
]
```
And the lead goes `to: 'end'`, so that "Let them. I am used to it." is heard by somebody with a fork.

### e_china, 7
One wrong word undoes the whole quest. The step has `where: 'end'`: the cup lies at the end of the chasm, and may only be taken when the guardian is dead, and is then already where it should be. "Take one cup down as far as it goes" takes no time. `where: 'gate'`. Then I carry a white cup with a blue rim down past the guardian of the Abyss, and it is a nine.

### e_tap, 9, and a fault
Two of the three posts are the same model, but the rhyme has a fixed order. Whoever touches the "second" short one first is told that it was wrong, though nobody could know. Three different things: `['v_bell_post_stub', 'v_bell_post_pier', 'v_bell_post_flue']`.

### e_seven, 9, one thing
"Twelve who might wake him" is counted, not played. `take` twelve alarm bells off them, or simply let the carry begin. The tray is enough.

## 3. The three best

- **e_tap**: follow, kill, answer. Three steps, and the third turns the second into a crime. No other quest makes me sorry with my own finger.
- **e_seven**: carrying breakfast past a sleeping thing as long as a street is a rule one understands without a word, and one breaks it by fighting.
- **e_night**: a `hold` that uses what I have learnt in eighty levels against me. Only once in the whole game, please, and here.

## 4. The book as a whole

**Too much:** The Last Candle. Eight of eighteen quests are given there, four never leave it, a fifth (e_table) only goes to another town, and it holds nothing that bites. All through the book one stands behind something and listens (e_table, e_soap, e_slips, e_count). It is well written every time, and by the third time I am a piece of furniture.

**Too little:** Hell. This is the book with the best excuse for a fight in the whole game, and it has one named enemy in eighteen quests. Its horrors are paper: slips, deeds, receipts, bills, commas. That is a good idea four times. It is here seven times.

**The two most alike in what one does:** e_comma and e_soap: leave the Candle, pick a thing up in Hell (a sentence, a cake of soap), carry it back to a man who will not look up. (e_minute and e_dark, on the same table, are meant to be a pair.)

**All talk and no blood:** The Last Candle. Three rows of demons stand outside the light, and not once does one come in with a knife. e_night is allowed that joke. The rest of them are living on it.
