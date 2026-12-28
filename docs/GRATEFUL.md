# The Grateful: the world bosses

Six of the twelve who could not come (`STORY.md`, section 8). As tall as church towers, on their knees, in the court clothes of a thousand years ago; they cannot stop saying thank you, and what they thank for dies of it. Nobody has to fight one. All of it lies in `src/data/grateful.js` (words and numbers), `src/quest/grateful.js` (the map, the meeting, what is left behind), `src/quest/great/` (how a body as large as a house moves, what can be struck, one file for each fight), `tools/blend/grateful.py` and `grateful_place.py` (bodies and things), `css/grateful.css`.

## 1. How they walk the map

| | |
|---|---|
| When | one place for every place that is finished anywhere (`tales(save).n`); never by the clock |
| Where | `way` in the data: the places of his own land, from its far end to its near one, against the stream of the heroes. Only places that can be walked today count. If fewer than two can, he borrows a way (`lent`), and `land` still says which land is his by right |
| Which places can hold him | open country without a drop and without a ground plan of its own: Gallows Road, the Crowfield, the Weeping Orchard, the Forsaken Wilds, the Moonlit Necropolis, the Black Wood. The Bellfounder's Yard and everything indoors cannot |
| From which level | nobody hears of a lord before he is two levels below him: 6, 12, 18, 27, 57, 65 |
| How often | when he is through, he is away for three places, and a third of his life has come back. When he has fallen, for four, whole |
| Two at once | never in the same place: the later one waits outside |
| On the map | a kneeling mark beside every place he will still cross, with the number of places until then; red and without a number where he is now. The card of the place says it in words |
| In the save | `tales(save).lords = { n, all: { id: { at, hp, fell, met } } }` |

**In the place.** One field, 44 m across, is laid off the way and joined to it by one road (`great/field.js`); neither the way through nor the guardian's room touches it. He enters it at the right edge of the picture and kneels across, a step every eight seconds, so that one feels him before one sees him: the ground shakes, crows go up, dust falls, three people stand where the road opens and look the same way. Who does not walk into the field has seen him go by. Who does, by six metres, is looked at, and thanked. Who runs out of it again for three seconds lets him go on, with the wounds he has.
**Auto-play** goes there when the way has come past it and the hero is no more than two levels below him, twice at the most.

## 2. How somebody of that size is fought

He is never in the picture whole. What can be struck is a **part** (`great/lord.js`, Part): two knees, two hands, the head. Each stands in the list of foes like any foe; every wound is his. A hand above three metres cannot be reached, nor can the head, until he bows; whatever has just struck lies there for one or two seconds and feels a sixth more, the head a third to a half more.
Every told blow lies on the floor first, 1.0 to 2.0 s. A script that is interrupted takes its marks back.
At 70 and at 35 percent he stops, says one line, nothing can be hurt for a breath, and the place changes.
The hero who falls gets up in the place; the lord gains 8 percent, as every guardian does.
**The body tells first.** Every deed has an outline of its own (`pose` in `great/puppet.js`): hips, then trunk, then arms, then what hangs, all within a third of a second, and it stands until the blow. `tools/tests/grateful_poses.js` photographs them side by side, in colour and as black shapes, and each fall in eight moments. What can be struck has a thin warm rim, brighter while it feels more; the cloth opens 2.7 m round the hero; his face has a light of its own when he looks at whoever has come and whenever it lies on the floor.
**Auto-play presses one thing in each fight**, after 70 percent, so that whoever only watches sees that it can be done.
The first fall gives one thing with a name, two lines and a small power that he had himself (`gift.power`), one chest, sixty foes' worth of experience, and an envelope as large as a door, with his letter. After that: two chests.

**How one is written down.** A record in `LORDS` (what he says for each deed, always the same words, nine at the most), a file in `great/` with `stand` (where, from the start), `parts`, `round` (one deed after another), `change` (at the two thresholds), `fall`. A script says `yield seconds`. Ready-made in `moves.js`: `strike` (a hand comes down and lies there), `bow`, `rain`, `foul` (floor that hurts), `turnTo`, `down`; in `lord.js`: `round`, `lane`, `band` (with a safe middle), `wedge`, `offer` (something a finger can press).

## 3. The six

### The Lord Who Was Already on the Stairs. *He walks and never arrives.* Level 6, the Vale
At the far side stand the five steps he was on. He goes there, knee by knee, whatever anybody does. If he gets there he says good night and is gone, and keeps his wounds. **Break a knee** (7 to 10 percent of him) and he sits down for six seconds with his head on the floor. *To press:* a cart; it rolls in front of the next knee and breaks it.

