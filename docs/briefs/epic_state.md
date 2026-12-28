# The quest epic: how it was left (28 December 2026)

Paused at the owner's word, everything merged. **Nothing is running, nothing is half begun in the code.** Whoever goes on begins here. The owner's order in their words: [`STYLE_DIRECTIVE.md`](../STYLE_DIRECTIVE.md). How a quest is made: [`QUESTS.md`](../QUESTS.md) and the skill `new-quest`.

## What there is

| Part | Papers and places | State |
|---|---|---|
| 331 quests in 14 books | `src/data/quests/*.js`, [`QUESTS.md`](../QUESTS.md), [`STORY.md`](../STORY.md) | 199 can be played. 191 of them were each finished on auto-play before the last merges; since then only `l_rain` and `f_boot` were played again (both finish) and **`p_quiet` gets stuck** (below). Words judged in several rounds (`critics/quests/`) |
| Main story, 28 parts | `src/data/quests/long.js` | stops at `l_sure`: the Wreckers' Cove is not built |
| 24 waysides and 8 that follow | [`WAYSIDES.md`](../WAYSIDES.md) | played; five were told anew after the critics; their things have not been seen again |
| 10 lairs | [`LAIRS.md`](../LAIRS.md), `src/lands/lairs/` | all run to the end; **none approved as a whole** |
| 6 Grateful | [`GRATEFUL.md`](../GRATEFUL.md), `src/quest/great/` | all six won on auto-play; rejected in round 21, rebuilt since |
| Velscour in four forms | [`THRONE.md`](../THRONE.md), `src/lands/throne_above/` | runs; only the seated Lord approved by all three |
| Bellmourn | `src/lands/bellmourn/`, [`BESTIARY.md`](../BESTIARY.md) | rejected in round 20, rebuilt, not seen again |
| Percy Jamb and his eleven doors | `src/data/doors.js`, [`LAIRS.md`](../LAIRS.md) | every great fight can be reached today; his lines passed by the comedy writers |

What they look like today: [`look/lairs_1.jpg`](../look/lairs_1.jpg), [`look/lairs_2.jpg`](../look/lairs_2.jpg), [`look/grateful.jpg`](../look/grateful.jpg), [`look/throne.jpg`](../look/throne.jpg).

## Go on in this order

### 0. A quest that cannot be finished
**`p_quiet` (The Quiet Room, Bellmourn): in the test the hero leaves without it after about 37 s**, with every seed tried and also at level 52: `node tools/tests/quests.js <out> quest=p_quiet lvl=52 shots=0`. It finished before the last merges; the cause has not been looked for (whether he leaves the town too early, or the test takes him there wrongly). The room itself can be won, through Percy's door. `s_button` gave no result three times over, because the page crashed on a crowded machine: play it again on a quiet one. After that, all playable quests once more.

### 1. A critics' round on everything huge
Three art critics and the quest designer; 8 and APPROVE from each. Earlier verdicts: `critics/round20` (Bellmourn), `round21` (Velscour, Grateful), `round22` (seven lairs), `critics/story` (people and things). First make fresh sheets with `tools/review/judge.js`: there are **none** for Aurion, Noon, Button, Kragmaul, the Bride, the Hundred Legs, the Mire Mother, Alpha, Omega and the Earl as they are now, and those of the man and the demon are too old. The Boot Tree, the Quiet Room and the Hearth of the World have never been judged.

### 2. What the makers know to be wrong
**All lairs.** Whoever comes back ten levels stronger: Button falls in 53 s (too short), Noon takes 125 (no quicker than at his level). Little has been looked at with the phone on its side. The heaviest: Noon 34,600 triangles, Bride 32,210, Kragmaul 28,884 (the guide says 21,000).

| Lord | Open |
|---|---|
| Aurion | slowest and quickest class are 1.9 apart, allowed is 1.6: slow the Barbarian, not the Wizard (`FOES`, `LASTS` in `throne.js`; life 1.24 with `LASTS` 95 was worse) |
| Noon | some men hang with loose limbs |
| Button | a cart may stand before him in the last picture (clear them in `ending`, as `noon.js` does with the sheets); his rear touches the left edge at 390x844 (`WIDE`); feet, eye, tuft |
| Kragmaul | his line covers his face in `fly`, `centre`, `turns`; the bare leg ends in a black hole; the first second of the ending is cropped |
| Bride | **the lifted veil stands up like a cook's hat** (`live`, `vf1` to `vf3`); her doors are nearly black and want lamps; the second "No" comes from the same side |
| Hundred Legs | the last picture lacks his head and the grave; the belly glows orange; pincers do not open sideways |
| Mire Mother | face dark under the hut at first; the shore looks like a stone kerb; she is under water before the last picture |
| Boot Tree | the speech box sits on its crown on an upright phone |
| Quiet Room | the Wizard needs about 200 s |
| Velscour | Omega's face is lost in red when he bends; the marks of his hand are red; his horns behind the life bar on its side; no wine is seen to run in the short ending; gate nails, rounder chain links. The way through `l_end` cannot be played before the Last Stair is built |
| Stairs | the row of steps lies on his spoken line (`.gl-steps`, `css/grateful.css`) |
| Margravine | her sleeves have no bones |
| Earl | 21,148 triangles, `paint.py` faults him: the cure is in `tools/blend/grateful.py`, **he only has to be built again** |
| Sultan | waves last up to their limit of 20 s; 169 s with the Paladin; plumes do not lag; the canopy's pole ends in the air |
| Twins | 273,000 triangles on the glass against 154,000 for a guardian |
| Sultan and Earl | their deeds look too much alike as black shapes from above |

