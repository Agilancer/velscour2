# The interface

**The rule in a line:** iron, bone and old gold on near-black, sculpted under one light; the picture is the game, and every choice explains itself.

## Tokens (use the names, not the numbers)

`:root` in `css/game.css`:

| Name | Value | For |
|---|---|---|
| `--ink` | `#efe0c4` | text |
| `--dim` | `#ab967c` | what matters less |
| `--gold` | `#d9a441` | names, chosen things, money |
| `--bone` | `#ffe9b8` | titles, focus ring |
| `--edge` | `#5a3d22` | thin lines |
| `--deep` | `#0a0605` | ground |
| `--c` | the class's colour | a face, a gauge, one light; never a whole panel |
| `--u` | 46 to 72 px | the one measure all controls grow from |
| `--sl --sr --st --sb` | the phone's safe edges | added to every distance from a border |
| better, worse | `#8fdc8a`, `#ef8474` | in comparisons only |

Blood red is the only loud colour and means *yes* or *danger*. Rarity colours: [`gear.md`](gear.md).

## Type

| Face | For | Sizes |
|---|---|---|
| `Grenze Gotisch` (blackletter) | the name of the game, places, the dead | 28 to 64 px |
| `Cinzel` 700 | names, labels, buttons, numbers | 14.5 to 22 px |
| `Alegreya Sans` | everything one reads | 15 to 17 px |

Nothing one reads under 13 px; a number in a badge or on the map may have 11 or 12. No letter-spaced capitals, no small label over a heading. Lines of 45 to 70 letters. Numbers through `short()`.

## The pieces

`assets/ui/frame/*.webp`, rendered from real geometry (`tools/ui/frames.py`), all under the same lamps:
`orb_life` horned skull and ribs · `orb_mana` a stone saint with wings · `ult` ring of nails · `mini` the map's ring · `seal` every round button · `slot` every skill and worn thing · `panel` · `card` · `btn` red: does it · `chip` dark: also possible · `rule` the skull ornament under a title · `boss`.
A new control uses one of these. If it truly needs another, add it to `frames.py` with the same materials, run `pack.py`, and look at it at a fifth of its size.

## Where things are

| | Portrait 390x844 | Landscape 844x390, desktop 1280x720 |
|---|---|---|
| Life, mana | bottom left, bottom right | the two ends of the bottom row |
| Skills | two rows of three between them | three, the great one, three |
| The great skill | above them, in the middle | in the middle of the row |
| Flask, Auto | over the orbs | left and right of the row |
| Map | top right, its buttons in a column under it | top right, its buttons in a row beside it |
| Hero | top left: face, name, two gauges | the same |
| Guardian's bar | top middle | the same |
| Loot, notices | left edge, three at most | the same |
| A choice that waits | lower third, over the great skill, goes by itself | the same |

**The middle third of the picture is always free.** Words over the picture never lie on each other. A call ("The Ruined Temple") stands in the upper quarter and is gone in 3 s.
The thumb rests bottom left (stick) and bottom right (skills): nothing else to press there.

## Panels

- A panel hides what is behind it (`#ui.reading`). Title in the middle over the ornament, gold left, close right, always at the same spot. Close with the button, with a tap outside, with Escape, with the browser's back.
- **Every choice says:** what it is · what it does, in numbers · what changes against now, line by line, green and red · what it costs. One red button that says exactly what will happen ("Wear it", never "OK").
- Lists scroll, panels do not jump. What was open is open again.
- The bag: the hero stands alive between five things on the left and five on the right.

## Touch, keys, eyes

Targets 44 px or more with 8 px between. Everything within reach of one thumb. Pinch, wheel, trackpad zoom. Keys on a computer shown on the control. Focus rings stay. `prefers-reduced-motion` obeyed, shake and flashes can be turned off. Never by colour alone: an icon, a word or a shape goes with it. Contrast of text 4.5 to 1.
Movement: things arrive in .15 to .25 s and leave in .1; nothing bounces, nothing blinks to be pressed.

## Icons

Things and faces are photographs of the real models (`tools/review/icons.js`, `tools/ui/faces.js`), lit from the upper left on the dark ground. Skills are the first game's painted icons; where one is missing, paint it in the same manner, never a letter, never an emoji. Line icons (menu) 1.7 px round strokes from `src/ui/icons.js`.

## Right and wrong

| Right | Wrong |
|---|---|
| Thick iron one can see at a fifth of its size | Boxes with thin gold lines on black |
| "Drains all who stand near" | "Applies a lifesteal aura debuff" |
| A gauge named by what it is (*Halo*) | A bar without a name; a raw key such as `dot` |
| One thing asks at a time | Three cards, a banner and a tooltip at once |

## Checks

```bash
for s in 390x844 844x390 1280x720; do node tools/review/ui.js /tmp/ui_$s size=$s; done     # every screen; tools/ui/sheet.py lays them side by side
node tools/tests/style.mjs                                                                 # colours, faces, small type, words
```

## Checklist

- [ ] All three sizes looked at, with the longest name and the largest number
- [ ] Nothing under a notch, a thumb, or another word
- [ ] What happens at zero, at full, at level 100, with an empty bag
- [ ] Everything can be undone or says that it cannot
- [ ] In a fight one can still see the fight
