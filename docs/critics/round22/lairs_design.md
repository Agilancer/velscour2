# Round 22, the quest designer with the eyes of an encounter designer: seven lairs

Judged from [`LAIRS.md`](../../LAIRS.md), from the code (`src/lands/lairs/`, `src/data/lairs.js`, `src/game/hero.js`, `src/game/game.js`) and from the pictures of this round, all of them the Paladin at 390x844. The measure is *What a great fight is* in [`epic_builders.md`](../../briefs/epic_builders.md), as in [round 21](../round21/great_design.md).

**Nothing was played by me.** The lengths are those in the paper, from auto-play. No cure below has been run. 8 is APPROVE, 7 is REJECT, and nothing was rounded up. Models and paint are judged by the other critics; I speak of them only where they hide the fight.

## 1. The verdicts

| | score | verdict | in one line |
|---|---|---|---|
| Button (`first_camel`) | 8 | APPROVE | Everything he does to me is love. He is half out of the picture. |
| **Noon** (`noon_field`) | **7** | **REJECT** | The men who fall are great. What they have become is not there. |
| **Aurion** (`silent_throne`) | **7** | **REJECT** | The saddest idea of the seven, under gold on gold on gold. |
| The Mire Mother (`mire_mother_hole`) | 9 | APPROVE | One look: she has a house on her head, and keeps it level. |
| The Bride (`bride_gaol_lair`) | 8 | APPROVE | Three words, three fights. When she turns round, one must see her. |
| The Hundred-Legged King (`hundred_legs`) | 9 | APPROVE | The room shuts, and the room was him. |
| **Kragmaul** (`kragmaul`) | **7** | **REJECT** | The funniest of all, and red marks on a red blanket. |

**7 judged: 4 approved, 3 rejected.** None of the three is rejected for its idea. All three ideas are 9. They are rejected because one cannot see them.

## 2. Side by side

| | the idea in five words | seen in ten seconds? | worse in an interesting way? | shelter | what a finger presses | body before floor? | the end | call a friend? |
|---|---|---|---|---|---|---|---|---|
| Button | He is so very glad | yes, with *"Up! Up! Up!"* | yes: the caravan comes up; then the wind is back | a cart, the stake, and in the storm he himself | his nose | yes, he does it like a dog | *"Was I good?"* *"Good."* | yes, for that end |
| Noon | Every man comes down somewhere | the falling yes, he no | yes: through the wall, then the yard gets up | the washing, once each | the dinner gong | no: he has no head one could find | they fly home, one was asleep | yes, for the washing |
| Aurion | He burns so nobody worries | that he burns, yes; that he is tired, no | yes: the floor goes, then he lies in her bowl | the light of his own lost wing; the steps; he | the bowl | hidden by his wings | an old man on the steps | not in this picture |
| Mire Mother | She holds his table level | yes, at once | yes: the roof falls in, then the hut is in her lap | the light of his window | the rent, later his cup | yes, arms as long as the pond | the thumb under the house | yes |
| Bride | Every No is a blow | yes, with the second No | yes: out of the frame, then she turns round | a porter's box, her empty frame, she herself | the bolt of a door | yes, the sleeve goes up first | one last No, for all of them | yes |
| Hundred-Legged King | The walls are the monster | yes, as he gets up | yes: smaller, then the lamp is in his mouth | where the lamp is | the bell of a door without a house | yes, the wall runs before it bites | a hundred legs fold, all the way round | yes |
| Kragmaul | The floor is his blanket | the blanket yes, he no | yes: a thinner blanket, then a foot | breakfast, a pillow, a slipper | the night light | the knee yes, but beside the picture | *"Then there is time."* | yes, for breakfast |

## 3. Two faults in the engine that touch all seven

Both were found by reading, both are small, and both are worth more than anything I say about a single lord.

### In a shelter the hero stops fighting

`Lair.fetch` gives back the hero's own place while he is to stay in a shelter (`hold`). `hero.js` makes of that `return this.toward(arm)`, which is no step at all, **and it returns before he looks for anybody to strike**. So on auto he stands behind the cart and watches, for as long as the shelter counts:

| deed | he stands idle | and the lord is softer in it |
|---|---|---|
| Button, `walkies` | about 10.6 s | |
| Aurion, `dims` | 6.7 s | +30 for 4.8 s: nobody uses it |
| Button, `storm` | 5.8 s | |
| Noon, `noon` | 4.7 s | |
| Button, `shake` | 3.9 s | |
| Kragmaul, `turns` | about 3.4 s | |

It is dullest for those who watch, and costs those most who could strike from where they stand. **I hold it for a part of the wizard's 158 to 229 s**; how large a part has to be measured, not believed.

