# Round 1, the quest designer: the Dark Forest

20 quests, 60 steps, and the best mix of the four books: ten quests with a fight of their own, only five of nothing but walking and reading, the most kinds of step in the fewest quests, and three good chains. The people are stranger than in the Vale and the deeds come closer to them. What is missing is always the same inch: the string, the lantern, the tooth and the arrow are *shown* to me when they should be *in my hand*.

14 approved, 6 rejected. After the book comes the section every other file points to: [**The mechanics as a whole**](#the-mechanics-as-a-whole).

## 1. The table

| id | score | | why, in ten words |
|---|---|---|---|
| `f_string` | 8 | APPROVE | Follow a string between two liars. It is never my hand's |
| `f_under` | 7 | REJECT | An escort like any other. The root is only told |
| `f_wrist` | 7 | REJECT | End of the best chain: I walk and overhear |
| `f_shoes` | 9 | APPROVE | I kill the postman, then walk his round. That is design |
| `f_voice` | 8 | APPROVE | Her lantern, her voice, and a cruel choice. The light cheats |
| `f_here` | 8 | APPROVE | Guard a voice in a tree, then read to it |
| `f_agree` | 9 | APPROVE | A thread, a foe who is sung to, a bedside choice |
| `f_soup` | 8 | APPROVE | I pick the crop before I learn what it grows on |
| `f_house` | 8 | APPROVE | Take a house apart politely, then walk its stair home |
| `f_nose` | 8 | APPROVE | Eleven left feet, one night, and a gap in the hedge |
| `f_boot` | 8 | APPROVE | Provisional: the lair is not built. On paper a joy |
| `f_teeth` | 6 | REJECT | Pick up a tooth, talk, carry the tooth. A courier |
| `f_mittens` | 8 | APPROVE | One hangs them back, lower, and keeps still. Small and exact |
| `f_six` | 7 | REJECT | An arrow flies through town and I look at a tree |
| `f_gone` | 8 | APPROVE | The post finds a tree, then nobody. Its rule is broken |
| `f_socks` | 8 | APPROVE | The boss wears the socks I brought. Too many friends before |
| `f_prey` | 7 | REJECT | "Do not help. Only look", and he runs behind me |
| `f_bread` | 9 | APPROVE | A light carried down, one for one, and no right answer |
| `f_bees` | 7 | REJECT | The one deed here is to say it. It says itself |
| `f_evening` | 8 | APPROVE | A choice, then I stand in the dark I have made |

## 2. The cures of the rejected

### `f_under` 7

**Wrong:** forty steps of `lead` with the politest man alive, and at the end a sentence: *"All the way back runs a new root."* I have walked in front of the best reveal of the chain with my back to it. **Cure:** it grows while we walk. `lead` with `trail: 't_root_mass'` **(new, small)**: behind Ambrose, every six metres, a root comes up out of the floor, joined to the last one. Nobody says a word. Whoever turns round sees it. Foes trip over it and gnaw at it, and then he says: `"Sorry. I believe that somebody is standing on me."` And the way back is a deed, not a talk:

```js
{ do: 'follow', label: 'Go back along the root: {n} of {of}', signs: [
  ['t_root_mass', "It begins in his left boot. It is still growing."],
  ['t_root_mass', "Here it went round a stone, so as not to push it."],
  ['t_root_mass', "It comes up in the wood, where a string is tied to it."]] },
{ do: 'meet', who: 'nettie_cordwain', /* as it stands: "He is an ash." */ }
```

`wait` can go. The row is then lead, follow, meet, and the player has worked it out before anybody is told.

### `f_wrist` 7

**Wrong:** *"Somebody with a light wrist"*: three captions, one conversation from behind a tree. In a chain of three about holding a string I have never held it. **Cure:** the last step, and it is five seconds long.

```js
{ do: 'find', what: 'v_wood_seat', where: 'end', as: 'touch', pull: true, label: 'Take the string for one supper',
  lines: ["It is supper time. It pulls."], then: [['it', "You pull back, very lightly. After a while it goes slack."]] }
```

`pull` **(new, small)**: lay a finger on the glass, the string goes tight under it, let it slide back. Too hard, and it is a double knot. The line for that has been written already and nobody knew whose it was: *"Somebody sent him a double knot. He was awake all night."* It was me.

### `f_teeth` 6

**Wrong:** find, talk, deliver. A love story in thirty-two parts, and I am the van. **Cure:** the post has met with an accident, the husband asks me something, and the answer has to be carried as well.

```js
steps: [
  { do: 'find', at: 'black_wood', what: 'v_barr_boots', where: 'way', wakes: 'v_wood_wolf:3', label: 'Find the hunter who was on his way',
    lines: ["They did not leave much. In his glove, in a leaf: one tooth, fresh."] },
  { do: 'meet', who: 'jonas_brack', /* as it stands, up to: "There is one left. I had not thought past that." */ },
  { do: 'choose', at: 'black_wood', title: 'He has one left', lines: [['jonas_brack', "Should I send it? You have seen her. What would you say?"]],
    opts: [
      { name: 'Keep it, to smile with', line: "She has always liked them.", usual: true, say: [['jonas_brack', "He tries it. It is a very good smile, for one tooth."]] },
      { name: 'Send it', line: "Then she has all of you.", flag: 'all_of_him', say: [['jonas_brack', "He gets out the pliers. It takes him most of a morning."]],
        book: 'Sibyl Brack has thirty-two in a box, and has stopped buying. She says that the set is complete.' } ] },
  { do: 'give', at: 'lanternrest', who: 'sibyl_brack', /* as it stands, and then the crack */ },
  { do: 'meet', at: 'black_wood', who: 'jonas_brack', label: 'Take him her answer',
    lines: [['it', "He holds it up against the light. It is an upper left."], "That is the longest letter that I have ever had."] } ]
```

(The two lines in which he *does* something are what one sees: `['it', …]`.) The end with the leaf moves into `give`; the last word is his.

### `f_six` 7

**Wrong:** *"Duck."* is the best first line in the book. Then I ask a daughter, look at a tree, and sit for twenty seconds. An arrow that crosses a town every evening at the height of a head is a *thing*, and it is a caption. **Cure:** go and see where it has been, and then hold still for it.

```js
{ do: 'follow', at: 'lanternrest', label: 'See where it comes through: {n} of {of}', signs: [
  ['h_signpost', "The weathercock has a groove across it."],
  ['h_fence', "A line of washing. Every shirt has one hole, at the same height."],
  ['h_lamp_post', "The mayor's hat, with a hole in it. He has got used to it."]] },
...
{ do: 'stay', at: 'lanternrest', who: 'cuthbert_strand', sec: 20, still: true, label: 'Sit with Cuthbert until six, and do not duck', /* the lines as they stand */ }
```

`still` **(new, small)**: the camera sits between the two chairs and looks down the street. One hears it. It comes straight at the glass. Whoever touches the glass has ducked, and Cuthbert says: `"You ducked. Everybody does. It is the noise."`, and it comes again tomorrow. The first test in this genre in which the right thing to press is nothing.

### `f_prey` 7

**Wrong:** *"Do not help. Only look."* The step is `lead`: he runs behind me, I cut down the hunt, and he cries *"They are very good!"* over their bodies. Everything the first step has let me overhear is refuted by the second. **Cure:** `{ do: 'lead', who: 'noll_fairweather', ahead: true, spare: true, … }`. He runs **in front**. Behind us come nine dead riders at a trot, and one sees them rein in: a horse stumbles on purpose, a spear lands politely two yards to the left, the lady looks away while he gets his breath. My hands are down. Whoever strikes one of them hears `"Not you. That is cheating."`, and he sits down, and it begins again. After that, *"Was it close?"* is a question to **me**, and I have to say it: `choose`, one breath long: *Very close* / *They let you go*. Nobody will ever press the second one. It has to be there.

### `f_bees` 7

**Wrong:** touch key, hive, hat in the order in which she has just told me, and then 21 seconds in which the hero says it by himself. **Cure:** after `order`, the telling is mine, hive by hive:

```js
{ do: 'find', what: 'p_apiary', n: 3, where: 'side', as: 'touch', label: 'Tell the bees: {n} of {of}',
  lines: [['hero', "He is dead."], ['marjoram_bright', "A little louder. For the ones at the back."], ['hero', "Your master is dead."]],
  then: [['it', "For one breath there is not a sound in any of the hives."], ['marjoram_bright', "Oh."]] }
```

Each hive I touch goes silent, really silent, in the mix, one after the other; then all of them begin again. It is thirty seconds and three taps, and the hum coming back is the pay.

## 3. The eights that want one thing

- **`f_string`**: the wolf has the string between its teeth and the trait `runs`: it flees for three seconds, to nowhere, and comes back healed. Let it run **with the string**: it unreels, one takes the end and pulls the beast in. And lay the string in my hand once in step one: it goes tight.
- **`f_shoes`**: *"On the step, then."* Then let me: a last `find … as: 'lay'`, *"Side by side. On the step."* Those were his last words.
- **`f_voice`**: the light goes round of its own accord and always covers whoever fights at arm's length. The rule never happens. **The light is her lantern**: I find it, light it, set it down; what stands in its circle can be hurt, and whatever stands outside talks to me in a woman's voice. Pick it up to move the circle.
- **`f_here`**: let the crying grow quieter with every sentence of the letter, and let me turn the sentences with my thumb.
- **`f_soup`**: *"Sit down. Was there a garden?"* is the cruellest thing the hero does in four books, and the hero does it alone. Two cards: *Thank him, and go* / *Sit him down, and ask*.
- **`f_house`**: one wrong step of three, and it should *build*: a wall comes up where one has just taken one down, very proud.
- **`f_nose`**: the gardeners must go for *her* (`wants`), and one must see her foot come out between two waves.
- **`f_gone`**: he is tied to his name. The thing to stand beside is the tree with the name cut in it, and one should cut it out. Auto-play must be told to go there: today it hits him for a minute at a fifth of the harm.
- **`f_socks`**: strike *kill fourteen of his friends*. Socks under the pillow, then Thomas. He sees me, says `"One moment."`, sits down on the bed and puts them on, and nobody may strike until he stands.
- **`f_bread`**: six steps, the paper allows five: `give` is one line and belongs to the choice. And of the two outcomes one must be *heard*: who whistles at four?
- **`f_evening`**: *"Somebody else will find out what it cost."* Then somebody must. After the next place one face in Lanternrest is a shade too friendly.
- **`f_boot`**: approved for what stands on the paper. It comes before me again when the tree stands.

## 4. The three best

- **`f_shoes`**: the fight comes *first*, and it was wrong. All the rest is what it cost. Nobody says so. Put a doubt behind the sword more often than in front of it.
- **`f_bread`**: a lantern carried down into the dark is suspense by itself; at the bottom sits the question; and the choice is between two people, not between good and bad.
- **`f_agree`**: a trait that *is* the story (she is held up by a choir of yeses), a dying word that is a joke and a tragedy (*"No?"*), and then a real dilemma. Everything in one idea.

## 5. The book as a whole

**Too much:** Lanternrest. Nine of the twenty begin at one rail, among people of one temper. **Too much** `stay`: six, of which two (`f_mittens`, `f_evening`) earn it.
**Too little** wood. Nothing here gets one *lost*, and it is a forest about nobody ever being lost again. One quest in which the way back is not where it was would do it: `f_wrist` along a string in the dark, with the map switched off.
**Too little** mess. The five quests I called walking and reading could be told to a bishop at breakfast. There is an axe in every hand on that rail; let one be used.
**The two most alike:** `f_teeth` and `f_gone` (post that comes out of the wood, a talk with whoever sent it, back to the counter at Lanternrest). `f_string` and `f_wrist` share a row on purpose, and with the cure they no longer do.

---

# The mechanics as a whole

All fourteen books were counted: 326 quests, 826 steps. The four read here: 108 quests.

## 1. What this system is, honestly

It is the best *storyteller* I have seen in an action game for the phone, and a thin *game*. **Of 326 quests, 139 (43 of a hundred) contain nothing but walking up to something and reading.** In the long line it is 11 of 25, in the Hollow 20 of 34. Sixty of every hundred steps are of seven kinds whose deed is the same: go there, a text appears.

| | steps | share | | steps | share |
|---|---|---|---|---|---|
| `find` | 103 | 12% | `slay` | 39 | 5% |
| `meet` | 94 | 11% | `hold` | 37 | 4% |
| `stay` | 83 | 10% | `carry` | 37 | 4% |
| `listen` | 64 | 8% | `guardian` | 34 | 4% |
| `follow` | 57 | 7% | `wait` | 26 | 3% |
| `letter` | 52 | 6% | `order` | 20 | 2% |
| `choose` | 52 | 6% | `take` | 18 | 2% |
| `give` | 43 | 5% | `kill` | 13 | 2% |
| `lead` | 40 | 5% | `lair` 10, `duel` 3, `rota` 1 | 14 | 2% |

**The rule I would write on the wall:** *no quest without one deed that could go differently*: a fight, a choice, something that can be dropped. And one for the plays themselves: **this game plays itself. The thumb is not needed for killing. So what a quest gives the thumb must be what the machine has no sense for: tenderness, patience, restraint, and nerve.** Every good cure in these four files is one of the four.

Two numbers for the offers: never two quests without a fight at one visit, and never more than one of the seven kinds twice in a quest.

## 2. Kind by kind: as built, and better

| kind | as built | better |
|---|---|---|
| `find` | a ring and a mark over it; one is led there; text | `n` of 3 only where the third is *different*. New ways of touching, each one gesture: fold (five taps), pull (drag), hold (press until it gives). `as: 'blow'`: the paper that hops away. In one of three the mark is a circle of eight metres, not a point: one looks |
| `meet`, `give` | he stands there, one arrives, text | `shy: true`: they see you coming and leave. People *do* something, and one waits until the nail is in. `give` puts the thing in their hand, seen |
| `stay` | the hero stands within five metres while 12 to 50 seconds of text go by | **At most 26 seconds, and the body does it too**: sit, lie, hold a lamp. One tap in it that means something (arms up; the thumb on the knock). Longer than that is a scene, and wants a camera |
| `listen` | one is put behind a pillar; they cannot notice | let them: a second ring on the ground; whoever steps into it hears `"Good evening"` and gets a shorter, funnier talk and no second chance |
| `follow` | the next sign always lies ahead on the way out, with a ring | signs that *point*: the next is where the last one looks. No ring for the last. Blood that dries: the trail fades in forty seconds, and one hurries |
| `letter` | full screen, one waits | half of them read *aloud by somebody* while one walks. V.'s red line written while one watches, letter by letter. It is the villain's only weapon in the first half: let it scratch |
| `choose` | a card; fourteen seconds; auto takes the usual | 52 choices, only 14 with steps of their own. Every second one must change what one *does* next, as in `v_sheaf`. Where it can be a deed, no card: two graves, two doors, one lantern in the hand |
| `lead` | they trot behind, cannot be hurt, are put beside one when stuck | they have a will: stop at things, run ahead (`ahead`), leave a trail. They *flinch*. The proud goal must be theirs ("nobody touched her"), not that the hero did not fall |
| `hold` | two to four foes every 6.5 seconds from all sides, **always**, and they come for the hero | `wants: 'it'`: a third of them go for what is guarded, one sees the harm done to it, and it may be *lost*, which hurries the story on. `spare: true`: they do not attack. `quiet: true`: nobody comes |
| `carry` | the thing floats at the hip; the hands stay free; nothing is lost by dropping it | `both: true`: two thirds of the pace, no blows, set down and taken up with a tap. A price that stays: the crack is on the thing at the end, and in the last line |
| `order` | the rhyme tells the order outright; 12 of 20 have no penalty | the rhyme is a riddle of one step, or it is learnt by watching somebody do it. A mistake is *answered*, by a person, not by a curse |
| `guardian` | one kills the guardian one would have killed | the 34 best places in the game for one extra rule: `pawn`, `calls`, a clock, a wish (*make it quick*). Never bare |
| `take` | n bits off n foes | at most three, and one of them does not want to give it up |
| `kill` | n foes | strike it. All 13. Name the noise, the drums, the eggs instead |
| `wait` | the count of places goes up elsewhere | leave something to be found or seen each time (`leaves`); and once, a wait of one night that shows the night |
| `rota` | twelve lamps, two hands | the best new kind in the game, used once. It must come back in the square at home and be won |

## 3. What is broken today (read in the code, not guessed)

1. **`tether`** (`v_sleeve`, `f_gone`, and five quests of other books): the foe takes 22 parts of a hundred until the hero has stood beside the thing. Nothing ever sends auto-play there; `f.leash` is set and read by nobody. A fight of fifteen seconds becomes a minute of hitting a mattress.
2. **`lamp`**: the light hangs between hero and foe and covers both at arm's length. For every hero with a blade the rule does not exist.
3. **`grows`** in `h_spoon`: needs bodies that fall near him; the step brings none.
4. **`debt`**: "struck three times in one breath" happens by itself to every hero in every fight. One sees a red tint and the word *Settled*.
5. **`h_dent`**: *let a king hit you* is never checked. **`v_four`**: *make it quick* is never timed.
6. **`hold`** sends its waves whatever the lines say: *"It is very still"* (`l_watch`), *"They read slowly"* (`h_regret`).
7. **`carry … 'whole'`**: at the fourth crack the counter goes back to nought, and nothing has happened. The words over it are always *"It has a crack"*, over a loaf called Harold and over a tattooed sailor.
8. **`runs`**: three seconds of flight, an eighth of a life healed, back again. It leads nowhere; it is the thing players have hated for thirty years.
9. **`rota`**: *"You have had five at once"* is said to whoever had two.
10. **The proud goal** has no meaning for `guardian`, `take`, `kill`, `find`, `carry` in a town; for `lead` it counts the hero's own falls. The *"one more line"* the paper promises for it does not exist anywhere.
11. `pay.boon` can be paid and is given by no quest in the game.
12. In the written-out books the speaker of a rhyme is printed as an id (`f_house`, `f_bees`). `f_bread` has six steps, the limit is five.

## 4. Pay and pace

**Gold is right**: a third of what a place of that level brings in. **Experience is wrong at both ends.** The paper says *"never less than the same minutes of fighting would give"* and *"a third of a visit"*. Worked out from `scale.js`:

| level | `xp: 1` is worth | a third of a visit would be |
|---|---|---|
| 10 | 0.4 minutes of fighting, half a level | about 2 minutes |
| 20 | 1.1 minutes, half a level | about 2.5 |
| 30 to 100 | 1.6 minutes, always | 3 to 8 |

So from level 30 on a quest of five minutes pays a third of its time, and a clever player will leave them lying. At the bottom it is the other way round: half a level each, and **the quests of the Vale and the Hollow alone make a hero of level 31**, in lands of level 1 to 9. The Vale is dead before its own story is told. My figures: `min(2500 · xpUnit, share · a level)`, with a share of .25 below level 12, .4 to 30, .6 after. Then those 63 quests give level 19, and from 46 on a quest is worth four minutes.

**Pay the deed.** 188 of 326 quests pay 1 and 1, whether one crosses a square twice or kills a named foe and a guardian. One and a half for each step that is fought; half where nobody leaves the town, and give *those* a `boon` instead: a day's warmth from a soup, a night without falling, somebody who waves. A named thing with a joke on it for every quest is right and is the best loot text in the genre; but the third Hollow quest of an evening should not be a third amulet.

**Pace.** A line stands for about four seconds, a quest is a minute of talk. Our own bar is a kill every one to three seconds and a decision every 45 to 90. After **25 seconds of text** the hands must have something. The long line breaks it again and again, and at its best moments.

**One opening too often:** *"Would you look?"*, *"Would you ask?"*, *"Would you fetch?"*. A third of all 326 offers end so, in the Vale 22 of 29: I am sent because somebody does not like to go. Take *them* along (`v_bend`, `h_lamp`, `h_forty`) and it becomes a journey.

## 5. The named foes

**Yes, they are worth it: more than anything else here, and there are too few.** 39 in 326 quests, 14 in these four books. *"One moment. I am still in it."* · *"Is it Saturday? I am a little short just now."* · *"No?"* Two lines and a body, and one remembers them longer than most campaign bosses. But a name is a promise of a *rule*, and of ten rules four do not work (above), one is a nuisance (`runs`), one tells the opposite of its story (`polite` for a man who has been told to lose).

- Fix the five, and give each a **picture on the ground or on the body** within two seconds of the first blow.
- **One rule, one foe, one story.** `polite` sits on nine of them. It belongs to He Who Takes the Shoes and to the kings of the sand.
- New rules that cost little: `blind` (goes for what it hears), `fumbles` (throws its weapon away every third blow), `loses` (falls over on purpose), `wants` (does not care about you), `pays` (each blow knocks a coin out).
- They must drop **what one saw them use**: the pot, the axe with the bad grip, the washing line. Nothing in this genre is better than wearing somebody you remember.
- One in every land, and in every second quest that is now a row of captions.

## 6. Six things no other game has

**1. Your own hand.** In the very first quest the captain has no name to put down and says *"Then I shall put: one."* **Give the player the pencil:** a finger on the glass draws one stroke on the tablecloth. Forty points, kept in the save. Eighty levels later, in the archive of all the yeses, under Tuesday, there is a line in a third hand: *Let it be me.* And behind it stands **that stroke, theirs, exactly as they drew it.** *"The third hand is a good plain hand. You had not known that."* They will know it before the hero does. It costs a day, and nothing in the whole of the genre comes near it. (Auto-play draws a straight one.)

**2. `spare`: they come, and one must not strike.** Four hundred dead men who read an order and take off their helmets; ten kings who offer one the grave; the hunt that rides slower on purpose. The hero lowers the weapon by itself, and on auto it stays down. A tap strikes, and then one has a real fight, and has ruined it. In a genre of two buttons, both of which are *kill*, the third one is *don't*. `h_regret`, `l_last`, `f_prey`.

**3. The knock.** Something under the world wants to know whether somebody is in. Two dull blows: the dust jumps, the picture gives by a hair, the lowest note the speaker has, and where the phone can, it is felt in the hand. **One lays a thumb flat on the glass and answers.** At a well, on a fishing line, on a coffin lid, on the table at supper, and in the last hour of the week, alone. Always the same knock, never explained by it. It is the rule of the towns, the bond between all of these quests, the last picture of the epilogue, and one input. `h_well`, `h_line`, `v_dig`, `l_watch`.

**4. The tablecloth fights.** Names are the pay of more than 300 quests, and today they are a list. **`calls`**: at the gate of Thornwick a name read aloud makes one storming man stop and go home. **`held`**: twelve lamps that one cannot keep alight alone are taken over, one by one, by *these* people, each with the hour they gave. **`names`**: in the last fight every ten of them take a chain from the lord. Who was asked, and who was not, decides how it goes. A build made of people. `v_names`, `l_rota`, `l_end`.

**5. For whoever is next.** On the second altar one leaves something of one's own: three things from the bag are offered, one is laid down, and it is gone. **The next hero this player ever starts wakes up beside exactly that**, with a note in the trade of the one who left it. And its little brother, `pawn`: the man with the coats takes the coat, *really*, and one goes in to the lord of the Vale in shirt sleeves to fetch it back. Things one owns are what one loves in these games. Let the story touch them. `v_next`, `v_ticket`, `l_box`.

**6. Fights with another aim.** *Let him hit you here*: stand in the red circle, on purpose, at the height where her chin was (`must: 'struck'`). *Fall over for me*: a duel that is won by losing it well. *Make it look good*: a foe who has been ordered to lose, and falls over the air. For twenty years this genre has trained us to do one thing. Asking once for the opposite is worth more than ten new monsters. `h_dent`, `h_half`, `l_through`.

Small ones that serve many quests: `pose: 'lie'` (and a sky), `both` (hands full), `hush` (what sleeps stays asleep, and one sees how loud one is), `still` (do not duck), `shy`, `ahead`, `trail`, `watches`, `leaves`, `wants`, a word of its own for every crack.

## 7. What an epic needs from the hands, and does not get yet

1. **One deed in every chapter that is done once and never again.** Now it is fifteen letters. With the cures: put a pin into a map; open a buckle; hold a paper up while a wood reads it; the other end of a stretcher; push a king into his grave; keep one sheet of paper dry; shake a sack of prayers out of a train; lie on the ice and look up; arms up; lead a coat out of the wire; not hurt a man who has to lose; twelve lamps; a drawer; a wrist; a hook; a chain. That is a list one can tell somebody, and it *is* the story.
2. **Lose alone, win together, with the same hands.** `l_evening` is perfect and is never answered. Its answer is `l_rota`. If only one thing out of 108 quests can be built, build that.
3. **The night on the altar, played.** After *"You could have got up"*: dark, on one's back, irons on. A tap: the buckle opens, as he said. Another: one sits up. Down in the town somebody lights a short candle. Nothing else happens, for as long as one likes. **Then one lies down again, and has to do it oneself.** One minute, no foe, no text, and the whole game is in it.
4. **To say it.** *Let it be me* stands on a plate when a long quest is taken, 25 times, in gold. Take it off all of them. It is said twice in this story, and the second time the player should hold a thumb on the word until it is written.
5. **One thing that cannot be won**, by anybody, at any level, in the middle of the book: a wall in the Marches that falls whatever one does, with names on it one knows. An epic in which the hero has only ever won has no reason to end with a hundred people on the chains.
6. **A world that has been changed.** The front row sits down; the field at Crowfield is cut; the third step creaks at Lanternrest; the bread is bad again. Every one of these sentences stands in the book of finished tales. Not one of them stands in the game. Put them there, and people will walk back through an old land on foot, with nothing to kill, to see whether somebody is still standing at the bend.
