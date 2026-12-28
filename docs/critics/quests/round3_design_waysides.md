# Round three, the quest designer: twenty-four waysides and eight echoes

Judged from `docs/WAYSIDES.md`, the words, the code of every one, and the pictures (wizard, 390x844, always the ending that auto-play chooses). **I have not played them.** The other endings I know from the code only.

**Waysides: 24 judged, 23 approved, 1 rejected (`carter`).**
**Echoes: 8 judged, 4 approved, 4 rejected (`bag`, `friends`, `bailiffs`, `master`).**

What I asked of each: what do my hands do; is there a decision; is it unlike the others; would I tell a friend. An echo is the answer to a decision already made. It need not ask again, but it has to give my hands something that they do only here.

## 1. The waysides

| id | score | verdict | what one does | a decision? | unlike the others? | tell a friend? |
|---|---|---|---|---|---|---|
| `wall` | 9 | APPROVE | hold a wall until enough of them lean on it, push | yes, and it is about *when* | the only one where waiting is greed | yes: "I dropped a wall on six" |
| `hangman` | 8 | APPROVE | free the man, or find the rope for the other one | yes, a dirty one | the only one with two lives in it | yes |
| `box` | 8 | APPROVE | lift a man out of his coffin, fight the mourners | yes | close to `coffin` | yes: "they wanted their fee" |
| `surgeon` | 8 | APPROVE | kill near the table, so that the parts land right | yes: their parts or my blood | the only one where *where* I kill is the tool | yes |
| `carter` | 7 | REJECT | stand still and hold a cart | yes, before; none during | too close to `wall`, and weaker | no |
| `sweeper` | 9 | APPROVE | fight round a circle and do not step in | yes: keep it clean, or bleed in it on purpose | the only one that forbids me ground | yes, at once |
| `postbox` | 8 | APPROVE | tear the door off, or keep feeding it | yes, and it can be put off three times | the only one that eats | yes |
| `table` | 9 | APPROVE | sit down with twelve dead, eat, watch the bill come round | yes: pay, or run for it | nothing like it | yes: "it was my bill" |
| `bell` | 8 | APPROVE | fight softly, and take the tongue out between two waves | yes: silence or everybody | the only one that hears my blows | yes |
| `mill` | 9 | APPROVE | lure them into the stone, or let it loose | yes | the ground does the killing | yes: "the mill left" |
| `well` | 8 | APPROVE | lean over, and listen to what I said myself | yes: pay, or hear it out | the only one that remembers me | yes, once it has quoted me |
| `coats` | 8 | APPROVE | take one of three coats from its hook | yes, two | the only shop | yes |
| `queue` | 9 | APPROVE | stand in a line, and wait my turn | yes: wait or push | the only one where the deed is to do nothing | yes: "I queued" |
| `duel` | 8 | APPROVE | tip over one of two dead men | yes: one or both | small and exact | yes |
| `fiddler` | 8 | APPROVE | pay and watch, or take the bow away | yes, a cruel one | the auto end is a play, not a deed | yes, for the legs |
| `eye` | 9 | APPROVE | stand still when it looks, run when it does not | yes: stab it, or scratch a nose | a rule nobody has to explain | yes, at once |
| `tax` | 8 | APPROVE | give a quarter of my life for a piece of paper | yes, and it hurts | the only one that sells me something useless | yes, after the gate |
| `lamps` | 9 | APPROVE | run a flame through five lamps before it dies | yes: light them or steal it | the only race | yes: "I got to four" |
| `ferry` | 8 | APPROVE | sit in a boat on a field while they drown in it | yes: ride or wade | the picture is the idea | yes |
| `door` | 9 | APPROVE | choose where a door stands, let them in one at a time | yes | a door without a house, and they knock | yes |
| `dog` | 8 | APPROVE | keep the dead off a dog, then feed it or call it | yes, and a real one | the only one that is not a joke | yes |
| `relief` | 8 | APPROVE | say yes or no to a dead sergeant, and stand by it | yes: alone, or with them for ever | the best question of the 24 | yes |
| `coffin` | 8 | APPROVE | break three chains, or carry it to the pit | yes, while it talks to me | close to `box` | yes |
| `lunch` | 9 | APPROVE | sit down with one of two armies | yes, three ways | the kettle is the whole war | yes: "I took the kettle off" |

