# The lairs

One great enemy each, in a place of his own. Nobody comes past one by accident: a quest sends him there, he goes in, it shuts behind him, and afterwards he stands again where he was sent from. A lair can be fought again as often as somebody goes back. What makes a fight great is written in [`briefs/epic_builders.md`](briefs/epic_builders.md); this paper says how one is built and what each of them is.

| | |
|---|---|
| the row of a lair | `src/data/lairs.js`: name, level, land, lord, what is said before one goes in, sky, song |
| the line that fetches it | `src/lands/lairs/index.js`: `kit name: () => import('./file.js')` |
| the place | `src/world/lair.js`: `ground({...})`, given to a kit as `more: { lay: ground({...}), packs: [], throne: 3 }` |
| the fight | `src/lands/lairs/play.js`: `class Mine extends Lair` |
| the lair itself | `src/lands/lairs/<file>.js`: kit, foe, clips, voice, light, and the class |
| the test | `node tools/tests/lairs.js <outdir> lair=<id> class=paladin,wizard size=390x844` |

A row makes the place exist, and a quest that sends somebody to it can be taken from that moment. So the row comes last, when kit, guardian and fight are there.

## The course of it

`way` (one walks in, 10 to 20 m; nobody hurts anybody) · `up` (it shuts; he gets up; one line; four seconds at the most) · `fight` · `turn` (at 70 parts in a hundred: one breath, the place changes, he cannot be hurt and nothing of his hurts) · `fight` · `turn` (at 35) · `fight` · `end` (his own picture, then blood, what he leaves, the way back).

Nobody skips a stage, however hard he hits. Whoever falls gets up in the place; the enemy gets a little of his life back. The level is that of the land, and for whoever is further along half of what he is above it: he comes back stronger and is quicker.

## The ground: words of `ground({...})`

Everything in the picture's own directions: u to the right, v away from the eye, metres from the middle.

| word | what it does | left out |
|---|---|---|
| `shape` | `round` `terraces` `long` `bridge` `court` `ring`, or a function (u, v) that says whether there is floor | `round` |
| `across`, `deep` | how large: 26 to 44 m | 34, as across |
| `hole` | `ring`: how large the hole is | |
| `steps` | `terraces`: how many | 3 |
| `way`, `wide`, `from` | how long the way in is, how wide, and from where: `'z'` (from below left) or `'x'` | 14, 5, `'z'` |
| `rise`, `up` | how the country lies outside: `[[metres outside, metres up], ...]`; how high the way begins | flat |
| `stop` | what stands in it for good: `[[u, v, r], ...]` | |
| `rim` | what stands round it: `{ back, front, gap, off, sizes, few, turn, face, loose }`, models with weights (`'lair_ribs lair_drift:4'`). `front` must be low, one looks over it | |
| `wild` | how ragged the edge is | 0 |
| `reach` | with a shape of your own: how far from the middle there may be floor | half of `across` |
| `last(A, dice, lair)` | your own hand at the end of the building | |

`G.A.lair` knows afterwards: `place(u, v)` → `{x, z}`, `uv(x, z)`, `inside(x, z)` (metres to the edge, below nought outside), `edge` (points all round, each with the direction inwards), `mouth`, `x`, `z`, `across`, `deep`.

## The fight: what a lair says about itself

| `static` | what | left out |
|---|---|---|
| `SONG` | for each of the three stages the order of the deeds: `[['jumps', 1.0], ...]`, a deed and how many seconds he is an ordinary enemy after it | |
| `SAYS` | `{ deed: 'at most nine words' }`, and `up`, `turn1`, `turn2`. Always the same words for the same deed: the voice is the clock | |
| `NEEDS` | models the place needs later, fetched at once | |
| `SEAT`, `YAW`, `SLEEPS`, `ROW` | where he waits (u, v), which way he looks, the clip he is seen in before he wakes, his size until then | `[0, 3]` |
| `UP`, `SAID` | how long the getting up takes; when he says his line | 3.2, 1.1 |
| `AT` | when the place changes | `[.70, .35]` |
| `BLOW` | how much of a guardian's blow his deeds are. A guardian's own takes a third of a life; a lair does something every five seconds | .6 |
| `EYE`, `WAY`, `LEAN` | how far off the picture stands in each stage and on the way in, how far it leans towards him | 1.12 |
| `EDGE` | the colour of what is told on the floor | red |
| `GIFT` | `{ slot, name, tale }`: the one named thing. Surely the first time, one time in three afterwards | |
| `OUT` | where the way back opens | where he fell |

