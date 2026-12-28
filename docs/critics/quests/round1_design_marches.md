# Round one, the quest designer: The Marches of the Six Kings

Judged from the page and from the code that runs the steps (`src/quest/steps.js`, `traits.js`). **Nothing was played**: most of these places are not built yet. My question is only this: *what do I do, and is it any fun?* A cure stands as it would stand in the data; what is not named stays as it is.

This is the best *written* of my five books, and the one with the most quests in which I am a postman. The war is always over, or next door, or tomorrow. It is a book about a war. I want mud on me.

A cure that brings three lines or more names what goes out for them. `both` and `pose` are steps' fields the engine has only just learnt (they lie in `src/quest/steps.js`, not yet in `QUESTS.md` or in the examiner).

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| m_varley | 8 | APPROVE | Unopened letters, then a man in ice. Honest work. |
| m_relief | 9 | APPROVE | The puzzle is a drill: I give a dead garrison leave. |
| m_boot | 6 | REJECT | Look for boots, hand over a boot, come back. |
| m_horn | 7 | REJECT | A war horn, and nobody ever blows it. |
| m_over | 7 | REJECT | A detective story at a soup pot, without leaving the bench. |
| m_place | 8 | APPROVE | A helmet of stew, two brothers, and a walk home. |
| m_button | 7 | REJECT | Fine choice; before it, three jars and a doorway. |
| m_onions | 6 | REJECT | A desk, a man, a horse I never see. |
| m_grave | 6 | REJECT | I sit by a grave, then I stand by it. |
| m_sum | 7 | REJECT | An office joke; I sharpen no blade, only a pencil. |
| m_post | 6 | REJECT | I am the postman, there, wait, and back. |
| m_five | 7 | REJECT | Everybody answers the roll. I stand and listen to it. |
| m_stake | 6 | REJECT | Three talks for the triple pay of a finale. |
| m_egg | 8 | APPROVE | Carry an egg, then wait to see whether he dies. |
| m_news | 9 | APPROVE | A cow, a siege of ninety years, and: no news. |
| m_hands | 8 | APPROVE | Cut off three hands for art. Black, short, right. |
| m_wave | 9 | APPROVE | Four letters, then I hang on the brake with her. |
| m_earlier | 8 | APPROVE | Hold a gate, so that he can finish a sentence. |
| m_front | 9 | APPROVE | I shine his boots, and then I sit beside him. |
| m_cart | 6 | REJECT | Sixteen bodies for filler between two good talks. |

Nine in, eleven back.

## 2. The cures

### m_varley, 8, wants one thing
His armour is ice, it breaks off in three pieces, and nobody tells me: he says "Present.", which is also his title. The rule wants a word when he rises: "Present. Frozen through, but present."

### m_boot, 6
Fetch and carry between two people who are both more interesting than the boot. Rhoda has lost both feet and serves a gun from a carriage. Then let me serve it with her. After the three notes:

```js
steps: [
  { do: 'hold', who: 'rhoda_coyle', at: 'moonlit_necropolis', where: 'far', sec: 45, label: 'Load for her while she aims', lines: ['Mind the left. They always come up on the left.', 'He writes that I walk heavy. I load heavy.', 'It is a lovely boot. I have nowhere to put it.'] },
  { do: 'meet', who: 'rhoda_coyle', at: 'moonlit_necropolis', where: 'far', label: 'Give her the boot all the same', lines: ['The frost had the other one, this winter. It came off very clean.', 'I wrote as much as goes into a toe.', ['hero', 'He is looking for you.'], 'I am not hard to catch.'] },
]
```

### m_horn, 7
Somebody was meant to blow it at five to six. Forty men looked to the right and died. The whole quest shouts for one thing: *I* blow it, and stand where he should have stood. After the trail:

```js
steps: [
  { do: 'hold', what: 'p_warhorn', at: 'forsaken_wilds', where: 'far', sec: 45, of: ['uc_footman', 'uc_pikeman'], label: 'It is five to six. Blow it', lines: ['You blow it. On the left, forty cairns fall over.', 'They come down the hill in line. They look to the right. At you.', 'Forty. Not one of them asks why it was so late.'] },
]
```
Out: the forty pipes on the stone. Then his boast in the yard is unbearable, and the choice is worth a second's fear. This is a nine lying in a thorn bush.

### m_over, 7
Follow three signs and one is still in the same yard. Two men, one of whom hanged the other: this wants a thing with a smell. The hangman asks for "the fine cloth" as his last line. Let me have fetched it, and let me know what it is only at the end. Before the trail:

```js
steps: [
  { do: 'take', what: 'a colonel\'s shirt', n: 1, rate: .25, of: ['uc_footman', 'uc_pikeman', 'uc_drummer'], at: 'no_kings_land', label: 'Fine cloth, to strain the soup', on: [['horace_trapnell', 'Bring me a colonel\'s shirt, if you are out. For straining.']], then: [['it', 'It was the only clean part of him.']] },
]
```

