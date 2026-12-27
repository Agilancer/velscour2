# Round 1, the quest designer: Herrington Hollow

34 quests, 70 steps. Of these quests **six have a fight of their own**, two more borrow the guardian, six carry or bring something through a place, and **twenty contain nothing but walking and reading.** I would live in this town. I would also, on the ninth evening, begin to tap the talking away, because I know what comes: three or four things lie in a field, each with one good sentence on it, and then I go home and somebody says something quiet.

17 approved, 17 rejected. Steps marked **(new)** are explained at the end of [`round1_design_forest.md`](round1_design_forest.md); beside most of them stands what can be done today.

## 1. The table

| id | score | | why, in ten words |
|---|---|---|---|
| `h_pot` | 7 | REJECT | Three captions. The hero in the pot never gets up |
| `h_excuse` | 7 | REJECT | Three sheets and a chat in one square |
| `h_wake` | 7 | REJECT | Three dogs are named, and I meet none of them |
| `h_boots` | 8 | APPROVE | I dress the hanged. One boot over. Simple and cold |
| `h_poem` | 7 | REJECT | An axe that turns in the hand, and nobody swings it |
| `h_well` | 8 | APPROVE | One listens, and it knocks. Must be felt, not read |
| `h_shroud` | 8 | APPROVE | A true choice, and both ways hurt. One way is unplayed |
| `h_forty` | 9 | APPROVE | I count shoes, and the sum is a murder |
| `h_red` | 8 | APPROVE | Bottles with names. Then the queue, and my own sleeve |
| `h_toll` | 6 | REJECT | A ghost story told in two interviews, by daylight |
| `h_funeral` | 7 | REJECT | "Would you lie down?" and I stand there for 28 seconds |
| `h_nails` | 8 | APPROVE | Three answers, all wrong, and the town reacts to each |
| `h_castle` | 7 | REJECT | The stones turn up by themselves. A boy asked ME |
| `h_bucket` | 9 | APPROVE | A named foe worth it: he is still in it |
| `h_count` | 7 | REJECT | Kill eight wolves, for a rabbit. Then the good part |
| `h_duchy` | 8 | APPROVE | A duchess on foot through the goblins. Best escort here |
| `h_regret` | 7 | REJECT | I am to dismiss four hundred men, and kill thirty |
| `h_line` | 8 | APPROVE | The same knock from below. Good twin of the well |
| `h_candle` | 9 | APPROVE | My life in my left hand, and only a draught |
| `h_saint` | 8 | APPROVE | One assembles a saint and she leaves. Lovely |
| `h_stone` | 8 | APPROVE | Everybody has cut a letter. Let me cut mine |
| `h_spoon` | 7 | REJECT | He grows on what falls near him. Nothing falls near him |
| `h_relief` | 8 | APPROVE | Seven men on a wall, and somebody comes. It is me |
| `h_half` | 6 | REJECT | Carry a glove to a lady, then to another lady |
| `h_dent` | 7 | REJECT | "Let him hit you", and nobody checks whether he did |
| `h_glass` | 6 | REJECT | Pick up three, hand over three, listen. A queue |
| `h_exam` | 8 | APPROVE | Guard a praying fool and see his lamp burn. Good fight |
| `h_sleep` | 7 | REJECT | I look under a nightcap and listen at a door |
| `h_boat` | 8 | APPROVE | One carries a child's coffin, and it becomes a ship |
| `h_roses` | 7 | REJECT | "Do not pick them up. They hold on." Nobody lets me |
| `h_lamp` | 6 | REJECT | Collect three rags. The husband stays at home |
| `h_note` | 7 | REJECT | Kill the guardian, pick up paper. Any game |
| `h_grief` | 8 | APPROVE | A warm box in the ice, and a choice about it |
| `h_floor` | 8 | APPROVE | A king on his knees, and I just stand there. Right |

## 2. The cures of the rejected

### `h_pot` 7

**Wrong:** the best sight gag of the book, a hero with a pot over his head and no holes for the eyes, is a caption under a pot. **Cure:** two signs, and then he is still at it.