And what all of them share since the second round (`play.js`), each with a word of its own if a lair wants it otherwise:

| `static` | what | left out |
|---|---|---|
| `HEAD`, `TOP` | which bone the picture holds on to; or how many metres up, if there is none. His head and the hero's feet both stay in the free part of the picture (upright: y .265 to .635 of the height), and at the end he himself does | `'head'` |
| `WIDE` | half of how broad he is in the picture, metres: for whoever is longer than high | .8 of his `r` |
| `ENDS` | how far off the picture stands at the end. The hole one sees through walls by is shut then | 1.02 |
| `LIPS` | how high over him his last words stand, times his height: less than 1 for whoever sits or kneels by then | 1 |
| `FRAME` | `false`: the old picture, half way between the two. `gaze(st)` comes after the framing in both, so a shift in it is added to what is right already | on |
| `HOLD` | how many seconds the last picture stands before `leave` lets the gift, what falls and the way back come. Nothing falls before that | 2 |
| `BLOOD` | how red he may get at most. The light of a blow is .2 at most and four times a second, ice .16, and both are nought at the end | .45 |
| `LATE`, `LASTS` | whoever is behind the clock of `LASTS` seconds does up to `LATE` parts in a hundred more, the more the later he is. Whoever is quick notices nothing, and nobody is slowed down | 45, 135 |

The hero's own circles are at .45 while the lord lives and bend no air; at the end they are all but gone. The name of the place is off the picture before the lord says his first line. In a shelter (`this.haven = { x, z, r, stay: true }`) the hero who plays himself stands still and strikes from there with whatever reaches: `holds` in `hero.js`. While the end goes on he stands before the lord and to one side. A lair that has its own `hush9` (the throne above) keeps its own ways in all of this.

Methods a lair may have: `begin`, `idle(dt)`, `fight`, `up(f)`, `halt` (what he was in the middle of is off: put down what he carries), `rose`, `bar(m)` and `unbar` (what shuts the way), `gaze(st)`, `bye`; `*turn1(f, h)`, `*turn2(f, h)`; `*ending(f)`, which calls `this.leave(x, z)` when the blood has been seen. Without `ending` he bursts like any guardian.

### Deeds

A deed is a method with a star; `f` is he, `h` the hero. `yield 1.2` waits, `yield (dt) => done` goes on every frame until it is true, `yield* this.walk(...)` does something that takes its time.

```js
*leap(f, h) { const p = this.inside(h.x, h.z, 2.6); this.round(p.x, p.z, 3.5, .95); this.clip('hop'); yield .3; yield* this.jump(p.x, p.z, .65, 3); this.hit(p.x, p.z, 3.5, 1, { knock: 8 }); }
```

| told on the floor | |
|---|---|
| `round(x, z, r, sec, { hole })` | a round that closes; within `hole` it is safe |
| `lane(x0, z0, x1, z1, w, sec)` | a lane, w to both sides |
| `wedge(x, z, yaw, r, sec)` | .62 to both sides |
| `know({ x, z, r, left, yaw, line: { l, w } })` | draws nothing: for what is on the move and must be told again and again |

| done | |
|---|---|
| `hit(x, z, r, k, { knock, stun, slow, once, hole })` | everybody in the round; `once: new Set()` for what sweeps |
| `hitLane(x0, z0, x1, z1, w, k, o)`, `hitWedge(x, z, yaw, r, k, o)` | |
| `clip(name, { speed })`, `act(deed in words, clip)` | |
| `walk(x, z, v, { near, most, each })`, `jump(x, z, sec, high)`, `turnTo(x, z, sec)` | with `yield*` |
| `also(this.something())` | beside what he is doing |

| the place | |
|---|---|
| `prop(model, x, z, { yaw, y, s, stays })` | change it, then `.set()`; `drop(p)`. `stays`: over a change of stage |
| `lamp({...})`, `mark({...})` | the same |
| `close((x, z) => gone)` → `open(what it gave)` | the floor goes and comes back; whoever stood there is put beside it |
| `light(moon, sky, sec)` | times as bright as the land's light |
| `inside(x, z, d)` | the nearest free place d metres from the edge |
| `dust`, `splat` | |

