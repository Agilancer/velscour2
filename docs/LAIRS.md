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

Nobody skips a stage, however hard he hits. Whoever falls gets up in the place; the enemy gets a little of his life back. The level is that of the land, or the hero's if he is further.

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

## The test

```
node tools/tests/lairs.js <outdir> lair=first_camel class=paladin,wizard,barbarian shots=0      # the numbers alone, 12 seconds each
node tools/tests/lairs.js <outdir> lair=first_camel size=844x390 at=way,up,shake+2.4,turn1+3,storm+3,end+4      # six pictures at chosen moments
```

It says how long the fight was and when the stages came, how often the hero fell, how long he stood beside him, every deed and how often, and what hurt the hero how much. `from=2`: it begins in the second stage. `soft=1`: the hero cannot fall. `life=.3`: for pictures.

