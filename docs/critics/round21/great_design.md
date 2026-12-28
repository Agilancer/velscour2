# Round 21, the quest designer with the eyes of an encounter designer: the last battle and the six Grateful

Judged from the papers ([`THRONE.md`](../../THRONE.md), [`GRATEFUL.md`](../../GRATEFUL.md)), from the code that runs the fights (`src/lands/throne_above/`, `src/quest/great/`) and from the pictures of this round. The measure is *What a great fight is* in [`epic_builders.md`](../../briefs/epic_builders.md) and section 6 of the two papers on events.

**Nothing was played by me.** The lengths are those written in the two papers, all of them from auto-play. There is no picture of any of the three finales while it is fought: those three are judged from the code alone. No cure below has been run.

8 is APPROVE. 7 is REJECT. Nothing was rounded up.

## 1. The verdicts

| | score | verdict | in one line |
|---|---|---|---|
| The Lord | 9 | APPROVE | He sits, and one is afraid of a man who sits. |
| The Demon | 8 | APPROVE | The chair wants me. The place forgets it too soon. |
| **The Alpha** | **7** | **REJECT** | He pulls up a world, and it looks like a tile. |
| The Omega | 9 | APPROVE | The best picture in the game, and the best excuse. |
| Finale: Dynasty | 8 | APPROVE | The tide has one dry spot. Nothing to press. (*code only*) |
| Finale: Eclipse | 8 | APPROVE | Stand in the only light there is. (*code only*) |
| Finale: Cathedral | 9 | APPROVE | I push his church over on him. (*code only*) |
| The last scene | 8 | APPROVE | The best ending I know of; the coat must lie on him. |
| **The last battle as a whole** | **8** | **APPROVE** | Worth the road. Not yet a test of whoever walked it. |
| On the Stairs | 8 | APPROVE | The best idea of the six, and nobody sees the stairs. |
| The Margravine | 9 | APPROVE | Everything is right, and one is afraid of a hug. |
| **The Earl** | **7** | **REJECT** | A fine idea inside a green heap. |
| **The Sultan** | **7** | **REJECT** | He cannot be hurt, and he throws things meanwhile. |
| The Twins | 8 | APPROVE | The funniest fall. The finger is seldom in the picture. |
| **The Countess** | **7** | **REJECT** | Nobody can see which of the four is meant. |

**14 judged by themselves: 10 approved, 4 rejected. The whole: approved.**

## 2. The last battle, form by form

| | the idea in five words | seen in ten seconds? | worse in an interesting way? | shelter | what a finger presses | body before floor? | the picture at the end | call a friend? |
|---|---|---|---|---|---|---|---|---|
| Lord | He does not get up | yes, at once | yes: the light from the keyhole begins to walk, then his sleeve burns | rows of floor that stand up | the table laid for two | yes: he pours, lifts a finger, lays | he gets up | yes |
| Demon | He wants you sitting down | yes: the first haul says it | half: faster, two chains, more fire; the floor is as before | none that has a name | a foot on the humming chain | yes: he takes hold, the chain hums | he puts somebody in it, and it lets go | yes |
| Alpha | He pulls the world up | in the code yes, in the picture no | no: faster, and two lumps | the lump he pulled up | a shoulder to the lump, and it drags him | yes: he hauls, then it comes | he goes down over his own chain | not yet |
| Omega | He has his hands full | yes, and one laughs | nearly: the door opens at each blow, but shuts again as far as before | the gaps between three breaths | lean on the door | yes: the arm leaves the door | the door | yes, for the picture alone |
| Dynasty | Eleven toasts, one dry spot | should be | no: the same three bowls each time | the bowls | nothing | he strains, 2.4 s, and the tide creeps in | the tide goes out | perhaps |
| Eclipse | One light, and it moves | should be | the pull, and things that fall in the dark | the light | nothing | he strains, 1.5 s | the light comes back | perhaps |
| Cathedral | His church falls on him | should be | the pillars grow less, then new ones grow | out of the line it falls along | the pillar | he strains, and the bell rings | the pillar lies on him | yes |

