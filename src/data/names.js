// What a hero may be called. A name is offered to everybody new (ui/naming.js), and the player writes their own over it, or keeps it.
import { CLASSES } from './classes.js';

/** Letters a name may have, and what fits under the face of a hero (ui/hud.js). */
export const LONG = 18, SHORT = 2;
const SHE = ['ranger', 'carrion_witch', 'boomerang_knight', 'dragon_knight', 'rogue'];
/** Ordinary people, with one odd corner: the second names are all true ones. */
const HERS = 'Agnes Bess Cordelia Edda Esther Hester Ida Joan Keziah Lettice Mabel Maud Mercy Nell Olive Prudence Rosamund Ruth Sabina Tamsin Una Winifred'.split(' ');
const HIS = 'Abel Barnard Edmund Gabriel Godwin Harald Hob Ivo Jasper Josiah Lambert Magnus Matthias Osric Piers Reuben Silas Tobias Ulric Walter Wilfred'.split(' ');
const HOUSES = 'Bellows Bloodworth Catchpole Coffin Crake Deadman Gotobed Graves Harrow Hobday Lackland Loveless Makepeace Nightingale Oakum Pennyfeather Quickfall Rainbird Ransom Rudge Sexton Slaughter Tallow Thole Toogood Truelove Underhill Waghorn Winterbourne'.split(' ');
/** It got out of a jar, and took what was written on things. */
const ITS = ['Mister Damp', 'Old Wobble', 'Jar Number Nine', 'Aunt Viscous', 'The Late Mr Hobb', 'Dregs', 'Uncle Puddle', 'Percival Ooze', 'Spoonful', 'Mister Tuesday', 'Half of Bernard', 'Gerald', 'Keep Upright', 'Shake Well'];

/** She, he or it: for whoever speaks of them. */
export const them = (cls) => (cls === 'slime_lord' ? 'it' : SHE.includes(cls) ? 'her' : 'him');
/** As it was typed, without what does not belong into a name, and no longer than fits. */
export const clean = (v) => [...String(v ?? '').normalize('NFC').replace(/[’‘`´]/g, "'").replace(/[^\p{L}\p{M}\p{N} '.-]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, LONG).join('').trim();
/** Can one be called by it? */
export const good = (v) => (clean(v).match(/\p{L}/gu) || []).length >= SHORT;
/** Another name for one of this class, none of those in `not`. */
export function suggest(cls, not = [], rnd = Math.random) {
  const of = (L) => L[Math.floor(rnd() * L.length)], one = () => (them(cls) === 'it' ? of(ITS) : `${of(them(cls) === 'her' ? HERS : HIS)} ${of(HOUSES)}`); let n = one();
  for (let i = 0; i < 40 && (n.length > LONG || not.includes(n)); i++) n = one(); return clean(n);
}
/** What this hero is called: by name, or by trade if nobody has given one. */
export const called = (s) => s?.name || CLASSES[s?.cls]?.name || '';
/** "Paladin of the Burnt Vow", "Wizard, cartographer of Fire": the trade of somebody who has a name. */
export const trade = (C) => (/^Of /.test(C.title) ? `${C.name} of ${C.title.slice(3)}` : `${C.name}, ${C.title.replace(/^The /, 'the ')}`);
/** Every name that could be offered, for the test. */
export const every = () => [...ITS, ...[...HERS, ...HIS].flatMap((a) => HOUSES.map((b) => `${a} ${b}`))].filter((n) => n.length <= LONG);