| the hero | |
|---|---|
| `press({ x, z, r, name, on, want, rest, c, keeps })` | something a finger can touch. `want: (h) => true`: auto-play goes there. It must help, and must never be needed |
| `this.haven = { x, z, r, stay: true }` | where it is safe now; auto-play goes there and stays. Take it away again (`null`) |

Whoever plays by himself is led out of everything that has been told, however large it is, as late as he can afford; nothing has to be done for that. What has not been told he cannot know.

Words the engine uses itself, no deed may be called so: fetch look night turn light drop open close press mark lamp prop round lane wedge hit act walk jump stop leave gift say know hear out hotAt play next enter shut sleep row clip inside dust splat tap clear fell update.

### How long he stands

In the foe's row: `role: 'guardian', acts: [], stands: 22`. An ordinary guardian says 75, but half of a lair's time is spent getting out of the way: at 22 the first one takes two minutes. Measure it with three classes, one of them weak (`wizard`): 90 to 150 seconds at the level of the land, 240 at the most.

## The man who sells doors

Most quests that lead to a lair begin in lands that are not built yet. So that nobody has to wait for them, **Percy Jamb** stands by the road to the portal in Herrington Hollow. He took the doors of ten horrors off their hinges and has eleven on his cart; each still opens where it used to hang.

- The doors, what he says of each and what he says once somebody has been through: `src/data/doors.js`. A new lair needs a line there. His panel: `doorsShop` in `src/ui/shop.js`. The man himself: `doors` in `TRADES` (`src/data/hollow.js`) and `KEEPERS` (`src/world/town.js`).
- A door is shut below the level of the lair less two (`EARLY`).
- **The story comes first**: while the quest that leads to a lair can be played and is not begun or done, its door stays shut ("Somebody wants to ask you first").
- He costs nothing. Whoever goes through has `G.byDoor` set to the id of the place. The Throne Above looks at it: without the last quest of the story its last scene is not told.
- Auto-play never goes to him: a great fight is something one chooses.
- His lines were judged by the comedy writers: [`critics/story/doors_comedy.md`](critics/story/doors_comedy.md). In the test of the town his doors open, and nobody walks through.

## The quiet interface: `G.grand`

While the lord of a lair lives `G.grand` is true (`src/live/vigil.js` sets it wherever the place has `lair: true`; the Throne Above and the Grateful set it themselves). Then finds, vermin and notes wait until afterwards; the names of skills are not called; hints are silent; numbers on the lord are added up and stand beside him; the hero has a pale ring; and whatever the lord says stands in one fixed line under his life bar.

## The test

```
node tools/tests/lairs.js <outdir> lair=first_camel class=paladin,wizard,barbarian shots=0      # the numbers alone, 12 seconds each
node tools/tests/lairs.js <outdir> lair=first_camel size=844x390 at=way,up,shake+2.4,turn1+3,storm+3,end+4      # six pictures at chosen moments
```

It says how long the fight was and when the stages came, how often the hero fell, how long he stood beside him, every deed and how often, and what hurt the hero how much. `from=2`: it begins in the second stage. `soft=1`: the hero cannot fall. `life=.3`: for pictures.

## The first camel (`first_camel`, level 24, `src/lands/lairs/camel.js`)

**He is so very glad.** A caravan told him to stay, a thousand years ago, and was buried. He has knelt there ever since. Somebody has come, so he gets up, and he is as high as a church. Nothing here is meant ill.

| Deed | What he says | How it is told | What helps |
|---|---|---|---|
| `jumps` | Up! Up! Up! | a ring where he will land | to step out of it |
| `nose` | My nose! My nose! | he puts his head down | to rub it: a finger may, auto-play does |
| `bring` | I brought you something! | a ring, and a cart is on its way | to step out of it |
| `shake` | So much sand in me! | the whole floor | a cart to stand behind |
| `roll` | Watch! I can roll! | a broad lane across the valley | to leave the lane; carts in it are gone |
| `walkies` | Run with me! | the leash goes tight round the stake | to stand close to the stake |
| `digs` | Wait! There is more! | a wedge behind him | to stand anywhere else |
| `storm` | Behind me! Get behind me! | the whole floor, from one side | he himself: he lies down across the wind |