```js
{ do: 'follow', /* the first two signs */ },
{ do: 'slay', foe: 'hymn_husk', name: 'The Hero in the Pot', title: 'Two for one', size: 1.15, trait: 'blind', label: 'Somebody is in the pot',
  rise: "Is somebody there? It is very dark in here.", fall: "Did it hold?" }
```

Trait `blind` **(new, an hour's work)**: he strikes at where he last *heard* somebody; walks into pillars, sits down for two seconds, gets up and apologises to the pillar. Stand still, and he goes past. Today: leave the trait out, the two lines carry it. And now *"Did it hold?"* / *"Not a crack."* / *"I said that it was a good pot."* is one joke in three places, a minute apart.

### `h_excuse` 7

**Wrong:** the whole quest lies within thirty steps of the captain. Read, read, read, talk. **Cure:** Ulf cannot write his name, and one shows him. After the talk with Ulf:

```js
{ do: 'order', things: ['h_smith_kit', 'h_gate_post', 'h_fence'], where: 'side', label: 'Show Ulf how his name goes',
  rhyme: "It begins like a horseshoe. Then a post. Then half a gate." }
```

A wrong one is answered by Ulf, not by a curse: `"That is somebody else."` Then the captain's line changes with the deed: `after: ["He has signed. It goes across three hours. I have let it stand."]`. One has taught a man his name in a town that will not say one's own.

### `h_wake` 7

**Wrong:** the turn is *"He knew what our dogs are called"*, and the dogs, who have models and can walk, are a line in the book at the end. **Cure:** one more step, and it is the best one:

```js
{ do: 'find', what: 'beast_dog_terrier' /* hound, shepherd */, n: 3, as: 'touch', label: 'Take the biscuits round: {n} of {of}',
  lines: ["Barley. He eats it, and looks behind you for somebody.",
          "Scamp. He sits down at your left, where the bag would be.",
          "Shep does not want it. He goes to the coffin by himself."] }
```

From the first biscuit on the dogs come along. One arrives at a funeral with the only three who knew him.

### `h_poem` 7

**Wrong:** it is built like the pot (three captions), and it speaks of axes that turn in the hand without anybody ever swinging one. **Cure:** two lie in the ditch. The third is in use.

```js
{ do: 'follow', /* the first two axes */ },
{ do: 'slay', foe: 'red_bailiff', name: 'A Satisfied Customer', title: 'It has a very good edge', label: 'The third axe is in use', trait: 'fumbles',
  rise: "It turns in my hand. Every time.", fall: "Look under the leather.",
  then: [['it', "And on the third: So I wrap badly, that he has to mend."]] },
{ do: 'give', /* as it stands */ }
```

Trait `fumbles` **(new)**: every third blow the axe flies out of his hands, sticks in the ground five metres off, and he has to go and get it. That is the moment to strike him, and it is also the poem.

### `h_toll` 6

**Wrong:** a ghost who pays a toll, wipes his boots and holds the gate, and what I do is interview two people about him by daylight. **Cure:** the interview is one sentence, and then it is dusk.

```js
steps: [
  { do: 'listen', /* the watch, as it stands */ },
  { do: 'follow', label: 'Follow the tracks back: {n} of {of}', signs: [
    ['h_fence', "One boot, one bare foot. That was last week."],
    ['h_gate_post', "Two boots. He has wiped them on the grass."],
    ['h_signpost', "Here he stood, and waited until you had gone by."]] },
  { do: 'stay', who: 'folk_brina', where: 'gate', sec: 20, label: 'Wait at the gate with Brina', lines: [
    "My first year. Two coppers short, and it was the law.", ['hero', "They put coppers on the eyes of the hanged."], "So he had it.",
    ['it', "The gate swings open. It is held. Something cold lets you go first."], "You are paid up. Come in, if you like."] } ]
```

It needs a door that opens by itself and two wet footprints that appear one after the other. Nobody has to see him. The coldest thirty seconds in the town, for the price of one decal.

### `h_funeral` 7

**Wrong:** *"We need somebody dead!"* and the hero stands in the ring of children like a coat stand for 28 seconds. **Cure:** `pose: 'lie'` **(new)**, the same lines. One lies down; the picture goes dark at the edges, then dark; one only *hears* them. A button is laid on one's chest. Then: *"Now you have to get up."* and nothing happens until one lays a finger on the glass. Auto-play gets up after three seconds. Too early: `['folk_grinner', "Too soon! They have not been sorry yet!"]`. Not at all, for twenty seconds: they stop laughing, and Pip says it again, more quietly. The whole story of this game is in that tap.

### `h_castle` 7

**Wrong:** `wait` three places: the stones appear in my pocket while I do something else. He asked *me*. **Cure:** `wait` gets `leaves: 'p_cairn'` **(new, small)**: where each guardian falls, one stone lies on the floor and has to be picked up, and it is *that* place's stone. Then Pip has a line for each, by land, and the castle in the lane really grows by three. Today: `take`, `what: 'a stone from here'`, `n: 1`, three times over a year, is not possible without two takes running; so build the small thing, it serves the peaks and the marches as well.

### `h_count` 7

**Wrong:** the quest begins with *kill eight wolves*, the sentence this genre is laughed at for. The rabbit that sleeps through a war is the idea, and it comes second. **Cure:** the wolves are what makes the noise. Drop `kill`.

```js
steps: [
  { do: 'carry', what: 'beast_rabbit', name: 'a rabbit, asleep', rule: 'asleep', hush: true, to: 'end', where: 'side', label: 'Bring the rabbit through, asleep', lines: { /* as it stands */ } },
  { do: 'find', at: 'herrington_hollow', what: 'beast_rabbit', where: 'side', as: 'lay', label: 'Set it down where Shep can see it',
    lines: ["Shep looks at it. He looks at it again. He lies down."] } ]
```

`hush` **(new)**: sleeping packs stay asleep unless one comes too near; a ring on the ground shows how loud I am, and every fight one *can* avoid is one ear less.

### `h_regret` 7

**Wrong:** *"One word: dismissed."* I put up the order, and `hold` throws waves of exactly these men at me for 35 seconds, whom I kill. *"They read slowly"* stands over a slaughter. The deed says the opposite of the story. **Cure, today:**

```js
{ do: 'find', what: 'v_barr_tent', n: 3, where: 'side', as: 'open', label: 'Read it out at every tent: {n} of {of}',
  lines: ["They read it slowly. Some of them read it to the others.", "At the back, one takes off his helmet.", "The yard is empty. One can hear the rope on the flagpole."] }
```

**Cure, right: `hold` with `spare: true` (new).** They come out of the tents in ranks, armed, thirty of them, and walk at me. My weapon goes down by itself. They stop at the board. They read. One after the other takes off his helmet, lays his pike on the heap and goes out by the gate, past me, close. Whoever strikes one of them has all of them. It will be the most frightening fight in the act, and nobody dies.

### `h_spoon` 7

**Wrong:** the best line of any foe in these books, *"Fifty years with that in me, and not a bite to eat"*, and he has the trait `grows`, which feeds on whoever falls within nine metres. **There is nobody there to fall.** He never grows. **Cure:** `with: 'slag_bone:6'`, asleep at his feet, and let him help himself: every eight seconds he picks one up and eats it, alive or not. Then one kills his supper first, away from him, or fights something the size of a cart. `hard: 'before he has had a bite'`.

### `h_half` 6

**Wrong:** one delivers a glove to a lady, and then to another lady. The love story is about two people who *fight*, and nobody fights. **Cure:** the third step pays for the first two.

```js
{ do: 'duel', at: 'moonlit_necropolis', where: 'gate', who: 'folk_elsabet', foe: 'briar_knight', size: 1, label: 'Fall over for Elsabet',
  lines: { rise: ["He always fell over for me. Would you? Beside him?"],
           win: ["No. He went down more slowly. And he laughed."],
           lose: ["Just like that. He used to lie there and look at me."] } }
```

The first duel in which the right thing is to lose, and nobody tells the player. Her line afterwards, *"You fall over quite well. It is not the same"*, is already written; it was waiting for this.

### `h_dent` 7

**Wrong:** the task is *let a king hit you here*. The step is `slay`: kill the king. A rogue will do it without being touched, and has done the quest. And he carries the trait `debt`, which settles itself and is never noticed. **Cure:** `must: 'struck'` **(new)**: his great blow comes with a circle on the ground, as always; this time one has to *stand in it*. Not anywhere: the breastplate says where. `"Higher."` / `"That was the shoulder."` Until it has happened he does not stay down: at a quarter of his life he gets up again: `"You might have let me finish."` For ten thousand hours I have been trained to leave the circle. Being made to stay in one is a thrill nobody in this genre has sold me.

### `h_glass` 6

**Wrong:** pick up, hand over, listen; and it is `h_red` in another colour (objects with a memory, brought back to a shopkeeper, then a scene in the shop). **Cure:** the glass is in use, the handing over is one line, and there is something behind the pump.

```js
steps: [
  { do: 'find', at: 'desecrated_cathedral', what: 'l_widows_eye', n: 3, as: 'take', wakes: 'glass_apostle:1', label: 'Pieces of church glass: {n} of {of}', lines: [ /* as it stands */ ] },
  { do: 'listen', on: [['npc_gems', "An afternoon! A fright! A tenor! Hush, now. A customer."]], /* the King sells, as it stands */ },
  { do: 'choose', title: 'Behind the pump stands a sack of flour', lines: [['it', "There is a crown lying on it, so that it does not blow away."]],
    opts: [ { name: 'Walk past it', line: "You have not seen it.", usual: true, say: [['folk_edric', "Good evening. One is taking the air."]] },
            { name: 'Carry it in for him', line: "It is a heavy sack for a king.", say: [['folk_edric', "We have never seen that sack before in our life."]] } ] } ]
```

### `h_sleep` 7

**Wrong:** I open a bed and stand at a door. It is over when it begins. **Cure:** I have found out that a man has not slept for weeks. I can do something about it.

```js
{ do: 'stay', who: 'folk_pip', where: 'side', sec: 14, pose: 'sit', label: 'Take the door for an hour',
  lines: [['it', "The King is asleep before he has said that he will not be."], ['folk_pip', "Is it morning?"], ['hero', "Nearly."]] }
```

`"Nearly"` is already in the King's mouth one step before. Now it is in mine. That is a 9.

### `h_roses` 7

**Wrong:** *"And do not pick them up. They hold on."* It is the only sentence of the quest that makes my thumb itch, and nothing comes of it. **Cure:** after the last sign:

```js
{ do: 'choose', title: 'It is a very beautiful rose', lines: [['it', "It has been cut for somebody. It is still wet."]],
  opts: [
    { name: 'Leave it where it is', line: "She did say please.", usual: true, say: [['it', "It turns its head a little as you go."]] },
    { name: 'Pick it up', line: "It is only a rose.", flag: 'rose_held',
      say: [['it', "It takes hold. It does not hurt. It only does not let go."]] } ] }
```

Whoever picks it up has it round the wrist until Rosette cuts it off (a green shoot on the glove, one hundredth of life a second, never below half), and she says: `"Give me your hand. No. The other one. I have done this before."` Forty quests later somebody turns her left hand over, and these players go cold.

### `h_lamp` 6

**Wrong:** three rags off three spiders, hand them over. The husband, who is a lamp and jealous of a door, is not in the quest. **Cure:** `offer`: *"Bring me a veil for him. Take him along. He can choose."*

```js
{ do: 'carry', at: 'fungal_grotto', what: 'v_lantern', name: 'the husband', rule: 'lit', watches: true, to: 'end', label: 'Take her husband to choose a veil',
  lines: { up: ["He looks at you. He has not been out for six years."], hurt: ["He has shut his eyes."], out: ["He likes this one. One can see through it."] } }
```

`watches` **(new, small)**: his light leans towards whatever is awake and out of sight, two seconds before it comes. By the third time the player knows what Lily Belle does not: he has never looked at anybody, he looks *out*. Then *"The door"* is the player's own discovery. The cheapest good idea in this file.

### `h_note` 7

**Wrong:** kill the guardian, pick up a paper behind him. **Cure:** one more step before going home, and it is a sentence:

```js
{ do: 'meet', who: 'varrow', label: 'Say good morning to the axe', lines: [['hero', "Good morning."], "...you are not him... but... good morning..."] }
```

and in the forge the half note should be in somebody's hand: `wakes: 'forge_knight:2'` on the `find`, one of whom has used it for two hundred years as a wedge in his helmet.

## 3. The eights that want one thing

- **`h_boots`**: the second man should not hold still. A swing, a kick, a try again; one cannot dress a man who is turning. He stops when it fits.
- **`h_well`**, **`h_line`**: the knock has to be **felt** in the hand that holds the phone (the last file, `knock`). Both quests turn on *"I have it in my thumb"*. So does the player.
- **`h_shroud`**: "Take them round" is chosen and then *told*. Give that option steps: `{ do: 'find', what: 'h_gate_post', n: 3, as: 'lay', label: 'Letters to the doors: {n} of {of}', lines: ["He takes it. He thanks you. He does not open it.", "She asks whether it is good news. You say that it is a letter.", "Nobody opens. Inside, somebody has stopped sewing."] }`.
- **`h_red`**: *"You roll up your sleeve."* No: I do. One tap, and Mother Wren's *"Not you, dear"* stops the hand.
- **`h_nails`**: pull the small nail with a finger drawn upwards, four short tugs for four bends. It is the hero's own door. They will not know that for ten chapters.
- **`h_duchy`**: she should *stop* now and then and look at something, and I have to keep it off her. *"Is that a tenant, or a bear?"* needs a bear.
- **`h_saint`**: one picks up a hand that closes round one's own. It should hold on until the next box is open.
- **`h_stone`**: `ABEL TOLLIVE`, a warm chisel, and the hero says *"R."* Give me the chisel: three taps, three strokes, crooked by where I tapped, and it stays crooked in that way for the rest of the game.
- **`h_relief`**: the siege is the quest and it has no line of its own. The seven on the wall should call out how many they still are, and if it stays seven that is the proud goal.
- **`h_exam`**: when somebody gets through to the smith he opens one eye and shuts it again. Count that. *"I have not looked, hero. Not much."*
- **`h_boat`**: with `both` (hands full) in the open street, and people who take off their hats before they see how small it is.
- **`h_grief`**: *"It wakes easily"*: `hush` belongs here too.
- **`h_floor`**: the end needs my hand, and no words. `choose`, no title: *Stand* (as now) / *Kneel down as well*: `"Now there are two on the stones. After a while there are nine."` / *Help him up*: `['folk_edric', "Not yet."]`.

## 4. The three best

- **`h_forty`**: one counts. Ten, ten, ten, and ten. No fight, no reading matter, and the horror is arithmetic the player does. The most a `find` can be.
- **`h_bucket`**: errand, foe, joke and character are one thing: he is still in the suit one has come for, his trait is that it comes off him, and his last words are useful advice.
- **`h_candle`**: the rule (blows put it out) means the story (it goes out, and I do not). And it does not explain that.

## 5. The book as a whole

**Too much of one shape: the row of captions.** `h_pot`, `h_excuse`, `h_boots`, `h_poem`, `h_forty`, `h_red`, `h_saint`, `h_glass`, `h_roses`: nine quests in which three or four objects lie in a place one has cleared, each with a sentence. Every one of them is good. Nine are a printed form. With the cures above there are five, and each has something the others have not.

**Too much home.** Nineteen quests end face to face with whoever sent me, mostly over a counter, and four to six lines there. The town is the heart of this game; hearts beat because they also let go. Let a third end where the thing was done.

**Too little fighting that is about somebody.** Six of 34. A town beset by the dead, and 26 of its quests never ask for a fight. The three named foes are the best written in the four books, and two of them were not wired up properly.

**Too little that can be seen afterwards.** The after-lines are superb, but the sack of flour, the three dogs, Pip's castle, the two chairs before a door, the soup at the well, the crooked R: those must *stand there* when one comes home, for good. A home that changes is what no other game in this genre has. If only one thing of this file is built, let it be that.

**Pace.** 34 quests, most of them open before level 20, three taken by auto-play at each visit: that is a minute or two of reading at home after every few minutes of killing. Offer at most **two** new ones per visit, never two without a fight.

**The two most alike:** `h_red` and `h_glass` (things that remember, back to the shop, a scene at the counter). Then `h_pot` and `h_poem`. `h_well` and `h_line` are meant as twins, and earn it.