```js
// play.js, fetch(): say that he is to stay
if (hold) { const q = this.here ||= { still: true }; q.x = h.x; q.z = h.z; return q; }
// hero.js, auto(): he stays, and strikes whoever is within reach. Never a leap, never a charge
if (arm?.still) { const t = G.boss, g = t && !t.dead ? this.dist(t) - this.r - t.r : 99, k = this.choices().find((k) => !['leap', 'dash', 'blink'].includes(k.kind) && g < range(k) * .95) || this.basicK();
  if (g < range(k) * .95) this.use(k, t.x, t.z, t); return { x: 0, z: 0 }; }
if (arm) return this.toward(arm);
```

That is the thought, not finished code: `choices()` knows nothing of whom a heal or a summons is for, so those stay with the rule that stands there now.

**Then the wizard.** Measure all seven again. Whoever is still over 170 s is not helped by less life for the lord, or the barbarian is done with the Bride in 50 s instead of 73. Help the one who is late, and only him:

```js
// play.js, update(), while mode is 'fight': nobody notices it, and nobody is slowed down by it
const late = (this.G.t - this.t0) / 150 - (1 - f.hp / f.hpMax); f.late = clamp(late * 120, 0, 40);     // in hurt(): d *= 1 + (u.late || 0) / 100
```

Goal at the level of the land: 90 to 170 s for all three, no more than 1.6 times between the quickest and the slowest. Today with the Bride it is 2.8 times.

### What he leaves falls before he has said his last word

`G.kill` calls `loot.from(u)` for everybody. A lair calls it once more in `leave`, after the ending. So seven things fall **at the first moment of every ending**, with beams and name plates, and seven more at the last. In the pictures seven plates lie over the Mire Mother while she says *"He never spilt a drop."*, and five over the old man on the steps.

```js
// game.js, kill(): a lord of a lair leaves what he leaves when his story is over (leave())
if (!(F.boss && this.lair)) this.loot.from(u);
```

If fourteen things are meant, `leave` gives fourteen. And in `fell()`: put out what he was just saying (over the dying King stands *"Elbows off the table."*, and *"I kept it warm."* is in none of the three pictures), hold back every plate, every new page of the vermin book and every title at the left until `leave`, and put out the hero's own shield and shards.

## 4. The lairs one by one

### Button, 8, APPROVE

No blow here is meant ill, and every one of them is dangerous. That is one idea for eight deeds, and each deed is something a dog does. The storm, where he lies down across the wind and calls one behind him, is the best shelter in the game. *"Was I good?"* is worth the way.

1. **He is cut in half.** In `nose`, `bring`, `shake`, `walkies` and `storm` he stands at the left edge, half outside. `static LEAN` from .34 to .5, and `EYE` to `[1.34, 1.40, 1.40]`: he is as high as a church, and longer than high.
2. **Orange on orange.** The storm's mark is the whole floor in the colour of the sand. `EDGE` to `[2.6, .25, .12]`, deep red, with a dark line.
3. **The storm's three rings** look like a sign on a bottle. One pale shape on the ground, as long as he is, that begins at his belly. The sand flies past it on both sides.
4. **`walkies` lasts 9.4 s.** One turn and a half round a post, and one stands still. One turn: `all = TAU`. The leash hums higher as it comes nearer.
5. In the ending he is as white as plaster, and the word *"Good."* lies on him. No light of a blow on him from then on, and the word over the hero's head, for it is the hero who says it.
6. He fights in the middle and the carts stand outside. When he shakes himself he should first run to where at least one cart is within 8 m of the hero.

### Noon, 7, REJECT

A man comes down, sits up and holds out his contract. At noon they all come at once, and one stands under somebody's washing, once for each sheet. Those are two of the best minutes in these seven.

**But in six of thirteen pictures Noon himself is not to be seen** (`noon`, `dinner`, `herd`, `turn1`, and all but gone in `groan` and `below`), and in three more he is under the hero's fire. What remains is a yard with red rings.

1. **The picture has to hold him.** `static LEAN = .55`, `EYE = [1.36, 1.40, 1.45]`. If the hero stands under a sheet further than 9 m away, Noon comes to within 9 m before the deed begins.
2. **He needs a front.** One man at the top of the heap is the one who speaks: head and arm free, the contract in his hand, bright. He turns to the hero first, then the heap. He points where the blow goes. Now nothing in the body tells anything.
3. **`herd` and `below` are lanes and rings.** `herd`: they do not roll through an empty yard. *He* falls apart into them on one side and is put together again on the other; for that second he cannot be hit, and nothing of him is left behind. `below`: hands come up first, .5 s, then the ring.
4. **When it is noon he goes for the washing too.** He pulls down the sheet next to him: *"We would like some shade."* Three left. So the shelter becomes less by his hand and not only by use.
5. The whole yard in one red with no edge says nothing. A clock says it: a shadow runs round the yard from the stake of the gong in 2.6 s, and when it has come round, it is noon.
6. The gong is the only press, rests 30 s and lies at the far left. Good as it is; let him turn his front to it before it can be struck again.
7. **Ten levels above, he lasts longer than at his own level** (158 to 187 s for the Paladin, not 120 to 133; 241 for the wizard). See section 5.

