# Enemies, champions, guardians, beasts and pets

**The rule in a line:** somebody it was, one thing went wrong with it for a reason, its outline alone says which one it is and what it is about to do.

Every foe that exists, who it was, its job, its trick, its walk: [`../BESTIARY.md`](../BESTIARY.md). Source: the first game's horrors (`velscour/src/data/horrorsroster.js` and its sheets).

## Numbers

| | Common foe | Heavy | Guardian | Beast, pet | Gib |
|---|---|---|---|---|---|
| Height | 1.5 to 2.1 m, thinner than a hero | 2.3 to 2.95 m | 3.0 to 4.7 m: a head taller than anything else in the place | its true size | 10 to 40 cm |
| Triangles near | 14,000 to 16,000, most 21,000 | the same | 21,000 to 26,000, most 27,000 | 5,000 to 8,000 | 1,600 |
| Paint | 1024 px | 1024 | 1024, 2048 only if it fills the screen | 512 | 512 |
| File | 1 MB, most 1.8 | the same | 1.3 MB, most 2.5 | .3 MB | .12 MB |
| Lightness, middle | .17 to .35 | the same | .18 to .38 | .13 to .41 | .18 to .33 |
| Saturation, middle | .16 to .54; the wet red places .60 to .80 | | .19 to .42 | | .42 to .71 |
| Radius in the walking grid | .42 to .55 m | .6 to .95 m | 1.25 to 1.6 m | | |
| Speed | 2.2 to 3.4 m/s, a hunter to 4.6 | 1.8 to 2.2 | 1.7 to 2.7 | | |
| Life / damage at level 1 | 26 to 105 / 6 to 14 | 110 to 230 / 14 to 28 | 2,300 to 3,900 / 29 to 38 | | |

Growth with level comes from `src/data/scale.js` and nowhere else.

## Designing one

1. **Who was it?** A person or animal with a job in that place. One sentence. *"The deacon who minded the candles and is now under them."*
2. **What went wrong, and why there?** The place did it: the organ pipes are ribs because the choir never stopped. Anatomy, not armour with spikes. Never "a big spider", never a skeleton with a sword and nothing else.
3. **One thing only it does**, that can be read from its shape before it happens: a long arm grabs, a swollen belly bursts, a bell calls.
4. **One job in the fight** (below). A land has at least six foes with six different jobs.
5. **How does it move wrong?** One wrongness, not three: a joint too many, a head that arrives after the body, a pause where a person would not pause.
6. **What is left of it?** Its own pieces, its own fluid (blood, wax, sap, ink, slag).

| Job | Does | Counted in a pack | Reads as |
|---|---|---|---|
| crowd | comes, dies, is many | 4 to 8 | small, upright, arms out |
| grabber | takes hold, drags, roots | 2 to 3 | one part far too long |
| shooter | keeps its distance; what it throws can be seen coming | 2 to 3 | stands still, head or hands lifted |
| area denial | makes a piece of floor bad for a while | 1 to 2 | drips, spills, carries |
| herald | makes the others stronger: kill it first | 1 | carries a thing that sounds or shines |
| bruiser | slow, one heavy told blow | 1 to 2 | top-heavy, wide |
| bomb | runs at you and bursts | 2 to 3 | swollen, short quick steps |
| hunter | vanishes, leaps, comes from behind | 1 to 2 | low, still, then very fast |
| elite | two tricks, bleeds you | 1 | a crown, a height, a colour nobody else has |

**The outline test**: a row of the land's foes in flat black at 80 pixels high. If two could be swapped, the newer one goes back.

## Told attacks

Nothing hits without having said so.

| Attack | Told for | How it is told |
|---|---|---|
| ordinary blow | .25 to .45 s | the wind-up of the body |
| heavy blow, lash, leap | .5 to .9 s | body **and** the true shape on the floor (ring, lane, wedge) in the colour of its element |
| guardian's great blow | 1 to 1.5 s | a pose that holds, a sound, the shape on the floor |
| the whole floor | 2 s and more | a voice, the light changes, somewhere safe is lit |

The shape on the floor is the shape that hurts, to the centimetre. A foe that is struck may stagger; it never "cheats" the turn. No death from full life except by a named ultimate.

## Champions

One in ten packs. A name with a wound in it (*Weeping Verger of the Low Door*), 5.8 times the life of its kind, at most four marks, **each mark one effect that can be seen** (Burning, Hoarfrost, Stormtouched, Vampiric, Frenzied, Colossal, Plagued, Haunted). The outline keeps its kind: a coloured rim, one lamp, a scale of 1.22 at most.

