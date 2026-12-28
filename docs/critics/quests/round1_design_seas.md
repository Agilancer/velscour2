# Round 1, the quest designer: the Seas

20 quests: **11 approved, 9 rejected.** The strangest thing about this book: its two best fights (t_tonight, t_one_bad) are among the best in the game, and seven of its quests never leave a street.

How I looked: every quest as written, every step as it runs, distances measured (a main way is about 265 m; `to: 'gate'` turns auto-play round at once; `to: 'end'` is fulfilled when the guardian has fallen).

## 0. Four that do not run as they are written

These come before any question of taste. `tools/tests/quests.mjs` finds no fault in the book; it does not look for this.

| id | what happens | why |
|---|---|---|
| **t_seals** | **can never be finished** | `carry` without `to` means `'end'`, also in a town. A town is never over. I hold the barrel for ever. |
| **t_smoke** | the place must be done **twice** | `carry … to: 'end'` is fulfilled *by* the guardian's fall; only then does the `guardian` step begin, and waits for the next one to fall |
| **t_stops** | the same | `lead … to: 'end'`, then `guardian` |
| **t_lifeboat** | the carrying **does not take place** | `carry` has no `where`, so the box stands at the gate, and `to: 'gate'` is a few steps from it. One runs back 230 m from the sidesman, picks it up, and is there. |

The examiner should learn all four: a `carry` in a town needs `to: 'gate'`; no `guardian` after anything with `to: 'end'` in the same place; no `carry` or `lead` from the gate to the gate.

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| t_came_home | 8 | APPROVE | Two gloves and an order book; the pit might resent my looking |
| t_still | 7 | REJECT | "He is waiting until you have passed", and I pass, and nothing |
| t_heath | 8 | APPROVE | I am the ship. One walks in, twenty-six follow |
| t_ministry | 8 | APPROVE | Swearing in a government by touch, with wraiths for a mistake |
| t_barrel | 7 | REJECT | Stand by a barrel, hand over a jersey |
| t_penny | 8 | APPROVE | Following wet feet to eggshells; wants me to throw the penny |
| t_supper | 7 | REJECT | "Eat mine": I am asked to eat, and never do |
| t_seventeen | 7 | REJECT | Stand, listen, hand in; sixty signatures I did not get |
| t_how_late | 8 | APPROVE | Holding a rope for a count of seventeen is the grief |
| t_seals | 5 | REJECT | Cannot be finished; and nothing in a town can jostle me |
| t_one_bad | 9 | APPROVE | Tags, a gap, a man tied to his count, a bill |
| t_told_apart | 7 | REJECT | Look at a grave, sit with a widow, all without me |
| t_nice_song | 8 | APPROVE | Reading a man's name off his back; both answers hurt |
| t_tonight | 9 | APPROVE | I put out the lights, then need one to kill him |
| t_butter | 8 | APPROVE | Keep a lamp for whoever comes up on wet feet |
| t_lifeboat | 7 | REJECT | Good fight, good box, and the carry is three steps long |
| t_launch | 8 | APPROVE | I take out a plank, and it changes in the wreck |
| t_washing | 8 | APPROVE | Climb, read the chalk, decide whether to cut what holds |
| t_stops | 6 | REJECT | A straight line with her, then the whole Maelstrom once more |
| t_smoke | 7 | REJECT | The best carry of the book, broken by its last step |

## 2. What is wrong, and the cure

### t_came_home (8, wants one thing)
*"The casting pit. On the edge, laid straight, the other glove."* I take it, in the Bellfounder's Yard, and the pit lets me. End the `follow` after the notes, then:
```js
{ do: 'find', where: 'side', what: 'v_bell_pit', as: 'take', wakes: 'lost_wax:3', label: 'Look at the casting pit', lines: ['On the edge, laid straight, the other glove.'] }
```

### t_still (REJECT, 7)
*"A dead man, perfectly still. He is waiting until you have passed."* That is the best sign in the book and nothing comes of it. Three signs, and the still man is the third step:
```js
{ do: 'slay', where: 'side', foe: 'mill_stoneneck', name: 'The Man Who Stood Quite Still', size: 1.2, trait: 'hides', label: 'Ask him whether he always stands so still',
  rise: 'You looked away. I had been so good.', fall: 'There. Now I can do it properly.' },
{ do: 'find', where: 'side', what: 'v_markstone', as: 'break', label: 'Take a chip off the stone', lines: ['A line cut in it. The river stood here. It has not moved since.'],
  then: [['it', 'You put the chip in the bottle, and lay the bottle back.'], ['it', 'When you look again there is a wet patch, and no bottle.']] }
```
`hides` comes up under whoever stands still. In a quest about standing still that is a joke one feels in one's boots.

