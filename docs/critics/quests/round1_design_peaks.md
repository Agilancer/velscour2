# Round 1, the quest designer: Bellmourn and the Frozen Peaks

36 quests: **16 approved, 20 rejected.** I judge what one *does*. The writing is mostly better than the playing, and I have not let one pay for the other.

How I looked: every quest read as written, every step read as it runs (`src/quest/steps.js`, `quests.js`, `ledger.js`), and the way measured (a main way is about 265 m, the hero runs 5.3 m a second, so from `far` back to the gate is about 45 seconds, and 45 again to come back to where one was). Three facts decide more verdicts here than any taste:

1. **27 of 36 quests have no step that is a fight** (counting what auto-play chooses), 20 have not even an escort or a thing to carry, and in 13 one never leaves the square.
2. **`to: 'gate'` makes auto-play turn round at once.** It walks back through rooms it has just emptied, so nobody is there to crack what must stay whole, and the `fear` line can never be heard. `to: 'end'` makes the guardian's fight the escort. That one word cures a third of the walking.
3. **`wakes` on a `find`, the rule `'asleep'`, and the traits `twin`, `choir`, `shell`, `debt`, `hides` stand ready and are not used once in this book.** Nearly every cure below is one of them.

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| p_matthis | 8 | APPROVE | Opening three bowls is the story; wants one thing done for him |
| p_change | 6 | REJECT | Four bells with no wrong note, then stand and listen |
| p_own | 6 | REJECT | Ask a woman, read a sheet, go back and say it |
| p_lining | 7 | REJECT | Three signs and a talk; nobody up there minds my coming |
| p_breath | 9 | APPROVE | The choice is one breath long, and so is the deed |
| p_suitor | 7 | REJECT | I carry an invitation across a square and eavesdrop |
| p_hook | 8 | APPROVE | A sentry tied to his hooks, coats read by their seams |
| p_cousin | 6 | REJECT | Three papers picked up in an empty hall, then wait |
| p_horn | 8 | APPROVE | Good turn at the wife; fifteen nameless raiders are not it |
| p_spelling | 7 | REJECT | Hand over, talk, stand; the best idea is never a decision |
| p_jam | 9 | APPROVE | Hold them off while they are called; one runs. This is play |
| p_quarter | 8 | APPROVE | Four signs that turn against the client; a real three-way choice |
| p_hangman | 7 | REJECT | I judge a man I never meet, and he is upstairs |
| p_half | 7 | REJECT | One look at a yard full of cutters, and none stirs |
| p_aunt | 7 | REJECT | Two old lands for one chalk mark and one talk |
| p_goats | 8 | APPROVE | Where I stand decides what I hear; short, and knows it |
| p_rope | 7 | REJECT | Four signs; the man at the bottom ought to have a say |
| p_quiet | 8 | APPROVE | A fight without a sound: on paper; judged when it is built |
| p_sorry | 8 | APPROVE | I am the ladder; sixty ropes and nobody picks one up |
| p_voss | 6 | REJECT | Collect a trunk, open it, bring it back |
| p_confess | 7 | REJECT | One step, sitting down, about a town made deaf on purpose |
| p_boots | 6 | REJECT | I ask once and go away; everything happens without me |
| p_south | 9 | APPROVE | Hardest choice of the book, and it costs somebody either way |
| p_count | 8 | APPROVE | Dark when I am hit, and I hear how many there are |
| p_ticket | 8 | APPROVE | He is tied to his desk, and I show him how it is done |
| p_sunday | 7 | REJECT | A man of ice, carried where nobody is left to crack him |
| p_captain | 7 | REJECT | Pick up three, walk back, stand; twin of p_door |
| p_late | 9 | APPROVE | Flowers that must not break, into the worst fight up there |
| p_door | 8 | APPROVE | Cut breaths out of thieves, uncork them; the last one tells |
| p_toomany | 7 | REJECT | I am asked to count men who are not in the picture |
| p_remarks | 8 | APPROVE | Climbing by another man's grumbling; the fight has a reason |
| p_first | 7 | REJECT | Up the hill, kill a man, down the hill |
| p_wait | 7 | REJECT | Good watch, then ninety seconds through empty rooms with a maid |
| p_choosy | 7 | REJECT | Smell a corpse, walk back, listen; and the birds are scenery |
| p_dog | 8 | APPROVE | Following what cannot hear me; everything is shown, nothing told |
| p_slates | 7 | REJECT | A silent house and I may make all the noise I like |

