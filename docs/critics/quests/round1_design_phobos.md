# Round one, the quest designer: Phobos, and the roads into it

Judged from the page and from the code that runs the steps (`src/quest/steps.js`, `traits.js`). **Nothing was played**: most of these places are not built yet. My question is only this: *what do I do, and is it any fun?* A cure stands as it would stand in the data; what is not named stays as it is.

A cure that brings three lines or more names what goes out for them. `both` and `pose` are steps' fields the engine has only just learnt (they lie in `src/quest/steps.js`, not yet in `QUESTS.md` or in the examiner).

The best book of my five to **play**. The roads into the city are excellent, and so is the informer. The nearer one gets to the Quiet Watch, the more one is only told.

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| c_soup | 8 | APPROVE | I am sold for soup, and he comments on the fight. |
| c_lie | 8 | APPROVE | Open the wrong coffins, then escort a scolding old lady. |
| c_pin | 9 | APPROVE | A minute on a chain. The chain was the question. |
| c_snow | 9 | APPROVE | I play my own corpse as bait. Perfect in two steps. |
| c_moment | 8 | APPROVE | Strokes on a wall, a giant, a relief. |
| c_nine | 7 | REJECT | There is a revolution, and I read about it. |
| c_tables | 8 | APPROVE | Furniture as armour. Six tables, and still they stand still. |
| c_heel | 9 | APPROVE | Four men on one plank. Break the plank. Oh God. |
| c_salt | 8 | APPROVE | A loaf through a gaol, and the prisoner complains. |
| c_candle | 8 | APPROVE | Carry a light up a house. I climb without it. |
| c_late | 6 | REJECT | Forms, a card, three stamps. The clerk is the monster. |
| c_coat | 8 | APPROVE | I am sold again, and the buyer comes in person. |
| c_twice | 7 | REJECT | A fire that knows the streets, and it never comes. |
| c_nineteen | 7 | REJECT | I overhear a roll, then a guardian I owed anyway. |
| c_sack | 9 | APPROVE | One word, "mine", forty-one times. |
| c_fathoms | 8 | APPROVE | Work the locks in time, and a family finishes supper. |
| c_covers | 6 | REJECT | I sit before an empty plate and press a button. |
| c_eaten | 9 | APPROVE | A scaffold, a polite saw, a walk under thrown vegetables. |
| c_words | 7 | REJECT | A terrible secret on a slip of paper. No room to enter. |
| c_shutter | 7 | REJECT | Open a cell, talk, and walk an empty corridor. |
| c_pit | 6 | REJECT | Look, look, take back a blanket. |
| c_clock | 6 | REJECT | Overhear, open a clock, tell a lie, all at leisure. |
| c_green | 7 | REJECT | Two lovers, two riots, and nobody riots. |
| c_from | 7 | REJECT | Fourteen bodies, then a letter does all the work. |

Thirteen in, eleven back.

## 2. The cures

### c_lie, 8, wants one thing
Three lids, and under every one a joke; not one has teeth. `wakes: 'casket_hand:2'` on the find. And her walk back is over cleared ground, so nobody hears "Elbows in, young man." Let her walk `to: 'end'` and have the cart wait there.

### c_snow, 9, wants a field
"Lie down, please", and I stand there for sixteen seconds. The engine can lay me down now: `pose: 'lie'`. Then the joke is seen as well as told.

### c_moment, 8, and a trap for whoever builds the gate
Gamm **is** the guardian of that gate. In the third step he sits and talks. The ordinary end of a guardian is that he bursts, and then the quest talks to a stain. He must go to his knees, and stay. The same holds for the Bride in c_salt.

**And a second trap, for this one and for c_fathoms.** The Barbican is to be a siege and the Wharf a ship. There auto-play goes to a thing of the quests only when the place is over (`errand` of `src/live/siege.js` and `skyship.js`), and everything lies near the way in, whatever `where` says. So a hero who plays by himself follows Gamm's strokes *after* Gamm has fallen, and then the book asks for the guardian, who is dead: he has to take the whole Barbican twice. The same with the locks before the Sluice Mother. Put the `guardian` first in both, or teach the two errands about quests.

### c_nine, 7
Ten people have waited since the spring before last. I say "ten", they rise, and I read in the closing lines that it was a good evening. The one scene the player would give a leg for happens while the panel is shut. Inside the answer "Say: ten":