### t_heath (8, wants one word)
Going far out and coming in by the light is the point: keep the walk. But *"Is that in the channel?"* needs something in the channel: `wakes: 'moor_wolf:3'` on the standing stone, and `where: 'way'` for the woman, so that the last hundred metres are walked with teeth behind.

### t_barrel (REJECT, 7)
*"Empty it."* All day long somebody wants this barrel overboard, and I stand and read. The ship has a crew, and boarders:
```js
{ do: 'hold', where: 'gate', what: 't_barrel', sec: 45, of: ['ap_boarder'], label: 'Keep the barrel upright', lines: [
  ['it', 'It fills to the brim. Somebody in it takes his cap off.'],
  ['man_in_barrel', 'Mind the rim! It is a long way up, and a longer way down!'],
  ['man_in_barrel', 'Thank you. Nobody has ever stood up for me. I was a cook.'] ] },
{ do: 'meet', where: 'gate', who: 'man_in_barrel', label: 'Hear what he has come to say', lines: [
  'Tell him I had let go already. I was cold, and he looked tired.', 'And give him this. It is wet. I cannot help that.'] },
```
then the `give`. Fighting for a barrel of rain on an airship, before one knows why: that is a scene.

### t_penny (8, wants one thing)
She says at the end that she will throw it *a little more to the left*. Put it in my hand, as the last step:
```js
{ do: 'find', what: 'v_mill_pier', as: 'touch', label: 'Throw it for her. A little to the left',
  on: [['tamsin_kittow', 'I did not see who it was. I was counting. Throw it for me.']],
  lines: ['It falls for a long time. Far down somebody says: much obliged.'] }
```
End: *"What did you hear? ...No. Do not tell me. Brown ones are a penny."*

### t_supper (REJECT, 7)
*"Sit by me, and when she turns to the stove, eat mine."* I sit, and it is eaten. The turn is a turnip: she knows because the plate is *too* clean. So let it depend on me:
```js
{ do: 'choose', title: 'She has turned to the stove', lines: [['it', 'Pie, gravy, and three slices of turnip.']], opts: [
  { name: 'Eat all of it', line: 'A clean plate. She will like that.', usual: true, steps: [ { do: 'meet', who: 'marrin_teague', /* as it stands */ } ] },
  { name: 'Leave the turnips', line: 'Something tells you that he would have.', steps: [ { do: 'meet', who: 'marrin_teague', label: 'Say good night at the door', lines: [
      'He has left the turnips.', 'He always left the turnips. The dog had them.', ['it', 'She holds on to the door for a moment.'], 'Nineteen years I have not seen that plate. Whoever you are, thank you.'] } ],
    end: ['She put her hand on my sleeve. It is wet. She left it there.'], pay: { gold: 1, xp: 1.8 },
    book: 'Marrin Teague cooks turnips on Sundays again. They come back on the plate, and she does not throw them away.' } ] }
```
The better lie is the more truthful one. With this it is a nine.

### t_seventeen (REJECT, 7)
Stand, eavesdrop, hand in. *"The whole stair has signed it"* without me. Most of those concerned are at sea and have a sword in their hand. Between `listen` and `give`:
```js
{ do: 'take', at: ['dawnwake', 'wreckers_cove'], what: 'a wet signature', n: 8, rate: .7, label: 'Signatures of the drowned: {n} of {of}',
  on: [['wet_lady', 'The rest of us are on duty. You will have to ask them hard.']],
  then: [['it', 'One of them signed twice. He had both hands free by then.']] }
```

### t_seals (REJECT, 5)
Beside the fault above: *"Walk slowly. Do not meet their eyes"* in a square where nobody may touch me is no carry at all. The herring come out of dead pockets in Wreckers' Cove; so do seals. After the `take`:
```js
{ do: 'carry', at: 'wreckers_cove', where: 'gate', what: 't_barrel', name: 'The barrel for the seals', rule: 'whole', to: 'end', label: 'Take the barrel out to the seals', lines: {
  up: 'It smells. Everything in the cove has turned its head.', hurt: 'A herring has gone over the side. Somebody down there is chewing.',
  out: 'Forty seals on the last rock. They count, and look at the tax office.' } },
{ do: 'listen', at: 'ninth_bell', /* as it stands */ }
```