**At 70 percent** he shows what he has lain on: the caravan comes up out of the sand. **At 35 percent** the wind that buried them is back. **The end:** he lies down, asks "Was I good?", and is told. He leaves The Saddle Nobody Took Off.

- **Measured** after round 22 (level 24): paladin 118 and 156 s (two walks), wizard 152, barbarian 111; paladin ten levels above 53, which is short.
- **After round 22** (new engine, half cured, auto-play that cannot die): wizard 154 s; paladin and barbarian not measured again.
- **Open**: her face is still in the dark under the hut in the first stage; the water's bank reads as a stone kerb from above; the head goes under before the last picture; blood on her not looked at closely.
- **Not good yet:** on auto he fights from the middle, so the carts are seldom used by anybody but the sand. A cart can stand before him in the last picture, and his rear touches its left edge on an upright phone. The three critics have not seen what was changed after round 22.

## Noon (`noon_field`, level 56, `src/lands/lairs/noon.js`)

**Every man comes down somewhere.** The besiegers of Ironcrown promised every man they hired a grave inside the walls, for the day after the city fell. It has not fallen in ninety years, but a contract is a contract: whoever dies out there goes over at noon, by sling, with the paper in his hand. They all came down in the same yard, and they have got up together. Nobody has paid them, and home is on the other side of the wall. Noon is made of them; along his belly hang their purses, all empty.

What comes over the wall is **a hired man, whole**. He lands, sits up after a moment, holds out his contract and complains: "I was promised a view." (It was cattle at first. Two critics knew that joke from a film, so it is gone, and must not come back.)

| Deed | What is said | How it is told | What helps |
|---|---|---|---|
| `man` | Mind your heads! And one more! (the lookout) | a ring under each | to step out of it |
| `noon` | Noon! It is noon! (the lookout) | a shadow goes once round the yard, and when it is back it is noon. Once in each part he helps himself to a sheet first: "We would like some shade." | a sheet of the washing; each holds once |
| `soup` | It was the soup! | lanes, and puddles that stay | to stand between them |
| `liedown` | We want to lie down. | a ring round him | distance |
| `herd` | Let us through! | broad lanes across the yard, one or two left free; he goes to one side, falls apart into them, and is put together again on the other. Nobody can hit him in between | the free one |
| `groan` | Ninety years! Not one penny! | a wedge, and rings round those who have landed | to get out of it, and not to stand by a dead man |
| `below` | Come down to us! | hands out of the ground, and half a second later the ring | to keep going |

**To press:** the dinner gong. Both sides stop for dinner, and so do the dead. **At 70 percent** they go through the wall, and the besiegers' bean field is part of the yard. **At 35 percent** the yard gets up, for all of it is them. **The end:** they fly home over the wall, one after another. One stays, who had only been asleep, and asks whether it is Thursday. The board that said NO NEWS says NO NOON. He leaves The Paymaster's Key.

- **Measured** after round 22 (level 56): paladin 106 to 116 s, wizard 156 (175 before `LASTS` was 112), barbarian 102 to 110; paladin ten levels above 125, which is no quicker than at the right level.
- **Not good yet:** what he costs to draw has not been measured again since he was made lighter (34,600 triangles). Some of his men still hang with loose limbs. The three critics have not seen what was changed after round 22.

## The Empty Heaven (`silent_throne`, level 78, `src/lands/lairs/throne.js`)

**He is the sun, tired.** The Sacred Flame left long ago to keep one hearth warm, far below. Aurion has told nobody. He sits where she sat and burns his own wings, so that whoever looks up in the evening sees a light. How many are left is always an odd number.

| Deed | What he says | How it is told | What helps |
|---|---|---|---|
| `warm` | It is perfectly warm. | spokes of light, two or three times, each time between the last | to stand between them |
| `feathers` | Mind the feathers. | small rings, and fire stays in them | to keep going |
| `dims` | I must rest. Only a moment. | it grows dark, and one freezes | the light of a wing that has come off; it creeps, go with it |
| `tidy` | Let me just dust that. | a broad wedge | to get out of it, or behind him |
| `swoop` | I am only stretching. | a lane, and fire stays in it | to leave it |
| `closer` | Come closer. It is warmer. | everything but a small ring round him | to believe him |
| `prayers` | They have all come at once. | a wall of fire from the edge inwards | the steps of the hearth |
| `flare` | You see? It burns! It burns! | a wide ring round the bowl | distance |
| `gutter` | One moment. One moment. | dark again | the green light by the crack in the bowl |

