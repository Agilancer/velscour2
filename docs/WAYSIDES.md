# Waysides

What happens in the open while the hero walks by. No card asks for it, nobody hands it out, there is no text one has to read: one sees it from afar, understands it from the picture, and walks into it or past it. Half a minute to a minute and a half. One or two in a place, at the side rooms and the bends, chosen by the seed; none comes again within ten places, and two of one family never lie in one place. What the hero does decides how it ends; auto-play does the sensible thing, a finger can do otherwise.

Where it lies in the code:

| File | What is in it |
| --- | --- |
| `src/data/wayside.js` | what each is called, whom and which models it needs, what is said, what each ending pays |
| `src/quest/wayside.js` | the ground they stand on: choosing, placing, bodies, things, touches, the hero's errand, pay, tidying up |
| `src/quest/ways/` | the ideas themselves, one file a family: `ask`, `want`, `dead`, `way`, `field`, and `echo` (what comes of them later); `kit.js` holds what several need |
| `tools/blend/wayside.py` | the models made for them (`way_*`), free of charge |
| `tools/tests/wayside.js` | plays them |

`?way=wall,lamps` lays out these two and no others, `?noway` none. `G.noWayside` in a tool does the same.

## All of them

Pay is a share of what a place brings on paper, in gold and learning; `WORTH` in the engine makes one and a half of it, because whole walks bring more than the paper says. The rest is in things. Left out below: whoever is slain on the way brings what he always brings.

### People who ask for something

| Id | What one sees | Left to himself, the hero | Otherwise | What it pays | What comes of it |
| --- | --- | --- | --- | --- | --- |
| `wall` | Wilf Plumb holds up a wall and needs to go | takes it, waits until the dead lean on the other side, and pushes | holds it until Wilf is back; or lets go, and it falls on him | .13 / .20 and a gift / .06 | a bridge of stone with red under it |
| `hangman` | a gallows, a customer, no rope | lets Jem go; the hangman whistles for bailiffs | finds the rope behind the bush, and it is a clean C | .15 / .06 and a sharper eye | Jem comes back with friends and somebody's chest, or longer than he was |
| `box` | a funeral at which the coffin knocks | lifts the dead man out, and the mourners want their fee | carries the lid over | .15 / .09 | Abel says thank you, or has counted the nails |
| `surgeon` | a table, a saw, a patient short of a leg | kills nearby, and whatever flies off is fitted | gives his own blood, and it is done properly | .12 / .05 | a patchwork man who fights along, a big one for blood |
| `carter` | a cart on one wheel | holds it up with both hands; each of the dead who hangs on makes it heavier, and he kicks them off | takes the money box; or kicks too late, and it falls on Wat's foot | .16 / the box / .04 | he throws a bag from the moving cart, or sends the bailiffs |
| `sweeper` | a clean circle, and Mabel Fennel in it | fights outside it | bleeds into it four times, and she sweeps properly | .12 and a little for each / .13 | armour for a while |

### Things that want something

| Id | What one sees | Left to himself, the hero | Otherwise | What it pays | What comes of it |
| --- | --- | --- | --- | --- | --- |
| `postbox` | a post box that belches | tears its door off: the dead letters fly out | feeds it; it gives something back each time, and then bites | .15 / .10 | letters all over the ground |
| `table` | a table laid for thirteen, twelve have come | sits down, eats three courses, and pays the bill that goes round | gets up before it is paid | .10, a gift, strength / .16 | twelve empty chairs |
| `bell` | a man asleep against a bell; every blow nearby swings it | takes the tongue out quietly while they come | rings it: everybody comes, everybody is sent to bed | .14 / .20 | |
| `mill` | a mill that turns by itself and draws in whatever comes near | lets the dead go in; it gives fair measure in gold | sticks the bar in; the stone leaves, and rolls over everything | .04 and .012 a head / .15 | a stone somewhere else |
| `well` | a well that says again what the hero said some places ago | leans over it, hears himself, throws a coin | listens to the end: somebody climbs out who fell before | .10 / .18 | |
| `coats` | three coats on three hooks, and nobody | takes one, is followed by its owner, gives it back | keeps it, and is told what comes with it | .13 / .15 | each coat is worth something for two minutes |

### The dead and their habits

