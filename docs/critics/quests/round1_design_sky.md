# Round one, the quest designer: The Sky

Judged from the page and from the code that runs the steps (`src/quest/steps.js`, `traits.js`). **Nothing was played**: most of these places are not built yet. My question is only this: *what do I do, and is it any fun?* A cure stands as it would stand in the data; what is not named stays as it is.

A cure that brings three lines or more names what goes out for them. `both` and `pose` are steps' fields the engine has only just learnt (they lie in `src/quest/steps.js`, not yet in `QUESTS.md` or in the examiner).

It is the kindest book of the five, and it nearly floats away. A town hangs from gas over a mile of nothing, and in eight quests nobody so much as leans over the rail.

## 1. The table

| id | score | verdict | in ten words: why |
|---|---|---|---|
| y_oak | 9 | APPROVE | Pallbearers want to bury a polite man in a tree. |
| y_anchor | 8 | APPROVE | Goblins, sheets, a tug from above. A true little hold. |
| y_scare | 7 | REJECT | The scarecrow asks for a stand-in, and no crow comes. |
| y_number | 9 | APPROVE | Carry a sleeping head; every blow wakes the next number. |
| y_wadding | 8 | APPROVE | I bring him prayers to fire, and he reads one. |
| y_forty | 7 | REJECT | A guardian, a page. The page is great, I am not. |
| y_weight | 7 | REJECT | Follow, talk, choose. A body, and I never lift it. |
| y_moneyback | 8 | APPROVE | The silk falls at my feet, and I do that nightly. |
| y_fluke | 7 | REJECT | He climbs nine miles down, and I get a card. |
| y_tea | 8 | APPROVE | I lower a town by a mile for one cup. |
| y_rope | 7 | REJECT | One match after three talks. Then the best part is missing. |
| y_brawl | 6 | REJECT | A bar fight of six months, and I watch it. |
| y_feathers | 6 | REJECT | Follow feathers, overhear two gentlemen. That is all. |
| y_quilt | 9 | APPROVE | I fight the last light in heaven, and tuck it in. |
| y_holds | 8 | APPROVE | One stone, over nothing, all the way. Then his question. |
| y_queue | 8 | APPROVE | Two people keep each other's place. I end it. |
| y_star | 8 | APPROVE | Kill well: somebody up there is falling asleep. |
| y_wish | 7 | REJECT | Break ice, read, deliver. It reads better than it plays. |

Ten in, eight back.

## 2. The cures

### y_scare, 7
"I am afraid that I cannot sit down. I am holding off the crows." So I stand in for him, and holding off crows consists of standing still for fifteen seconds. There are crows in this game as big as a door.

```js
steps: [
  { do: 'hold', who: 'amiel', where: 'way', sec: 35, of: ['crow_coat', 'rook_nurse'], label: 'Hold off the crows while he eats', lines: ['Nobody asks a scarecrow for anything. You have no idea how restful it is.', 'Mind the big one! She has five eggs, and she is always cross.', 'Only she asks. Every night: let him come in. I hear it.'], then: [['hero', 'Then come in.'], ['amiel', 'What remarkable turnips.']] },
]
```
And the walk to the door goes over an empty field: two packs on it, please, for "Oh dear. Do excuse us."

### y_forty, 7
"I waited for the end of the verse." The best sentence in the book. But the guardian is one I kill anyway, in the same ship and for the same kind of letter as in y_wadding. What is missing is that I have to *say* it to her. After the page:

```js
steps: [
  { do: 'choose', title: 'She asks you to read it out', lines: [['hannah_pike', 'I have not got my glasses. Under J. What does he say?']], opts: [
    { name: 'Read it as it stands', usual: true, line: 'She sang. And he stood there with the match, and let her finish.', say: [['hannah_pike', 'He waited. Then he heard her. Then somebody did hear her.']] },
    { name: 'Stop after: sang', line: 'She need not know that there was time.', flag: 'y_verse_kept', say: [['hannah_pike', 'She sang. You have stopped. There is more, I can see that.'], ['hero', 'It is only the date.']], book: 'Hannah Pike has been to twenty-five doors. At every one she was asked what it says, and at every one she left something out as well.' } ] },
]
```

### y_weight, 7
A hundred and nine pounds, and I never have them in my arms. He carries her across whenever the wind turns. It turns now. After he has spoken, before the choice:

```js
steps: [
  { do: 'carry', what: 'v_oss_bundle', name: 'a hundred and nine pounds', both: true, who: 'zadok_sill', at: 'cloudharbour', where: 'side', to: 'gate', label: 'The wind has turned. Take her across', lines: { up: { who: 'zadok_sill', say: 'You take the head. I know what the feet are like.' }, out: { who: 'zadok_sill', say: 'There. She was never any trouble. She was a terrible cook.' } } },
]
```
`both`: two people, and one walks slower under her. There is no fight in it and there need be none. But then the choice is about something I have held.
(In a town only `to: 'gate'` can be reached. `'end'` never is: see e_minute in the book of Hell.)

### y_fluke, 7
Four steps of getting ready, then three places of waiting, then: "I am down. I came through the sheets." I *saw* those sheets in y_anchor. I want to stand under them. The last wait becomes two steps:

```js
steps: [
  { do: 'wait', places: 2, label: 'Nine miles is a long way down' },
  { do: 'hold', who: 'martha_dunnock', at: 'forsaken_wilds', where: 'gate', sec: 45, of: ['goblin_sapper', 'goblin_drummer'], label: 'Somebody is on the chain', lines: ['It is pulling. It has been pulling all morning. That is not a tug.', 'Boots! I can see boots! Mind the pillowcases!', 'He has come through the sheets. All of them.'] },
]
```
Two people who have only ever pulled at a chain, and I am there. From a seven to a nine.