## 2. The one that is rejected

### `carter`, 7

It begins well (*"LIFT! With your arse, not your back!"*) and then nothing depends on me. `w.hold('heave', …, .5)` keeps the hero safe for as long as he holds. So the dead come, six of them, and beat on a man who cannot be hurt, for nine seconds, under a cart that cannot fall. By hand I look at it. The only way to lose is to touch the stick. `wall` has the same hands and a question: *are there enough of them yet?* Here is none. And `dropped` has no line in `pay`, so whoever gives up gets nothing at all, not even less.

The cure: the cart gets heavier for each of them who reaches me, and I have a foot free.

```js
// before the loop
let load = 0, foot = 0; const kick = w.can(C, () => { foot = 1; }, { far: true, ring: false, y: .9 });
// inside it, after slide(h, side, dt)
const by = w.foes.filter((f) => !f.dead && Math.hypot(f.x - h.x, f.z - h.z) < 2.4);
load += dt * (.03 + .07 * by.length); C.roll = .2 * load;          // instead of the line that rights the cart
if (h.save.auto && by.length > 1 && w.t > (w.k9 || 0)) foot = 1;   // left to himself he kicks when there are two
if (foot) { foot = 0; if (w.t > (w.k9 || 0)) { w.k9 = w.t + 1.6; load = Math.max(0, load - .22); for (const f of by) { G.shove(f, f.x - h.x, f.z - h.z, 10); f.stun = Math.max(f.stun, .7); } G.sound('hit', h.x, h.z, 1); } }
if (load > 1) break;                                               // it comes down: 'dropped', on his foot
// after the loop
w.cannot(kick);
```

One line changes, so that I know about the foot, and one is paid:

- `go`: *"LIFT! With your arse! And KICK them!"*
- `pay: { mended: .16, dropped: .04, robbed: .03 }`

Now I watch the wheel, the cart and the six at once, and the hero's own word, *"I killed them with my knees"*, is true. It needs one test: auto-play has to bring the wheel on in at least four of five. The numbers above are a guess; the shape is not.

## 3. The echoes

| id | score | verdict | what one does | why |
|---|---|---|---|---|
| `bag` | 7 | REJECT | nothing | He throws, it lands, I pick it up. "Catch!", and I cannot. |
| `friends` | 7 | REJECT | open a chest | Any chest. Over in three seconds, and Doris never speaks. |
| `brothers` | 8 | APPROVE | fight a man with a long neck who runs | He comes back as what I made of him. |
| `gate` | 8 | APPROVE | show a gate in a field my receipt | The most useless thing I own opens it. I would tell that. |
| `abel` | 8 | APPROVE | take his thanks, or fight him twice buried | Two answers for two deeds. "I counted the nails." |
| `bailiffs` | 7 | REJECT | fight three bailiffs | "One head, owed", and nobody lets me answer. A plain fight. |
| `master` | 7 | REJECT | walk up to a ghost, and lose the dog | The best question of the eight is asked and then not put to me. |
| `house` | 8 | APPROVE | knock at a door in a field | Somebody opens, and there is a room behind it. |

### `bag`, 7

*"YOU! With the arse! Catch!"* Then let me. A ring on the ground, 1.2 seconds, and I am in it or I am not. Auto-play walks into it.

```js
// instead of the throw to q
const q = w.p(2.6, 1.8), m = w.mark({ type: M.select, x: q.x, z: q.z, r: 1.1, c: [1.5, 1.05, .45], a: .8 }); w.want(q, null, { r: .5 });
// the flight takes 1.3 s instead of .5, the arc is as it is, 2.4 high
const got = Math.hypot(h.x - q.x, h.z - q.z) < 1.2; m.a = 0; w.done();
if (got) { w.gift(q, 3); w.gift(q, 2); w.end('bag', 'got'); }
else { for (let i = 0; i < 5; i++) w.pay(.006, w.p(2.6 + Math.cos(i * 1.26) * 1.6, 1.8 + Math.sin(i * 1.26) * 1.6)); w.gift(q, 1); w.say(wat, 'miss'); w.end('spilt'); }
```

- `pay: { bag: .06, spilt: .01 }`
- `got` (the hero): *"Caught it with the same arse."*
- `miss` (Wat): *"With your HANDS, you great pudding!"*