| Id | What one sees | Left to himself, the hero | Otherwise | What it pays | What comes of it |
| --- | --- | --- | --- | --- | --- |
| `queue` | the dead stand in a line before no door | joins at the end; somebody pushes in and is torn to pieces; at his turn a door rises and hands him something | pushes in | .13 and two gifts / .15 | |
| `duel` | two gentlemen take aim, dead for years; only the seconds do not know | tips one over: the other has won, and is unbearable | tips both, and the seconds see it through | .15 / .08 | |
| `fiddler` | he plays, eight dance, and cannot stop | pays: faster, until they fly apart | takes the bow: silence, and they look at him | .06 and .012 each (a finger on a dancer, and that one goes at once) / .17 | |
| `eye` | an eye in the ground looks round every few seconds; whatever moves then is gone | stands still when it looks, and puts it out from behind | scratches the frozen man's nose | .17 / .13 | |
| `tax` | a desk on wheels drawn by six in arrears | pays a quarter of his life, gets a receipt | cuts the traces; the six discuss it with the gentleman | .05 / .15 | two places on a gate wants to see the receipt |

### On the way

| Id | What one sees | Left to himself, the hero | Otherwise | What it pays | What comes of it |
| --- | --- | --- | --- | --- | --- |
| `lamps` | five lamps, one lit | carries the flame from one to the next before it burns down | walks off with it | .03 a lamp and .08 at the last / strength for a while | five lamps that burn |
| `ferry` | a man rows over dry land | gets in; whoever runs after it drowns in the field | wades beside it and fights | .06 and .008 a head / .16 | |
| `door` | a man carries his front door | shows him where; the dead knock, and come one at a time | sends him in, and nobody is at home | .06 and .012 each / .08 | the door stands somewhere else, with a light under it |
| `dog` | a dog on a grave that was told to stay | keeps the dead off, and fills its bowl | calls it; it comes along and fights | .15 / .10 | whoever told it to stay is looking for it |

### The whole field

These can be joined when they are half over.

| Id | What one sees | Left to himself, the hero | Otherwise | What it pays |
| --- | --- | --- | --- | --- |
| `relief` | five sentries, dead at their post, round a cold fire: are you the next watch? | says yes; two waves and the man who forgot them; they lie down at last | says no; they get up and fight along, and stand on for ever | .26 / .24 |
| `coffin` | six of the dead draw a chained coffin that knocks and promises | breaks three chains, and out comes Little Humphrey | bears it to the pit; it changes its tone on the way | .27 / .22 |
| `lunch` | two armies share a kettle; when it whistles they go on | sits down with one side, and fights with it | with the other; or takes the kettle off, and nobody knows what to do now | .26 / .14 |

### What comes of them

`bag`, `bailiffs` (carter) · `friends`, `brothers` (hangman) · `abel` (box, two ways) · `gate` (tax) · `house` (door) · `master` (dog). An ending calls `w.later('gate', 2)`; two places on it is laid out before anything else is chosen.

| Id | Left to himself, the hero | Otherwise | What it pays |
| --- | --- | --- | --- |
| `bag` | stands in the ring the bag is thrown at, and catches it: two things | stands elsewhere, and it bursts: one | .06 / .01 |
| `friends` | takes his share | throws dice with Big Doris for all of it, twice, and wins about every other time | .05 / .08 or .01 |
| `brothers`, `gate`, `house` | goes through with it | | .12, .08, .05 |
| `abel` | is thanked, if he lifted him out | fights him, if he shut the lid | .06 / .14 |
| `bailiffs` | fights them | gives the box back, with gold on top; they read the name on the paper | .11 / .04 |
| `master` | gives the dog back | strokes it and lies; it stays ten minutes | .06 / the dog |

## How one is written down

One line of data (`WAYS`), and one story in `src/quest/ways/<family>.js`:

```js
*bench(w) {                                             // w is the ground: w.p(right, towards us, degrees)
  const b = w.thing('v_bench', 0, 0), man = w.who('jack', 1.2, .4, { act: 'sit:sit' });
  let sit = false; w.want(b.at(0, .6), () => { sit = true; });          // what the hero does by himself
  w.can(b.at(0, .6), () => { sit = true; });                            // what a finger may do: a ring lies there
  w.can(man, () => { ... }, { alt: 1 });                                // alt: the other end; the test goes there on request
  yield* w.ready(); yield* w.until(() => sit);
  w.join(); w.say(man, 'ask'); w.come(4); w.free = true;                // free: the hero may fight and walk
  yield* w.beaten(); w.end('sat', 'word');                              // pays WAYS.bench.pay.sat; the hero says WAYS.bench.say.word
}
```