## Guardians

- It belongs to the room and fights with it (the God holds the roof up, and brings it down).
- **Three phases**, each with a new idea and a change you can see on the body (the chest opens, the mask falls, it takes the bell in both hands). Not "the same, faster".
- A second bar, *composure*, breaks into four seconds of open flesh. 60 to 110 seconds in all, at any level.
- A line when it rises, one when it falls: one sentence, dry, true. *"It holds the roof up. It would like to stop."*
- Its death is an event of its own (2 to 4 s, slowed once), with its own ruin left on the floor, and the loot comes as a fountain.

## Beasts and pets

A wolf is a wolf: gait by true speed (walk, trot, gallop), a paw that is down belongs to the ground, the back bends before the legs reach, the head stays level. Idles out of boredom, a way to arrive, a way to go. Never a scaled copy of another animal. Feet slide under .1 m/s, no joint turns more than 60 degrees in a picture (`pets.mjs`).
A pet is never brighter than its master and never stands in front of him for longer than a second.

## How it is made

Kitbash first (nothing): a body that exists, cut, grafted, given another head, other gear, another skin, until its outline is its own. `tools/forge/graft.py`, `armourer.py`, `touch.py`, `tools/borrow/bring.py`. **A recolour alone is not a new foe**; a bought body may serve several, each with a new skin and a changed outline (the owner, 31 December 2026). Then Tripo Studio (`tools/tripo/`) or Meshy (47 credits, three views; no names, no gory words in the prompt; the gore is painted by our tools).

```
model → src/data/foes.js (or your land's own file, registered as brood.js is) → src/anim/<land>.js: stance, gait, chains, ≥2 attacks, 2 deaths, a stagger, its deed
      → voice in audio.js → gibs → docs/BESTIARY.md → packs in the kit → tools/review/judge.js → three critics
```

## How they stand

Until December 2026 most of a hundred foes borrowed the same recordings of standing: knees bent wide, both fists before the belly. A crowd of them was one man copied. Now [`src/anim/carriage.js`](../../src/anim/carriage.js) is laid over every foe on two legs at the very end, those of the lands too:

| Kind | Who | How |
|---|---|---|
| `shamble` | the dead | one shoulder dropped, the neck lolling, one arm that hangs and one that gropes, a foot that drags |
| `zeal` | the devout | narrow, the head thrust out, hands or weapon to the breast, breath in jerks |
| `brute` | the heavy | shoulders slumped, long arms, the weight sunk in one hip, one heave in five seconds |
| `guard` | iron | upright, half turned, one foot before the other, shield ahead, weapon low |
| `stalk` | who hunts | soft knees, on the balls of the feet, the head low and level |
| `float` | what hangs | a back like a weed in water, two wrists that never do the same |

- The kind comes from how a foe goes (`goes`, the word of `quickfolk.js`) or how it gives (`feel`), side and small differences from its name. **A new foe stands well without a line**; a line of its own goes into `src/anim/lines/` (what a line may say stands at the head of `carriage.js`). Guardians always have one.
- It only counts while they stand: a step or a blow takes it away.
- `node tools/tests/stands.mjs` (seven seconds; `lands=1` for all of them): boots at most 58 cm apart, no left and right alike, no sliding sole.

## Right and wrong

| Right | Wrong |
|---|---|
| Ribs grown out into organ pipes, everything else a plain dried body | Skulls, spikes, chains, eyes and glow all on one body |
| Pale places where the wound is, dark where it is not | Evenly red all over |
| Eyes: holes, or one small wet light | Two glowing red eyes on everything |
| A pack of five that arrives as a wave with a gap in it | Five copies in step |

## Checklist

- [ ] Its sentence, its job, its one deed are written in `BESTIARY.md`
- [ ] Flat black at 80 px beside its neighbours
- [ ] Each attack told for long enough, floor shape true
- [ ] Two deaths, a stagger, a voice you know with your eyes shut
- [ ] Its own pieces and fluid on the floor
- [ ] In a pack of six on a phone the hero can still be seen
- [ ] What is stiff (cage, beam, bells, collar, crown) hangs on one bone: `hold.py`; `webs.mjs` under 400 cm² at the worst moment
- [ ] `resheet.py --survey`: at most 1% gone at the second level, 2% at the third. The player never sees the finest one
- [ ] `paint.py`, `skins.py`, `relief.py --check`, `motion.mjs` clean
- [ ] Three approvals on record