**To press:** the bowl. Whoever lights it makes him believe that she is in, and he goes to look. **At 70 percent** he lets go of the outer floor, which he had been holding up. **At 35 percent** he has one wing left, sits down on the rim of the bowl and burns altogether; the crack in the bowl can be pressed then ("Oh. You do know."), and the green light comes two seconds before the dark. **The end:** it is dark, and an old man in a gold coat sits on the steps: "I only wanted somebody to be in." He does not burst. The wing that is left has gone out. Whoever comes with the quilt finds him sitting there. He leaves What the Tenth Was For.

- **Measured** after round 22 (level 78, life 1.15, `LASTS` 118): paladin 106 s, wizard 157, barbarian 84: the slowest needs 1.9 times as long as the quickest, and 1.6 is allowed. Tried and taken back: life 1.24 with `LASTS` 95 gave 94, 182, 87, and 61 for a paladin ten levels above. Who is quicker than a minute and a half finds him up to 45 parts in a hundred harder for it (`amp` in `idle`), and every time somebody has lit the bowl counts five seconds; who is slow notices nothing.
- **The wings act, not the arms** (`hold9`): spread and trembling for `warm`, shut and then shaken three times for `feathers`, one side folded while the other sweeps for `tidy`, drawn in and thrown back for `swoop`, brought round to the front for `closer`. When he turns his back to the eye they lie down behind him, so that they never stand before the hero. He sinks when he is hit, and a feather stays on the floor after every `warm`.
- **Not good yet:** draws up to 77 and 120 thousand triangles, which is more than the quarter above a guardian's fight that was allowed, though far below what a phone may carry. The quest `y_quilt` says he had two wings when one came in; here he has nine. The Comet Road, from which one comes here, is not built yet. The three critics have not seen what was changed after round 22.

## Somebody who stays where he is: `src/lands/lairs/huge.js`

For a body too big to walk about. `Huge` is a skeleton whose hands go where the floor has said they will (`want.L`, `want.R` in the lair, in metres of the world; an arm that is too short grows), whose sleeves or feelers can be laid along points (`strings`), and which can hold one thing level whatever the rest does (`free`). `Seated` is the lair that goes with it: `goes`, `slam`, `shade` (where it is safe), `water`, `keepOff` (a soft wall one can shoot across). `static TILT`: how steeply one looks down in the fight, the game's own being .90; .62 to .76 shows the face of somebody as tall as a house. `static LIP`: where the words stand, metres up and metres before him.

## The Warm Hole Under the Hut (`mire_mother_hole`)

*She holds his table level.* She sits in warm water with the hut on her head and an old man's supper in it. Everything she does is housework; what hurts is that somebody is walking about.

- **Told**: "Wipe your feet." an arm along a lane · "Somebody is walking about." a hand on every step · "Mind the cups." she turns round once, all of the floor · peat that rains · "I will shake out the rug." waves with a gap in each.
- **Shelter**: where the light of his window falls. **To touch**: the stack of rent; it topples, she looks after his table and is open. Later his cup.
- **The place**: at 70 the roof comes down and she sits nearer, with stars in the water; at 35 she takes the hut in her lap.
- **The end**: she puts the hut down, sees that it is not level, and leaves her thumb under it.
- **Measured** (level 24): paladin 98 to 104 s, wizard 163 to 182, barbarian 103; paladin ten levels above 100.

## A Prison Built for One (`bride_gaol_lair`)

*Every No is a blow.* She has locked herself in and the key is between her teeth. She keeps her back to everybody.

