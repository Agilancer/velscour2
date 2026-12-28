# Round 1, the quest designer: the long line

Judged from [`quests/long.md`](../../quests/long.md) and from the code that plays it (`src/quest/steps.js`). One question first, always: *what do I do, and is it any fun?* The words are judged elsewhere. They are the best thing here, and that is the trouble: **the book is read, not played.** 25 quests, 67 steps: 15 letters, 13 finds, 10 visits, 5 long sittings; 3 duels, 2 holds, 1 named foe, 1 ring of lamps. **Eleven of the 25 contain nothing but walking and reading**, among them the turn of the whole story, and three more have no fight but the guardian one would have killed anyway.

13 approved, 12 rejected. Steps marked **(new)** are explained at the end of [`round1_design_forest.md`](round1_design_forest.md); beside most of them stands what can be done with the kinds there are.

## 1. The table

| id | score | | why, in ten words |
|---|---|---|---|
| `l_face` | 7 | REJECT | First quest of the game: three errands between three doors |
| `l_buckles` | 8 | APPROVE | One step, but the buckle opens. It wants a fight |
| `l_weigh` | 6 | REJECT | Pick up three papers in a field. Any game, 1998 |
| `l_rain` | 9 | APPROVE | A duel one may lose, and the story goes on |
| `l_stump` | 7 | REJECT | Hand over, read out, nail up. The wood does nothing |
| `l_name` | 7 | REJECT | A questionnaire in town. Best joke of the act, unplayed |
| `l_handles` | 7 | REJECT | "You have two hands", and both of them stay free |
| `l_last` | 7 | REJECT | Four lids, a letter, a talk. The farce happens without me |
| `l_sure` | 8 | APPROVE | The choice has teeth. The paper before it is a grind |
| `l_rail` | 7 | REJECT | Best set piece in the game; the quest adds a letter |
| `l_hear` | 7 | REJECT | I report that they look up. I never look up |
| `l_coat` | 8 | APPROVE | Thread off the well-dressed dead is good; then 46 idle seconds |
| `l_wire` | 9 | APPROVE | Guard, cut, carry, bury. Every deed means the story |
| `l_hour` | 8 | APPROVE | Fifty seconds seated, then the same duel a second time |
| `l_through` | 8 | APPROVE | A foe told to lose. Superb idea, he fights like anybody |
| `l_evening` | 9 | APPROVE | Twelve lamps, two hands. My thumbs understand it before I do |
| `l_hands` | 8 | APPROVE | The greatest reveal is four sheets of paper in a row |
| `l_tuesday` | 8 | APPROVE | Hurts. Yet the buckle is never in my own hand |
| `l_box` | 7 | REJECT | Read, touch, read. There is an empty hook, and I leave |
| `l_rota` | 7 | REJECT | The turn of the whole story is told in three talks |
| `l_stair` | 8 | APPROVE | Laying down the sword is an option. Drawing it costs nothing |
| `l_end` | 7 | REJECT | One step: kill the last guardian. A hundred names do nothing |
| `l_supper` | 8 | APPROVE | Right to be quiet. Let me carry the chair |
| `l_watch` | 6 | REJECT | "It is very still", in the middle of nine monsters |
| `l_ink` | 8 | APPROVE | One look, one word. Leave it alone |

## 2. The cures

### `l_face` 7 REJECT

**What is wrong.** The very first promise of the game is: ask the watchman, look at the board beside the watchman, fetch bread. Nothing can go wrong, nothing is decided, and the hero's hand touches nothing that matters. The deed of this quest is a pin in a map, and Vane does it for me, offstage.

**The cure.** Two errands instead of three, and the last thing is mine. The watchman and his board become one step; the red pin is seen, not explained.

```js
steps: [
  { do: 'find', what: 'h_notice_board', where: 'gate', as: 'read', label: 'See what the gate has you down as',
    lines: ["Souls: sixty. Somebody has crossed that out, and put fifty-nine."],
    then: [['folk_gorm', "I have you down as one. In. That is what I write: one, in."]] },
  { do: 'meet', who: 'folk_bess', label: 'Take the captain his bread', lines: [ /* as it stands */ ] },
  { do: 'find', what: 'p_table', where: 'side', as: 'lay', label: 'Put your pin in his map',
    on: ["White ones are the living. Put yours in yourself. It is more polite."],
    lines: ["There is a hole there already. The pin goes in by itself."],
    then: [['hero', "Somebody was here before me."], "Moths."] } ]
```

