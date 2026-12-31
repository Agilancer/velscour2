# The keeper of canon on the welcome

Judged: `bless()` in `src/live/folk.js`, lines 332 to 342 as they stood in the working tree on 30 December 2026. Read against `docs/STORY.md`, `docs/QUESTS.md`, `docs/style/words.md`, `src/data/hollow.js`, `src/data/quests/long.js`, `src/data/quests/hollow.js`, `src/world/town.js`, `src/game/trade.js`, and his lines in the first game. Read only; not played. `long.js` and `hollow.js` below are the quest books in `src/data/quests/`, unless the path is given.

**6.5 of 10. NOT APPROVED.** The idea is right: the man who cannot lie is the first to welcome you, is far too glad, and runs away to the boots. Three of his lines and one of the hero's break something, and each is cured by changing a few words. With points 1 to 3 cured it is an 8.

## Must be fixed, worst first

**1. He lies. Line 336: "Then you get to meet everything for the first time! The bread, the forge, me."**
The hero lived there three winters (STORY 3.13), ate that bread, and was the only one he told about the buckles (STORY 3.14). He knows it is not the first time, and he cannot lie (STORY 6). The bread is the worst example he could pick: minutes later Bess says "And the dark one for you, same as always" (`long.js:37`), and the loaf is paid off at the supper (`long.js:4`, `:423`). What is new *to you* is true.
> `{ say: "Then it's all news to you! The bread, the forge, me. I'm almost jealous.", act: 'both' },`

"I'm almost jealous" stays. It is true, and better on the second reading: he would like to forget that Tuesday.

**2. The boots must not fit. Line 339: "They fit."**
The hero's own pair is elsewhere. The left is with the smith and comes back in `h_boots`, where the find is "Fits me like it was made for me" (`hollow.js:84`). The other stood behind the temple wall (`long.js:330`, `:336`). The thread ends on "Warm. Both of them." (`long.js:335`). If the boots fit on the first day, both are spent. And `hollow.js:86` asks "Which foot did you say was cold?", which the hero has never said anywhere. Here is the place to say it, without saying which foot:
> `['hero', "One foot's cold."],`

Line 340 must then answer it. He keeps this promise in `h_boots`:
> `{ say: "I'll see to that! Now hold still and I'll bless your weapon.", act: 'agree' },`
> `{ say: "It hits harder after. You'll want that down in the temple.", act: 'agree' },`

**3. He tells too much, twice. Line 332: "You're up! You're walking!", and again line 338: "when anybody gets up! I mean. Er."**
Line 332 comes before the hero has said a word about waking. It can only be said by somebody who has seen them lying down, so it is no turn of phrase (the test in STORY 5). It comes before `l_face`, whose whole point is that one is believed to be new here (`long.js:31`). It also uses up Pip's "Right. Get up now. You're the only one who does this part." (`hollow.js:184`). One slip a visit is his measure (STORY 6), and line 338 is the better one. Let the first line be about the gate, where he has just seen the hero come in. In a town where people arrive in sacks that is an honest thing to be glad of:
> `{ say: "You walked in! On your own two feet! Oh, that's marvellous!", act: 'cheer' },`

Line 338 may then stand. Better without "I mean.", which points at the slip (`long.js:4`: "Nobody ever points at any of it"):
> `{ say: "I'm pleased when anybody gets up! Er. How are the boots?", act: 'face' },`

**4. The comment on line 338 is wrong twice.** That he found the hero is told in `l_tuesday` (`long.js:330`), not in `l_buckles`, which says only that he made the irons and that they open from inside. And "as near as he comes today" is not so: line 332 comes nearer as it stands, and `l_buckles` can follow on the same visit (`long.js:54`: "No, I didn't answer your question").
> `// he was the one who found them (l_tuesday, STORY.md 3.14): the one slip of this visit`

## Should be fixed

**5. Line 335 tells what `l_face` tells.** "I woke up and I can't remember a thing" is followed within minutes by "I woke up on an altar. I couldn't remember my old name." (`long.js:33`). No fact is told twice (`QUESTS.md:70`). Leave the waking to Vane:
> `['hero', "My head's empty. I can't remember a thing."],`

**6. Lines too long for the paper** (84 letters, 14 words: `QUESTS.md:70`). Line 334 has 119 letters, 336 has 97, 340 has 115. Points 1 and 2 cure two of them. For 334:
> `{ say: "Homunculus the Proud, blacksmith and paladin of the Light!", act: 'sweep' },`
> `{ say: "And you're our new adventurer. Welcome to Herrington Hollow!", act: 'sweep' },`

**7. Could it come too late?** By the code, the scene waits until he has blessed a weapon. A player who walks by hand could perhaps hear `l_face` and `l_buckles` first and be introduced to him afterwards. Read, not tried: worth one test.

**8. `docs/STATUS.md:85` and `docs/critics/blessing.md:5`** still call it a scene of five lines.

## Line by line