- **Told**: "No." one sleeve · "No, no." two · "No, no, no." and once round · "Somebody is knocking." what they have brought comes in before them · "This is our dance." one, two, three.
- **Shelter** when "They are looking.": a porter's box; then the frame of her own skirt; then she herself ("Closer.", and then "Not that close."). **To touch**: the bolt of a door that rattles. She says "Thank you."; if nobody does it, one gets in.
- **The place**: at 70 she steps out of the frame and can dance; at 35 the holes go dark and she turns round.
- **The end**: she takes the key out and asks whether one has seen who is out there. Then they all come in.
- **Measured** (level 68): paladin 117 to 122 s, wizard 207, barbarian 73; paladin ten levels above 85.
- **After round 22** (new engine, half cured, auto-play that cannot die): wizard 186 s; paladin and barbarian not measured again.
- **Open**: the lifted veil stands up like a cook's hat instead of falling back over her head (`live`: `vf1`, `vf2`, `vf3`); the doors are still nearly black although their iron was made lighter (light, not dye); no lamp over a door yet; the way has no new things in it; the second "No" comes from the same side.

## The Third Bend (`hundred_legs`)

*The walls are the monster.* Two people lived in him for thirty years. He says what they said.

- **Told**: "Supper is ready." he strikes across the room · "There is pudding." twice · "Elbows off the table." a wedge · "Mind the step." every leg along the wall · "It is dripping again." · "I will just go round." out of the wall, through the room, into the wall.
- **Shelter** when "There is a draught." and he shuts the room: where the lamp is. **To touch**: the bell at a front door that has no house. He stops and is polite.
- **The place**: at 70 he draws his coils in; at 35 he eats the table, and then the lamp is in his mouth and one has to stand before it.
- **The end**: he lays his head by the small grave, gives the lamp back, and the legs fold one after the other all the way round.
- The rest of him is two instanced models (`lair_legs_ring`, `lair_legs_leg`) laid out anew in every frame: `coils`.
- **Measured** (level 45): paladin 114 to 136 s, wizard 215, barbarian 103; paladin ten levels above 81.
- **After round 22** (new engine, half cured, auto-play that cannot die): wizard 170 s; paladin and barbarian not measured again.
- **Open**: in the last picture his head and the small grave are outside, to the right; the belly glows orange under a blow's light; `snips` does not open sideways yet; the wall legs are uneven, the rings overlap.

## The Bed of the Left Wing (`kragmaul`)

*The floor is his blanket.* He was to lead two hundred thousand people into a war at seven. His valet let him sleep.

- **Told**: "Left wing, forward!" "Right wing!" his knees come down the bed under the blanket (his left, not yours) · "Charge!" both, then the middle · "Hold the centre." two hands · "There is a fly in here." · "Fall back!" he pulls the blanket and you with it.
- **Shelter** when it is "Five more minutes.": what is not blanket: the breakfast tray, then the pillow he threw, then a slipper. **To touch**: the night light. In the dark he dozes off.
- **The place**: at 70 he draws the top blanket off, and there is another; at 35 he sits up and puts a foot out ("Boots!").
- **The end**: he asks what time it is. One minute to seven. Then there is time. The clock strikes.
- The blanket is one tile, instanced, bent in the vertex shader; `high(x, z)` is the same sum in JavaScript and lifts whoever stands there.
- **He weighs more than the house**: the bed slopes towards him (`sag`), and whoever stands more than 9.4 m off slides nearer. Without it a wizard stood where only his plain bolt reached and was not done after 300 s.
- The floor of a lair with something laid over it must be flat: `heights: { swell: 0 }`. An instanced tile is lifted as one piece, the ground under it bends.
- **Measured** (level 79): wizard 200 s, barbarian 93; paladin 108 when he stood an eighth shorter, and 59 ten levels above.
- **After round 22** (new engine, half cured, auto-play that cannot die): wizard 177 s; paladin and barbarian not measured again.
- **Open**: his face is behind his own line in "fly", "centre" and "turns"; the leg of the foot that is out of bed ends in a black hole at the top; the first second of the ending is cropped.

## The Hearth of the World (`elder_hearth`)

*She will not burn it.* Kaldurra lay down round an egg a thousand years ago and has not got up since. She is the walls, the door and the ceiling. A cook has sent somebody for the egg: it would feed forty.