### t_told_apart (REJECT, 7)
A grave to look behind and a chair to sit on. Two men had each other's names done; one lies in the churchyard; **where is the other?** He is the only witness to the mistake and nobody goes to look. First:
```js
{ do: 'slay', at: 'wreckers_cove', where: 'far', foe: 'ap_boarder', name: 'Pilling, It Says on His Arm', size: 1.2, trait: 'hides', label: 'Find the one who was not washed up',
  rise: 'It says Pilling. I am TULLY! Nobody will read past the elbow!', fall: 'Tell Kate that I was held up.' },
{ do: 'find', at: 'ninth_bell', what: 't_gravestone', as: 'wash', /* as it stands */ }
```
Now I come to Ness Pilling with proof, and she waves it away. *"I washed him. He had a mole."*

### t_lifeboat (REJECT, 7)
Only the carry is wrong. The box stands by the sidesman, who is in the way of leaving:
```js
{ do: 'slay', where: 'way', /* The Sidesman, as he stands */ trait: 'choir', with: 'incense_deacon:3' },
{ do: 'carry', where: 'way', what: 't_offering_box', name: 'The collection', rule: 'whole', to: 'end', /* lines as they stand */ }
```
`choir` instead of `polite` (which stands in eight other places in the game): he heals for as long as the congregation goes on singing, and *"Nobody is to leave"*. Then *"A farthing falls. Somebody in the third row gets up and puts it back"* can be seen by somebody.

### t_stops (REJECT, 6)
Take out the `guardian` step. She walks through the storm on my arm, and the thing that goes round falls on the way. That needs two steps and no more:
```js
{ do: 'lead', where: 'gate', who: 'augusta_merivale', to: 'end', label: 'Walk with Miss Merivale, in a straight line', lines: {
  up: 'I should give you tea. But might we walk? In a straight line?', on: [ /* both as they stand */ ],
  fear: 'Do they always make such a fuss?', out: 'It has stopped. So that is what was going round.' } },
{ do: 'stay', where: 'end', who: 'augusta_merivale', sec: 14, label: 'Tell her of something that moves', lines: [
  'This is far enough. Tell me of something that moves.', ['hero', 'A mill wheel. The river is gone. It still turns.'], 'How very nice for it.',
  ['it', 'She looks at the rail for a while. Then she lets go of it.'] ] }
```

### t_smoke (REJECT, 7)
Take out the `guardian` step and give its lines to the carry. Nothing else. A lit lamp through a ship on which every light is an enemy, up to the man who puts them out, is, with n_candles, the best use of the rule `'lit'` in five books:
```js
{ do: 'carry', what: 'v_lantern', name: 'A small green lantern', rule: 'lit', to: 'end', lines: { up: /* as is */, hurt: /* as is */, out: 'All over the ship they are shutting their eyes.' },
  then: [['admiral_brask', 'So it was our own kitchen window.'], ['it', 'He takes out a pair of scissors, and trims the wick.']] }
```
A nine the moment it can be finished.

### t_butter, t_how_late, t_launch, t_ministry, t_nice_song, t_washing (8 each)
Nothing asked. t_washing: the cut (*"It does not fight. It sets the cabin down first"*) is the strongest single thing one does in this book; see that it takes three blows and not one, so that one can stop.

## 3. The three best

- **t_tonight**: three lamps out, then a man who can only be hurt in the light. The rule of the fight is the moral of the tale. Others can learn: choose the trait last, and let the story choose it.
- **t_one_bad**: a gap in a row of numbers. I have found the crime before anybody has told me that there is one. Others can learn: a count that does not come out.
- **t_washing**: the evidence is read on the way up, in the order in which it happened to him. Others can learn: signs that change my mind about whom I am going to cut.

## 4. The book as a whole

- **Too much**: standing with somebody while something rings (t_seventeen, t_how_late, t_supper, t_told_apart, t_barrel, t_ministry: `stay` six times), letters (6). **Too little**: anything that wakes (none), consequences: `t_kept_reeve`, `t_told_reeve`, `t_boat_went`, `t_boat_burnt`, `t_arm_held`, `t_arm_cut` are written and read by nobody. When the lifeboat has been burnt there must be an empty slip and nine people with their backs to the window. It is one line in `HALTS`.
- **Pay**: t_how_late gives 3 and 3 for forty seconds in a street, because it ends a chain. End of a chain or not: 2 and 2, and its ring is the prize.
- **Most alike in what one does**: **t_seventeen and t_how_late.** The same deaf man, the same rope, the same seventeen seconds. The second is the better one and lives on the first; so the first must be about something else (the signatures).
- **All talk and no blood**: **Ninth Bell Harbour.** Seven quests that never leave it and never strike a blow: t_penny, t_supper, t_seventeen, t_how_late, t_told_apart, t_nice_song, t_launch. This is a town into which the drowned walk twice an hour, and in seven quests not one of them is dangerous. The cures send two of the seven out to sea. If the town may have one fight in all the game, here is the place for it: one ninth bell at which somebody comes up the stair who is not there to shop.
