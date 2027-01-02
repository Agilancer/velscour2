# Whose recordings the heroes move by

The heroes' motion since 29 December 2026 is cut from three collections the owner gave. What the game carries is only what was fitted to our own skeletons (`assets/motion/*.bin`); the collections themselves are never in the repository.

| Collection | By | Licence | Where it is used |
|---|---|---|---|
| Universal Animation Library 1 and 2 | Quaternius, <https://quaternius.itch.io> | CC0 1.0 (no credit asked; given gladly) | every hero |
| Open Motion Project | ACCAD, The Ohio State University, <https://accad.osu.edu/research/motion-lab/mocap-system-and-data> | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | the Barbarian: `k-taunt`, `k-taunt-one`, `k-victory-one` and `k-victory-two` (in his cries and his cheers); the Lancer: `k-guard` (Ironclad Juggernaut), `k-t1` (Knight Captain), `k-t2` (Paragon Form), `k-v1` (Storm Lance, Hero's Ascension, Spear Rain), `k-v2` (raise, Shout of Valor) and `k-bow` (Knights of the Round); the Dragon Knight: `k-idle-fighting-stance`, `k-idle-fighting-stance-bounce`, `k-taunt-1`, `k-taunt-2`, `k-victory-1`, `k-victory-2` and `k-walk-and-bow`; the Rogue: `k-victory-2`; the Gunner: `k-idle-fighting-stance-bounce` (channel, Full Auto), `k-taunt-1` (Saturation Bombing) and `k-taunt-2` (Gunslinger Stance) |
| The 100STYLE Dataset | Ian Mason, Sebastian Starke, Taku Komura (2022), <https://www.ianxmason.com/100style/> | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | the Dragon Knight and the Rogue: `k-idle-arms-folded` |

The people of Herrington Hollow move by the owner's own book of clips from the sister game `bm` (`assets/game/folk/clips.bin`: clips made with Tripo, and some of Quaternius's Universal Animation Library), fitted to our skeleton by `tools/borrow/folkclips.py` (`assets/motion/hollow.bin`); Homunculus by the same book through `tools/borrow/smithclips.mjs`. What their hands do in a trade of their own is ours, by hand (`DEALS` in `src/anim/manners.js`).

**Changed by us:** cut, retimed, fitted to other bodies, and on some moves an arm, the back or the head set differently (each is said in `src/anim/own/<class>*.js` above the move).

A hero who takes a clip of ACCAD's or of 100STYLE's is entered here in the same commit. Which file is by whom stands in the `by` field that `tools/motion/kine_read.py` writes.
