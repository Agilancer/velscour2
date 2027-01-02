// A hero as numbers. Pure arithmetic: no picture, no clock, no chance, so that a test can play a body to level 100 in a second (tools/tests/builds.mjs).
//
//   sources(save)            every line of power the hero carries, with where it comes from: nails, suits, relics, legendary things
//   compile(lines)           those lines, read and added up
//   sheet(save, C, P, live)  the hero: life, ward, armour, speed ... and what one hit of any skill does. live = what holds only now (see game/powers.js)
//   tune(sheet, k)           a skill as this hero uses it: more missiles, wider, longer
import { enchantments } from './forge.js';
import { SLOTS, suitName } from '../data/items.js';
import { KIT_HANDS } from '../data/hands.js';
import { SKILLS, baseDamage, weaponPart, manaCost, cooldown, MAX_RANK } from '../data/skills.js';
import { grow, par, tough, graceLost, forged, scarWorth, guardOf, TOP, MANA } from '../data/scale.js';
import { parse, GROUP, ELS, COND, STAT, honed, HONED } from '../data/power.js';
import { powersOf, BY } from '../data/tree.js';
import { SUIT_GIFTS } from '../data/suits.js';
import { RELICS } from '../data/relics.js';
import { modOf, turned } from '../data/mods.js';

/** What the power of a thing says: a quarter more once it has been raised ten times. */
export const powerOf = (it) => ((it.up || 0) >= HONED ? honed(RELICS[it.power].text) : RELICS[it.power].text);
export const SUIT_STEPS = [2, 4, 6];
/** How many pieces of each suit are worn: {"paladin_dawnguard": 4}. */
export function worn(save) { const n = {}; for (const k of SLOTS) { const it = save.gear[k]; if (it?.suit) { const s = `${it.cls}_${it.suit}`; n[s] = (n[s] || 0) + 1; } } return n; }
/** [who gives it, what it does, kind] */
export function sources(save) {
  const L = powersOf(save.nails || []), have = new Set(save.nails || []); const W = worn(save); for (const s in W) SUIT_STEPS.forEach((q, i) => { if (W[s] >= q && SUIT_GIFTS[s]) L.push([`${suitName(s.slice(s.lastIndexOf('_') + 1))}, ${q} pieces`, SUIT_GIFTS[s].gifts[i], 'suit']); });
  L.push(...enchantments(save.gear));
  for (const k of SLOTS) { const it = save.gear[k]; if (it?.power && RELICS[it.power]) L.push([RELICS[it.power].name, powerOf(it), 'relic']); }
  for (const w in save.wounds || {}) { const it = save.wounds[w]; if (!it || !have.has(w) || BY[w]?.kind !== 'wound') continue; if (it.text) L.push([it.name, it.text, 'shard']); if (it.power && RELICS[it.power]) L.push([RELICS[it.power].name, powerOf(it), 'relic']); }
  if (save.boons) for (const b of save.boons) L.push([b.name, b.text, 'boon']); return L;
}
/** The same power from two places counts once if it is a rule with a flag; amounts add. */
export function compile(lines) {
  const P = { stats: {}, when: [], per: [], rules: [], flags: new Set() }, add = (o, s) => { for (const k in s) o[k] = (o[k] || 0) + s[k]; };
  for (const [from, text] of lines) { const Q = parse(text); add(P.stats, Q.stats); P.when.push(...Q.when); for (const p of Q.per) P.per.push(p); for (const r of Q.rules) P.rules.push({ ...r, from }); for (const f of Q.flags) P.flags.add(f); }
  // true multipliers of one kind multiply with each other, but each new one is worth a little less than the last
  P.self = P.when.filter((w) => w.if.every((c) => COND[c][0] !== '*')); P.foe = P.when.filter((w) => w.if.some((c) => COND[c][0] === '*')); P.perSelf = P.per.filter((p) => p.of !== 'ails' && p.of !== 'curses'); P.perFoe = P.per.filter((p) => p.of === 'ails' || p.of === 'curses'); return P;
}
const EMPTY = compile([]), none = {}, cap = (v, a) => Math.min(a, v);
/** Blessings (buff skills, shrines) come under the first game's names. */
const BLESS = { dmg: 'dmg', as: 'as', armor: 'armorP', res: 'res', regen: 'regenP', speed: 'speed', crit: 'crit', thorns: 'thornP', leech: 'leech', block: 'block', life: 'lifeP', cdr: 'cdr', reduce: 'reduce' };
const SOFT = { regen: .035, leech: .12, block: .5, crit: .55, cdr: .6, as: .7, speed: .6, reduce: .6, life: .5, res: .7 };   // a blessing of "+30%" is not thirty points of everything