### `friends`, 7

There are three people at that chest and two of them are furniture. Let Doris play me for it. No other wayside is a wager.

```js
// beside the ring at the chest
let play = false; w.can(two[0], () => { play = true; }, { r: 1.2, size: .8, alt: 1 });
yield* w.until(() => open || play);
if (play) {
  w.join(); w.done(); two[0].turnTo('knead'); G.sound('bone', two[0].x, two[0].z, .8); w.say(two[0], 'dice'); yield* w.wait(1.6);
  if (G.rnd.chance(.5)) { two[0].turnTo('wave'); w.gift(w.p(-.6, .9), 4); w.gift(w.p(.6, .9), 3); w.end('won'); w.say(two[0], 'lost2'); }
  else { chest.hidden = true; w.end('lost', 'nought'); w.say(two[0], 'won2'); }
  yield* w.wait(6); return;
}
```

The chest needs a line that says so before I choose:

- `play` (Jem, 2 s after `you`, if I have not chosen): *"Or dice with Doris. She lost a husband."*
- `dice` (Doris): *"Winner takes all. Loser takes Odo."*
- `lost2` (Doris): *"Best of three. Best of NINE. Sit DOWN!"*
- `won2` (Doris): *"Ha! Mine. The hand as well."*
- `nought` (the hero): *"I have been robbed by a professional."*
- `pay: { friends: .05, won: .08, lost: .01 }`

That also cures the three seconds.

### `bailiffs`, 7

I robbed the man, so this must not be a fight like any other. In the first scene he said that he has *"six creditors"*, but only to those who helped him. Those who robbed him may find it out here.

```js
let pay = false; w.can(w.p(-1.6, 1.4), () => { pay = true; }, { r: .8, size: .8, alt: 1 });
// instead of the wait after 'box'
yield* w.until(() => pay, 4); w.done();
if (pay) {
  h.save.gold = Math.max(0, h.save.gold - 10 * (1 + G.lvl)); G.sound('coin', h.x, h.z, 1); w.say(h, 'back'); yield* w.wait(1.4);
  w.say(L[1], 'purley'); for (const s of L) s.faces = wat; yield* w.wait(1.4);
  wat.set = false; wat.go(w.p(8, -7), 4.4, { r: 1 }); w.say(wat, 'knees');
  for (const s of L) { s.set = false; s.go(w.p(8, -7), 3.8, { free: true, r: 1.2 }); }
  w.end('settled', 'justice'); yield* w.wait(4); wat.vanish(1); for (const s of L) s.vanish(1); yield* w.wait(1.5); return;
}
```

- `back` (the hero): *"Here is his box. Is he Purley?"*
- `purley` (the bailiff): *"Purley? THE Purley? Boys, the big sack."*
- `knees` (Wat): *"NOT THE KNEES! I NEED THEM TO RUN!"*
- `justice` (the hero): *"I do love an honest trade."*
- `pay: { bailiffs: .11, settled: .04 }`

Auto-play fights, as now.

### `master`, 7

I called the dog, it fought for me, and now it is taken because I walked up to somebody. Two people ought to want that dog, and I am one of them.

There is a second fault: the code looks for my dog among the allies (`q.key === 'way_dog'`), but an ally belongs to one place and lasts 240 seconds, and this comes two places later. It is never found. A new dog always comes from nowhere. So let it be there first, hiding behind me, and let me lie.

```js
// before the question
const dog = w.dead('beast_dog_shepherd', w.p(2.6, 2.4), { kind: null, act: 'sit' }); let lie = false;
w.can(dog, () => { lie = true; }, { r: 1.2, size: .7, alt: 1 });
// after 'seen'
yield* w.until(() => go || lie);
if (lie) {
  w.join(); w.done(); w.say(h, 'wife'); yield* w.wait(1.6); dog.turnTo('shake', { anew: true }); w.say(m, 'bone'); m.turnTo('bow'); yield* w.wait(2);
  const p = { x: dog.x, z: dog.z }; m.vanish(2); w.drop(dog); friend(w, 'way_dog', 'beast_dog_shepherd', p.x, p.z, 600, { k: 1.4 }); w.end('kept'); yield* w.wait(3); return;
}
```

