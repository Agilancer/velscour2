// Three ways to go out of the door: what is worn, what is in the six places, which skills are learnt and how they are turned, and where the nails sit. Kept in save.loadouts, changed in a town.
// Nothing is ever copied: a loadout only remembers which things it means (their ids). What has been sold or lies in a chest is named and left out, and whatever comes off goes into the bag.
import { SLOTS } from '../data/items.js';
import { SKILLS } from '../data/skills.js';
import { nailsOf } from './nails.js';

export const LOADOUTS = 3, NUMERAL = ['I', 'II', 'III'];
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
/** As the hero stands here. */
export function remember(s, i) {
  s.loadouts ||= Array(LOADOUTS).fill(null); const gear = {}; for (const k of SLOTS) if (s.gear[k]) gear[k] = s.gear[k].id;
  return (s.loadouts[i] = { gear, basic: s.basic, slots: [...s.slots], ranks: { ...s.ranks }, mods: { ...s.mods }, nails: [...(s.nails || [])], build: s.build || null, auto: [!!s.autoSkills, !!s.autoNails] });
}
/** Which things of it are at hand, and which are gone: [[slot, thing or null]]. */
export const pieces = (s, L) => SLOTS.filter((k) => L.gear[k] !== undefined).map((k) => [k, [s.gear[k], ...s.bag].find((it) => it && it.id === L.gear[k] && it.slot === k) || null]);
/** Is this just what the hero has on? */
export const worn = (s, L) => pieces(s, L).every(([k, it]) => it && s.gear[k] === it) && L.basic === s.basic && L.slots.every((id, i) => id === s.slots[i]) && L.nails.length === (s.nails || []).length && L.nails.every((n) => s.nails.includes(n)) && ['', ...Object.keys(L.ranks)].every((id) => !id || s.ranks[id] === L.ranks[id]) && JSON.stringify(L.mods) === JSON.stringify(s.mods || {});
/** Puts it on. Every point and every nail the hero has earned since stays theirs to spend. Gives back the places whose thing is no longer at hand. */
export function take(hero, i) {
  const s = hero.save, L = s.loadouts?.[i]; if (!L) return null; const gone = [];
  for (const [k, it] of pieces(s, L)) { if (!it) { gone.push(k); continue; } const old = s.gear[k]; if (old !== it) { hero.wear(it); if (old && old.id > 9) s.bag.push(old); } it.held = true; }          // chosen by hand: Auto leaves it on
  const all = sum(s.ranks) + s.pts, ranks = {}; let left = all; for (const id in L.ranks) { const n = SKILLS[id]?.cls === undefined || SKILLS[id].cls === s.cls ? Math.min(L.ranks[id], left) : 0; if (SKILLS[id] && n > 0) { ranks[id] = n; left -= n; } }
  s.ranks = ranks; s.pts = left; s.slots = L.slots.map((id) => (ranks[id] ? id : null)); if (ranks[L.basic]) s.basic = L.basic; else if (!ranks[s.basic]) s.basic = Object.keys(ranks).find((id) => SKILLS[id].m.free) || Object.keys(ranks)[0];
  s.mods = { ...L.mods }; s.nails = L.nails.slice(0, nailsOf(s)); s.route = null; s.build = L.build; [s.autoSkills, s.autoNails] = L.auto; hero.refresh(); return gone;
}