### What is right

- **Four forms, four ideas, and none is the last one with more life.** Sits; seats you; pulls; holds a door. That is rarer than it sounds. Most last bosses have one idea and three colours.
- **The voice is the clock.** One line, one deed, always. After two rounds one plays by ear.
- **The chains.** From the Omega's *loose* blow whoever is on the tablecloth is worth something: a chain somebody holds does not fall. A hundred levels of names are a thing one can see. Do more of this, not less.
- *"You are helping. Why are you helping?"* is the best answer a boss gives to a press in this game.

### Cures

**The Demon, 8.** At 70 and 35 % the light changes and the place does not. His own idea has the cure in it: the seat.

- At 70 % the first seat that shut stays shut and stands there. At 35 % there are three. Behind a seat no chain can haul you: that is the shelter this form does not have. `walls` exists already and only the Lord's rows use it.
- When he is tripped within 4 m of a seat, he falls on it and breaks it: 3.2 s down becomes 4.4 s. Then one trips him *somewhere*, not only *sometime*.
- Line at 70 %: *"Those are taken. Choose another."*

**The Alpha, 7, REJECT.** The deed is right: he pulls, it comes, it stays 9.5 s, one stands behind it when he shouts, one can push it home and it takes him along. The picture is a flat, greenish slab about as high as a knee. One does not hide behind a doorstep, and nobody sees that it was somebody's country.

1. The lump is at least 3.4 m high to the hero's 1.8, and something stands on it that one knows. No new model is needed; take what the lands have: a gallows (marches), a bell frame (peaks), a street lamp (hell), a house front (vale), a mast (fen), an anvil block (forest). One for each pull, never the same twice in a fight, and it stands a little crooked.
2. He says whose it is, before it lands: *"The marches. They were not using it."* / *"The fen. Mind the drip."* / *"The peaks. Listen, it still rings."*
3. **70 %:** the first lump does not go down after 9.5 s. It stays. The place has changed.
4. **35 %:** he takes it back. Once, and once only, he pulls the lump away *while* somebody stands behind it, 1.6 s before the shout, and another lies ready 7 m off, on the side away from him. *"That one was mine."* It is the one moment of this form somebody will tell.
5. The shout with no lump on the floor must not turn into a common stamp. Let him pull first; the shout waits.

**The Omega, 9.** The joke is that every blow costs him the door. So the door has to be the clock of the form. Now it falls back to `.02` after each blow, at the end as at the beginning.

```js
// omega.js: what the door never shuts past again. use this.ajar wherever .02 stands now
get ajar() { return [.02, .06, .12][this.k]; },
// and the press, or it would be open to a finger all the time from 70 % on:
want: () => this.k > 0 && this.gate.open > this.ajar + .02,
```

At `.12` the three breaths are .10 rad wider each, but the gap between two never narrower than 1.6 m.

**Dynasty and Eclipse, 8.** Each needs its press, as the Cathedral has one. And the Dynasty should lose a bowl with every tide, down to one: now the third tide is the first one again.

- *Dynasty:* a bowl can be knocked over. The place stays dry as before, and the blood in it runs at him: head down 3 s. *"That was a good year."*
- *Eclipse:* the nearest lamp can be lit. A second light for 6 s, 2.4 m wide, so two people in a story could stand in it. *"Leave it. I was nearly asleep."*

**Take pictures of all three while they are fought**, two each, 390x844. Until then the 8, 8 and 9 stand on paper.

### The last scene, 8

As a scene it is a 10: shirt sleeves, twelve who hold on, a tablecloth with an empty row, *"I would have done Thursdays."*, breakfast, the coat. No blow, no shout, no loot in it. Not a word should be changed.

The pictures take two points off:

1. **The coat.** In the picture that carries *"She lays the coat over him"* it is a stiff dark board above his head, and Lisandra behind it is a grey knot. It has to be cloth, and it has to be seen lying on him, from the shoulders to the knees, for two full seconds with nothing else moving. If the cloth will not fall, cut: she bends, 0.4 s on Captain Vane's face, back, and it lies there.
2. **His hair and face.** From near by, two brown ribbons beside a flat pink face. This is the only time in the game one sees him as a man.
3. The hero is not in it. After a hundred levels he should at least be somebody's back. Put him at the lower edge, small, weapon stowed.
4. The hero's blue shards still hang in the lower left. All effects of the hero go out before the first line.
5. **One touch.** The player does nothing in the whole scene but wait. Let the hero hand him the cloth: it glows, a finger gives it; after 4 s it happens by itself. No choice, no reward. The last thing one does in this game should be to give somebody something.

## 3. The last battle as a whole

**Is it worth a hundred levels?** As a story and as a picture: yes, without reserve. Everything the lands planted comes back, the names most of all, and it ends with a man being covered up instead of a chest.

**As a fight for somebody who has spent a hundred levels getting strong: not yet.** In `only.js` the damage done to him is bent to a clock. Whoever is ahead of `LASTS` hurts him down to `.22` as much, whoever is behind up to 4 times. It keeps the forms between 62 and 101 s for everybody, and that is a good reason. It also means:

- Level 110 needs 100, 83, 81 and 94 s. Level 100 needs 99, 83, 81 and 92 s. **Ten levels are worth nothing.**
- **Every press is eaten again.** The table, the chain, the lump, the door give him 40 to 60 % more harm for some seconds; a moment later he is *ahead* and the clock takes it back. The same with the light of the keyhole: the hero takes double in it, and gains next to nothing.

The player will not know why. He will only say: *"it made no difference what I did"*. This is the worst fault in the battle, and the cheapest to cure. Keep the clock, but let it count what was done:

```js
// only.js
helped(sec) { this.fought = (this.fought || 0) + sec; },      // the story is so much further on
// one press: table 5, chain 5, lump 7, door 6, pillar 8. In the keyhole's light while he is hit: helped(dt * .6)

// how strong somebody is: what he would have done without the clock, taken over the last form
// raw: sum of (H.d[0] + H.d[1]) / 2 / u.hpMax before k, set back to 0 in use()
const alone = this.fought / Math.max(.05, this.raw), lasts = this.C.LASTS * clamp(Math.sqrt(alone / this.C.LASTS), .65, 1);
```

A hero just strong enough keeps his 80 s. One who is far too strong gets 52 s, and has been seen to be strong. Whoever presses well saves 10 to 15 s a form. Test with a hundredth and a hundred times the damage: never under 45 s, never over 150.

**Is it the best fight in the game?** The best *battle*: yes. Best picture (the Omega), best joke in a fight (the same), best end. As one single fight, move for move, **the Margravine is still better**: one sees all of her, one knows in two seconds what she wants, and what one does counts. With the clock cured, the Alpha's lumps and point 1 of the next section, the last battle passes her.

**Its shape.** 7 to 9 minutes from the door to the last word is right. Between the forms 2.6 s each for 4 to 12 people is the longest stretch without a hand on the game. From the second visit: all of them in one shot, 3 s.

## 4. What lies over both, and must be cured first

1. **The voice is the clock, and one cannot read it.** *"Judgement"*, *"Divine Smite"*, damage numbers and banners lie on the spoken line in most pictures; over the Omega the line lies on his life bar as well. While a line of his is up: no name of a skill, no banner, and no number within 60 px of the box. The numbers lose.
2. **The hero hides the fight.** Pillars of light and fire cover the marks and half the lord. In these ten fights the hero's own floor effects fade to 45 % where they lie over a told mark, and the edge of a mark is drawn last, over everything.
3. **Red on red.** The throne's floor is lit red and the marks are red. The deadliest thing must have a colour the floor does not have: bone white with a dark edge, for all four forms.
4. **Toasts.** *Bone Dust*, *Nail Mace*, *Sexton's Terrier*, a quest's next step: all of it pops up in the middle of the fight. Hold everything back until he lies down, then show it in one go.
5. **The hint takes the top fifth.** A name of two lines, the bar, three lines of hint, then his line: a third of an upright phone before one sees a lord. The hint goes when he first speaks, or after 4 s.