```js
opts: [
  { name: 'Say: ten', line: 'They will rise tonight. The serjeant will bring the lamp, and the cart.', flag: 'ten_rose', say: [['hero', 'Ten.'], ['tilda_cask', 'Nine. Look. I have counted every single... Oh.']],
    steps: [{ do: 'hold', what: 'h_lamp_post', at: 'barracks_ward', where: 'way', sec: 50, label: 'Put the big lamp out, and keep it out', lines: ['The lamp is out. Ten people breathe in at once.', 'Whoever comes to light it carries a light. That makes it easy.', 'Somebody says: ten. Somebody else says: be quiet.'] }] },
]
```
Out: "Do go and see what is keeping him." "Say nothing" may stay the usual one. It is the cowardly answer, and the game gives it for whoever is not looking. That is exactly right.

### c_tables, 8, wants one thing
Six table tops go up a road under arrows, and what I do is stand in one place, twice. Keep the hold and the counting; then, instead of the bare guardian:

```js
steps: [
  { do: 'lead', who: 'halen_sedge', at: 'castle_approach', where: 'way', to: 'end', label: 'Walk in front of the tables', lines: { up: 'Everybody lift. No, with the knees.', on: ['Heads in! That was the good table!'], fear: 'Measure him twice. Then cut him once.', out: 'There is the gate. Everybody has always pushed.' } },
]
```
The guardian stands on the way, and he falls to me with six tables at my back. That is what the last quest of the inn has earned.

### c_candle, 8, wants one thing
The candle goes out of my hand at the first door; then I "visit the floors", with nothing. Make the visit the lighting. Instead of the `follow`:

```js
steps: [
  { do: 'find', what: 'p_candle', n: 5, as: 'light', at: 'rookeries', where: 'end', label: 'Give each floor its turn: {n} of {of}', lines: ['First floor. Six needles in a row. She threads all of them.', 'Second floor. A book, open at the place. He reads one page.', 'Third floor. He combs his hair. There is nobody there to see it.', 'Fourth floor. They look at each other. That is all they do with it.', 'Fifth floor. A finger through the hole in a boot. They laugh.'] },
]
```
A window in the tall house gets light with each one: five windows, seen from anywhere in the street. That is the picture of the quest.

### c_late, 6
Wait at a counter, open a drawer, press three things. It is a good sketch and I am holding the hats. The dead who have not been stamped still pay for light, and that is a rule which lies unused: `lamp`, somebody who cannot be touched outside a light. First step:

```js
steps: [
  { do: 'slay', foe: 'dead_letter', name: 'One Who Was Never Stamped', title: 'Still Being Billed', size: 1.2, trait: 'lamp', at: 'mages_rise', where: 'way', label: 'Somebody is ahead of you in the queue', rise: 'I am not hiding in the dark. I have merely stopped paying.', fall: 'Would you tell them to stop the rain?' },
]
```
And the three stamps get a price for haste: `wrong: 'dead_letter:2'`. Two reminders come out of the drawer.

### c_twice, 7
A fire that reads street names is the best monster in Phobos. I am shown plates and ash. Let it come, and let it read. After the trail:

```js
steps: [
  { do: 'hold', what: 'h_signpost', where: 'way', sec: 45, label: 'It is reading. Keep hold of the plate', lines: ['A voice in the smoke, quite calm. It reads: Goose.', 'It has come to Key Street. It only goes by the plate.'] },
]
```
Then Arla. Now I know what "her house burns next time" means, and the answer takes me longer.

### c_nineteen, 7
"We could send somebody." Good: they send somebody. Between the listening and the guardian, at her cart:

```js
steps: [
  { do: 'hold', who: 'mother_ennet', where: 'gate', sec: 45, label: 'They have sent somebody for her', lines: ['Who are these? I have not ordered anybody.', 'They have brought a box. It is far too short. Take it back.', 'Leave the lid. I shall want it. Not today.'] },
]
```

### c_covers, 6
A clean plate, a second clean plate, a question. The horror of the empty table is there, but the table is not **set** against anything. Dukes' Row has gilded guards: they are not on the list. Instead of the sitting:

```js
steps: [
  { do: 'hold', who: 'edwin_harl', where: 'way', sec: 50, label: 'Dine. Others have not been invited', lines: ['The soup. Kindly do not bleed on the cloth.', 'The fish. These gentlemen are not on my list. Throw them out.', 'Forgive my hand. It is so long since anybody sat down.'] },
]
```
He goes on serving while I fight round the table. Nobody forgets that dinner.

### c_words, 7
"Not us. Next door." is the most dreadful line in the book, and I read it off a slip. There is a next door. Send me in. Instead of standing with her husband:

```js
steps: [
  { do: 'follow', at: 'quiet_watch', label: 'Go next door: {n} of {of}', signs: [['t_arch_door', 'The lock was broken from outside. That was eleven years ago.'], ['v_barr_mess', 'Two plates. One of them has been turned over, and left.'], ['t_wall_niche', 'On the wall to the Leeks, at ear height, the print of a glass.']] },
]
```
They heard him say it. After that the choice is one. (Two grown people lived there. No small bed, please.)

### c_shutter, 7
He is in there for talking, he is loud, and nobody comes. Between the talk and the lead:

```js
steps: [
  { do: 'slay', foe: 'turnkey', name: 'The Tall Cough', title: 'With a Bad Tooth', size: 1.2, trait: 'runs', at: 'undercroft', where: 'far', label: 'He has been heard', rise: 'Who said that you could talk?', fall: 'It was the left one.' },
]
```
And the lead `to: 'end'`. Its `fear` line then becomes: "I know that one too! He cries on Sundays!" Out: the line about Marra and the spoon.

### c_pit, 6
A lock that has been picked, two drawings, a blanket. The best thing in it hangs on the wall: *two big hands drag him away*. In the Undercroft those hands exist: they are the guardian. Leave the fourth sign out of the trail, and then:

```js
steps: [
  { do: 'guardian', at: 'undercroft', label: 'Go after the two big hands', then: [['it', 'In the fist is a gaoler\'s cap. There is nobody under it.'], ['it', 'On the step behind it a blanket, folded, and half a loaf. In case.']] },
]
```
A drawing on a wall that turns out to be the guardian: simple as a picture book, and it always works.

### c_clock, 6
Three hundred and six people have gone over that wall because one man takes nine strokes a night. I look into a clock. Give me the nine minutes. After the shirt is found:

```js
steps: [
  { do: 'hold', what: 'p_grandclock', at: 'city_wall', where: 'way', sec: 45, label: 'Nine minutes. Keep the clock quiet', lines: ['The shirt has slipped. It has begun to tick.', 'They are on the ladder. Old women, mostly.', 'The last one says thank you. She has a handbag.'] },
]
```
Out: "I have told the others that I must have misheard." "It is an old clock" is then a lie I have bled for. This is a nine.

### c_green, 7
"The blues have thrown me out." "Both sides throw things." So where are they? After the vats, while it takes:

```js
steps: [
  { do: 'hold', what: 'v_bell_vat', at: 'tanners_steps', where: 'way', sec: 40, label: 'Keep both colours off till it takes', lines: ['The blues have come for him, and the yellows for her.', 'Nobody is to bleed in the yellow. It goes orange.', 'It has taken. They have held hands the whole time.'] },
]
```

### c_from, 7
Fourteen dead men for a sheet of paper. What did eleven people vote for? Let it stand up in the Arch and be carried.

```js
steps: [
  { do: 'slay', foe: 'red_cardinal', name: 'The Motion', title: 'Carried by Eleven', size: 1.4, trait: 'choir', with: 'candle_lich:3', at: 'kings_mile', where: 'way', label: 'Fetch the minutes out of the Arch', rise: 'All in favour?', fall: 'Any against?' },
]
```
It heals while its people say aye. And its last word is the question he never answered. Then the paper, then Iven.

## 3. The three best

- **c_eaten**: one stands in a crowd, stops a saw that says please, and walks a small man home through flying turnips. A thread of three quests, in every one of which I *do* something for him.
- **c_snow**: two steps. I lie down; the fight comes to me. The bait is the player, and the rule of the enemy is the reason why I was lying there.
- **c_heel**: `tether` is no gimmick here: the thing he is tied to is the plot. The rule *is* the reveal. This is how all traits should be used.
- (c_pin and c_sack stand hardly lower: one button each, and each means something else when one lets go.)

## 4. The book as a whole

**Too much:** listening behind a pillar (five times), and paper that explains. The revolution, the fire, the riot, the escape over the wall, the arrest next door: all five of the big scenes of an occupied city are reported to me afterwards.

**Too little:** the city against me. Phobos has a curfew, a rent office, a listening wall and a fire with a list. In the quests of the Quiet Watch I could take off my boots.

**The two most alike in what one does:** c_shutter and c_pit: open a door in the Undercroft, find that whoever was inside is somebody else's best friend, bring the news up to the same room.

**All talk and no blood:** The Quiet Watch. Six quests, and the only blood is `kill 14`, which means nothing.