## 2. What is wrong, and the cure

Steps are written as they would stand in `src/data/quests/peaks.js`. Where a step is not mentioned it stays as it is.

### p_matthis (8, wants one thing)
I open three bowls and then overhear the end. The feeling is there and I have done nothing for it. Third step, before the end:
```js
{ do: 'stay', who: 'matthis_kolb', sec: 14, label: 'Take his rope, so that he can sit', lines: [
  ['it', 'You take Number Seven. It pulls. It is not used to being let go.'],
  ['matthis_kolb', 'They are still warm.'],
  ['berta_kolb', 'They were always warm. Nobody ever sat down to them.'] ] }
```

### p_change (REJECT, 6)
*"Small one first. Then the widow, then the sour one. The big one last."* Auto-play always knows the order, there is no `wrong`, so nothing can go amiss; then I eavesdrop. The hour is given away. It should be bought. Between `order` and `listen`:
```js
{ do: 'hold', at: 'frozen_ossuary', where: 'gate', what: 'v_oss_bell', sec: 60, of: ['rime_bones', 'snow_blind'],
  label: 'Ring their shift for them, up at the ice', lines: [
  'It is a small bell. They can hear that it is not hers.',
  'Somewhere below, two people are looking at a candle.',
  'That was the hour. For those in the ice it was one too many.'] }
```
And give the `order` its teeth: no foes in a town, so let a wrong bell speak: *"That was Mrs Harker. She has only just gone off."*

### p_own (REJECT, 6)
*"Take the sheet. I cannot look at him when he asks."* Then why am I here? A messenger between two people who stand forty steps apart. Let the page be missing, and let the ones who are on it have it:
```js
{ do: 'meet', who: 'cecily_orrell', label: 'Ask the reader about Candle Street', lines: [
  'Candle Street is page nine hundred. Somebody has torn it out.',
  'They come down at night. Not everybody likes to be read out.',
  'I cannot read them a hole. Would you get me the pieces?'] },
{ do: 'take', at: 'frozen_ossuary', what: 'a piece of page nine hundred', n: 3, of: ['snow_blind', 'rime_bones'], rate: .6,
  label: 'Pieces of page nine hundred: {n} of {of}', then: [['it', 'They had eaten the corner with the number on it.']] },
```
then the letter as it stands. Now I have fought for the sheet that says he is dead, and the hero's line lands on somebody who is out of breath.

### p_lining (REJECT, 7)
Follow three labels, talk. The idea is that the dead man keeps answering to another man's name. So somebody must still be calling it. Between `follow` and `meet`:
```js
{ do: 'slay', at: 'frozen_ossuary', where: 'side', foe: 'rime_bones', name: 'The Watch, Still Calling', size: 1.4, trait: 'choir', with: 'rime_bones:3',
  label: 'Silence the watch at the gate', rise: 'Hobday! Leonard Hobday! Get down from the cart!', fall: 'Next name.' }
```
`choir` (heals while its people sing) is the roll call: the watch cannot be hurt while the others repeat the name. First line of the `meet` then becomes: *"Is it me again? Hobday. Leonard Hobday. I am getting down."*

### p_suitor (REJECT, 7)
*"Would you ask her to supper? I go to pieces."* Two talks in one square. He has brought firewood for a year: where from? From up there. New first step, last line of the offer to match (*"Fetch her this week's wood, and ask her to supper. I go to pieces."*):
```js
{ do: 'find', at: 'frozen_ossuary', where: 'side', what: 'h_firewood', n: 3, as: 'take', wakes: 'rime_bones:3', label: 'Firewood for her: {n} of {of}', lines: [
  'Birch. It was a chair once.',
  'Ash. Somebody is still sitting on it.',
  'A coffin lid. He will say that it is pine.'] }
```
Then his boast (*"I stack it by size"*) is a joke with a body in it, and I have had a fight on a love letter's errand.

### p_cousin (REJECT, 6)
*"What do other people put, at the bottom? Read me three."* Three papers off the floor of a hall that lets me. Make the third a man who has not finished writing. `find` with `n: 2` and `wakes: 'rime_bones:2'` for the first two lines, then:
```js
{ do: 'slay', at: 'frozen_ossuary', where: 'side', foe: 'frost_lich', name: 'He Answers by Return', size: 1.2, trait: 'debt',
  label: 'Read how the third one ends', rise: 'Wait. I have not put how it ends.', fall: 'I have left the lamp on for you. There. Send that.' }
```
`debt` gives back every blow with interest until he is struck three times in one breath: he answers by return of post. The best last line of the three is now somebody's last line. Then `wait`, as it is.

