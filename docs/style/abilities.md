# Abilities: what a skill does and what it looks like

**The rule in a line:** every skill is one picture a player could draw on a napkin, made of stuff that belongs to its class, and no other skill in the game has that picture, that gesture or that sound.

How a look is written, part by part, with every call: [`../SKILLS.md`](../SKILLS.md). This page decides what is good.

## Design first

1. **What does the player get from it?** One of: it clears many · it kills one · it holds or moves them · it keeps me alive · it brings a friend · it makes the others better · it gets me there. If another skill of the class gives the same thing in the same way, change the verb, not the number.
2. **What does the watcher see?** Say it as a sentence without the words *energy, magic, burst, aura, explosion*. "The bell of the last day is dropped on them."
3. **What is left afterwards?** A scorch, a rime, feathers, nails in the floor. One second at least.
4. **When would auto-play use it?** Its conditions must be true often enough to be seen (every 4 to 12 s for a main skill).

### A class's book: four trees of nine

| Row (level) | Holds |
|---|---|
| 1 | three verbs one can play with from the first minute; one costs nothing |
| 7 | what makes the first row different: spread, chain, mark, echo |
| 16 | the great ones: long wait, whole room, a memory |

Each tree is a way to play that stands alone (missiles, servants, curses, own body). Plus, for the class: **one signature** (fills while they fight, then happens by itself; is worn and seen filling) and **one ultimate** (a gesture, a second of dread, the end of them).

### Numbers

| | First row, basic | Second row, main | Third row, great, ultimate |
|---|---|---|---|
| Wait (middle half of the 720) | .35 to 4 s, one that costs nothing 0 | 1.8 to 10 s | 5 to 28 s, the longest 50; the ultimate fills by fighting |
| Damage | `baseDamage()` in `src/data/skills.js` works it out from the row and the rank; `dmg=` (up to 4.5) makes one great blow of a melee skill, `pow=` (.34 to 1) takes back what hits often | | |
| The event in the gesture | .12 to .24 s | .3 to .5 s | to .7 s |
| On the ground | 1 to 2 m | 2 to 4 m | 5 to 7 m |
| Pieces drawn | under 60 | under 60 | under 150 |
| Lifetime of the bright part | .2 to .4 s | .4 to .8 s | to 1.5 s |
| Light it throws | small, .1 s | .2 s | the walls, .3 s; never the whole picture white |

Do not write a number of damage anywhere else. `pow=` in `skilldata.js` evens a skill out against its neighbours: touch it only after `bal.sh` says so.

## The look

- **Stuff first, light second.** Something solid with weight and a surface (`s.form`, a model), or a strange line or sign. A glow alone is nothing.
- **Three beats:** *before* (a mark, something falling, closing, rising) · *the blow* in one or two pictures · *after* (it stays, it cools).
- **Contrast:** dark matter with a bright edge. Bright strength 1.4 to 3. Three skills in a row never have the same hue.
- **One class, one voice.** Materials and hues are in the table of `SKILLS.md`; do not borrow a neighbour's. The element (fire, cold, holy ...) tints the edge; the **class** decides the matter. A Death Knight's cold is black ice and grave steel; a Wizard's is glacier and weather chart.
- It never hides the hero or the danger for more than half a second. What is told on the floor by an enemy stays readable through it.
- **Blood where bodies are struck** by something sharp or heavy (`s.gush`, `s.pool`). The death follows the skill (see `gore_and_effects.md`).

### The danger list (what everybody makes by accident)

| It comes out as | Instead |
|---|---|
| a ring that grows on the ground | what is the ring made of? teeth, bells, a dropped wheel, a crack that closes |
| a glowing ball that flies | a thing that flies: a lit candle, a femur, a clock hand |
| a pillar of light | what stands in it? a door, an organ, a hand from above |
| particles round the body for a blessing | something worn: a halo of nails, a bell on the back, a second shadow |
| an orange flash | a shape in the first picture, then soot |
| the same with another colour | another verb |
| a star in a circle | **never the six-pointed star** (two crossed triangles: `n: 6, st: 2`; `style.mjs` fails on it), and no star at all when nothing better was thought of. A floor sign is made of the class's own things: keys, nails, teeth, petals, eyes. The common mark is the **Nailed Eye** (`M.circle`) and belongs to nobody's skill |

## Sound

Two to four layers, a voice of its own: what it is made of + what it does + where it lands. See [`sound.md`](sound.md). `unique.mjs` compares sounds as well.

## Words

Name: two or three plain words with a wound in them (*Weeping Sky*, *Blood Tithe*). Description: what it does, in numbers the player can compare, in the order: does what · to whom · how much · how long. Then at most one dry sentence.

## How it is checked

```bash
node tools/tests/unique.mjs paladin; node tools/tests/unique.mjs --all        # 0 alike
node tools/tests/looks.js paladin                                             # no throw, no leak, not too many pieces
tools/review/skills.sh paladin .62                                            # film strips: look at every one of them, twice
node tools/tests/grips.js; bash tools/tests/bal.sh                            # hands; is it too strong
```

## Checklist for one skill

- [ ] The sentence is written above the look
- [ ] Read in half a second at 390x844, in a fight, by someone who does not know it
- [ ] The first and the last picture of the strip are as good as the middle one
- [ ] Not mistaken for any other skill of this class or of its element
- [ ] Something lies there afterwards; nothing is left running (`looks.js`)
- [ ] Rank 1 and rank 20 both look right; with +60% area too
- [ ] With the sound off you know what it did; with the picture off you know which it was
