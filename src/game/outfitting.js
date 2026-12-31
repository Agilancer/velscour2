// What a hero is before there is anybody to see: a new save, points spent, slots filled, gear put on for a level. No picture and no clock in here, so that the tests can raise
// a hero to level 100 in a millisecond (tools/tests/scale.mjs, builds.mjs) and hero.js, the living one, uses the very same rules.
import { CLASS_SKILLS, SKILLS, MAX_RANK } from '../data/skills.js';
import { used, capacity } from '../data/containers.js';
import { SLOTS, SUITS, makeItem, refit } from '../data/items.js';
import { KIT_HANDS } from '../data/hands.js';
import { xpFor } from '../data/scale.js';
import { BUILDS } from '../data/builds.js';
import { RELICS } from '../data/relics.js';
import { ways, weigh } from './nails.js';

/** Who opens with something other than the first thing in the book: these fight hand to hand. */
const FIRST = { paladin: 'paladin.1.0', boomerang_knight: 'boomerang_knight.0.0' };
/** What is kept between visits: class, level, points, gear, bag. */
export function plain(cls) {
  const own = SUITS[cls][0], K = KIT_HANDS[cls], w = K.show[0], gear = { weapon: { id: 1, slot: 'weapon', lvl: 1, q: 0, model: w, dmg: [5, 8], stats: {}, name: 'What They Came With' } }; const off = K.back ? K.show[2] : K.show[1]; if (off) gear.offhand = { id: 2, slot: 'offhand', lvl: 1, q: 0, model: off, armor: 4, stats: {}, name: 'What They Kept' };
  const s = { cls, lvl: 1, xp: 0, gold: 0, pts: 1, ranks: {}, slots: [null, null, null, null, null, null], basic: null, gear, bag: [], depth: 1, own, kills: 0, best: 1, auto: true, autoSkills: true, autoNails: true, flasks: 3, seen: {}, nails: [], wounds: {}, scars: 0, v: 2 }; const free = SKILLS[FIRST[cls]] || CLASS_SKILLS[cls].find((k) => k.m.free) || CLASS_SKILLS[cls][0]; s.ranks[free.id] = 1; s.basic = free.id; return s;
}
/** The Dragoon had a round shield once. He holds the spear in both hands now, and the shield of an old save becomes the horned skull at his belt: the same thing with the same numbers and the same name but for that one word. */
const SKULLS = { cliff_buckler: ['frost_skull', 'Frost Skull'], bell_buckler: ['crown_skull', 'Crown Skull'], feather_buckler: ['crown_skull', 'Crown Skull'] };
function lance(s) { for (const it of [s.gear?.offhand, ...(s.bag || []), s.tales?.pawn?.it]) { const K = it && SKULLS[it.model]; if (!K) continue; it.model = K[0]; if (it.name) it.name = it.name.replace(/\b\w+ Buckler\b/, K[1]); } }
/** A hero from before the numbers were made anew: the same things in the same hands, weighed again. */
export function mend(s) {
  delete s.autoGear;
  // Legacy saves had a free pouch. Honour every existing item and stack.
  if (s.expansions == null) s.expansions = used(s) > capacity(s) ? 1 : 0;
  s.goods ||= {}; s.shards ||= []; if (s.cls === 'dragoon') lance(s); if (s.v === 2) return s; for (const k of SLOTS) if (s.gear[k]) refit(s.gear[k]); s.bag.forEach(refit); s.nails ||= []; s.wounds ||= {}; s.scars ||= 0; s.autoNails ??= true; s.xp = Math.min(s.xp, xpFor(s.lvl) - 1); s.v = 2; return s; }