| Line | True? | Verdict |
|---|---|---|
| 332 You're up! You're walking! | Yes, too much so | Change (3) |
| 333 Have we met? | The hero may ask. He does not answer, which is right | Keep, and its comment |
| 334 ...paladin of the Light! And you're our new adventurer. Welcome... | He believes the first (STORY 6; `src/data/hollow.js:8`). *New adventurer* is true: the exile was no newcomer, but never an adventurer. *New here* or *new face* would be a lie from him. A welcome claims nothing | Keep the words, split (6) |
| 335 I woke up... | Yes. The altar took name and deed | Change (5) |
| 336 ...for the first time! | **No** | Change (1) |
| 337 You're very pleased to see me. | The hero sees it | Keep |
| 338 ...when anybody gets up! | Yes | Keep as the only slip (3) |
| 339 They fit. | Against `h_boots` and `l_tuesday` | Change (2) |
| 340 ...down in the temple. | Yes. The first land, where the hero woke; the captain names it next | Keep the sense, split (2) |
| 341 What do I owe you? | Knows nothing, and is funny later | Keep |
| 342 ...back in through that gate, so I can shout welcome again. | Yes | Keep |

## Asked, and in order

- **"That gate"** fits. The forge stands beside the gatehouse (`town.js:16`), one starts there on every visit (`town.js:152`), and he looks up at whoever comes from it (`smithy.js:35`). One leaves by the portal at the other end and comes back in by the gate, so "back in" is exact.
- **Who greets first.** Nobody else is said to. "New face. Try to keep it." and "Welcome to the Hollow." (`src/data/hollow.js:98`) are said in passing on the first visit, and sound colder after him, which is right. `folk.js:68` (Wenna is the first one meets *after* Homunculus) agrees.
- **"How are the boots?"** is asked here and twice more in `l_buckles` (`long.js:47`, `:54`). It is his habit (STORY 6), and `l_tuesday` needs it to be one. Do not add another before the temple.
- **`l_buckles` afterwards** still works: he greets one he knows, and the altar is new to the talk between them. That is one more reason not to mention it here.
- The comment on line 333 is right.

---

# Round 2

Judged: the thirteen lines at `src/live/folk.js:332` and after, comments included, 30 December 2026. Read, not played.

**8.5 of 10. APPROVED.** Points 1 to 4 are cured. He says nothing untrue, there is one slip and only one, and the cold foot now has its place before `h_boots`.

| Line | Verdict |
|---|---|
| You walked in! On your own two feet!... | True, and gives nothing away |
| Have we met? · Homunculus the Proud, blacksmith and paladin! The Light hasn't said no. | True by his lights, and he still steps round the question. It does not touch `h_exam`, where he is examined much later |
| And you're our new adventurer! Welcome to Herrington Hollow! | True: new as an adventurer, not as a neighbour |
| I woke up without a memory. I'd have remembered that scarf. | Knows only what the hero can know, and is wrong in the right way: they had seen that scarf for three winters. It still tells `l_face` in advance (`long.js:33`), but the altar and the name are left to Vane. Let it stand |
| Then it's all news to you! ... Start with me. | True. No lie left |
| Everyone who gets up! Er. How are the boots? | The one slip. The hero has just said "I woke up", so it passes for an answer to that |
| One foot's cold. · I'll see to that! | Right: it does not say which foot, and he keeps his word in `h_boots` |
| Nobody's pleased to see you down in the Ruined Temple. | True, and the Verger will say so himself (`long.js:51`) |
| Nothing! Just walk back in through that gate. I'll be the one shouting. | True, and it is the gate one comes in by |

**The comments** are right: that they have met, that he went up in the morning (`l_tuesday`), and that the foot is remembered after `h_boots`.

**Lengths:** the longest is 76 letters, none over 14 words.

## Can a hand hear `l_face` first? Yes

- With a hand on the stick, or with Auto off, `quests.js:328` starts whatever offer one stops in front of. It never asks whether the smith has been seen. `l_face` needs nothing done before it.
- All of `l_face` is done inside the town (the roll, Bess, the pencil). When it is paid, `quests.js:161` calls up the next offer at once: `l_buckles`, from this same smith, on the same visit.
- The welcome is only started by Auto: `hero.js:125` calls for errands only when `s.auto` is on. Whoever plays with Auto off never hears it, and gets no blessing.
- On Auto the order is safe: `game.js:315` sees to the blessing first.

After `l_face` alone the welcome still holds. After `l_buckles` has been heard it does not: "Have we met?" is then asked of a man one has just talked to. It takes a hand, two quests and then Auto, so it does not hold up the approval, but it **should be cured**. When `l_buckles` is open or done, say only this:

> `{ say: "Hold still, hero! I still owe that weapon a blessing.", act: 'agree' },`
> `['hero', "What do I owe you?"],`
> `{ say: "Nothing! Just walk back in through that gate. I'll be the one shouting.", bless: true },`

Still open from round 1: `docs/STATUS.md:85` and `docs/critics/blessing.md:5` speak of five lines.