| Says | Does | Told | 
|---|---|---|
| I am on my way. | a knee comes down | round 2.7 m, 1.6 s |
| Thank you for waiting. | an arm sweeps the front | wedge 8 m, 1.5 s |
| Thank you for the light. | five to seven drops of burning tallow, which go on burning | rounds 1.5 m, 1 s |
| Thank you for keeping the road clear. | pushes everything ahead of him down the road | lane 5 m wide, 2 s |
| Thank you for coming down to meet me. | bows; the head stays down for four seconds | round 3 m, 1.5 s |
| Thank you for the banister. | strikes with it | lane 2.4 m wide, 1.3 s |
| There are the stairs. Thank you. | from 70 percent: treads come up out of the earth in rows, one gap in each | lanes, 1.7 s |

At the start and at 35 percent the eye runs along his way to the flight, where a light stands, and back. Under his bar as many steps as he has left (at most twelve); one goes dark with each stride. Four from the end: *I can see it from here. Thank you.* At 35 percent his candle goes out and he takes two steps at a time.

### The Margravine Who Would Have Loved To. *Her arms close: be elsewhere.* Level 12, the Forest
*Thank you for your arms*: both arms close over the spot where one stood (round 4.1 m, 2 s). Whoever falls in them hears *You have gone quiet. Thank you.* If a cart stands on that spot she loves that instead, and her head is within reach for six seconds. *To press:* the carts; they roll before her. *Thank you for staying*: her sleeves go round, and only close to her is it safe (band, 2 s). *Thank you for the flowers*: petals, 1.7 m, six to ten. *Thank you for coming so close*: a kiss (wedge 9 m, then the head). At 70 percent she lays sleeves down as walls; at 35 the edge of the bed draws in to 13 m.

### The Earl Who Has Not Been at All Well. *Worse round him, better he.* Level 18, the Fen
*Thank you for asking*: what he has comes up out of the ground beside him, two or three times, as high as the hero, lit from inside, each on a cord as thick as an arm. A lump runs along the cord to him, faster and faster: that is the clock. After 13 s it bursts, he has 3.5 percent more, swells, sits up and has colour: *Thank you. I feel so much better.* Whoever kills it sends it home along the cord: 3.5 percent less, he shrinks, goes grey, brings it up, and his head lies on the floor for five seconds. *Thank you for bearing with me*: a cough (wedge 10 m, 1.6 s). *Thank you for the basin. That was a kidney*: a lane that stays foul. *Thank you for the doctors*: leeches. *To press:* his medicine, a cup in the grass: everything on a cord comes home at once. At 70 percent five parts of the field go foul for a minute. At 35 one last one, as large as he is, that takes 20 s and would give him 15 percent; and the bath, a flood with a dry middle (band 5 to 12 m, 2 s). *His fall:* up he sits, quite well, and then he runs out.

### The Sultan Who Sent Somebody. *One never fights him.* Level 27, the Sand
He sends as many as he says: three at first, two champions after 70 percent, all with a gold sash; his man carries the tray. While his man stands nothing can be done to the Sultan, and he strikes nobody: he pays. A coin as large as a cart wheel rolls to one of his (whoever stands in the way is knocked over, no more); that one is a fifth stronger and has the gold still in him when he falls. When his man is down, or after 20 s, the others sit where they stand, and he has to pay himself: *Thank you for receiving my man*, and his open hand lies on the floor for nine seconds and feels half as much again. *To press:* the coin that has rolled out: it pays off one of his men; the third goes back to him with all he has paid so far (4 to 11 percent). At 35 percent he has nobody left and comes himself, and does it badly: he looks first whether the hand is held right. *Would somebody. Thank you*: he holds out his hand to be helped up, five seconds, 45 percent more. *His fall:* one of his men comes after all, takes what lies there, and goes.

### The Twin Margraves, Each of Whom Thought the Other Had. *Whoever is pointed at is safe.* Level 57, the Marches
Two bodies that are not quite the same, one life. *Thank you, but my brother has it*: he points, a blue thread runs from his finger to his brother as long as it holds, and the brother is grey and blue from crown to hem and cannot be hurt; the one who points can. The eye looks at both. Then they think again. *Thank you for settling it*: a line from the one to the other and one through the hero. *After you. Thank you*: both bow. *Thank you. No, thank you*: eight rounds. *To press:* the letter that each thought the other had answered: for seven seconds nobody is safe. At 70 percent they change places, right across the field. At 35 neither has it: both can be struck, and both strike. One falls first; the other waits for him to see to it, and then sees.