### p_horn (8, wants one thing)
*"Ask the raiders for a parcel: 15 of them."* The number is filler. Eight, and then the one who has it in his ear:
```js
{ do: 'slay', at: ['coldharbour', 'iron_express'], where: 'way', foe: 'rail_raider', name: 'The Man Who Hears Everything', trait: 'choir', with: 'rail_raider:3',
  label: 'Get the trumpet out of his ear', rise: 'NOT SO LOUD! I can hear your boots! I can hear your teeth!', fall: 'Oh. It has gone nice and quiet.' }
```
Trait and joke are one thing: he heals while his friends bawl at him, because he can hear every word.

### p_spelling (REJECT, 7)
Hand over, talk, stand. The sentence that matters is *"I leave it out, being an interested party"*: a man who gives everybody else their sleep and not himself. That is a decision, and nobody asks me. After the `meet`:
```js
{ do: 'choose', title: 'The eighteenth correction', lines: [['aldous_pewsey', 'There are four thousand pages. I had meant to look them all over.']], opts: [
  { name: 'Have it read with the e', line: 'He will lie down. Whatever is still misspelt will stay so.', usual: true,
    steps: [ { do: 'stay', where: 'gate', who: 'aldous_pewsey', sec: 12, /* as it stands */ } ] },
  { name: 'Say nothing about the e', line: 'He will not sleep. Everybody else will be spelt.', pay: { gold: 1, xp: 2 },
    say: ['How very kind. Then I shall just look over page nine hundred.'],
    end: [['cecily_orrell', 'Forty sheets this week. He has such a lovely hand.'], ['cecily_orrell', 'He has spelt himself wrong on every one of them.']],
    book: 'All of Phobos is spelt correctly but for one clerk. He still comes to the gate at night with a sharp pencil.' } ] }
```
With this it is a nine.

### p_hangman (REJECT, 7)
*"His mother is here. So is one of his widows. What do I write?"* I hear two women and press one of three buttons. The third witness lies in the ice, awake, and he is the only one who can be fought. Between `listen` and `choose`:
```js
{ do: 'slay', at: 'frozen_ossuary', where: 'side', foe: 'rime_bones', name: "The Hangman of the King's Mile", size: 1.6, trait: 'shell',
  label: 'Hear what the man himself has to say', rise: 'Is it comfortable? Do say, if it is not.', fall: 'There. That was the last hood. Now I am cold again.' }
```
`shell` breaks off in three pieces: he is wearing three of his mother's hoods, one over the other. (`polite` would suit him too, but one with manners already stands in this place, in the long line.) Then the choice, with his voice in my ear, is worth a second's fear. A nine.

### p_half (REJECT, 7)
*"None of them is small enough. One of them has teeth in it."* A yard full of tongue cutters, and I look at a rack. Replace the `find`:
```js
{ do: 'take', at: 'bellfounders_yard', what: 'a small tongue', n: 3, of: ['tongue_cutter'], rate: .6, label: 'Small tongues: {n} of {of}',
  then: [['it', 'None is small enough. The third one says: put me back.']] }
```

### p_aunt (REJECT, 7)
Drownmill for one chalk mark, Herrington Hollow for one talk, Bellmourn for the thanks: the farthest errand in the book. The mill has people who live in sacks. Use them:
```js
{ do: 'find', at: 'drownmill', where: 'side', what: 'v_mill_sacks', n: 3, as: 'open', wakes: 'mill_sackman:2', label: 'Look at the sacks for Bellmourn: {n} of {of}', lines: [
  'For the inn, it says. It is breathing.',
  'For the priest. That one has boots on.',
  'For my sister. She must not know. This one is only flour.'] }
```

### p_goats (8, wants one thing)
Nothing to cure in the deed. The pay is wrong: a talk of forty seconds pays as much gold and experience as a third of a visit to the ossuary. `pay: { gold: .4, xp: .4 }`, and the hat is the prize. The same for p_matthis, p_sorry, p_voss, p_confess, p_suitor as they stand.

