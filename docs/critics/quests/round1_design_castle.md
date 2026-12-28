# Round one, the quest designer: Velscour's Castle, and what comes after

Judged from the page and from the code that runs the steps (`src/quest/steps.js`, `traits.js`). **Nothing was played**: most of these places are not built yet. The question is always the same: *what do I do, and is it any fun?* The writing has other critics. Where I say "no blood", I mean a step in which nothing can hurt me.

A cure stands as it would stand in the data. What is not named stays as it is. "Where a walk is empty" means: `lead` or `carry` with `to: 'gate'` goes back over ground I have just cleared, so nobody comes, and the `fear` or `hurt` line is never heard. `QUESTS.md` 1 itself says that one walks back only if something is waiting there.

A cure that brings three lines or more names what goes out for them. `both` and `pose` are steps' fields the engine has only just learnt (they lie in `src/quest/steps.js`, not yet in `QUESTS.md` or in the examiner).

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| k_sit | 8 | APPROVE | Sitting still becomes frightening. The word cut in two does it. |
| k_eleventh | 7 | REJECT | Three touches in a ring, in a town, nothing at stake. |
| k_posy | 9 | APPROVE | I carry my own funeral flowers through a guardian. Superb. |
| k_kind | 7 | REJECT | A card there, a talk back. The choice costs me nothing. |
| k_down | 8 | APPROVE | Strokes turn into boats. The walk home is empty. |
| k_string | 7 | REJECT | Collect six ropes. The joke is better than the job. |
| k_shod | 6 | REJECT | Her great hour takes no steps, and she is absent. |
| k_miss | 8 | APPROVE | A turnip on my head. The trail tells the joke. |
| k_general | 7 | REJECT | Twelve for padding, then the bowing fight we know. |
| k_breath | 9 | APPROVE | I pump the handle for the army I shall fight. |
| k_plate | 8 | APPROVE | A pie through a battle, then washing-up read as evidence. |
| k_vacancy | 6 | REJECT | Read, read, listen. A library card with a good secret. |
| k_middle | 7 | REJECT | One body of three is told; two whole bodies come. |
| k_cold | 7 | REJECT | The humming jar is carried after the fight, no distance. |
| k_boots | 7 | REJECT | Look at boots, talk about boots. The best man is missing. |
| k_short | 8 | APPROVE | Dig up my own corpse, kill it, go to bed. |
| k_third | 6 | REJECT | Told to put a light out, I only chat. |
| k_page | 8 | APPROVE | A burning page, a real choice, a run for the edge. |
| k_plumb | 7 | REJECT | Fighting a fork is joy; the cork rolls no distance. |
| k_steward | 7 | REJECT | His case is argued in a hall, never seen. |
| k_supper | 9 | APPROVE | Menu, dragon's egg, then a watch while spoons are heard. |
| k_lamp | 7 | REJECT | I sit in the dark, and keep my hands clean. |

Nine in, thirteen back. Nearly all of the thirteen are one step short of an eight, not a rewrite.

## 2. The cures

### k_eleventh, 7
What one does: listen, touch the bell, touch the candle, touch the pot. Seven hundred suppers and I never met an onion. Give him his onions, and let them cost somebody else something. First step, before the other two (which then need `at: 'ashwardens'`):

```js
steps: [
  { do: 'take', what: 'an onion', n: 3, rate: .4, at: 'lower_ward', label: 'Onions for his soup: {n} of {of}', then: [['it', 'They carry one in the left pocket. It is for tears, at parade.']] },
]
```

### k_kind, 7
The strongest idea of the book after k_posy: she writes me down so that I will be killed gently. Then I answer a question and nothing happens to me. A choice has to be paid by whoever makes it. "Put the pencil down" sends me up once more, now without a card, and they try to find out how I like it. "Go on writing" costs no blood at all, and that is its horror. The `debt` rule is this very joke: each blow asks whether that one hurt.

```js
opts: [
  { name: 'Put the pencil down', usual: true, flag: 'brede_sews', line: 'They will have no card for you. They will have to find out.', say: ['Then I shall want more thread.'],
    steps: [{ do: 'slay', foe: 'shroud_warden', name: 'A Gentleman of the Door', title: 'No Longer Informed', size: 1.2, trait: 'debt', at: 'last_stair', where: 'gate', label: 'Go up once without a card', rise: 'We have nothing written about you. Does this hurt? And this?', fall: 'You might have said.' }] },
]
```

### k_down, 8, wants one thing
"That will be the generals" is a lovely line, and nobody will ever hear it: the way to the gate is empty. `to: 'end'` instead of `to: 'gate'`. She walks behind me through the rest of the pits and comes out where the daylight is. Nothing else changes.

### k_string, 7
Six pieces of rope from six corpses is the oldest errand there is. The offer says that they have rope at the gatehouse. Then let me cut it out of the thing it is holding up.