/** Dresses a hero as one of their level would be: for tests, pictures and heroes who begin further on. */
export function furnish(s, r, lvl = s.lvl) {
  s.lvl = lvl; s.pts = Math.round(lvl * 1.5); s.done ||= {}; const usual = Math.min(5, .2 + lvl ** .62 * .21); for (const slot of SLOTS) { const q = Math.max(0, Math.min(6, Math.round(usual + r.range(-.8, .8)))), it = makeItem(r, { cls: s.cls, lvl: Math.max(1, lvl - r.int(0, 3)), slot, rarity: q }); if (it.cls && it.cls !== s.cls) { it.cls = s.cls; it.suit = SUITS[s.cls][Math.min(SUITS[s.cls].length - 1, q + 1)]; } s.gear[slot] = it; }
  const B = buildOf(s); if (B && lvl >= 45) { const L = Object.entries(B.suits).flatMap(([q, n]) => Array(n).fill(q.slice(s.cls.length + 1))); ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'].forEach((k, i) => { if (L[i] && s.gear[k] && (lvl >= 80 || i < 4)) { s.gear[k].cls = s.cls; s.gear[k].suit = L[i]; } }); if (lvl >= 60) { const W = ways(s, [...B.ids, B.basic]), best = Object.values(RELICS).map((q) => [weigh(q.text, W), q.id]).sort((a, c) => c[0] - a[0]); (lvl >= 90 ? ['weapon', 'amulet', 'ring'] : ['weapon']).forEach((k, i) => { if (s.gear[k]) s.gear[k].power = best[i * 3 + r.int(0, 2)][1]; }); } }
  return s;
}
/** The build a hero follows, if they follow one. */
export const buildOf = (s) => (s.build && BUILDS[s.build]) || null;
/** May this skill be raised? */
export const may = (s, k) => s.pts > 0 && s.lvl >= k.req && (s.ranks[k.id] || 0) < MAX_RANK && (!k.pre || !!s.ranks[k.pre]);
const TASTE = { aoe: 4, nova: 5, chain: 4, leap: 3, rain: 4, strike: 4, summon: 3, buff: 2, whirl: 5, fissure: 3, melee: 2, dash: 2, orbit: 3, zone: 2, cyclone: 3, wall: 0, trap: 0, heal: 1, curse: 1, blink: 0, corpse: 0 };
/** Those whose trade it is to call others up do so more than once: a necromancer with one bodyguard is a man in a bad place. */
const caller = (cls) => CLASS_SKILLS[cls].filter((k) => k.kind === 'summon').length >= 7;
/** Puts the free points where they do most: the build's skills and the road to them; without a build, something new if there is something new, else what is used. */
export function spendOn(s) {
  const all = CLASS_SKILLS[s.cls], B = buildOf(s), need = new Set(); if (B) for (const id of [...B.ids, B.basic]) for (let k = SKILLS[id]; k; k = SKILLS[k.pre]) need.add(k.id); let guard = 0; while (s.pts > 0 && guard++ < 220) {
    const o = all.filter((k) => may(s, k)); if (!o.length) break; const known = all.filter((k) => s.ranks[k.id] && !k.m.free), kinds = {}; for (const k of known) kinds[k.kind] = (kinds[k.kind] || 0) + 1;
    const val = (k) => { const r = s.ranks[k.id] || 0, mine = B && (B.ids.includes(k.id) || B.basic === k.id); if (B && need.has(k.id)) return !r ? 60 + k.row : mine ? 20 + k.row * 2 - r * .8 : -r; if (!r) { if (k.m.free) return -5; const fresh = known.length < (B ? 5 : 6 + s.lvl / 4) ? 14 : B ? -9 : 5; return fresh + k.row * 7 - (kinds[k.kind] || 0) * (k.kind === 'summon' && caller(s.cls) ? 1.5 : 6) + (TASTE[k.kind] || 2) + (k.m.chant ? 14 : 0) - k.i * .1; } return (s.slots.includes(k.id) ? 8 : s.basic === k.id ? 6 : 1) + (k.m.chant ? 5 : 0) + k.row * 2 - r * .8; };
    let b = o[0], v = -1e9; for (const k of o) { const w = val(k); if (w > v) { v = w; b = k; } } s.pts--; s.ranks[b.id] = (s.ranks[b.id] || 0) + 1;
  }
}
const ROLE = { leap: 'move', dash: 'move', blink: 'move', buff: 'bless', heal: 'bless', summon: 'call', curse: 'hex', nova: 'round', whirl: 'round', orbit: 'round', zone: 'ground', aoe: 'ground', rain: 'ground', wall: 'ground', trap: 'ground', strike: 'ground', fissure: 'line', beam: 'line', proj: 'line', chain: 'line', cyclone: 'ground', melee: 'hand', corpse: 'ground' }, MOST = { move: 1, bless: 1, call: 1, hex: 1, round: 2, ground: 2, line: 2, hand: 2 };
/** Fills the six slots: the build's own first, then a good mixture. */
export function slotsFor(s) {
  const L = CLASS_SKILLS[s.cls].filter((k) => s.ranks[k.id] && !k.m.free), B = buildOf(s); if (!s.autoSkills) { s.slots = s.slots.map((i) => (i && s.ranks[i] ? i : null)); return; } const got = {}, out = [], role = (k) => ROLE[k.kind], most = (r) => MOST[r] + (r === 'call' && caller(s.cls) ? 2 : 0), v = (k) => (B?.ids.includes(k.id) ? 500 : 0) + k.row * 10 + (s.ranks[k.id] || 0) + ({ bless: -3, hex: -5, move: 1, round: 3 }[role(k)] || 0) - (k.kind === 'heal' ? 3 : 0) + (k.m.chant ? 40 : 0) /* what is thrown without a pause always has a place */; L.sort((a, b) => v(b) - v(a));
  for (const k of L) { const r = role(k); if (out.length >= 6 || (!B?.ids.includes(k.id) && (got[r] || 0) >= most(r))) continue; got[r] = (got[r] || 0) + 1; out.push(k); } for (const k of L) if (out.length < 6 && !out.includes(k)) out.push(k); out.sort((a, b) => a.row - b.row); s.slots = Array.from({ length: 6 }, (_, i) => out[i]?.id || null); if (B && s.ranks[B.basic]) s.basic = B.basic; const F = CLASS_SKILLS[s.cls].filter((k) => k.m.free && s.ranks[k.id]); if (!s.basic && F[0]) s.basic = F[0].id;
}