### p_rope (REJECT, 7)
*"A man at the bottom. The knife is in his own hand."* I read the proof off the floor. He should be down there defending his lie. Three signs, then:
```js
{ do: 'slay', at: 'frozen_ossuary', where: 'side', foe: 'snow_blind', name: 'The Man at the Bottom', trait: 'hides', label: 'Ask the man at the bottom',
  rise: 'Cut it! He will come down after me!', fall: 'He is up? Good. Then do not pull.' },
{ do: 'find', where: 'side', what: 'v_oss_rope', as: 'take', label: 'Take the rope', lines: ['A red thread. The knife is in his own hand, and it cut upwards.'] }
```
`hides` (goes down, comes up under whoever stands still) is a man in a crevasse.

### p_voss (REJECT, 6)
Fetch a trunk from one end of the square, open it at the other. The one frightening fact (*"There are bars on the window"*) happens in a sentence after everything is over. Make me hold the key:
```js
{ do: 'choose', title: 'Fish forks, and a key', opts: [
  { name: 'Give her the key', line: 'She will remember what it was that she meant to do.', usual: true },
  { name: 'Take it up to Tilly', line: 'She will never know. Somebody ought to turn it, all the same.', steps: [
      { do: 'find', at: 'frozen_ossuary', where: 'side', what: 'v_oss_tags', as: 'lay', wakes: 'rime_bones:3', label: 'Find Tilly in the drawers',
        lines: ['Tilly, scullery, twenty-six. There is not a nail left on her hands.'] } ],
    end: ['Only forks? How odd. I was sure that there was something else.', 'It will come to me. On Monday, I dare say.'],
    pay: { gold: 1.5, xp: 1.5, thing: { name: 'It Turns from the Inside Now', slot: 'amulet', text: 'A brass key. You hung it on her drawer for a night, and in the morning the bit was the other way round.' } },
    book: 'Eugenia Voss is still leaving on Monday. In a drawer in the ice lies a scullery maid with a key in her hand.' } ] }
```
(Tilly is a grown woman, and the text should say so once.)

### p_confess (REJECT, 7)
One step, in a chair. And then I know that a woman has made a town deaf, and I am asked nothing. This is the biggest secret in Bellmourn and it needs a hand on it:
```js
{ do: 'choose', title: 'Is it very bad?', opts: [
  { name: 'It is the drops', line: 'He will not hear it. Nobody will. They stay down here.', usual: true },
  { name: 'Water the drops', line: 'They will hear the other bell tonight. Some will get up and go.', flag: 'drops_watered',
    steps: [ { do: 'hold', at: ['mountainside', 'frozen_ossuary'], where: 'gate', who: 'griselda_stoll', sec: 50, label: 'Turn round whoever goes up', lines: [
      'Who has been at my bottles? Stand there. Nobody goes past us.',
      'That is Emil. Hit whatever has him by the sleeve. Not him!',
      'Five, the first winter. Tonight it was nobody. Give me that bottle.'] } ],
    pay: { gold: 1.5, xp: 2 }, end: ['She has told me something. I heard it. Oh dear.', 'I gave her three prayers. I had nothing larger.'],
    book: 'For one night Bellmourn could hear. Eleven people were found on the mountain road in their nightshirts, and nobody asks them about it.' } ] }
```

### p_boots (REJECT, 6)
*"Wait. Somebody is coming down."* The hero asks one question and is sent away while the only thing worth seeing happens. Bring him down myself. Instead of `wait`:
```js
{ do: 'lead', at: ['mountainside', 'frozen_ossuary'], where: 'way', who: 'henrik_stoll', to: 'end', label: 'Bring Henrik Stoll down for his supper', lines: {
  up: 'Have you seen a pair of boots? They went on ahead.',
  on: ['My feet are not cold. That is odd. It will be the walking.', 'It is a good long afternoon. The sun has not moved.'],
  fear: 'Careful! I have nothing on my feet!',
  out: 'That is our chimney. She has put the soup on.' } },
{ do: 'listen', at: 'bellmourn', who: ['henrik_stoll', 'griselda_stoll'], label: 'See him in at the door', lines: [
  ['henrik_stoll', 'I was only gone for the afternoon! What is there?'],
  ['griselda_stoll', 'Leek. Sit down. You have got old.'],
  ['henrik_stoll', 'Have I? You should see the view!'],
  ['it', 'She watches his mouth, and nods. She has not heard one word.'] ] }
```
An old man in his socks who thinks that it is still the same afternoon, with a guardian between him and his soup: that is an escort I want.