## 5. The six Grateful

| | the idea in five words | seen in ten seconds? | worse in an interesting way? | shelter | what a finger presses | body before floor? | the picture at the end | call a friend? |
|---|---|---|---|---|---|---|---|---|
| Stairs | He walks, and must not arrive | the walking yes, the stairs no | yes: treads with a gap, then two steps at a time | the gap in the tread | the cart before his knee | yes, a leg is a good clock | the flight comes down | yes, if one saw the flight |
| Margravine | Her arms close: be elsewhere | yes, in two | yes: sleeves as walls, then the bed grows small | she herself, close to her | the cart into her arms | yes, the best of the six | she has something to hold | yes |
| Earl | Worse round him, better he | no | the floor goes bad for good: yes | the dry middle of the bath | the medicine | hardly seen | a heap | no |
| Sultan | One never fights him | yes | 3 men, 4 men, then himself, and then he is like anybody | none | the coin | the hand yes | a heap | the first time |
| Twins | Whoever is pointed at is safe | told yes, seen no | yes: at a third both, and both strike | none | the letter | yes, the finger | each waits for the other | yes |
| Countess | Four things, and none finished | no | more of it, two of them real | none | the cup | in the code yes, in the picture no | a heap | no |

### On the Stairs, 8

A boss with somewhere to go is worth more than any new blow. **In none of the pictures is there a stair.** The stake of the fight is outside the picture.

1. At the start and at 35 % the eye goes along his way to the flight and back, 2 s, nothing hits. A light stands at the top.
2. Under his bar a row of steps, as many as he has left (at most twelve); one goes dark with each stride. When he sits, they stand still. No words needed.
3. Four steps from the end: *"I can see it from here. Thank you."*

### The Margravine, 9

Leave her alone. Both sleeves rise, both close, 2 s; the way out is to go *nearer*, and that is against everything one has learnt. The bed that shrinks from 21 to 13 m stays shrunk. One small thing: the opening of the arms should be in the upright picture whole; `eye` 1.7 while she holds, as she is wider than the phone.

### The Earl, 7, REJECT

The idea is an 8: what grows round him makes him well, and whoever cuts it gives him the illness back. One cannot see it. A pale green heap without a face, black holes in the cloth, growths one has to look for, and a trolley of bottles in front of it all. He was also the shortest, with 82 s for the Paladin.

1. **The growths:** half as big again, wet and lit from inside; the thread as thick as an arm, and a lump runs along it to him every second, faster as the 13 s run out. That is the clock, and one needs no hint.
2. **He is the bar.** Healed: he swells, sits up by 12 degrees, colour in his cheeks, *"Thank you. I feel so much better."* Cut: it runs back along the thread, he shrinks, grey, and coughs up what it was. On the floor, plenty.
3. **His face** to the hero for the first 4 s and each time his head is down, with a light on it. The bottles go behind his other shoulder.
4. **35 %:** one last growth, as big as he is, that takes 20 s and would give him 15 %. Everybody knows what to do.
5. The black triangles in the cloth are holes in the model. Close them.

### The Sultan, 7, REJECT

*One never fights him* is a wonderful idea, and the hand that pays, lying open on the floor, is its reward. But for up to 40 s nothing can be done to him, and every 6.5 s he rolls coins at the hero. Untouchable and striking is the complaint about both great games of this kind. And whoever comes are the foes one has fought all day in this land. That explains 75 s for one hero and 154 for another.

