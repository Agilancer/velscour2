// Pictures for buttons. Skills: the painted sheets of the first game (9 across, 4 trees down). Things: photographed from their own models by tools/review/icons.js.
import { WEAPONS } from '../data/hands.js';
import { SUITS, SLOTS, RARITY, JEWELS } from '../data/items.js';
import { ORDER } from '../data/classes.js';
import { AT } from '../data/atlas.js';
export const THINGS = [...new Set(Object.values(WEAPONS).flat()), ...JEWELS.ring, ...JEWELS.amulet, 'life_flask', 'gold_pile'], THING_COLS = 12;
const at = (el, url, cols, rows, c, r) => { el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = `${cols * 100}% ${rows * 100}%`; el.style.backgroundPosition = `${cols > 1 ? c / (cols - 1) * 100 : 0}% ${rows > 1 ? r / (rows - 1) * 100 : 0}%`; };
/** The Vampire is the one new class: tools/ui/spells.js photographed the skills in the game itself. */
export const skillIcon = (el, k) => at(el, `assets/ui/skills/${k.cls}.webp`, 9, 4, k.i, k.tree);
/** How light a painted skill is, so that a closed one can be dimmed to the same dusk whatever its picture: sets --b on the element. */
const LUM = {};
export function skillDim(el, k) { (LUM[k.cls] ||= new Promise((ok) => { const im = new Image(); im.onload = () => { const c = Object.assign(document.createElement('canvas'), { width: 72, height: 32 }), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 72, 32); const d = x.getImageData(0, 0, 72, 32).data, L = new Float32Array(36); for (let i = 0; i < 72 * 32; i++) L[(i / 72 >> 3) * 9 + (i % 72 >> 3)] += (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 64 / 255; ok(L); }; im.onerror = () => ok(null); im.src = `assets/ui/skills/${k.cls}.webp`; })).then((L) => L && el.style.setProperty('--b', Math.max(.6, Math.min(2.4, .27 / Math.max(.02, L[k.tree * 9 + k.i]))).toFixed(2))); }
export const ultIcon = (el, cls) => at(el, 'assets/ui/skills/ultimates.webp', 20, 1, ORDER.indexOf(cls), 0);
/** A hero's face, photographed from their own model by tools/ui/faces.js: ten across, two down. */
export const faceIcon = (el, cls) => at(el, 'assets/ui/faces.webp', 10, 2, ORDER.indexOf(cls) % 10, Math.floor(ORDER.indexOf(cls) / 10));
export function itemIcon(el, it) { if (it.suit) return at(el, `assets/ui/items/${it.cls}.webp`, 6, SUITS[it.cls].length, SLOTS.indexOf(it.slot), SUITS[it.cls].indexOf(it.suit)); const i = THINGS.indexOf(it.model); at(el, 'assets/ui/items/things.webp', THING_COLS, Math.ceil(THINGS.length / THING_COLS), i % THING_COLS, Math.floor(i / THING_COLS)); }
export const rarityCss = (it) => RARITY[it.q].css;
/** The pictures on cards: bets, a chewing chest, debts, prizes, the demons (d_...). tools/ui/signs.js photographs them, in this order; add at the end. */
export const SIGN = 'quick clean dry thirst grave three last first hand turn keep chest take kill kill2 gib maim ash shatter champ close full ally streak souls chain vermin pet urns pray blow candle horns guest ult many sig throw bet god break fast nodie find worn gold maw row nine d_hunger d_bell d_moths d_twin d_winter d_clerk d_coin d_idiot d_arm d_clock d_big d_rain'.split(' ');
export function signIcon(el, k) { const i = SIGN.indexOf(k); if (i < 0) { el.hidden = true; return false; } at(el, 'assets/ui/signs.webp', 8, Math.ceil(SIGN.length / 8), i % 8, i >> 3); return true; }
/** A piece of the painted map round a place. wide: how much of the land's breadth is seen. */
export function placeIcon(el, id, wide = .17) { const q = AT[id]; if (!q) { el.hidden = true; return false; } const [x, y, land] = q, r = (el.clientHeight || 64) / (el.clientWidth || 100), k = 1 / wide, kh = k * (2 / 3) / r, pos = (v, z) => Math.min(100, Math.max(0, (v / 100 * z - .5) / (z - 1) * 100)); el.style.backgroundImage = `url(assets/maps/${land}.webp)`; el.style.backgroundSize = `${k * 100}% ${kh * 100}%`; el.style.backgroundPosition = `${pos(x, k)}% ${pos(y, kh)}%`; return true; }