### Aurion, 7, REJECT

Nobody else in this game lies so kindly. *"It is perfectly warm."* *"I was not asleep."* The one warm place in the dark is a wing he has lost: one is saved by what it costs him. I would call a friend for that alone, if I could show it to him.

1. **Nine wings are nine sheets of yellow glass over the fight.** The hero stands behind them, the lord's own body cannot be found, his face is in no picture. The wings on the side of the eye go to .25 or fold as soon as they cover the hero or a mark; his chest, head and hands stay solid and are lit.
2. **The bowl takes half of the phone.** From 35 % on he is a finger's breadth of a man at the upper edge, under his own bar, behind a pink hill. Bowl to .62 of its size (`STEPS` with it), or cut away on the side of the eye; and he does not lie *in* it, he sits on its rim with his feet towards us. *"One is quite enough."*
3. **Gold wings, gold fire, gold marks, gold numbers.** His marks get the one colour he never has: `EDGE` deep blue-violet, `[.7, .35, 2.4]`. The hero's numbers over 100,000 are the largest thing in the picture: half their size in every lair.
4. **That he is tired must be seen.** He is up one metre and a half in the first part, .15 in the second. Let him sink a little after each blow, catch himself and smile. After each `warm` one feather falls and stays. How many wings are left can be counted under his bar, in place of `Stagger`.
5. **`idle` bends the hero's harm to a clock** (98 s, down to .15 of it). That is the fault of the last battle in small: whoever is strong is quietly held back. Lower limit -45 in place of -85, and it counts what the player did: each time the bowl is lit, five seconds.
6. From 35 % on there is nothing to press (`this.k < 2`). *The crack in the bowl:* a hand on it, and the green light comes 2 s sooner. *"Oh. You do know."*
7. **The end:** he sits in the upper middle, small, half see-through, with five name plates on his head. See section 3. Then the eye goes to him: zoom .6 for the line, nothing else in the picture.

### The Mire Mother, 9, APPROVE

This is how it is done. A house with a light in it, on the head of somebody who will not spill the soup. One understands her before she has moved, one knows why she is angry, and when she turns round one stands in the light of his window. At 70 there are stars in the water. At 35 she takes the house in her lap, and one feels like somebody who has come for the rent.

1. *"There, there."*, *rain* and *stars* are the weakest three: rings. In the third part let `stars` go and put `rug` in its place with two gaps; one trick, more of it.
2. Her face lies under the bar. Everything 1.2 m further down in the picture.
3. In the third part the hut covers her entirely. Let her look over the roof: chin on the ridge.
4. At the end nothing at all may lie on the thumb. That is the picture. It has a loot plate on it now.

### The Bride, 8, APPROVE

One word, two words, three words; and one already knows how many blows are coming. The best clock of all seven, for it needs no reading. The doors that rattle give the finger a reason. The empty frame as a shelter from people who stare is clever, and nobody has to have it explained.

1. **She turns round, and one sees a veil.** For two thirds of the fight she keeps her back to everybody. *"You may look."* has to pay for that. In the pictures after it she is white from the hero's blows, or dark red cloth, and I could not find a face in any of them. The eye goes to her for 1.6 s, zoom .62; the veil goes up, a light on her face, the key between her teeth. Nothing hits.
2. **From 35 % on no door rattles** (`rattle` only while `k < 2`). But that is just when they can no longer see her. Let one rattle, and when it is bolted she says it without having been asked: *"Thank you. No, really."*
3. **The box is at the right edge, under the buttons.** Both boxes 2.5 m nearer to the middle.
4. **The barbarian needs 73 s, the wizard 207.** See section 3. The barbarian is under the 90 that were asked for: `stands` from 16 to 18 once the wizard is cured, not before.
5. *"No visitors."* and the first *"No."* lie under the name of the place. See section 5.

### The Hundred-Legged King, 9, APPROVE

The wall gets up. Then he says what two people said at supper for thirty years, and one of them is dead and lies in the corner. *"Shut the door. There is a draught."*, and the room really shuts. The lamp is the shelter, he eats the lamp, and then one has to stand before his mouth. That is the best third part of the seven: the same rule, turned round.

1. In the first part his head hangs under the bar, far off and small. `SEAT` 1.5 m nearer, and he comes out for every line and goes back.
2. The ring of the shelter is drawn, though the lamp is there. Let the *lamp* say it: it burns up and its light ends where it is safe. The ring may go.
3. The bell rings and he asks *"Somebody at the door."* The third time nobody has come, he should look himself, and turn his back on one for 2 s. *"There was nobody. There never is."*
4. The table looks like a pie from above. One must be able to see two plates.
5. The last line and the lamp he gives back were in none of the three end pictures. Take one at 1.2, 2.6 and 4.0 s after the fall.

