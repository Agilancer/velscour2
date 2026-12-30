# Game design: pace, numbers, fights, rewards, watching

**The rule in a line:** it plays itself well enough to be worth watching, and whoever joins in gets a little more; nothing is ever in doubt about *what* happened, and nearly always in doubt *whether it will hold*.

Why it is so: [`../RESEARCH.md`](../RESEARCH.md). How the systems are wired: [`../SYSTEMS.md`](../SYSTEMS.md).

## The pace (what the watcher gets)

| How often | What |
|---|---|
| 1 to 3 s | a kill |
| 10 to 20 s | a spike: a burst, a signature, a small thing to tap |
| 45 to 90 s | a decision, that decides itself if nobody answers |
| 3 to 5 min | a set piece: champion's room, an ambush, Madness let loose, an event of the place |
| 5 to 24 min | the end of an area: a guardian, a fountain of loot, a door |
| 15 to 30 min | something odd nobody can explain |

Every timer wanders by 40%. **Quiet follows a peak**: 6 to 10 s after a champion nothing asks for anything. An area never ends in a corridor.

## How long things live, at every level and on every Night

| | Time |
|---|---|
| Common foe | .3 to 3 s |
| Bruiser | 2 to 4 s |
| Champion | 10 to 20 s |
| Guardian | 60 to 110 s |
| Hero against a level-fair area | 0 to 3 deaths, most of them at the guardian; more is a fault of the numbers, none at all in ten areas is boring |
| Level 1 to 100 | about 22 hours |

`scale.mjs` holds the curves, `fight.js lvls=10,60,100` the guardians, `bal.sh` all twenty classes. The best of the 80 builds may be a few times faster than the worst, not more.

## Rules for numbers

1. **Every number that grows with level comes from `src/data/scale.js`.** No curve anywhere else.
2. A bonus is a percentage that adds to its kind, or a true multiplier with a price. Never more than one multiplier of the same kind on one hero.
3. Every great thing forbids something. *Nail, Stigma, relic: what does it take away?*
4. Nothing the game does switches a player's stat off. It may halve it inside a circle one can see.
5. Numbers shown are short (`12.4k`), honest, and the same everywhere.
6. If a class is weak, look first **why** (`tools/tests/how.js`), then at how it fights (`hero.js`), only then at `pow=` or `DUEL`.

## A good fight

- The crowd is weather; one of them is a question. Every pack has one thing to notice.
- Three ordinary ones strike at a time, four round a blade; the others wait, circle, threaten. A wall of bodies that all strike is noise.
- Danger is told (see [`enemies.md`](enemies.md)), dodged by auto-play *mostly*: it must sometimes take the blow, or nobody watches.
- A guardian teaches its three ideas one after another, then puts them together. Its room gives cover, or takes it.
- **Harder means different**: a Night brings traits, ambushes and a guardian who has learnt something, then numbers. Each is met differently.
- After a death: get up on the spot, a Grudge for half a minute, no walk back, no loss.

## Rewards

- A find a minute that may be better; one every ten minutes that is; one an hour that is talked about. Rubbish is picked up without a word.
- Every find can be judged in two seconds: green or red, what changes, what is lost.
- Three ladders at once: level and gear (minutes), nails and relics (an hour), the Book, the Nights, the Scars (days).
- Nothing is sold, no timers that wait for money, no daily chores, no fear of missing out.
- **No betting and no roguelite** (the owner, 29 December 2026): nothing is staked, nobody picks one modifier of three, no run is reset. A goal is paid when it is done and costs nothing when it is not.

## Something to do while it plays itself (the Vigil)

Costs nothing to ignore · pays 15 to 30% more to whoever joins in · never something that cannot be had otherwise · never blocks the fight · the hero does a fair part of it alone · is a thing in the world that one touches, not a menu · is understood without words by the second time · has a trace afterwards.
Before writing one, say **which feeling** is new (greed, spite, mischief, pity, doubt); there are fifteen already. It takes its turn in `beat()` and obeys the option *how often*.

## Auto-play

- It must finish any area of its level without help, on any seed, with every class and any gear it finds.
- It plays like a good player who is not in a hurry: gathers a pack, uses what fits, steps out of what is told, drinks at a third, opens the chest, goes on.
- It never stands still for 3 s without a reason one can see, never runs to and fro, never does the same skill five times if it has others.
- The player may take over at any moment and give it back at any moment, without a mode.
- It plays the **whole** game and not only the fight: listens to whoever has something to ask, keeps what was promised, goes home when the bag is full, sells, buys, has things hammered, fills the flasks, and chooses the next place with all of that in mind (`src/game/auto.js`, `trade.js`; how it decides: [`../SYSTEMS.md`](../SYSTEMS.md), "Auto").
- It always says what it is about, in one line under the name. A hero who stands still and says why is patient; one who only stands still is broken.

## A new land, scenario or class: what it owes the game

One thing that happens only there and is good to watch · one new question for the player · one new thing to bring home · one line somebody will quote. If it has none of them, it is more of the same, and more of the same is already generated.

## Checklist

- [ ] Who has the fun: the one who plays, the one who watches, or neither?
- [ ] Tried at level 1, at 60, on Night 10
- [ ] Tried with nobody touching anything for ten minutes
- [ ] `scale.mjs`, `builds.mjs`, `tree.mjs`, `fight.js`, `vigil.js`, `bal.sh` as they apply
- [ ] Written into `SYSTEMS.md` if it is a system, into `DECISIONS.md` if it was a choice