1. **While he cannot be hurt, he does not hit.** The coins roll to *his men*: he pays them. A paid man is stronger, and gold runs out of him when he falls. The coins may still knock over whoever stands in the way.
2. **They are his.** Same models, but with a gold sash, and one of them carries the tray. *His man* with the tray down: the wave is over, the others sit down where they stand. A wave lasts 15 s and never over 20; now the limit is 40.
3. **He says two and sends four.** *"Thank you. I am sending two."* Send two, both of them champions. The joke needs the number to be right.
4. **At a third** he comes himself, with slap, stamp and coins like any other. Let him do it badly, as somebody who has never done it: each blow a finger's breadth too late, and after every third he holds out his hand for somebody to pull him up. That is the open hand again: +45 % for 5 s. *"Would somebody. Thank you."*
5. **The coin against him:** the third coin pressed comes back with all he has paid out. Now it only pays off one man, which is a good joke and stays.

### The Twins, 8

The rule is the cleverest of the six, because the lord himself says it with a finger. But an upright phone shows one ruff and one arm, never the one who points *and* the one pointed at.

1. While somebody points, the eye looks at the middle between them, `eye` 1.7, for 1.5 s.
2. A blue thread from the finger to the brother as long as it holds. The safe one goes grey-blue all over, not only a ring on the floor. The ring is under him, and he is wearing a tent.
3. At 70 % they change sides across the hero. Now nothing about the place or how they stand changes until a third.

The end, *"I thought you had."*, is the best fall in the paper. Do not touch it.

### The Countess, 7, REJECT

Four begun, one meant: this is the only fight that asks *which* and not *where*. In the picture there are four arms, a fan, a ledger and numbers, and nobody can say which hand belongs to which mark.

1. **The meant one is seen on the hand first.** Its hand glows white and its mark goes white .6 s before it falls; the other three hands sink, and their marks do not only grow pale, they go out one after another.
2. **She says five and does four.** `countess.js`: `n = Math.min(K.length, L.phase > 1 ? 4 : L.phase ? 4 : 3)`. Either she begins a fifth, or the line is *"Thank you. I can manage four."* Better the fifth: she bows, and has forgotten why. It never lands. It is the only one that is always safe, and one learns to like it.
3. **At a third two are meant at once** (`keep = 2`), and nothing in the code I read looks whether they leave a place to stand. Never two deadly things at once: the second falls 1.0 s after the first, and never covers the ground on which one was safe from it.
4. A hand that was struck stays hurt: it hangs, it drips, and it holds nothing any more. At a third two of her four hang. Then one has seen what one did.

### What all six share

- **Five of six fall alike**, into a heap of cloth one cannot read (`down()`). Two seconds that belong to this lord alone: the Earl runs out; the Sultan's last man picks up his fee and leaves; the Countess finishes something, for once, and looks at it.
- **One sees a collar.** The lords stand so near and so tall that a face or a hand is in the picture by luck. In the first ten seconds, and whenever a head is down, the face belongs in the upper third of the picture.
- **The gift is a good piece like any other.** It should be a power of his: a tread that knocks over, arms that close, a finger that makes safe. One of each, small.
- **At ten levels above they last 37 to 71 s.** That is right. Whoever comes back strong has been seen to be strong. The last battle should learn it from them.
- **Auto-play presses nothing.** It wins, and that is the rule. But it should press once in each fight, late, or whoever only watches never learns that one can.

## 6. In this order

1. The clock of the last battle counts what the player does and how strong he is.
2. Nothing over the spoken line; no toasts; marks bone white on the red floor.
3. The coat lies on him.
4. The Alpha pulls up a piece of somebody's country.
5. The Sultan stops throwing while he cannot be hurt, and sends as many as he says.
6. The Earl gets a face, and his growths a pulse.
7. The Countess's hand shows which one is meant.
8. The Stairs have stairs in the picture.
9. The finales are photographed.

**The three best of all:** the Margravine; the Omega with his back to a door; *"I would have done Thursdays."*
