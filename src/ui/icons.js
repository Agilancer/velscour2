// Pictures for buttons. Skills: the painted sheets of the first game (9 across, 4 trees down). Things: photographed from their own models by tools/review/icons.js.
import { WEAPONS } from '../data/hands.js';
import { SUITS, SLOTS, RARITY } from '../data/items.js';
import { ORDER } from '../data/classes.js';
export const THINGS = [...new Set(Object.values(WEAPONS).flat()), 'ring', 'amulet', 'life_flask', 'gold_pile'], THING_COLS = 12;
const at = (el, url, cols, rows, c, r) => { el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = `${cols * 100}% ${rows * 100}%`; el.style.backgroundPosition = `${cols > 1 ? c / (cols - 1) * 100 : 0}% ${rows > 1 ? r / (rows - 1) * 100 : 0}%`; };
/** The Vampire's icons are not painted yet: a drop of blood on black with the skill's first letter in it, a different drop for each. */
const drop = (el, name, i) => { const h = (i * 47) % 24 - 12, x = 30 + (i * 13) % 40; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; el.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="g" cx="${x}%" cy="35%" r="80%"><stop offset="0" stop-color="hsl(${354 + h * .5} 82% 34%)"/><stop offset=".55" stop-color="hsl(${354 + h} 88% 15%)"/><stop offset="1" stop-color="#070203"/></radialGradient></defs><rect width="100" height="100" fill="url(#g)"/><g transform="rotate(${h} 50 50)"><path d="M50 8 C60 34 80 46 80 65 A30 30 0 0 1 20 65 C20 46 40 34 50 8Z" fill="#1a0305" stroke="#c9303a" stroke-width="2.500"/></g><text x="50" y="78" font-family="serif" font-weight="700" font-size="40" text-anchor="middle" fill="#ffd9c0">${name[0]}</text></svg>`)}")`; };
export const skillIcon = (el, k) => k.cls === 'vampire' ? drop(el, k.name, k.tree * 9 + k.i) : at(el, `assets/ui/skills/${k.cls}.webp`, 9, 4, k.i, k.tree);
export const ultIcon = (el, cls) => (cls === 'vampire' ? drop(el, 'V', 5) : at(el, 'assets/ui/skills/ultimates.webp', 19, 1, ORDER.indexOf(cls), 0));
/** A hero's face, photographed from their own model by tools/ui/faces.js: ten across, two down. */
export const faceIcon = (el, cls) => at(el, 'assets/ui/faces.webp', 10, 2, ORDER.indexOf(cls) % 10, Math.floor(ORDER.indexOf(cls) / 10));
export function itemIcon(el, it) { if (it.suit) return at(el, `assets/ui/items/${it.cls}.webp`, 6, SUITS[it.cls].length, SLOTS.indexOf(it.slot), SUITS[it.cls].indexOf(it.suit)); const i = THINGS.indexOf(it.model); at(el, 'assets/ui/items/things.webp', THING_COLS, Math.ceil(THINGS.length / THING_COLS), i % THING_COLS, Math.floor(i / THING_COLS)); }
export const rarityCss = (it) => RARITY[it.q].css;