### p_south (9, one fault)
*"Not now! I am going HOME!"* can never be heard: the guardian is dead, the second `lead` is 265 m of empty corridor. Instead of walking her to the gate:
```js
{ do: 'hold', at: 'frozen_ossuary', where: 'end', who: 'thora_lind', sec: 40, of: ['rime_bones'], label: 'Get her out of their hands', lines: [
  'Inga, I am only going to fetch something. Let go of my sleeve.',
  'They have such grips! Not now! I am going HOME!',
  'I shall say that the road was closed.'] }
```
The old ones on the wall do not want her to go. That is what the choice costs, and one sees it.

### p_sunday (REJECT, 7)
The best scene in the ice, and the carrying is dead: from `far` to the gate every room is empty, so *"A crack, behind the ear. She will see that"* is written for nobody. Turn it round: he lies in the first room, and the only fireplace is behind the Bride.
```js
offer 4: 'There is a grate behind the Bride. Carry him there. He must catch up.'
{ do: 'carry', what: 'v_oss_coffin', name: 'Anton, twenty-four', rule: 'whole', where: 'gate', to: 'end', /* lines as they stand */ },
{ do: 'stay', where: 'end', who: 'lene_ostrow', sec: 18, /* as it stands */ }
```
Now I fight the whole ossuary with somebody's husband under my arm, and hold my breath at every blow. A nine.

**One small thing in the engine, for this and three other cures** (p_slates, n_flowers, s_directly_3): `person()` leaves whoever already stands in a place where they are, so a `stay` at the `'end'` with somebody who asked at the gate sends one back to the gate. When a step says `where: 'end'` and the hero is out of their sight, they should be set down where the step says: they have walked after us.

### p_captain (REJECT, 7)
Gather three, go to the gate, stand and hear them: p_door does exactly that, better. Here the hearers are the point, and so are those who would steal the story. Replace the `stay`:
```js
{ do: 'hold', where: 'gate', who: 'ebbe_lund', sec: 50, of: ['breath_thief'], label: "Let him finish tonight's chapter", lines: [
  'He had one boot, and nothing to eat but the spoon. Mind my back!',
  'And on the cliff stood a door! Do not let them have the ending!',
  'He opened it. It was the kitchen at home. Good night.'],
  then: [['it', 'The knocking has stopped. All along the shelves they are listening.']] }
```
Breath thieves take the last word off people's lips. They have come for the end of the story. That is a fight nobody else has.

### p_toomany (REJECT, 7)
*"Would you walk behind, and count?"* `lead` moves one body: I see Jens Falk and no six and no seventh. Either seven are built, or I stand where one cannot look round. First step, before the `lead`:
```js
{ do: 'hold', where: 'way', who: 'jens_falk', sec: 45, label: 'Stand back to back with them', lines: [
  'Backs together, and count aloud. Six of us.',
  'Seven! Do not look round. He has just saved your neck.',
  'Count again. Then who has hold of my left sleeve?'] }
```
Whoever builds the Waste gives this `hold` one thing more: every third foe that comes at my back is already falling.

### p_first (REJECT, 7)
*"Get to the flag."* Up the mountain, kill one man, and `home: true` sends me 230 m back down it. That is the errand the owner forbade by name. And he said: *"Do sit down. Tea is ready."* So let me sit. `home` goes; the first step is:
```js
{ do: 'choose', where: 'far', title: 'Three cups, and a flag', lines: [['it', 'He has poured. He holds out the cup. His hand has frozen to it.']], opts: [
  { name: 'Take the flag', line: 'He has guarded it for thirty years. He will not let it go.', usual: true, steps: [ { do: 'slay', /* as it stands */ } ] },
  { name: 'Drink the tea', line: 'It is thirty years old. He is watching to see whether you like it.', say: [['it', 'It is solid. You say that it is very good.']],
    steps: [ { do: 'hold', where: 'far', what: 't_brazier', sec: 40, label: 'Keep his kettle on', lines: [
      'He fusses with the cups. Something is coming up after the smell.', 'He has put out a fourth cup, for them.', 'He rinses all of them, lies down, and is no trouble to anybody.'] } ],
    end: ['Did he say anything about us?', ['hero', 'He asked if it was strong enough.'], ['frieda_stahl', 'He always made it too strong.']],
    book: 'The first man on the Summit was called Nils. Somebody has drunk his tea at last.' } ] }
```

### p_wait (REJECT, 7)
The watch over her thawing feet is good. Then 230 m of empty palace to the back door, and 230 m again to the guardian. The coachman can drive:
```js
{ do: 'lead', where: 'far', who: 'minna_voigt', to: 'end', label: 'Bring Minna Voigt out through the ballroom', lines: {
  up: 'Two horses, stamping. He has driven round to the front!',
  on: ['Do not tell him that I nearly stayed.', 'He has a crooked nose. You will like him.'], fear: 'I have given NOTICE!', out: 'You waited.' } }
```
She has to go through the ball she ran from, on my arm. That is what the quest is about.

