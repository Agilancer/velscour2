// Pictures for buttons. Skills: the painted sheets of the first game (9 across, 4 trees down). Things: photographed from their own models by tools/review/icons.js.
import { WEAPONS } from '../data/hands.js';
import { SUITS, SLOTS, RARITY, JEWELS } from '../data/items.js';
import { ORDER } from '../data/classes.js';
export const THINGS = [...new Set(Object.values(WEAPONS).flat()), ...JEWELS.ring, ...JEWELS.amulet, 'life_flask', 'gold_pile'], THING_COLS = 12;
const at = (el, url, cols, rows, c, r) => { el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = `${cols * 100}% ${rows * 100}%`; el.style.backgroundPosition = `${cols > 1 ? c / (cols - 1) * 100 : 0}% ${rows > 1 ? r / (rows - 1) * 100 : 0}%`; };
/** The Vampire is the one new class: tools/ui/spells.js photographed the skills in the game itself. */
export const skillIcon = (el, k) => at(el, `assets/ui/skills/${k.cls}.webp`, 9, 4, k.i, k.tree);
export const ultIcon = (el, cls) => at(el, 'assets/ui/skills/ultimates.webp', 20, 1, ORDER.indexOf(cls), 0);
/** A hero's face, photographed from their own model by tools/ui/faces.js: ten across, two down. */
export const faceIcon = (el, cls) => at(el, 'assets/ui/faces.webp', 10, 2, ORDER.indexOf(cls) % 10, Math.floor(ORDER.indexOf(cls) / 10));
export function itemIcon(el, it) { if (it.suit) return at(el, `assets/ui/items/${it.cls}.webp`, 6, SUITS[it.cls].length, SLOTS.indexOf(it.slot), SUITS[it.cls].indexOf(it.suit)); const i = THINGS.indexOf(it.model); at(el, 'assets/ui/items/things.webp', THING_COLS, Math.ceil(THINGS.length / THING_COLS), i % THING_COLS, Math.floor(i / THING_COLS)); }
export const rarityCss = (it) => RARITY[it.q].css;
