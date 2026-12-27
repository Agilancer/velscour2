# The style guides: one for each craft

Every Claude session that works on Velscour 2 builds from these pages, so that what is made next month stands beside what was made today and nobody can tell which is which.
**Open the page of your craft before you make anything, keep it open while you work, and go through its checklist before you show the result.**

| You are about to make or change | Read | It is judged by |
|---|---|---|
| a hero, an armour set, a person of the town | [`characters.md`](characters.md) | three critics, `paint.py`, `skins.py` |
| an enemy, a champion, a guardian, a beast, a pet | [`enemies.md`](enemies.md) | three critics, `paint.py`, `pets.mjs` |
| how anybody moves | [`animation.md`](animation.md) | the animator critic, `motion.mjs`, `grips.js` |
| how anybody stands; the picture of a blow | [`posing.md`](posing.md) | `poses.mjs`, all three critics, the black shape at the size of a phone |
| a skill, a spell, a signature, an ultimate | [`abilities.md`](abilities.md) | `unique.mjs`, `looks.js`, your eyes |
| a weapon, a shield, an off-hand, an item, a relic | [`gear.md`](gear.md) | the artist critic, `grips.js`, `scale.mjs` |
| a wall, a post, a prop, a house, a statue | [`level_assets.md`](level_assets.md) | `paint.py`, `arch.js`, the neighbour test |
| a floor, a wall face, any surface of the ground | [`level_textures.md`](level_textures.md) | the tile test, `survey.js` |
| the shape of a place: rooms, ways, edges, packs | [`level_layout.md`](level_layout.md) | `area.mjs`, `walls.mjs`, auto-play on five seeds |
| light, sky, fog, the colours of a land | [`light_and_colour.md`](light_and_colour.md) | the squint test, `survey.js` |
| a death, blood, gibs, any effect that is not a skill | [`gore_and_effects.md`](gore_and_effects.md) | `fx.js`, your eyes |
| a screen, a button, a number over a head | [`interface.md`](interface.md) | `ui.js` at three sizes, `style.mjs` |
| a sound, a voice, a song | [`sound.md`](sound.md) | `unique.mjs`, your ears if you have any |
| a name, a line, a description | [`words.md`](words.md) | `style.mjs`, reading it aloud |
| a number, a fight, a reward, something to do | [`game_design.md`](game_design.md) | `scale.mjs`, `fight.js`, `bal.sh`, `vigil.js` |

## Which page wins when two disagree

1. What the owner says now. 2. What the owner has said before ([`../STYLE_DIRECTIVE.md`](../STYLE_DIRECTIVE.md), section 1). 3. The ten rules of `CLAUDE.md`. 4. The page of the craft, here. 5. The general style guide (`STYLE_DIRECTIVE.md`, part two). 6. What is already in the game.
If you find a true contradiction, mend both pages in the same commit and write one line into [`../DECISIONS.md`](../DECISIONS.md). A rule that is only in a chat is lost.

## How every page is built

**The rule in a line** · **Numbers** (what can be measured is measured) · **the tables of the craft** (who has which colour, shape, sound) · **How it is made** (commands that work as they stand) · **Right and wrong** · **Checklist** · **Checks**.
The numbers come from what has been approved, not from a wish: `python3 tools/tests/paint.py --write` measures all models in the game and writes `docs/look/bands.json`. When a new kind of thing is approved, run it again.

## The five sentences (learn them; everything else follows)

1. **Dark is the canvas, light is the subject.** 2. **Everything was beautiful once.** 3. **Horror is anatomy gone wrong for a reason.** 4. **Weight.** 5. **Every screenshot could be the cover.**
The look has a name: **Grim Nocturne**. A church at three in the morning, after something happened in it. Realistic, painted, wet. Never cartoon, never clean, never neon.

## Two checks that hold for every craft

- `. tools/meshy/env.sh; $PY tools/tests/paint.py <model>`: is it as dark, as dull, as rough and as big as its kind? It says what is outside and which way to go.
- `node tools/tests/style.mjs`: file sizes, colours and type of the interface, words that may not be used, links between these pages.

Neither replaces looking. **No picture taken from the game, no approval.** Approved pictures of every craft: [`../look/`](../look/README.md).