### The Countess Who Has Such a Lot On. *Four things, and none finished.* Level 65, Phobos
A fan (wedge), a letter (lane), a cup of tea (round that stays hot), a bell (band with a safe middle), begun one after the other, each with its own arm held high. Then she looks from hand to hand, the hands sink, and the marks go out one after another. The one she remembers glows white, hand and floor, for .6 s, and comes. After 70 percent she says that she can manage five and does begin a fifth: she bows, and cannot think why. **Strike one hand** (5 percent of her) and it has to finish: hard, told 1.3 s; then it is hurt, hangs, drips and holds nothing any more, and her head lies there for five seconds. *To press:* the cup of tea she has put down: she drops everything and looks for it, head down, for four seconds. At 35 percent two of her four hands hang and she remembers two things: the second falls a second after the first and never on the ground where one was safe from it (`great/ground.js`; `node tools/tests/ground.mjs` tries 20,000 pairs). *Her fall:* she drinks the tea to the end, looks into the cup, and has a moment.

## 4. Measured
Whole fights on auto-play, in seconds, `node tools/tests/grateful.js out lord=all class=paladin,ranger,wizard`. In brackets: how often the hero fell.

| | Paladin | Ranger | Wizard |
|---|---|---|---|
| Stairs (hero 7, lord 9) | 91 (0), 109 (1) | 100 (1) | 94 (0) |
| Margravine | 128 (0) | 102 (0) | 90 (0) |
| Earl | 97, 128 (0) | 116, 153 (0) | 181 (0) |
| Sultan | 171, 169 (0) | 119, 135 (0) | 97 (1) |
| Twins | 135 (0) | 125 (0) | 101 (0) |
| Countess | 99, 114 (0) | 112 (0) | 127 (0) |

After the cures of round 21; where two numbers stand, two runs. All were won. One run is no average: the same lord and class differ by up to a third. The waves of the Sultan's men last 9 to 20 s; with the paladin most of them reach the 20. Before the cures a hero ten levels above any of them was through in 37 to 71 s; that has not been measured again.
**An unknown class name is played as a paladin by the game itself**; the test now says so and fails.

**What a fight costs a phone** (390x844 at three pixels, quality mid, middle of about fifteen pictures), against the guardian of the same place:

| | draws: lord / guardian | thousand triangles | a step of the game, ms |
|---|---|---|---|
| Stairs | 71 / 67 | 130 / 146 | 0.7 / 0.9 |
| Margravine | 62 / 85 | 130 / 149 | 0.8 / 1.3 |
| Earl | 67 / 85 | 143 / 149 | 0.8 / 1.3 |
| Sultan | 103 / 94 | 194 / 162 | 1.1 / 0.9 |
| Twins | 92 / 104 | **273 / 154** | 1.2 / 1.1 |
| Countess | 79 / 105 | 133 / 158 | 1.0 / 1.0 |

The Twins are over the quarter we allow ourselves: two whole bodies, both near. (The Earl stands beside the guardian measured for the Margravine: the same wood. The guardian of the Wilds fell after nine to fifteen seconds of measuring.)

## 5. What a body of this size needs

What was learnt, for whoever makes the next giant (all in `great/puppet.js` and `quest/grateful.js`):
- `uRimK` .22: the light along outlines and the sky's lift are made for somebody as large as a thumb. At full strength they lie as a grey veil over every fold.
- `uTops` of his own, zero: a wood whose trunks end in the dark takes his head off as well.
- The eye stands 1.7 times as far off, so the haze has to begin later and the mist to lie thinner (`air`).
- What he carries above his head hangs on the hips, not on the chest, or it covers the fight whenever he bows.
- The land's own rule (`only.js`) is silent while he is fought: it takes `G.boss` for its guardian, speaks at 70 and 35 percent, and strikes besides.

## 6. What is not good yet

- **The critics have not seen the cures.** Round 21 judged the six before them (`critics/round21/great_*.md`): all three rejected five of the six; the Twins were approved by two and rejected by one. What stands now has been looked at only by whoever made it.
- The Sultan's plumes do not lag behind his head: they have no bone of their own.
- The hero is often behind a knee or a sleeve. A hole opens in the cloth round him, but on an upright phone he can be lost for a second.
- The Twins' letter is not in `STORY.md`; the line here is ours, and each of them has written the same one.
- The Earl, the Sultan, the Twins and the Countess cross lands that are not theirs until their own can be walked (`land`, `lent`). In a wood the Earl's pale gown still takes on the green of the place.
- On the upright phone the row of steps under the bar of the Lord on the Stairs lies on the upper edge of the line he speaks (`.gl-steps` in `css/grateful.css`): move one of the two.
- `great_earl` has 21,148 triangles, 148 over the most for a foe. The cure is in `tools/blend/grateful.py` already (hems without an underside); he only has to be built once more.
- The Twins draw three quarters more triangles than a guardian (section 4).
- The foot of the Sultan's canopy ends in the air a hand behind his sash; when he falls one sees it.
- As black shapes from above the deeds of the Sultan and of the Earl are still too much alike: canopy, chest and cushions stay where they are. In colour, with the hands, they part.
- The Margravine's sleeves have no bones of their own.
- Nobody has sat down with a phone in his hand: all of this is auto-play and pictures.