### Kragmaul, 7, REJECT

Whoever fights him is a fly on somebody's bed. *"Five more minutes."*, and one stands on his breakfast tray while he turns over. The nightcap, the slipper, one minute to seven. No other game has this.

1. **The marks cannot be seen.** `EDGE` is orange-red, and the blanket is patchwork in red, orange and brown. In `charge` I could not find the lanes at all. Bone white with a dark edge: `EDGE = [2.2, 2.1, 1.9]`, and the blanket takes .30 of its red away wherever a mark lies on it.
2. **He has no face until he is dead.** All through the fight one sees a hill of wool, and a nightcap behind the life bar. In the ending he bends down and is wonderful. Bend him by 24 degrees from the beginning, pull the blanket down to his chin, and let `TILT` be .60. His eyes are shut in the first part, one is open in the second, both in the third.
3. **The knee has to be in the picture.** *"Left wing, forward!"* is told by a knee at 9.2 m to the side; the phone shows about 6. Knees to `s * 6.4`, lanes with them, and the knee goes up under the blanket for a full second before the wave runs.
4. **The foot too.** *"Boots!"*, and no picture shows a boot: he stamps at the left behind the flask. Foot to `(-5.6, 6.2)`.
5. His left is not mine. That is a good trap, once. The hand that points has to be seen, or it is only unfair.
6. **When he dozes off** in the dark it should be told by more than a word: the whole blanket sinks and rises, slowly, and the hero with it.
7. Ten levels above, the Paladin needs 59 s. Good. Leave it.

## 5. What all share

1. **The first line of every one of them is lost.** The name of the place stands large in the middle for the whole of `up`, and *"You came back! I stayed!"*, *"No visitors."*, *"Is it seven?"* lie under it. It is the line that says who he is. Name of the place while one walks in, gone before it shuts; nothing in the middle from `enter()` until the second deed.
2. **He gets stronger with the hero, so nobody ever feels strong** (`night(Math.max(P.level, s.lvl), 1)`). Whoever comes back ten levels later needs as long as before, with Noon and Aurion longer. Half the way is enough:

```js
night(s, P) { const up = Math.max(0, (s.lvl || 1) - P.level); G.night = night(P.level + Math.ceil(up / 2), 1); G.lvl = G.night.lvl; }
```

3. **A blow turns the whole lord white or pale blue.** Button, Noon, the Bride, Kragmaul, the King: in every second picture he is plaster. Rim only, .12, and never added up. The third critic says the same; it is also a fault of the fight, for a white body tells nothing.
4. **The Paladin's own bubble** bends a third of the picture like a glass ball (Aurion, Kragmaul). In a lair: no bending, .3 of its strength.
5. **The lord stands under his own bar.** Name, bar, `Stagger`, a line of the place, his line: that is the upper quarter, and there his face is. The line of the place (*He is the house*) goes; `Stagger` comes only when it is over half.
6. **Every shelter is a thing, and that is right.** But a blue or gold ring is drawn round each. Let the thing itself be bright and draw the ring only the first time somebody meets him. After that one knows.
7. **One deed too many.** They have seven to nine. In each there is one that any guardian could do: `drips`, `fly`, `feathers`, `rain`, `below`. It is not wrong; it is where one looks away. When in doubt, one less, and the best one twice.
8. **What they do better than the Grateful and the last battle:** the place changes at 70 and at 35 in all seven, each time by *his* hand and for a reason. Keep that against everybody who wants it cheaper.
9. **Three cost a quarter more to draw than allowed.** From the design: Noon can do without half of the men in the yard, and Aurion without the wings on the side of the eye. Both would be better fights.

## 6. In this order

1. Whoever stands in a shelter strikes from there. Then measure all seven again.
2. What he leaves falls after the ending, and nothing lies over an ending.
3. The first line is seen: no name of the place over it.
4. The light of a blow is a rim. The Paladin's bubble is thin.
5. Kragmaul: white marks, a face, knee and foot in the picture.
6. Aurion: wings that let one through, a smaller bowl, marks in violet, no clock against the strong.
7. Noon: a front, and an eye that holds him.
8. Button in the picture whole; the storm's shelter in one piece.
9. The Bride's face.
10. Half a level for each level, and help for whoever is late.

**The three best of all:** she turns round and one stands in the light of his window; *"Shut the door. There is a draught."*; *"Was I good?"*

**Not seen:** anything in motion; the wizard and the barbarian; 844x390 and 1280x720; every sound. In particular I could not judge whether the heart of each deed is heard before it is read.