"Moths" is the joke, the hole is the mystery, and the gift (the red pin he pulled out) explains it to whoever thinks. The map has to be there from then on, with a pin for everybody whose name is on the cloth: that is the player's trophy cabinet, and it stands in the first room.

**And give me the pencil.** *"No name. Then I shall put: one."* No: I draw it, one stroke with a finger on the cloth, and the game keeps it. What for, chapter eleven says: see `l_hands`, and *Your own hand* in the last file. It is the best thing I have to offer.

### `l_buckles` 8 APPROVE, wants one thing

Four things to touch in a place one has just cleared. The last buckle is the whole quest, and it is number four of four. **Put somebody between three and four**: whoever tidied up.

```js
{ do: 'find', what: 'l_gaolers_key', where: 'far', n: 3, as: 'take', label: 'Buckles from the altar: {n} of {of}', lines: [ /* the first three */ ] },
{ do: 'slay', foe: 'wax_priest', name: 'The Verger', title: 'Tidied up afterwards', with: 'bell_acolyte:2', size: 1.2,
  label: 'Somebody is wearing the fourth', rise: "You were to stay where you were put.", fall: "You lay so still. We were very pleased with you." },
{ do: 'find', what: 'l_gaolers_key', n: 1, where: 'far', as: 'open', label: 'Open the last one with two fingers',
  lines: ["One pulls with two fingers, and it opens."], then: [['hero', "I had two fingers."]] }
```

`"You lay so still"` is a turn of phrase to whoever does not know yet, and a knife to whoever plays it again. That is a 9.

### `l_weigh` 6 REJECT

**What is wrong.** Three papers on a field, a ring over each of them, auto-play picks them up in twenty seconds. It is also step for step the quest before it (one `find`, then home). The person is wonderful, the deed is litter.

**The cure.** The crows of Crowfield have lined their coats with her post. One cuts it out of them, and the third is not worn: it is a nest.

```js
offer: [ ..., "They will be in the fields. The crows line their coats with my post." ],
steps: [
  { do: 'take', what: 'a letter', n: 2, of: ['crow_coat', 'hired_man'], rate: .6, label: 'Letters out of warm coats: {n} of {of}',
    then: [['it', "To the Lord at the Top. The stamp is upside down, and the spelling."]] },
  { do: 'find', what: 'l_scroll', where: 'far', as: 'take', label: 'The third one is in the scarecrow', wakes: 'crow_coat:3',
    lines: ["To the Lord at the Top, from Herrington Hollow. It is open, and empty."],
    then: [['hero', "Somebody at home wrote to somebody."]] } ]
```

**Better, a day's work:** `find` gets `as: 'blow'`: paper that is lifted by the wind when one is within two metres, six metres on, three times, always down the wind and never through a wall. One learns to come from the lee side; auto-play runs after it like everybody. It would be the only quest in the genre in which the loot runs away, and it is about a carrier who says *"Paper goes where people have been."*

### `l_stump` 7 REJECT

**What is wrong.** Three gestures at one fire. `wakes` lets three things stand up *after* it is all over. And Hob, the funniest coward in the book, has nothing to be a coward about.

**The cure.** The wood reads slowly, and one has to hold the paper. `find` becomes:

```js
{ do: 'hold', what: 't_root_mass', where: 'side', sec: 35, label: 'Hold it up while the wood reads',
  lines: ["You nail it up. Every leaf on this side turns round.",
          ['hob_marrable', "I am a stump. Go round me. Ask anybody."],
          "The bark closes over it. It has kept that, too."] }
```

Hob stands in the ring all the time with his arms out, being a stump, and nothing touches him. The pride goal is there already ("and nobody lays a hand on it").

### `l_name` 7 REJECT

**What is wrong.** Walk to A, walk to B, stand near C, walk to D. A whole town that will not say one word is the best comic idea of the first act, and it is told by people who stand still and wait to be asked.

**The cure.** They see it coming, and leave. One new word for `meet`: **`shy: true` (new)**: when the hero is six steps away the person remembers something in the oven and walks off, not fast, by the shortest way to their own door; one has to cut them off. Tobin is eighty and takes the long way round the pump. Auto-play heads for the door, not the back. Then the end, which today is only in the text of the gift, becomes the choice it always was:

```js
steps: [
  { do: 'find', /* the register, as it stands */ },
  { do: 'meet', who: 'folk_tobin', shy: true, label: 'Catch Old Tobin, who has seen you', lines: [ /* as it stands */ ] },
  { do: 'listen', /* Gorm and Brina, as it stands */ },
  { do: 'choose', title: 'He is six, and has promised', lines: [['folk_pip', "I know it! I promised. I can say what it rhymes with."]],
    opts: [
      { name: 'Let him keep it', line: "He has gone red up to the ears.", usual: true,
        say: [['folk_pip', "You did not ask. You can have half."]] },
      { name: 'Ask a third time', line: "It would take one word.",
        say: [['folk_pip', "It is. It."], ['it', "He puts the whole bun in his mouth, so that nothing can come out."]],
        pay: { gold: 1, xp: 2, thing: { name: 'Crumbs, from Pip', slot: 'amulet', text: "All that was left. He did not say it. Nobody could have, with that in it." } } } ] } ]
```

Now one has been tempted, in the first act, to break a small boy's word. Nothing in the story needs explaining after that.

### `l_handles` 7 REJECT

**What is wrong.** *"You. You have two hands. Take the other end."* and the step is `lead`: he trots along behind, my hands are free, I fight as always. The most physical quest in the book is not felt. And the second choice, "loosen his fingers", is a card one taps once.

**The cure, today:** `carry` instead of `lead`, with the stretcher between the two (`rule: 'whole'`, and the cracks have to count: see the last file).

**The cure, right: `carry` with `both: true` (new).** While I carry I walk at two thirds and do not strike. When a pack comes near, one tap (auto-play does it at eight metres) sets my end down, and I fight; when it is over I take it up again. Every setting down is counted, and he says so.

```js
{ do: 'carry', what: 'stretcher', name: 'the other end', both: true, who: 'emmet_sallow', to: 'end', label: 'Carry the other end. Put down: {n} times',
  lines: { up: ["Left foot first. He likes to be told."],
           on: ["I wrote to the bishop, to the college, and to a king.", "Nobody answered. Then somebody gave me an address."],
           down: ["Do not put it down. Not here.", "You have put it down. He noticed.", "Well. It is down. Everybody rests."],
           out: ["There. You may let go. I cannot, but you may."] }, hard: 'with no more than two rests' }
```

And his fingers: five taps, one for each, *"They do not open by themselves"*, with half a second between; auto-play does them at its own pace. Five taps on glass will be remembered longer than the letter.

### `l_last` 7 REJECT

**What is wrong.** Ten kings who cannot go first are standing round a grave, bowing, and I am sent to put paper on lids and then listen from behind a pillar. The farce has an empty part in it, and it is mine.

**The cure.** The third step stays, and then somebody turns to me.

```js
{ do: 'choose', title: 'They are both looking at you',
  lines: ["They bow. They have bowed so often that the floor has four hollows.", ['king_ones', "You, perhaps. After you."]],
  opts: [
    { name: 'Push the nearest one in', line: "It only needs somebody who goes first.", usual: true,
      say: [['it', "He goes in crown first. It is not a deep grave."], ['king_ones', "How dare you. How. Oh. It is quite comfortable."],
            ['king_twos', "Nine of us, then. After you."]],
      book: 'Nine kings stand round one grave in the evenings. The tenth can be heard snoring.' },
    { name: 'Bow back', line: "One has been brought up.",
      say: [['hero', "After you."], ['it', "You bow. They bow. When the lamp goes out you are still at it."],
            ['king_twos', "At last. Somebody with manners."]] } ] }
```

It needs a fight as well, for these are the dead of the desert: let the four lids be two (`n: 2`), each with `wakes: '<whoever lives there>:2'`, who bow before they strike. With **`spare` (new)** it becomes the best hold in the book: the kings come up in rows and do *not* attack; they point into the grave. Whoever strikes one has a fight. Whoever keeps their hands still is offered the grave eleven times, with growing impatience.

### `l_sure` 8 APPROVE, wants one thing

The choice is the best in the first half. The way to it is `take` three dry sheets off the drowned: a grind, and the same step as in `l_coat` four quests on. **One** dry sheet in a wet town is a better idea than three:

```js
{ do: 'carry', at: ['wreckers_cove', 'dawnwake', 'gullwrack_light'], what: 'l_scroll', name: 'the dry sheet', rule: 'whole', to: 'end', where: 'gate',
  label: 'Keep one sheet dry',
  lines: { up: ["One sheet, in a tin. It is the driest thing for miles."], hurt: ["One corner is wet."], out: ["It is damp. One can write round it."] } }
```

