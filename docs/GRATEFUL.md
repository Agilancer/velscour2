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
The first fall gives one thing with a name and two lines, one chest, sixty foes' worth of experience, and an envelope as large as a door, with his letter. After that: two chests.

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

At 35 percent his candle goes out and he takes two steps at a time.

### The Margravine Who Would Have Loved To. *Her arms close: be elsewhere.* Level 12, the Forest
*Thank you for your arms*: both arms close over the spot where one stood (round 4.1 m, 2 s). Whoever falls in them hears *You have gone quiet. Thank you.* If a cart stands on that spot she loves that instead, and her head is within reach for six seconds. *To press:* the carts; they roll before her. *Thank you for staying*: her sleeves go round, and only close to her is it safe (band, 2 s). *Thank you for the flowers*: petals, 1.7 m, six to ten. *Thank you for coming so close*: a kiss (wedge 9 m, then the head). At 70 percent she lays sleeves down as walls; at 35 the edge of the bed draws in to 13 m.

### The Earl Who Has Not Been at All Well. *Worse round him, better he.* Level 18, the Fen
*Thank you for asking*: what he has comes up out of the ground beside him, two or three times, each on a thread. After 13 s it bursts and he has 3.5 percent more. Whoever kills it gives it back to him: 3.5 percent less, and his head goes down for four and a half seconds. *Thank you for bearing with me*: a cough (wedge 10 m, 1.6 s). *Thank you for the basin. That was a kidney*: a lane that stays foul. *Thank you for the doctors*: leeches. *To press:* his medicine, a cup in the grass: he takes it, and everything on a thread comes home at once. At 70 percent five parts of the field go foul for a minute; at 35 also the bath: a flood with a dry middle (band 5 to 12 m, 2 s).

### The Sultan Who Sent Somebody. *One never fights him.* Level 27, the Sand
Nothing about him can be hurt while one of his men stands: three foes of the place, the last a champion, then four. Meanwhile a coin as large as a cart wheel rolls now and then (lane, 1.3 s). When they are dead he has to pay: *Thank you for receiving my man*, and his open hand lies on the floor for nine seconds and feels half as much again. *To press:* the coin that has rolled out: it pays off one of his men; when none is left, it goes back to him (3 percent). At 35 percent he has nobody left, and comes himself.

### The Twin Margraves, Each of Whom Thought the Other Had. *Whoever is pointed at is safe.* Level 57, the Marches
Two bodies, one life. *Thank you, but my brother has it*: he points, the brother stands in a blue ring and cannot be hurt, the one who points can. Then they change. *Thank you for settling it*: a line from the one to the other and one through the hero. *After you. Thank you*: both bow. *Thank you. No, thank you*: eight rounds. *To press:* the letter that each thought the other had answered: for seven seconds nobody is safe. At 35 percent neither has it: both can be struck, and both strike. One falls first; the other waits for him to see to it, and then sees.

### The Countess Who Has Such a Lot On. *Four things, and none finished.* Level 65, Phobos
A fan (wedge), a letter (lane), a cup of tea (round that stays hot), a bell (band with a safe middle), begun one after the other; all but one are forgotten while they are only told, and their marks go pale: *Where was I. Thank you.* **Strike one hand** (5 percent of her) and it has to finish: hard, told 1.3 s, and then she has done something, and lies there for five seconds with that arm spent. *To press:* the cup of tea she has put down: she drops everything and looks for it, head down, for four seconds. At 35 percent she only forgets two.

## 4. Measured
Whole fights on auto-play, in seconds, `node tools/tests/grateful.js out lord=all class=paladin,ranger,wizard seed=11`, one run each. In brackets: how often the hero fell.

| | Paladin | Ranger | Wizard | ten levels above: P / R / W |
|---|---|---|---|---|
| Stairs (hero 7, lord 9) | 95 (1) | 103 (1) | 104 (0) | 71 / 46 / 48 |
| Margravine | 115 (1) | 118 (0) | 96 (1) | 37 / 58 / 46 |
| Earl | 82 (0) | 115 (0) | 102 (0) | 55 / 53 / 49 |
| Sultan | 154 (0) | 93 (0) | 75 (1) | 57 / 60 / 56 |
| Twins | 98 (0) | 90 (0) | 119 (0) | 63 / 46 / 51 |
| Countess | 98 (0) | 147 (0) | 137 (0) | 51 / 39 / 54 |

All 36 were won. The twins of the last column were measured with a fifth less life than they have now, and all of this table before the Earl, the Sultan, the Twins and the Countess had something to press; single runs since then lie between 71 and 134 s. With `press=1` whatever can be pressed is pressed at once: 91 to 110 s (ranger). One run is no average: the same lord and class differ by up to a third from seed to seed. The walk to him from the entrance of the place (`from=start`) was played with the first lord only (paladin, wizard).
**An unknown class name is played as a paladin by the game itself**; the test now says so and fails.

**What a fight costs a phone** (390x844 at three pixels, quality mid, middle of about fifteen pictures), against the guardian of the same place:

| | draws: lord / guardian | thousand triangles | a step of the game, ms |
|---|---|---|---|
| Stairs | 78 / 63 | 125 / 133 | 1.0 / 0.9 |
| Margravine | 58 / 65 | 119 / 125 | 0.7 / 1.2 |
| Earl | 63 / 65 | 124 / 125 | 0.7 / 1.2 |
| Sultan | **105 / 81** | 195 / 158 | 1.2 / 1.0 |
| Twins | 79 / 109 | 171 / 163 | 1.3 / 1.1 |
| Countess | 79 / 96 | 176 / 153 | 1.0 / 1.1 |

The Sultan is over the quarter we allow ourselves: 30 percent more draws, with his men round him. (The Earl stands beside the guardian measured for the Margravine: the same wood, at her level. The guardian of the Wilds fell or turned after nine seconds of measuring at levels 58 and 66.)

## 5. What a body of this size needs

What was learnt, for whoever makes the next giant (all in `great/puppet.js` and `quest/grateful.js`):
- `uRimK` .22: the light along outlines and the sky's lift are made for somebody as large as a thumb. At full strength they lie as a grey veil over every fold.
- `uTops` of his own, zero: a wood whose trunks end in the dark takes his head off as well.
- The eye stands 1.7 times as far off, so the haze has to begin later and the mist to lie thinner (`air`).
- What he carries above his head hangs on the hips, not on the chest, or it covers the fight whenever he bows.
- The land's own rule (`only.js`) is silent while he is fought: it takes `G.boss` for its guardian, speaks at 70 and 35 percent, and strikes besides.

## 6. What is not good yet

- **The three critics have not seen the six bodies.** They have only been looked at by whoever made them, in the viewer and in the game.
- At level the Sultan (wizard 75 s) and the Earl (paladin 82 s) can end before the ninety seconds (71 s was the shortest); ten levels above all of them end within 37 to 71 s.
- The hero is often behind a knee or a sleeve. A hole opens in the cloth round him, but on an upright phone he can be lost for a second.
- The gift is an ordinary good piece of the hero's level with a name and two lines, not a thing with a rule of its own.
- The Twins' letter is not in `STORY.md`; the line here is ours, and each of them has written the same one.
- The Earl, the Sultan, the Twins and the Countess cross lands that are not theirs until their own can be walked (`land`, `lent`). In a wood the Earl's pale gown still takes on the green of the place.
- Auto-play does not look for what can be pressed; it only happens to stand on it. That is left to the player.
- The Sultan is dearer than a guardian by more than a quarter (section 4).
- Nobody has sat down with a phone in his hand: all of this is auto-play and pictures.