### p_choosy (REJECT, 7)
*"Birds know. What is wrong with my husband?"* The birds are the police of this story and never once land. After the `listen`:
```js
{ do: 'hold', where: 'gate', who: 'ivar_storr', sec: 45, of: ['ap_crow'], label: 'Keep the birds off while they dig', lines: [
  ['ivar_storr', 'They have come back. They have changed their minds about Father.'],
  ['ivar_storr', 'They are not looking at Father. They are looking at ME!'],
  ['ragna_storr', 'Dig, both of you. A bit wider. You never know.'] ] }
```
Nothing else is needed. The same joke, and now it has a beak.

### p_door (8, wants one thing)
Keep it as it is. All it wants is that p_captain stops being the same quest; see there.

### p_slates (REJECT, 7)
*A monastery where nobody may speak*, and the walk out is 230 m of silence because everybody is dead. `where: 'way'`, `to: 'end'`: he goes with me to whoever forbade it.
```js
{ do: 'lead', where: 'way', who: 'peter_lamm', to: 'end', label: 'Take Peter Lamm past the man who said no', lines: {
  up: '"Is it Easter?"', on: ['"Is she very old?"', '"I had this one ready."'], fear: '"BEHIND YOU."', out: '"He is quiet now. May I be loud?"' } },
{ do: 'listen', where: 'end', who: ['peter_lamm', 'gerda_lamm'], label: 'Let them talk', lines: [
  ['gerda_lamm', 'I could not sit still at the gate. Which of you is mine?'],
  ['it', 'He wipes the slate clean, and gives it to her.'], ['peter_lamm', 'Me.'] ] }
```
`"BEHIND YOU."` on a slate is the best escort line in the game. As it stands no player will ever see it.

## 3. The three best

- **p_south**: a choice in which both answers cost somebody else, and I walk beside the one who pays. Others can learn: put the bill on the choice, not on the hero.
- **p_late**: one fragile thing, carried *into* the guardian's arms and not away from them. Others can learn: `to: 'end'`.
- **p_jam**: the fight is the reading. Every line of it can be shouted during a wave. Others can learn: let the comedy happen *while* one is hitting something.

## 4. The book as a whole

- **Too much**: standing, eavesdropping, reading. 27 quests of 36 without a fight of their own (`meet` 12 times, `find` 11, `stay` 9, `listen` 7, `follow` 6; `slay` 4, `hold` 2, `take` 1, `kill` 1). An auto-play visit to Bellmourn takes up to three of these, each forty to sixty seconds of talk: four to five minutes in a game that promises a kill every one to three seconds.
- **Too little**: names to fight (4 for 36 quests), things that wake when touched (none), a price on a choice, a mark on the world afterwards. `hobday_breath`, `hobday_rung`, `thora_home`, `thora_south` are written and read by nobody. Cheapest cure in the house: one `HALTS` line each with `when: { flag: [...] }`: Thora at the ossuary's wall beside Inga, Hobday sitting down for the first time.
- **Walking back**: p_first, p_wait, p_slates, p_sunday (230 m and more each way), p_south, p_captain, p_choosy. All cured above with `to: 'end'` or a nearer `where`.
- **A warning about my own cures**: they send five more quests into the Frozen Ossuary (seven, as long as there is no Mountainside), because it is the only place up there that can be played today, and with them eight of the ten traits are taken there; only `twin` and `lamp` are left. When Coldharbour, the Mountainside and the Waste are built, move p_change, p_suitor and p_rope there first, and never let more than two of these be open in one visit.
- **Most alike in what one does**: **p_captain and p_door** (get so many of a thing, go back to the gate, stand while they speak). Runners-up: p_matthis and p_suitor.
- **All talk and no blood**: **Bellmourn itself.** 13 of its 24 quests begin and end on the square and never meet an enemy: p_matthis, p_change, p_own, p_breath, p_suitor, p_spelling, p_quarter, p_hangman, p_goats, p_sorry, p_voss, p_confess, p_boots. The cures above move seven of them up to the ice for a minute. Leave the other six in peace: p_breath, p_quarter, p_goats, p_sorry and p_matthis have earned their quiet, and p_spelling with its choice will have.