And the sheet she writes on should be as wet as I let it get: with two wet corners her line reads *"Take the others back. Leave me m"*, and the sea has to guess.

### `l_rail` 7 REJECT

**What is wrong.** The train is the best thing in this game, and this quest is: do the train. Then a frame on a wall, then a talk. What was asked for, one warm bag among twelve, is told in three lines while I stand on a dead guardian. And I have stopped every prayer in the country for one night and am not asked what I want to do with them.

**The cure.** Feel for the warm one on the way, and then decide.

```js
steps: [
  { do: 'find', at: 'iron_express', what: 'h_sacks', n: 3, where: 'way', as: 'touch', label: 'Feel the mail bags: {n} of {of}',
    lines: ["Cold. It smells of glue.", "Cold. Something in it is ticking. A clock, for a nephew.", "Warm. As a loaf is. As a bed is."] },
  { do: 'guardian', at: 'iron_express', label: 'Stop the Express' },
  { do: 'letter', at: 'iron_express', /* the frame in the cab, as it stands */ },
  { do: 'choose', at: 'iron_express', title: 'The twelfth bag is still warm', lines: ["It is prayers. Somebody has only just said them."],
    opts: [
      { name: 'Hang it back on its hook', line: "They were meant for somebody.", usual: true,
        say: ["It leans towards the front of the train."] },
      { name: 'Shake it out of the door', line: "Then he does not get them. Nor does anybody.", flag: 'let_fly',
        say: ["They go out over the gorge like starlings. One is about a cow."],
        end: [['wenna_tolliver', "You let them fly. I have no column for that."]],
        after: ["There was a village that got rain. Nobody had signed for it."] } ] },
  { do: 'meet', /* tell the Carrier, as it stands */ } ]
```

By now the player knows what happens to those who are answered. It is the first choice in the long line that is about the whole world, it costs one tap, and nobody will agree about it afterwards.

### `l_hear` 7 REJECT

**What is wrong.** Find the frame, read the frame: one thing done twice. Then three signs in the snow, and I come back and *report* that they look up. The feeling of this quest is a sky, and the camera points at the floor.

**The cure.** Letter first, straight from the frame; the three signs; and then one lies down.

```js
{ do: 'stay', at: ['frozen_ossuary', 'white_waste'], where: 'end', who: 'it', sec: 14, pose: 'lie', label: 'Lie down beside them',
  lines: ["It is very cold. There are a great many stars.", "One of them moves over, to make room.", ['hero', "I can hear it too."]] }
```

`pose: 'lie'` **(new, small)**: the hero lies on their back, the camera sinks behind their head and tilts up for the only time in the game, foes let be, one bell from far off. A tap gets up. `h_funeral` needs it as badly.

### `l_coat` 8 APPROVE, wants one thing

Forty-six seconds of standing is too long for hands that do nothing, in the scene everybody must hear. She is fitting a coat: **let her use me.** She says *"Arms up"*, one taps, the arms go up. She says *"Arms down"*. Whoever does not is pricked: a drop of blood, one point of life, and *"That was you. That was not the coat."* Auto-play lifts its arms by itself. Three taps in 46 seconds, and nobody looks away.

### `l_hour` 8 APPROVE, wants two things

Fifty seconds seated, then the duel from the Vale again. (1) Cut the sitting to 35 seconds: the line about the walk round the room can go. (2) **The second duel needs its own rule: she goes for the leg.** Every blow of hers that lands takes a tenth of the hero's stride for the rest of the fight; at three one limps. Whoever loses limps out of the place and until the next town, on their own model, and `"Go home on it"` is no figure of speech. Three duels, three rules: the first is her at half strength, the second the leg, the third she fights with her eyes on the cloth.

### `l_through` 8 APPROVE, wants one thing

The officer has been told to lose, has had his sword blunted *"with great care"*, and then fights with `polite`: a bow, and a blow worth two and a half. That is the opposite of the joke. **Trait `loses` (new):** he bows; his blows stop a hand short of you; when you strike the air he falls over; he gets up and asks you, quietly, to make it look good; when you do not hit him for five seconds he hits himself. Rise as it stands; in the middle: `"Harder. They are watching from the wall."` He should be the first champion anybody ever felt sorry for.

### `l_evening` 9 APPROVE, one fault

The last line is always *"You have had five at once. You have never had six."* The code lets nobody have six, but whoever had three is told five. Put the true number in: `"You have had {best} at once. It wants twelve."`

### `l_hands` 8 APPROVE, wants one thing