### m_place, 8, wants one thing
"Whole to the brim" in a yard where nobody pushes me is no test. Leave the helmet in my hands for one more step, out where it matters, before the two brothers:

```js
steps: [
  { do: 'hold', what: 'v_barr_bucket', at: 'no_kings_land', where: 'way', sec: 40, label: 'Warm it up on somebody else\'s fire', lines: ['It has gone cold. You set it down on a dead man\'s fire.', 'Everything out in the wire has smelt the onions.', 'It is hot again. There is a finger in it. You take it out.'] },
]
```
Out: "And I ask you what they want for it." and its answer.

### m_button, 7
"Say nothing: he will come every evening, and dig every night." I do not know what that costs, because I have never dug with him. Instead of the three jars:

```js
steps: [
  { do: 'find', what: 'v_bell_grave', n: 3, as: 'dig', at: 'no_kings_land', where: 'way', wakes: 'uc_footman:2', label: 'Dig where he digs: {n} of {of}', lines: ['Lions by the hundred. Every one of them looks left.', 'Buttons in a boot. Somebody else was looking, before him.', 'He has dug here before. He has dug everywhere before.'] },
]
```
Now "say nothing" sends him back to a place I have been. It also stops this from being e_slips and k_steward over again: find, listen, choose, three times in three books.

### m_onions, 6
A desk with a name in it, a man on a bench, the end. And the horse is the best person in it! Dunmow has been waiting in the rain for his rider ever since. Instead of the desk:

```js
steps: [
  { do: 'slay', foe: 'uc_rider', name: 'Dunmow', title: 'Known by Name', size: 1.3, trait: 'runs', at: 'no_kings_land', where: 'way', label: 'Look for Dunmow where the King left him', on: [['it', 'Hoofs, going round and round in the rain. No voice.']], rise: 'No one is in the saddle. He has been told to wait.', fall: 'He stands still, for once, to be held.', then: [['it', 'A brass on the bridle: Dunmow. A wet chit: held by W. Skeggs.']] },
]
```
It bolts at half its life and one runs after it, a rule no book of mine uses. The horse brass I am paid with now comes off the horse. (`uc_rider` brings a rider; an empty saddle would have to be made. If it cannot be, the thing in the saddle is "Somebody Else, on Dunmow".)

### m_grave, 6
Two steps of standing next to a hole. The gravedigger's art is comfort, so let me try the goods: there is a Number Ten. The engine can lay me down now.

```js
steps: [
  { do: 'stay', what: 'v_bell_grave', pose: 'lie', sec: 18, label: 'Lie down in Number Ten, and wait for dusk', lines: [['it', 'It is square at the corners. You could get used to it.'], ['it', 'Dusk. All along the row they get up, and cough, and go to work.'], ['number_nine', 'New? It is damp on the left. Do not tell him. He does try.']] },
  { do: 'take', what: 'a dry plank', n: 4, of: ['uc_pavise', 'uc_footman'], at: 'no_kings_land', label: 'Dry planks for the left side: {n} of {of}', then: [['it', 'They were shields. They have kept other people dry.']] },
]
```
Then the two of them at the edge, with the cheese. A gag, an errand with blood on it, a pay-off.

### m_sum, 7
Clerks of the dead are the finest monsters this game has, and here I read over his shoulder. He has announced a total to the King. He will defend it.

```js
steps: [
  { do: 'slay', foe: 'bone_tallyman', name: 'The Clerk of the Fallen', title: 'Final', size: 1.25, trait: 'grows', at: 'haunted_library', where: 'way', label: 'Ask the clerk whether there is room', rise: 'Final means final! Lie down and be counted!', fall: 'Eleven thousand two hundred and five. Oh.' },
]
```
It goes after the lectern. He grows with everybody who falls near him: he is counting them. And his seal is what I am paid with.

### m_post, 6
It is the sequel to m_varley and I carry a letter from one good writer to another. The one real question is spoken aloud, and nobody asks **me**: "And what does Joan say?" Replace the wait and the letter:

```js
steps: [
  { do: 'choose', at: 'herrington_hollow', title: 'And what does Joan say?', lines: [['muriel_pollard', 'I have two answers. I can only pay for one stamp.']], opts: [
    { name: 'There is no hurry, Ned', usual: true, line: 'Joan goes on living, and so does he. Two dead people, very happy.', say: [['muriel_pollard', 'Then I had better see to the hen.']] },
    { name: 'Joan is dead. I am Muriel', line: 'She signs with her own name, for the first time in seven years.', flag: 'm_muriel_signed', say: [['muriel_pollard', 'I have not signed anything in years. How does it go, the M?']], end: ['She is called Muriel. She does not do poems. There is one in here.', 'How does one begin?', ['hero', 'Dear Muriel.']], hour: 'The seventh day. I have a letter to write.', book: 'A chaplain and a letter writer have told each other the truth. They are a good deal ruder now. They write twice a week.' } ] },
  { do: 'kill', n: 10, at: 'no_kings_land', label: 'She said: go and kill something', then: [['it', 'She has had her evening. The letter is dry.']] },
]
```
The first answer keeps the letter that is there. Out: "A chaplain. That would explain what he thinks a hen does.", only if the count demands it. I am against `kill n` in general. Here somebody has told me to, and it is funny.

### m_five, 7
The roll is called, the living answer for the dead, and I am a bystander. I too have died more often than I care to say. After the last line of the roll:

```js
steps: [
  { do: 'choose', title: 'He has come to a gap', lines: [['sim_colley', 'Three hundred and six. There is no name. It has rained on it.']], opts: [
    { name: 'Say: here', usual: true, line: 'You are on the list now. He will call it every morning, at five.', flag: 'm_hero_present', say: [['sim_colley', 'Thank you. I will write that you were late.']] },
    { name: 'Leave the gap', line: 'Somebody was there once. Let him have it to himself.', say: [['sim_colley', 'Yes. It is only manners.']], book: 'At five the camp answers for three hundred and five men. For the last one it takes off its caps.' } ] },
]
```

### m_stake, 6
Four thousand games, a prisoner tied to a chair, two dead captains who cheat so as to lose, and I drink tea behind the urn. For triple pay! Deal me in. This replaces the last talk; what Sim and Fenn say there goes into the first answer:

```js
steps: [
  { do: 'choose', at: 'no_kings_land', title: 'They have dealt you a hand', lines: [['it', 'Four cards. One is the queen. She has a boot print on her.']], opts: [
    { name: 'Drop her under the table', usual: true, line: 'The game goes on. Nobody wins him, and nobody has to give an order.', say: [['captain_sarn', 'Bad luck. Your deal.']] },
    { name: 'Play the queen', line: 'You have won him. Somebody will now have to give the order.', flag: 'm_fenn_home', say: [['captain_merridew', 'Oh. Oh dear. Then we are at war.']],
      steps: [{ do: 'slay', foe: 'uc_footman', name: 'A Captain of the Line', title: 'A Good Loser', size: 1.3, trait: 'twin', where: 'far', label: 'They have to give the order now', rise: 'Four thousand games I have lost! I was so good at it!', fall: 'Your deal.' }],
      end: ['You won him? Nobody has ever won him. I had money on that!'], book: 'Lancelot Fenn has gone home. The two captains are lying under one table, and each has let the other fall on top.' } ] },
]
```
`twin` was made for these two: there are two, and whoever is left fights for both. Two dead men furious at having won: for the finish of a town this is the right size. Out: "Scratch your nose before they tie you.", and the `say` of the first answer if it runs long.

### m_cart, 6
`kill 16` between two talks is a hole in the design. The joke is the exchange of the loads. Play that:

```js
steps: [
  { do: 'hold', who: 'eustace_bunce', where: 'way', sec: 45, label: 'Cover them while they change loads', lines: ['Mind the loaves. No, those are the loaves. That is a coffin.', 'They are the same weight, you know. It has been twenty-two years.', 'That is the last of them. Do not tell her how easy it was.'] },
]
```

## 3. The three best

- **m_news**: a cow, a hole, the end of a siege of ninety years, and then two words on a board. The bigger the deed, the smaller the line. It has the only laugh I got *for winning*.
- **m_wave**: I put the word together, and then I have to pull it. Reading becomes a deed within a breath.
- **m_front**: shine the boots, answer kindly, sit down beside what you did. No fight, and it needs none: the walk up the hill is my own doing.
- (m_relief stands level with them: with e_tap in Hell the only `order` in five books where the order means something.)

## 4. The book as a whole

**Too much:** The Camp of the Broken Banner. Nine quests, and what one does in it is stand next to people. "He has the bench next to mine", "I am at the next pot", "she looks every evening": the answer to every riddle lives twelve paces away.

**Too little:** the enemy as a person. One named foe in twenty quests, in a book about six armies. No banner taken, no gun turned round, no line that breaks. Ten kinds of soldiers were made for this war, and I meet one man by name.

**The two most alike in what one does:** m_over and m_onions: an old man at a pot asks me who somebody is, I look at one or two things, and the man on the next bench tells me who he was. (m_button is e_slips once more.)

**All talk and no blood:** The Camp of the Broken Banner. Nine quests, not a drop. The dead there are the friendliest people in the game. That is the point of the place, but then the road out of it must be the worst.