- **The clock** is her heart: one hears it, light runs over the floor from her to the egg, and every blow falls on a beat (`onBeat`). It is quicker in each stage.
- **Told**: "One mouthful." her head, across the room; the egg stops it · "Hands off." a hand comes down over the wall and is drawn in · "I will keep it warm." fire, everywhere · "Warm on every side." the same, and her head goes round · "Mind my tail." the wall in front of one gets up and lies down across the floor · "Can you hear it?" three rings on three beats, from the outside in · "It must be turned." · at the end "Do not look at it." three hands.
- **Shelter** from the fire: behind the egg, and nowhere else. It lights up from within when she draws breath, and one sees the yolk. When her head goes round, one goes round with the shadow. **To touch**: the egg. Whoever turns it for her gives her four seconds with her eyes shut. When it is broken: the lid.
- **The place**: at 70 she takes both of them under her wing, and what light there is is her blood; at 35 it is her own hand that breaks the egg, and she draws in round what is left.
- **The end**: she looks in. "There was nobody in." "No." "I could have got up." Three more beats, each later than the last; then she lets go from the tail to the head.
- No young of hers is here and none is hurt: it is an egg like any other, and that is the story.
- One length of flank (`lair_kald_flank`) is laid out some sixty times along the wall, in every frame: `coils`. Five lots of it, so that the glow can run along her. The neck is `strings`. The floor and the light in the egg are plain additive meshes, coloured by the vertex: no shader of its own, no twin owed.
- `land` is `veilscar_march`, which is not built; until it is, one comes out in Herrington Hollow.

## The Bog of Left Feet (`boot_tree`)

*It walks in dead men's boots.* A willow by a bog saw everybody go by after some light. It had no feet, so it hung out a light of its own. Now it has four hundred, all left.

- **Told**: "Left. Left. Left. Left." one root after another comes down where one stands · "This one was a dancer." a root swung low · "Which of these was yours?" it shakes its head and boots rain · "Follow the light. Everybody does." the light comes after one, and after the light the feet · "Watch. All of them at once." it jumps · barefoot: "My feet are cold." roots up out of the ground, in rays.
- **Every heavy blow costs it a boot**, and the boot goes on kicking by itself, four times, then it lies down.
- **Shelter** when "Everybody walk!": the boot that was brought along. There is a label in it, do not trouble, and nobody does. **To touch**: the same boot. It knows where a tree has its shin.
- **The place**: at 70 the bog gives back the feet that were in the boots, and a ring of it is water; at 35 the boots pinch, it takes them off, and it is dark.
- **The end**: the boots walk away. "Wait. Where were you all going?" It has nothing to stand on. One boot comes back, and it is a right one.
- Its eight roots stand where they have trodden until their turn comes (`roots`, `stamp`): `strings` from hip to boot, nothing of it is a clip.
- `land` is `fungal_grotto` and the level 17, because `witchlight_hollow`, where the quest `f_boot` begins, has no place on the map yet; until it has, nobody is offered that quest.
- **Measured** (level 17): paladin 113 to 134 s, wizard 132, monk 89 to 93; ten levels above 76, 79 and 49.

## The Quiet Room (`quiet_room`)

*It keeps what nobody said.* A cellar without bells, let by the hour to people who have something to say. They do not say it. It has to go somewhere: twenty-two mouths, all of them shut.

- **There is nothing to hear** but one's own steps and one's own great stroke with what belongs to it. `audio.quiet(may)` in `src/audio/audio.js`: `may(name, dx, dz)` says what gets through; music, beds and echo go down with it. It is taken back by `audio.quiet()`, and by itself when the place changes and in the hall. The lair takes it back when the ending begins and in `bye`.
- So all of it is seen: every step throws a ring, a mouth opens before each deed, and it swallows its own words, the vowels first (after 70), then all but the beginning (after 35). The first time one hears each of them out.
- **Told**: "You had better sit down." the flat of the hand · "It is on the tip of my tongue." it is long enough for a cellar · "I always wanted to tell you that ..." two hands from both sides · "There is somebody at the door." seven doors; out of some comes a mouth · "Shh. Nobody moves." whoever moves is heard.
- **Shelter** when "All right. I will say it now.": the chair. It has been paid for. **To touch**: a bell with a sock in it. One cannot hear it. It can.
- **The place**: at 70 the padded walls come nearer to listen; at 35 it puts the candles out with its fingers, and one's own steps are the light.
- **The end**: everything is said at once, and one hears again. The more it says the less there is of it. One mouth has not finished ("And another thing."), and a door has.
- Silence draws one in (`draws`): whoever stands more than 7.6 m off slides nearer.
- **Measured** (level 50): paladin 113 s, wizard 199 to 203, monk 107; ten levels above 71, 127 and 63.