It holds because of what is written. But the answer to the first question of the game is *guardian, letter, talk, letter*. One should have to open the drawer.

```js
{ do: 'find', what: 'v_ink_desk', n: 4, where: 'end', as: 'open', label: 'The drawers: {n} of {of}',
  lines: ["Sundays. Full. One smells the candles.", "Mondays. Full. Most of it is about Tuesday.",
          "Thursdays. This one has never been opened.", "Tuesdays. It opens before you have pulled."] }
```

Between the guardian and the letter. The third line pays into the longest joke of the game with one that nobody will notice until the end.

And on the paper itself, in the third hand, under *Let it be me*: **the stroke the player drew in the first quest of the game**, exactly as they drew it. Then the hero says *"It is mine"*, and for once it is not a line.

### `l_tuesday` 8 APPROVE, wants one thing

*"They open from the inside"* is the hinge of the whole story, and I am told it for the third time, seated. He is a smith, the irons hang behind the forge (the first chapter says on which nail). **Put them on.** After the anvil, instead of the empty house (whose lines go to the boy on its step):

```js
{ do: 'find', what: 'l_gaolers_key', where: 'side', as: 'close', label: 'Put one on, and see',
  lines: ["It shuts with a small, well-made click."],
  then: [['it', "Two fingers. It opens. It always would have."], ['hero', "They are good buckles."],
         ['it', "He has to see to something in the fire."]] }
```

The title of the second quest, said by the hero, with the thing in the hero's hand. If one place in this game is worth a made animation, it is this wrist.

### `l_box` 7 REJECT

**What is wrong.** Letter, touch, letter. It is the best room in the book, and one can only read in it. The end says: *"By the door is a hook. There is nothing on it."* Then it lets me go away in a coat into which an old woman has sewn a loop, *"so that it can be left on a hook"*. That loop was loaded eleven quests ago and nobody fires it.

**The cure.** A last step:

```js
{ do: 'choose', title: 'There is a hook by the door', lines: ["There is nothing on it. There is a loop in your collar."],
  opts: [
    { name: 'Hang up your coat', line: "It was made for a hook.", flag: 'coat_left', pawn: 'chest',
      say: ["It looks as if somebody lived here."], end: ["You go on without it. It is colder than one would think."] },
    { name: 'Leave the hook empty', line: "It is waiting for another one.", usual: true,
      say: ["You straighten the bed. There was nothing wrong with it."] } ] }
```

`pawn` **(new)**: whatever one wears on the chest stays there until the next guardian is dead. Under the armour one is seen without it: that is a price one feels in every blow. And in the last fight he says one line that only these players hear: `"Somebody has hung up a coat. In my room."`

### `l_rota` 7 REJECT

**What is wrong.** *"That is not a prison. That is a duty roster."* is the turn of the whole story, and what I do is: ask a man, sit 32 seconds, ask another man. Worse: four quests ago the player learnt with both thumbs that twelve lamps cannot be kept by one. The answer to that lesson has to be given to the same thumbs.

**The cure.** The same ring, at home, in the square, at night.

```js
steps: [
  { do: 'stay', who: 'npc_captain', sec: 26, /* the tablecloth and the crumbs, as it stands */ },
  { do: 'rota', lamps: 12, sec: 45, held: true, where: 'way', label: 'Keep all twelve lamps alight: {lit} of 12',
    lines: { up: ["Show me. I do not understand a thing until I have run round it."],
             out: ["Twelve. You are standing in the middle, and your hands are empty."] } } ]
```

`held: true` **(new)**: for ten seconds it goes as it went in heaven: five, never six. Then a door opens. The smith walks up to the lamp that is just going out, puts his hand round it, and it stays: `"Nights. With Gertrude."` Then Bess. Then Nan Bramble, who keeps one hand on the stone. Then whoever is on *this* player's cloth, one every three seconds, each with the hour they once gave, and I run less, and less. The last lamp is dark; the King stands in front of it: `"Is there a chair? No. Of course not. One will stand."` Twelve. Nothing left to do. If that is built, nobody will ask what this game was about.

### `l_stair` 8 APPROVE, wants one thing

Both ways lead to the same flag, the same gift, the same line in the book. Drawing on somebody who has said please three times has to cost. If she is beaten: `after: ["Go on up. Half an hour is what I can do. It is the wrist."]`, on the cloth *"Half an hour. The other hand."*, and in the last fight her chain slips once. If one loses it stands as it is, and is lovely.

### `l_end` 7 REJECT