**The interface (seen in the pictures, not cured):** "It goes on by itself" (`src/live/fight.js`), names of gauges and the settled wagers ("Reach the guardian alive") still appear while `G.grand` is on.

### 3. The people of the story
Scores: artist / animator / technical lead. Verdicts: `critics/story/`. Tools: `tools/borrow/storyfolk.py`, `tools/blend/storyfolk.py`, `tools/blend/storythings.py`.

| Body | Last judged | State |
|---|---|---|
| `averil`, `folk_averil` | 8 / 8 / 8 | approved, and in the game (`long.js`, `actors.js`) |
| `irons`, `pinned_page`, `tablecloth` | 8 / - / 8 | approved |
| `folk_wenna` | 7.5 / 7.5 / 8 | small red patch at the nape |
| `folk_emmet` | 6.5 / 8 / 7.5 | open nape, pale flap under the jaw, a sliver on his back |
| `folk_tam` | 7.5 / 8 / 7.5 | neck too pale behind |
| `folk_lisandra` | 6.5 / 7.5 / 7.5 | cracks at the throat, ragged ends of coat and scarf |
| `folk_marrin` | 7.5 / 8 / 7.5 | ragged stockings, spikes at the shoes, leg through the skirt when she runs |
| `stretcher` | 6.5 / - / 7.5 | the head is a mound with a gap |

The last six were rebuilt after that verdict and nobody has judged them since. When one passes, give its name in `PEOPLE` of `long.js` (`wenna_tolliver`, `emmet_sallow`, `tam_fallow`, `lisandra`, `marrin`). Averil's surrender is hardly seen: `over()` in `src/quest/steps.js` comes after 1.1 s, about 1.6 would do. A line on `averil` is missing in BESTIARY. Not begun: the Cup Bearer, `king_ones`, `king_twos`, a pony for `d_pony`. For the owner or the writer to decide: is Averil about sixty (the order) or thirty by her face (STORY)?

### 4. Lands that wake quests
132 quests wait (main brought new lands in the last hour, so count anew with `quests.mjs`). Before that, so many waited for each: Blackwick Junction 10, No King's Land 9, Broken Banner 9, Cloudharbour 9, Tessariel's Keep 8, Pennyless 8, Last Candle 8, Ashwardens 7, Quiet Watch 6, Wreckers' Cove 4 (and the main story). After building one: `node tools/tests/quests.mjs`, then `node tools/tests/quests.js <out> quest=<ids> shots=0`, at most six to a page.

### 5. Wishes
Still without a quest of their own: Rolf Grice, Isaac Breck, Ephraim Tidy, Lofty Quint. A cruel person one goes to of one's own accord; somebody who is drowning; a desert that kills.

## How it was tested before the last merge
Paladin, at each lord's level, on the merged state, no errors (one run each; they scatter by 20 s):

| | s | | s | | s |
|---|---|---|---|---|---|
| Boot Tree | 119 | Quiet Room | 102 | Stairs | 106 |
| Mire Mother | 100 | Noon | 116 | Margravine | 126 |
| Button | 114 | Bride | 109 | Earl | 108 |
| Hundred Legs | 92 | Aurion | 92 | Sultan | 169 |
| Kragmaul | 100 | Hearth | 95 | Twins | 126 |
| Velscour 1 to 4 | 73, 63, 52, 70 | short ending | yes | Countess | 108 |

(After these fights main brought 27 more commits, new lands among them; on that last state only the short checks and one fight were run.) The Sultan and the Margravine each felled him once. The Wizard on the last engine: Kragmaul 177, Bride 186, Hundred Legs 170, Mire Mother 154 (he could not fall in those), Noon 156, Button 152 to 156, Aurion 157.
Also clean: syntax, style, acts, unique, quests, taunts, ground, `pack.py`, `relief.py`; WebGPU in the four places whose drawing changed. A new hero finds the way (`first.js`), every panel ends when the next opens (`panels.js`), the town trades at levels 1, 40 and 100. **Not run on this state:** `paint.py` (this machine's Python lacks numba), `skins.py` over all models (its pool crashed, the cause was not looked for), `perf.js` in the lairs. No real phone, no ears.

## Traps
- **A name used twice is silent.** The lairs' engine and a lord's script are one object, and so are a rig and what a land hangs on it: `frame` stopped the Bride, `loose` stopped the game in the Altar Beneath whenever a trapped pilgrim died. New shared names end in 9.
- **Do not load the machine to the brim.** It went down once with a dozen helpers at work: one browser page and one Blender for each helper, runs of about a minute, a commit after every finished piece.
- A quest's `at` may be a list: the first place that exists is used. That is the way to give one a home before its land is built.
- Long lines clash in every merge: `python tools/merge_words.py <files>`.
- A lair's door at Percy's stays shut as long as its quest can be played and is not begun. That is meant.