### y_rope, 7
"Her knots will slip now. I had better go and hold the rope." The scene of the quest is the sentence *after* its end. She hangs over the rail, and nothing she ties holds. After the pipe:

```js
steps: [
  { do: 'hold', who: 'reuben_tapp', at: 'cloudharbour', sec: 30, label: 'Hold the rope with him', lines: [['lavinia_bight', 'It slips. It has never slipped. Who has been at my knots?'], ['lavinia_bight', 'Not there! Left hand! Idiot!'], ['reuben_tapp', 'She has said it twice now.']] },
]
```
In a town a hold rouses nobody, and here that is right: the enemy is the rope. A creak, and the rail tipping, would do it. The end is then one line: "Idiot, she said. Three times. To my face." Out: the cake and the hens.

### y_brawl, 6
Twenty men have hit each other since spring, an hour each, politely. I am told how it works, and then "take a turn" means that I stand beside it for twenty seconds. The engine has a `duel` in which nobody falls; it stands in the long line, and it was made for this table. Instead of the standing:

```js
steps: [
  { do: 'duel', who: 'burl_bramley', foe: 'press_brute', size: 1.05, at: 'cloudharbour', label: 'Take your turn. You have the hour till six', lines: { rise: 'Your left. No, your other left. Mind the chair.', win: 'Very nice. Same time tomorrow?', lose: 'Sit down. Put this on it. It is only a steak.' }, then: [['burl_bramley', 'Old Tunn went out to see to a rope. Keep my seat, he said.'], ['burl_bramley', 'So we keep it. We did not like to mention it to his girl.']] },
]
```
A duel has not been tried in a town with people about. If it will not go there, put the table on the landing outside the gate. **Without a blow this quest has no reason to exist.** With one it is the scene everybody shows a friend.

### y_feathers, 6
Three signs and an overheard talk, on the way to y_quilt, which is one of the best things in the game. A thread like that must not have a middle that one skips. The rope goes on up from the last mast. Let me go up it, to the nearest of the Islands Adrift, where the wind is, and whatever lives in the wind likes feathers.

```js
steps: [
  { do: 'hold', what: 'h_sacks', at: 'islands_adrift', where: 'way', sec: 40, of: ['ap_crow', 'ap_glider'], label: 'Hold the sack while he climbs', lines: ['A crow has got a brown one. That was Marigold.', { who: 'amiel', say: 'I am nearly there. I am so sorry about this.' }, 'The rope goes on up, with nobody pulling, for a long time.'] },
]
```
It stands between the trail and the two gentlemen, who then sit up there as well; Amiel's line becomes: "Oh. Good evening. What a well-kept meadow."

### y_wish, 7
Break the ice, read, hand it over. Two wishes in one piece, and one must not crack before the other: that is a rule, and it is not used.

```js
steps: [
  { do: 'carry', what: 'p_ice_b', name: 'two wishes in one piece of ice', rule: 'whole', at: 'comet_road', where: 'way', to: 'end', label: 'Bring them down without parting them', lines: { up: 'His lies behind hers. You can only read it through hers.', hurt: 'A crack. It runs between the two of them.', out: 'It has melted just enough. The back can be read.' } },
]
```
It stands between the breaking and the letter. The letter is then what comes out of the ice when I have got it down whole, and Miss Dram's ink runs for a reason.

### y_quilt, 9, and a trap for the builder
Aurion is the thing I fight, and in the next step I put a quilt round him. He must not burst. At the end of that fight an old man sits on the steps, as his land already tells it.

### y_tea, 8, by a hair
It is all in the town, and it is one ring of four things after two talks. What saves it is that the *town* sinks. If the builder cannot make nine decks go down through the cloud, it is a 6: then I have pressed four things and been told that something happened.

### y_moneyback, 8, one thing
Say: it opened. And I cut the flap, once. "Somebody must cut that row, every night": let the find be there again, unasked, whenever I pass. The best promise in the book is one that has to be kept.

## 3. The three best

- **y_number**: carry a head that is asleep; when I am hit it wakes and calls out a number, and somebody comes who has that number. Rule, joke, and grief are one object. This is the model for every carry.
- **y_oak**: the fight, the find, the escort: three steps that each make the last one sadder, and all of it told between two funerals.
- **y_quilt**: a chain of hens leads to the last fight in heaven, and the reward for winning is that one may tuck somebody in.

## 4. The book as a whole

**Too much:** Cloudharbour. Eight of eighteen quests are given there, seven of them (all but y_quilt) are played there and nowhere else. The people are a delight. One presses "talk" for an hour.

**Too little:** height. This is a book about falling, and in it nobody falls, hangs, slips or is thrown over. Named enemies: one in eighteen quests. The pirates have six trades and appear as a source of paper.

**One thing to copy:** `kill 12` in y_star is the only bare count in my five books that means something, because somebody is watching. The other four (k_general, e_seven, m_cart, c_from) should be cut, or be given somebody who watches.

**The two most alike in what one does:** y_wadding and y_forty: the same ship, the same guardian, and then a letter out of the pocket of whoever fell.

**All talk and no blood:** Cloudharbour. Not one step in it can hurt me. Let the brawl be a brawl, and the rope be a rope, and it will do.