/**
 * live: {on: Set of conditions that hold, count: (what) => how many, rush: {stat: amount}, bless: {id: {what, amt}}}
 */
export function sheet(save, C, P = EMPTY, live = none) {
  const L = save.lvl, F = P.flags, on = live.on, g = {}, t = { ...P.stats }, add = (s, k = 1) => { for (const q in s) t[q] = (t[q] || 0) + s[q] * k; }; let armor = 0, w = [3, 5];
  for (const k of SLOTS) { const it = save.gear[k]; if (!it) continue; const f = forged(it.up); armor += (it.armor || 0) * f; if (it.dmg) w = it.dmg.map((v) => v * f); for (const q in it.stats) g[q] = (g[q] || 0) + it.stats[q] * f; }
  for (const x of P.self) if (on && x.if.every((c) => on.has(c))) add(x.stats); if (live.count) for (const p of P.perSelf) if (!p.if.length || (on && p.if.every((c) => on.has(c)))) add(p.stats, cap(live.count(p.of) || 0, p.max)); if (live.rush) add(live.rush);
  if (live.bless) for (const id in live.bless) { const b = live.bless[id], q = BLESS[b.what]; if (q) t[q] = (t[q] || 0) + b.amt * (SOFT[b.what] || 1); }
  const T = (k) => t[k] || 0, S = (k) => (t[k] || 0) + (g[k] || 0), M = {}; for (const k in t) if (k.startsWith('more.')) M[k.slice(5)] = Math.max(.1, 1 + t[k] / 100); const scar = save.scars ? scarWorth(save.scars) : 0;
  const o = { L, t, g, w, F, P, mods: save.mods, more: M, rank: Math.floor((g.skills || 0) + T('skills')) }, tf = tough(L), main = Math.max(C.str, C.dex, C.int) + (L - 1) * 2.1; o.main = main; o.tough = tf; o.inc = main / 90 * 100 + S('dmg') + scar; o.el = g.el || 0;
  // ---- the body
  const life = (C.life * 1.35 * tf + (g.life || 0)) * (1 + (T('lifeP') + scar * .5) / 100) * (M.lifeP || 1); let ward = T('ward') / 100; o.life = Math.round(life); if (F.has('chalice')) { o.life = Math.round(life * .5); ward += 1.5; } o.ward = Math.round(o.life * (F.has('chalice') ? ward : ward)); o.wardR = 1 + T('wardR') / 100;
  o.mana = Math.round((C.mana + (L - 1) * 4 + (g.mana || 0)) * (1 + T('manaP') / 100)); o.mregen = (o.mana * MANA.regen + MANA.base) * (1 + T('mregenP') / 100); let evade = cap(5 + C.dex * .08 + T('evade'), 60), arm = 1 + T('armorP') / 100; if (F.has('ironreflex')) { arm += evade * .06; evade = 0; } if (F.has('wall')) evade = 0; o.evade = evade;
  o.armor = (armor + 4 * tf + (g.armor || 0)) * arm; o.res = cap(S('res') * 1.0 + 38 - graceLost(L), 75); const K = KIT_HANDS[save.cls], shield = !!(K.offKind && /kite|tower|shield|buckler/.test(K.offKind)); o.shield = shield; o.twin = !!K.twin || save.cls === 'ninja'; let block = (shield || save.cls === 'dragoon' /* he has no shield: he turns blows with the shaft in both hands */ ? 16 : 0) + S('block'); if (F.has('wall')) block *= 1.5; o.block = cap(block, F.has('wall') ? 75 : 60);
  o.reduce = 1 - cap(T('reduce'), 60) / 100; if (T('reduce') < 0) o.reduce = 1 - T('reduce') / 100; o.regen = o.life * (.006 + T('regenP') / 100) + (g.regen || 0); o.leech = cap(S('leech'), 14) / 100; o.thorns = ((g.thorns || 0) / grow(L) * .05 + T('thornP') / 100 * 1.5 + T('thorns') * .5) * (1 + T('thornP') / 500) * par(L) * (1 + S('dmg') / 300);      // they must keep up with what weapons do, or nobody would ever be a hedgehog if (F.has('mirror')) o.thorns *= 3;
  // ---- the hand
  const cr = 6 + C.dex * .12 + S('crit'); o.crit = F.has('truehand') ? 0 : cap(cr, 80); o.critD = 55 + S('critD') + Math.max(0, cr - 80) * 2; o.as = Math.max(.35, 1 + cap(S('as'), 130) / 100); o.speed = 5.3 * (1 + cap(S('speed'), F.has('wall') ? 0 : 70) / 100); o.speedP = S('speed'); const cd = S('cdr'); o.cdr = cd >= 0 ? 100 / (100 + cd * 1.35) : 1 - cd / 100; o.area = Math.sqrt(1 + Math.max(-60, S('area')) / 100); o.dur = 1 + T('dur') / 100; o.cost = Math.max(.25, 1 + T('cost') / 100);
  o.find = S('find') + scar * .5; o.gold = 1 + T('gold') / 100; o.xp = 1 + T('xp') / 100; o.flask = 1 + T('flask') / 100; o.flasks = 3 + T('flasks'); o.ult = 1 + T('ult') / 100; o.sig = 1 + T('sig') / 100; o.ail = 1 + T('ail') / 100; o.hold = 1 + T('hold') / 100; o.exec = cap(T('exec'), 25) / 100; o.horn = 1 + T('horn') / 100; o.word = 1 + T('word') / 100; o.boss = T('boss');
  o.n = { missile: T('proj'), jump: T('jump'), calls: T('calls') }; return o;
}
/** Added share for a skill, from everything that speaks of its kind, its element, or everything. */
export function added(o, k) { const G = GROUP[k.kind], T = (q) => o.t[q] || 0, el = o.F.has('onefire') ? 'fire' : o.F.has('onecold') ? 'cold' : k.el; let v = o.inc + T(G) * (G === 'word' ? .5 : 1) + T(el) + (el !== 'phys' ? o.el : o.el * .6); if (el !== k.el) v += T(k.el) * .5; if (LASTS.has(k.kind)) v += T('dot') * .5; return v; }
const LASTS = new Set(['zone', 'wall', 'orbit', 'cyclone', 'whirl', 'beam']);
export function mult(o, k) { const M = o.more, G = GROUP[k.kind], el = o.F.has('onefire') ? 'fire' : o.F.has('onecold') ? 'cold' : k.el; let m = (M.dmg || 1) * (M[G] || 1) * (M[el] || 1); if (o.F.has('orrery') && k.kind !== 'orbit') m *= .85; if (o.F.has('proxy') && G !== 'call') m *= .5; if (o.F.has('mirror')) m *= .5; if (o.F.has('stackdots')) m *= .55; return m; }
/** What one hit of a skill at a rank does: [least, most]. bonus: added shares that hold for this blow only. */
export function blow(o, k, rank, bonus = 0) { const b = baseDamage(k, rank) * grow(o.L) * (k.m.mul || 1), p = weaponPart(k) * (k.m.mul || 1), q = Math.max(.1, 1 + (added(o, k) + bonus) / 100) * mult(o, k); return [Math.max(1, (b * .85 + o.w[0] * p) * q), Math.max(2, (b * 1.15 + o.w[1] * p) * q)]; }
export const rankOf = (save, o, k) => { const r = save.ranks[k.id] || 0; return r ? r + (o.rank || 0) : 0; };
/** What it costs. Without mana (the Open Wound) it is paid in life instead: hero.js. */
export const costOf = (o, k, rank) => Math.round(manaCost(k, Math.max(1, Math.min(MAX_RANK + 6, rank))) * o.cost);
export const waitOf = (o, k) => (o.F.has('freesteps') && GROUP[k.kind] === 'step' ? .25 : cooldown(k) * o.cdr);
/** The skill as this hero uses it. Same id, same look; its mods bent. */
export function tune(o, k) {
  const c = o.tuned ||= new Map(); let q = c.get(k.id); if (q) return q; k = turned(k, modOf(k.id, o.mods, o.L)); const m = { ...k.m }, G = GROUP[k.kind]; q = { ...k, m };
  if (k.kind === 'proj' && o.n.missile) { m.n = Math.max(1, (m.n || 1) + o.n.missile); if (m.n > 1 && m.spread === undefined && !m.ring) m.spread = Math.min(70, 9 * m.n); } if (k.kind === 'chain') m.n = (m.n || 4) + o.n.jump; if (k.kind === 'summon') { m.max = o.F.has('alpha') ? 1 : (m.max || Math.max(m.n || 1, 2)) + o.n.calls; if (o.F.has('alpha')) m.n = 1; } if (k.kind === 'orbit' && o.F.has('orrery')) { if (m.chant) { m.n++; m.dur *= 1.25; } else { m.n = (m.n || 3) + 2; m.dur = (m.dur || 4) * 2; } }
  if (o.dur !== 1 && k.kind !== 'beam' && k.kind !== 'rain' && k.kind !== 'whirl') { const base = { zone: 5, wall: 5, orbit: 4, cyclone: 4, summon: 40, curse: 6, buff: 20 }[k.kind]; if (base) m.dur = (m.dur ?? base) * o.dur; } if (o.word !== 1 && G === 'word' && k.kind !== 'heal') m.amt = (m.amt ?? (k.kind === 'buff' ? 20 : 25)) * o.word; c.set(k.id, q); return q;
}
/** What this hero is worth in a fight, as one number: how fast the skills they use kill, times how long they last. For judging gear; only its ratios mean anything. */
export function might(save, C, P = compile(sources(save)), want = null) {
  const o = sheet(save, C, P), crit = 1 + Math.min(100, o.crit) / 100 * o.critD / 100, ks = save.slots.map((id) => SKILLS[id]).filter((k) => k && !['buff', 'heal', 'curse'].includes(k.kind)), b = SKILLS[save.basic]; let kill = 0; const one = (k, w) => { const [x, y] = blow(o, tune(o, k), rankOf(save, o, k) || 1); return (x + y) / 2 * w; };
  if (b) kill += one(b, 1.1 * o.as); for (const k of ks) kill += one(k, Math.min(1.4, 1 / (waitOf(o, k) + .55 / o.as)) * (GROUP[k.kind] === 'hand' || k.kind === 'proj' ? 1 : 1 + (o.area - 1) * 1.6)); let rules = 1; for (const r of P.rules) rules += .012; for (const w of P.when) for (const s in w.stats) rules += w.stats[s] > 0 ? .0012 * Math.min(60, w.stats[s]) * (s.startsWith('more.') ? 3 : 1) / (1 + o.inc / 200) : 0;
  const last = (o.life + o.ward * 1.6) / standing(o, guardOf(o.armor, save.lvl)) * (1 + Math.min(.5, o.regen / o.life * 6) + Math.min(.6, o.leech * 5)), extra = 1 + o.speedP * .002 + o.find * .0012 + (o.cdr < 1 ? 0 : -.05) + Math.min(.05, o.mregen / Math.max(1, o.mana) * .5); let suit = 1; if (want) { const W = worn(save); for (const q in want) suit += .045 * Math.min(want[q], W[q] || 0); } return kill * crit * rules * last ** .72 * extra * suit;
}
/** By what share the hero would be better (or worse) with this on: .12 is twelve percent better. */
export function gain(save, C, it, P0, want) { const old = save.gear[it.slot], a = might(save, C, P0, want); save.gear[it.slot] = it; const b = might(save, C, undefined, want); save.gear[it.slot] = old; return b / Math.max(1e-9, a) - 1; }
/** What a number of the enemy's level leaves of a blow on this hero, before chance: for screens and for judging gear. */
export function standing(o, guardShare, elShare = .4) { const a = 1 - guardShare; return a * o.reduce * (1 - elShare + elShare * (1 - o.res / 100)) * (1 - o.evade / 100) * (1 - o.block / 100 * .85); }
export { ELS, STAT, TOP };