```js
steps: [
  { do: 'hold', what: 'p_portwinch', at: 'lower_ward', where: 'way', sec: 40, label: 'Cut nine feet out of the gate rope', lines: ['It is holding the gate up. They have noticed.', 'Another eighteen inches. The gate has begun to groan.', 'Nine feet. The gate comes down on whoever was under it.'] },
]
```
Then the shelf with the names, as it is. The laugh and the shiver are both still there, and I have done something.

### k_shod, 6
Read as a story this is the book's finest hour: the woman who sat for thirty winters gets up and walks with a stone in her boot. Played, it is this: the buckets lie at the gate, the gate is the goal, the step is over in the moment it begins, and Isel is not even there. The bucket is not the task. **She** is, at the other end of it.

```js
steps: [
  { do: 'carry', what: 'v_barr_bucket', name: 'two buckets of water', both: true, who: 'isel_dunn', at: 'lower_ward', where: 'gate', to: 'end', label: 'Fetch the water with Isel', lines: { up: { who: 'isel_dunn', say: 'Take that end. Walk as if you were carrying somebody who is asleep.' }, down: ['Put it down. Kill that. Then pick it up again.', 'That was the tea.', 'Thirty winters I sat down. I am not sitting down for you.'], out: 'I can hear my own feet. I had forgotten.' } },
]
```
`both` is the new rule: it takes two, I walk slower under it, and she sets her end down whenever somebody comes. It might have been written for her. Then Tib's minute, unchanged. A nine: the only escort in the game in which the person at my side is braver than I am.

### k_miss, 8, wants one thing
"It says nothing about axes" is said, and no axe comes. Make the first step a `hold` instead of a `stay`: I fight with a turnip on my head.

```js
steps: [
  { do: 'hold', who: 'cob_nebb', where: 'way', sec: 30, label: 'Stand there, with a turnip on your head', lines: ['Chin up. My wife used to do this for me. Once.', 'That was the wind. Mind the one with the axe.', 'Got him! No. He fell over the bucket.'], then: [['hero', 'Was that the wind as well?']] },
]
```

### k_short, 8, wants one thing
"Go to bed" is a `stay`, and I stand beside the bed for twenty-five seconds. The engine can lay me down now: `pose: 'lie'`.

### k_general, 7
`kill 12` is what one writes when one has no idea; and a grave lord who bows is fought again, stroke for stroke, in the book of Hell (e_visit). His title is "Nine Times Risen" and he stands up once. Drop the twelve. Let him go down and come up again: he cannot drop off.

```js
steps: [
  { do: 'slay', foe: 'grave_lord', name: 'General Ossian Vey', title: 'Nine Times Risen', size: 1.35, trait: 'hides', where: 'side', label: 'Put the general away', rise: 'Forgive me. I cannot seem to drop off.', fall: 'Might one lie down.' },
]
```
Then the grave dug lengthways, then one place to see whether he stays. That is a nine.

### k_breath, 9, one line more
Those who come while I keep the handle going should be those I keep breathing. The middle line of the hold: "Behind one visor it gets light. He does not care for the rhythm."

### k_vacancy, 6
Three shelves, a letter, a talk. The secret is a man whose death was a child's wish, and he is only mentioned. Put him on his ladder. `tether` is made for it: he cannot be hurt while the ladder stands.

```js
steps: [
  { do: 'find', what: 'v_ink_shelf', n: 2, as: 'read', where: 'way', label: 'Look through the stacks: {n} of {of}', lines: ['C, for children. It is the longest aisle.', 'L. A bill for a new ladder. A complaint about the ladder.'] },
  { do: 'slay', foe: 'bone_tallyman', name: 'Old Marl', title: 'Post Not Vacant', size: 1.2, trait: 'tether', where: 'way', label: 'Somebody is up the ladder at M', rise: 'Mind the third rung.', fall: 'Is the post filled?', then: [['it', 'Under M is one letter, in a child\'s hand, put in very straight.']] },
]
```
Then the letter and Ysenne, whose first line becomes: "You have met my father. He fell off a new ladder. I was four." Now "ought I to be sorry" has a face.

### k_middle, 7
The tale is three in one coat. The rule `twin` puts two complete creatures side by side, the second named "The Goat, and Two Others, again". The fight denies the joke. `shell` breaks three pieces off him: that is the goat, the hound and the man. One word:

```js
steps: [
  { do: 'slay', foe: 'graft_man', name: 'The Goat, and Two Others', title: 'Newly Attached', size: 1.5, trait: 'shell', where: 'far', label: 'Find out who is in the middle now', rise: 'We are very happy together.', fall: 'It was her idea.', then: [['hero', 'Which of you was steering?'], ['it', 'The goat looks at you.']] },
]
```

### k_cold, 7
I am given a voice in a jar that hums while I hold it, and I hold it only after everybody is dead, for as far as the gate, which is where it lies. Take the jar into the fight. Two steps instead of three:

```js
steps: [
  { do: 'carry', what: 'v_ink_jar', name: 'somebody\'s voice', rule: 'whole', where: 'side', to: 'end', label: 'Get the voice out of there, whole', lines: { up: 'It hums louder. It is not in tune.', hurt: 'A crack. A high note gets out, and the lamps blink.', out: 'It has gone through the same song four times. It knows one.' } },
]
```
Then Sister Halla, as written. Let it hum, off key, all through the fight with the Dragon, and people will talk about it.

### k_boots, 7
The one person with a story is the man who kept both boots, and he is dealt with in two lines. Let the talk with Nessa stand ("They were lovely boots."), and then let him come up the cliff. He is the only one here who can run.

```js
steps: [
  { do: 'slay', foe: 'casket_hand', name: 'The Man Who Kept Both', title: 'Well Shod', size: 1.15, trait: 'runs', where: 'far', label: 'Somebody has climbed up again', rise: 'Both of them on. You see? It can be done.', fall: 'Are they scuffed?' },
]
```

### k_third, 6
"Put that light out" is a promise. What I do is follow and chat. The turn of the tale is that I do the opposite of my errand, so let my hands do it, and let it be dangerous to light a lamp out there. After Hob's lines:

```js
steps: [
  { do: 'find', what: 'p_candle', n: 3, as: 'light', at: 'veilscar_march', where: 'far', wakes: 'night_wraith:2', label: 'Light the last windows for him: {n} of {of}', lines: ['It takes. Across the street something turns its head.', 'A cup on the sill, for show. Somebody has been drinking from it.', 'The last window. Up in the tower a brick falls out of the wall.'] },
]
```
Out: "What for?" The end then begins: "Well? Is it out?" and I say: "It is lit."

### k_plumb, 7
The hold against the fork is the funniest fight of the book. Before it I "roll" a cork as big as a cow over no distance at all, because it lies at the gate and is wanted at the gate. One field: `where: 'way'`. Then the cork has to come back half a street with things biting chips out of it. (The way back is empty unless the builder rouses two packs on it. He should: see the last chapter.) With that, 8.

### k_steward, 7
A black case, a talk, a choice. It is a good choice, and it is asked before I have seen him do anything. e_slips and m_button are made of the same three steps in the same order. Give him one trial night between the case and the hall:

```js
steps: [
  { do: 'hold', who: 'the_steward', at: 'veilscar_march', where: 'gate', sec: 45, label: 'His first night, on trial', lines: ['I shall do the lamps. You will hardly notice me.', 'There is something behind you, with teeth. I only mention it.', 'That is all of them lit. I have put out a clean cup.'] },
]
```
Out: "Well, then." Now Mag's sentence about the wall over her head hurts, because I like him.

### k_lamp, 7
The best farce in the book, and I am the audience. Two things: I must be one of the culprits, and the light must matter. In the listen, the last line becomes "She waits a little, and goes down. She has left the matches." Then:

```js
steps: [
  { do: 'find', what: 'v_lantern', as: 'light', where: 'far', label: 'There is nobody here to see you' },
  { do: 'hold', who: 'mag_fennick', at: 'veilscar_march', where: 'gate', sec: 35, label: 'Mag is still out there', lines: ['I was walking to that light. It went out. Then on. Then out.', 'I walked into something. It was warm, and it had brothers.', 'There, it is on again. Somebody up there has some sense.'] },
]
```
Out: "Whoever it was feeds the fire for a month." And "I did not see anybody" is now a lie, like hers. That is the quest.

## 3. The three best

- **k_supper**: three steps, three kinds of doing, each bigger than the last, and the fight at the end is *for* a sound one hears: spoons.
- **k_posy**: a carry in which the thing carried is about me. The fight in the middle is the walk to my own grave.
- **k_breath**: the mechanic is the meaning. One hand on the handle, in and out, and I know whom I am feeding.

## 4. The book as a whole

**Too much:** talk in towns. Eleven of twenty-two quests have no step in which I can be hurt, and four never leave the town. Touching three things in a ring, reading three things on a shelf. Walks back to the gate over my own dead.

**Too little:** named enemies: three in twenty-two quests, at the very end of the game, where every corridor should have one. `runs`, `debt`, `tether`, `shell` are not used here at all; the cures use them. Hardly a price on a choice: only k_page makes me run for what I chose.

**For the engine, one line that heals six quests:** let `lead` and `carry` to the gate rouse two packs on the way back. They are cheaper than a new step, and the `fear` lines, some of the best in the book, would at last be heard.

**The two most alike in what one does:** k_boots and k_third. Follow four or three signs, then somebody at the far end explains them. (k_steward has its twins outside, in e_slips and m_button.)

**All talk and no blood:** the Ashwardens' Vigil. k_sit, k_eleventh and k_kind are played there on a bench, k_shod beside it. In the shadow of the last stair not a drop falls. Tessariel's Keep runs it close, with k_steward and k_lamp.