- `wife` (the hero): *"What dog? That is my wife."*
- `bone` (the master): *"Handsome woman. Drools like my Gravy did."*
- `pay: { master: .06, kept: 0 }`: the dog is the pay.

Everything after `go` stays as it is. It is good: *"Who ate a bishop? Who did? YOU did!"*

## 4. Eights that want one thing

- **`tax`**, **`gate`**: nothing. Leave them alone.
- **`box`** and **`coffin`**: the most alike of the 24. In both, somebody knocks on wood and promises. Different families, so they can meet in one place today. Forbid that pair in `choose`, and keep them apart for ten places.
- **`fiddler`**: left to himself, the hero pays and watches for twelve seconds. Let each tap on a dancer burst him early. That is one `w.can(s, …, { far: true, ring: false })` for each of the eight.
- **`coats`**: three coats, and I do not see what each is worth before I take it. It is damage, armour or speed. Hang a knife, a plate and a spur on them, or it is a guess and not a choice.
- **`duel`**: from afar two dead men stand about. Put the light between their two pistols.
- **`well`**: *"Lean over. A little more."* is the best line, and auto-play never hears it: it pays after 5.6 seconds and the line comes at 7.8. Pay at 9.
- **`bell`**: it swings wider with every blow, and that is the whole game of it. In the pictures I cannot see the bell. Give it a light of its own.
- **`hangman`**: the rope behind the bush is found by nobody who is not told. *"Lend a professional man a rope!"* is no hint. Let the bush shake once.
- **`postbox`**, **`surgeon`**, **`ferry`**, **`relief`**, **`dog`**: sound as they are.
- **`lamps`** (a nine, still): whoever falls at the fourth gets nothing. Pay .03 at once for each lamp that he lights, and the rest of the .20 at the last.
- **`eye`** (a nine, still): it begins by itself at eight metres and sends six. It is the only one that cannot be walked past. Let the six come only when I step into its circle.

## 5. What the pictures say about the design

Read these before the next set is taken; three of them cost more than any single rule above.

1. **The name of the place lies across the first line.** In most of the first pictures "GALLOWS ROAD" or "CROWFIELD" covers what is said, and the first line is the one that tells me what to do (`duel`, `hangman`, `surgeon`, `friends`, `gate`). Where a wayside speaks while the name is up, the name should go.
2. **The buttons on the right cut lines off.** *"Seen a dog? I told it five min"* (`master`), *"Sleep. I have the wat"* (`bag`), and `door`, `sweeper` and `ferry` too. A line over a head must end left of that column.
3. **"The chest is still chewing"** opens in the middle of `lunch`, `lamps`, `fiddler` and `house`. A race against a flame and a panel with a clock at once is not a decision, it is an insult. Hold it back while a wayside is on, as is done for the Vigil.
4. **`queue`, the middle**: there is no queue in the picture, only the hero among graves. In `eye` I see a sentry box and not one eye in three pictures. I judged both by their code. Somebody has to look at them again.
5. **`mill`, `coffin`, `lunch`, `relief`, at the end**: the wizard's own light covers the thing that the scene is about. That is not the scene's fault, but a wayside may dim his spells by a third while it is on.

## 6. The three best

1. **`queue`**. The dead stand in line, and the deed is to stand behind them. Nobody else has this in an action game.
2. **`lunch`**. Three ways, each of them funny, and the third (*"No whistle. Then what do we do now?"*) says something.
3. **`sweeper`**. One circle on the ground changes how I fight, and she needs no explanation.

Close behind: `eye`, `table`, `door`.

## 7. The whole

This is better than the first set of most games that live on such things. Every one of the 24 has two ends that are really two, the hands do different things in at least fifteen, and only one can be called a wait. The rule that the other end is never told, only ringed, is right.

- **Most alike:** `box` and `coffin`; then `wall` and `carter`, until he may kick.
- **What there is too much of:** "and then they come". Most endings are a wave or a named one. Those that are not (`table` and `tax` when paid, `well` with a coin, `queue` to the end, `fiddler` when paid, the kettle in `lunch`) are remembered better for it. Of the next ones, half should end without a fight.
- **What is missing:** somebody who lies to me and is not found out until the echo; and one that a hero passes twice and finds changed. The echoes can do both already.
- **The echoes** are weaker than what they answer. They were written as rewards. They should be written as consequences: `abel`, `gate` and `brothers` are.