- A story is a function that waits (`w.wait`, `w.until`, `w.over`, `w.tell`). What has to happen every moment goes into `w.tick`.
- Everything made through `w` (`thing`, `worn`, `who`, `dead`, `light`, `fire`, `mark`, `block`, `solid`, `can`) goes away with it. What it leaves on purpose stays until the hero is far off.
- `w.hold('heave', yaw)` puts both of the hero's hands on something for this moment and says no once the player pulls him away.
- Somebody `dead()` is nobody's enemy until `wake()`.
- `{ tool: ['way_broom', 1.06, -.42] }`: he has it in his fist; the third number is how far below the right hand the left one closes round it too. `w.worn(model, soul, 'neck', [0, .04, 0])`: he wears it; `'hands'` is between his two hands. `piece.span(a, b)` lays a metre of rope or chain from one point to another. `soul.led(where, dt)`: something takes him along, and his feet walk at that pace.
- Nobody sits on air: `seat(w, soul)` puts a log under him.
- Nobody speaks while the name of a place stands across the picture; while something goes on, the mist lies half as thick.
- `like` in the data names another one that is too much the same: those two keep ten places apart as well.
- A fault ends the wayside, never the game.
- Where a quest that is being played has its step within twelve metres, a wayside that has not begun keeps still. While one is on, the Vigil asks for nothing.

Rules of the words: at most nine of them in a line, three lines from one mouth on the way to one ending, no two people funny in the same way, no day of the week, no solemn word. They may be loud, crude and bloody; no child is a foe or comes to harm, and the dog never does.

## Trying them

```bash
node tools/tests/wayside.js out way=wall,lamps class=wizard size=390x844   # plays them on auto to the end, three pictures each
node tools/tests/wayside.js out other=1 [d=1]                                  # the other end of every one
node tools/tests/wayside.js out walk=1 shots=0                             # walks past: nothing may be left behind or stand in the way
```

## What was measured

- **Played to the end on auto**, without a fault, after the cure that followed the critics: all thirty-two as wizard and as paladin (390x844, level 14 to 16), and every other end once as paladin. The carter's wheel, which auto-play used to lose, was mended every time in seven runs. Most last 5 to 30 seconds, the lamps up to 45.
- **Walked past** (all thirty-two): no cell stays shut, no body, thing, lamp or ring stays behind. A gate or a box in the middle of the way is gone round.
- **Whole walks with and without** (before the cure; not measured again; four lands, three classes, one run each, so give or take a tenth): one wayside brought 4 to 14 percent more learning at the first pay; with today's pay a duel and the relief together brought 31 percent more, and nearly a third more things. Whoever walks by has one or two, mostly one.
- **A picture on a phone** (middle quality): at most 276 draws and 437 thousand triangles among the seven heaviest, the table with its twelve diners at most 151 and 291, under the limits of `tools/tests/perf.js` (330 and 700 thousand). Not set against a guardian's fight.

## Not good yet

- The critics have judged the first version, not this one: what was rejected is cured by its author's own eye, and must go before them again (the diners, the boat, the postbox, the mill and its stone, the coat; carter, bag, friends, bailiffs, master).
- In a fight the hero's own light still covers much of what happens (sweeper, mill, relief, lamps). Dimming a hero's spells by a third near a wayside was asked for and is not done.
- Loot names, the pillar of a reward and a level gained may stand over the last line of a scene.
- `tax`: the six pullers walk in two files, yet on a narrow phone the front ones stand under the buttons at the right edge.
- `wall`: the fall has nothing of its own yet. `surgeon`: he still squats too deep. `dog` and `master`: the dog cannot lie down.
- `lamps` is the hardest: a hero in poor gear may fall at the fourth lamp.
- The well speaks in the same voice whatever it repeats, and nobody has a voice of their own but the murmur.
- In a land of level 1 to 6 the learning is held down by what the level itself takes; the gold is not.