**What is wrong.** `guardian`, at the throne. One step. The brief to the builders may do wonders with the fight, but **the quest** promises *"The others are on the chains"* and then asks nothing of me but to win, as I have won ninety times. The names I have gathered for a hundred quests are not in it.

**The cure.** Three steps: alone, together, quiet.

```js
steps: [
  { do: 'hold', at: 'throne_above', what: 'throne_chain', where: 'way', sec: 40, label: 'Hold the first chain until somebody comes',
    lines: ["It is as thick as your leg, and it pulls downwards.",
            ['npc_upgrade', "Give it here! A paladin does not wait his turn!"],
            "He has it. Behind him the stair is full of people."] },
  { do: 'guardian', at: 'throne_above', names: true, label: 'Get Lord Velscour out of the chair' },
  { do: 'find', at: 'throne_above', what: 'throne_pegs', where: 'end', as: 'lay', label: 'Hold his coat for him',
    lines: ["He finds the one sleeve. It takes him a while to remember the other."] } ]
```

`names: true` **(new)**: the lord draws on twelve chains. Every ten names on this player's cloth take one of them from him, in the middle of the fight, with the hour called out over their head; with sixty names he is a hard fight, with a hundred and twenty he stands there with nothing left but good manners. With ten names he can still be beaten, and one knows whom one did not ask. That is the pay for every small quest in the game, and it is worth more than any amulet.

### `l_supper` 8 APPROVE, wants one thing

*"You are the last through the door with your chair"*, but there is no chair. Step one: `{ do: 'find', what: 'h_bench', where: 'side', as: 'take', label: 'Bring a chair', lines: ["It is Tobin's. He says that he stands better."] }`, and the hero carries it, in both arms, through the town where every other door is open and nobody is at home. Then the house. Nothing needs to be said on that walk.

### `l_watch` 6 REJECT

**What is wrong.** `hold` sends two to four monsters every six and a half seconds, always. So the line *"It is very still"* stands over a brawl, and the knock, the one supernatural thing in this game that is not a monster, is a sentence in the middle of it.

**The cure.** Nobody comes. That is the quest. `stay` with **`knock` (new)**:

```js
{ do: 'stay', what: 'v_lantern', where: 'side', sec: 40, knock: 2, label: 'Stand the empty hour',
  lines: ["It is very still."], then: [['it', "It does not knock again. It had only wanted to know."]] }
```

The light shrinks to one lamp. No music. Somewhere between second 14 and second 28: two dull blows, seen in the dust on the floor and **felt in the hand that holds the phone**. One lays a thumb on the glass and answers: two. `"Yes. Somebody is in."` Whoever does nothing has it done for them after four seconds; whoever walks about hears it wait. It costs nothing to build and it is the one minute of this game people will tell somebody about.

### `l_ink` 8 APPROVE

Nothing. Do not add a step, a sound or a gift.

## 3. The three best

- **`l_wire`**: everything done here (stand in front of him, take the feet, find that he weighs nothing) *is* the story. No line explains it. Write the deed first and the lines after, as here.
- **`l_evening`**: a lesson taught by failing at something for forty seconds. No other quest in the four books trusts the hands to understand before the head does.
- **`l_rain`**: the first duel can be lost, and losing is as well written as winning. Losing should hurry a story on, not stop it.

## 4. The book as a whole

**Too much:** letters. Fifteen in 25 quests; from chapter seven on the hero reads more than they strike. V. in red under a letter is a wonderful trick four times. Let every third one be *heard* (Ingrith knows hers by heart), *seen* (the ten seals on ten shut lids), or *found on somebody who is using it* (as a bandage, as a wedge under a table). **Too much** sitting: 46, 50, 34, 32 and 40 seconds.

**Too little:** deeds that happen once. A main story needs in every chapter one thing the hands do there and never again. This one has three (the lamps, the wire, the duel lost). With the cures above it has the pin, the verger's buckle, the wood that reads, the stretcher, the grave, the bag of prayers, the sky, the arms, the leg, the man told to lose, the lamps twice, the drawer, the wrist, the hook, the chain, the chair and the knock: one for each chapter and some over.

**The names on the cloth are the best meta-game anybody in this genre has thought of, and they do nothing.** They have to be in `l_rota` and `l_end`, or the player will feel cheated by a story about asking for help.

**The two most alike:** `l_buckles` and `l_weigh`. One `find` each, the second and the third quest of the game, both home to a giver who will not say. In the second half `l_rail` and `l_hands`: guardian, letter, tell Wenna.
