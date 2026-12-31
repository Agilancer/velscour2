// Every skill of every class: 20 classes, 4 trees each, 9 to a tree. Lines are "Name|kind|element|look|mods" (skilldata.js); the arithmetic is the first game's.
import { SKILLDATA } from './skilldata.js';
import { TREE4 } from './skilltrees4.js';
import { VAMPIRE } from './vampire.js';
import { EL } from './elements.js';

export const TILE = 1.3;                                                              // the first game measured in tiles
export const ROW_LEVELS = [1, 7, 16], MAX_RANK = 20;
export const SKILLS = {}, CLASS_SKILLS = {};
const DMG = { melee: 1.15, proj: 1, nova: .95, aoe: 1.35, beam: .42, chain: .95, wall: .32, zone: .3, orbit: .5, cyclone: .38, whirl: .55, leap: 1.4, dash: 1.15, blink: .8, summon: 1.05, buff: .35, curse: .35, heal: 0, trap: 1.7, rain: .55, strike: 1.35, fissure: 1.05, corpse: 1 };
const MANA = { summon: 1.6, buff: 1.4, curse: 1, wall: 1.3, zone: 1.2, rain: 1.6, cyclone: 1.3, beam: 1.2, nova: 1.15, strike: 1.3, aoe: 1.2, trap: 1.1, leap: 1.1, dash: .9, blink: 1, orbit: 1.3, whirl: 1.2, heal: 1.3, corpse: 1.1 };
const CD = { summon: 5, leap: 2.2, dash: 1.8, blink: 2, heal: 8, trap: 2.5, nova: 1.6, aoe: 1.1, chain: .9, beam: .8, orbit: 3, whirl: 3, cyclone: 3, wall: 5, zone: 4, curse: 4, fissure: 1.5, corpse: 3 };
const THROWN = new Set(['arrow', 'bullet', 'rang', 'javelin', 'blade', 'axe', 'chakram', 'rock', 'pshield', 'tshield', 'bomb', 'rocket', 'dagger3', 'shuriken', 'kunai']);

const mods = (s) => { const m = {}; for (const t of (s || '').trim().split(/\s+/)) { if (!t) continue; const [k, v] = t.split('='); m[k] = v === undefined ? true : k === 'buff' || k === 'curse' ? v.split(',') : isNaN(+v) ? v : +v; } return m; };
const DATA = { ...SKILLDATA, vampire: VAMPIRE };
for (const c in DATA) {
  const trees = DATA[c].length < 4 && TREE4[c] ? [...DATA[c], TREE4[c]] : DATA[c]; CLASS_SKILLS[c] = [];
  trees.forEach((tree, t) => tree.forEach((line, i) => {
    const [name, kind, el, fx, m] = line.split('|'), row = (i / 3) | 0, k = { id: `${c}.${t}.${i}`, cls: c, tree: t, i, row, col: i % 3, name, kind, el, fx, m: mods(m), req: ROW_LEVELS[row], pre: i > 2 ? `${c}.${t}.${i - 3}` : null };
    k.attack = ['melee', 'whirl', 'leap', 'dash'].includes(kind) || ((kind === 'proj' || kind === 'rain') && THROWN.has(fx)); SKILLS[k.id] = k; CLASS_SKILLS[c].push(k);
  }));
}
/** A skill's own damage at a rank, before the hero's bonuses. */
export function baseDamage(k, L) { const r = k.row * 2; let d = (7 + r * 3.5) * (1 + .12 * (L - 1) + .0025 * (L - 1) ** 2) * (1 + r * .2) * (k.m.dmg ?? 1) * (DMG[k.kind] ?? 1) * (k.m.pow ?? 1); if (k.kind === 'proj' && k.m.n > 1) d /= k.m.n ** .35; if (k.kind === 'rain' || k.kind === 'strike') d /= ((k.m.n || 1) / 6) ** .25 || 1; return k.m.free ? d * .85 : d; }
export const weaponPart = (k) => (k.m.wc ?? (k.attack ? .8 : ['summon', 'buff', 'heal', 'curse'].includes(k.kind) ? .25 : .45)) * (k.kind === 'beam' ? .4 : ['zone', 'wall', 'cyclone', 'orbit', 'whirl'].includes(k.kind) ? .45 : k.kind === 'melee' && k.m.n > 1 ? .55 : 1) * (k.m.pow ? Math.min(1, k.m.pow + .25) : 1) * (k.kind === 'melee' && k.m.dmg ? Math.min(2, k.m.dmg) : 1);
export const manaCost = (k, L) => (k.m.free ? 0 : Math.round((2.5 + (k.row * 2) ** 1.4 * 3.2) * (1 + .09 * (L - 1)) * (MANA[k.kind] ?? 1) * (k.m.mana ?? 1)));
export const cooldown = (k) => (k.m.free ? 0 : k.m.cd ?? CD[k.kind] ?? .35);
export const buffAmount = (k, L) => (k.m.amt ?? 20) * (1 + .05 * (L - 1)), curseAmount = (k, L) => (k.m.amt ?? 25) * (1 + .04 * (L - 1));
export const duration = (k, L) => (k.kind === 'curse' ? (k.m.dur ?? 6) + (L - 1) * .15 : k.kind === 'buff' ? (k.m.dur ?? 20) + (L - 1) * .3 : k.m.dur ?? 0);
/** How close to be, in metres. */
export function range(k) { const m = k.m, R = m.range ?? 1; switch (k.kind) { case 'melee': return 1.35 * TILE * Math.min(1.5, R * (m.r ?? 1)) + .2; case 'whirl': return 3.2; case 'leap': case 'blink': return 6.5 * TILE * R; case 'dash': return 5 * TILE * R; case 'beam': return 7 * TILE * R * (m.cone ? .55 : 1); case 'nova': return 2.4 * TILE * (m.r ?? 1); case 'orbit': return 3.4; case 'buff': case 'heal': case 'summon': return 99; case 'curse': return m.at === 'self' ? 4.6 : 9; case 'zone': return m.follow ? 3.4 : 8; case 'proj': return m.ret ? 6.5 : 10.5; default: return 9.5; } }
export const radius = (k) => ({ nova: 2.7, aoe: 1.7, zone: 1.75, leap: 1.7, melee: 1.5, rain: 1.9, curse: 2.2, trap: 1.6, whirl: 1.8, blink: 1.7, corpse: 1.7, strike: 1.1, fissure: .9 }[k.kind] ?? 1.3) * TILE * (k.m.r ?? 1);

const NAMES = { dmg: 'damage', as: 'attack and cast speed', armor: 'armour', res: 'resistances', regen: 'life regeneration', speed: 'movement speed', crit: 'critical chance', thorns: 'thorns', leech: 'life steal', block: 'block chance', life: 'maximum life', cdr: 'cooldown recovery', reduce: 'damage taken less' };
const CURSES = { amp: 'take more damage', weaken: 'deal less damage', slow: 'are slowed', fear: 'flee in terror', confuse: 'turn on each other', charm: 'fight for you', decay: 'rot', leech: 'heal you when struck', thorns: 'hurt themselves when they strike', stun: 'cannot move', doom: 'are doomed', mark: 'are marked' };
/** What the skill screen says. d: [least, most] damage for this hero. */
export function describe(k, L, d) {
  const m = k.m, n = m.n || 1, D = `<b>${d[0]}–${d[1]}</b> ${EL[k.el].name.toLowerCase()} damage`, sec = Math.round(duration(k, L)), many = (s) => (n > 1 ? `${n} ${s}s` : `a ${s}`); let s;
  switch (k.kind) {
    case 'melee': s = `Strike ${n > 1 ? n + ' times' : 'hard'} ${m.arc >= 300 || k.fx === 'spin' ? 'all around you' : 'in front of you'} for ${D}${n > 1 ? ' each' : ''}.`; break; case 'proj': s = `${m.lob ? 'Lob' : 'Loose'} ${n > 1 ? n + ' missiles' : 'a missile'}${m.ring ? ' in every direction' : ''} for ${D}${n > 1 ? ' each' : ''}.`; break;
    case 'nova': s = `Everything around you takes ${D}.`; break; case 'aoe': s = `The ground at the target ${m.dur ? `is torn for ${m.dur}s` : 'erupts'} for ${D}.`; break; case 'beam': s = `Hold a ${m.cone ? 'breath' : 'beam'} on the target: ${D} several times a second.`; break; case 'chain': s = `Leaps between ${n + 1} enemies for ${D}.`; break;
    case 'wall': s = `Raise ${m.ring ? 'a ring' : 'a wall'} for ${m.dur || 5}s that deals ${D} to whatever touches it.`; break; case 'zone': s = `${m.follow ? 'Carry' : 'Lay down'} a field for ${m.dur || 5}s: ${D} twice a second${m.heal ? ', and it heals you' : ''}.`; break; case 'orbit': s = m.chant ? `Throw ${n > 1 ? `${n} hammers` : 'a great hammer'} that ${n > 1 ? 'wheel' : 'wheels'} out from you for ${+m.dur.toFixed(1)}s, dealing ${D} on touch. No wait: hold it, and they do not stop.` : `${many('blade')} circle you for ${m.dur || 4}s, dealing ${D} on touch.`; break; case 'cyclone': s = `${many('whirlwind')} hunt through the enemy for ${m.dur || 4}s: ${D} on touch.`; break;
    case 'whirl': s = `Spin through the enemy for ${m.dur || 2}s: ${D} to everything near, many times a second.`; break; case 'leap': s = `Leap onto the target and land for ${D} all around.`; break; case 'dash': s = `Charge ${n > 1 ? n + ' times ' : ''}through the enemy for ${D}.`; break; case 'blink': s = `Step to the target${m.nova ? ` and burst out for ${D}` : ''}.`; break;
    case 'summon': s = `Call ${n > 1 ? n + ' allies' : 'an ally'}${m.dur ? ` for ${m.dur}s` : ''}${m.max ? ` (at most ${m.max})` : ''}. Each blow deals ${D}.`; break; case 'buff': s = `+${Math.round(buffAmount(k, L))}% ${(m.buff || ['dmg']).map((b) => NAMES[b] || b).join(', ')} for ${sec}s${m.pulse ? `, pulsing for ${D}` : ''}${m.transform ? '. You are changed while it lasts' : ''}.`; break;
    case 'curse': s = `Enemies ${m.at === 'self' ? 'around you' : 'at the target'} ${(m.curse || ['amp']).map((c) => CURSES[c] || c).join(', ')} for ${sec}s.`; break; case 'heal': s = `Restore ${Math.round((m.amt || 20) * (1 + .04 * (L - 1)))}% of your life.`; break; case 'trap': s = `Set ${many('trap')} that ${n > 1 ? 'go' : 'goes'} off under the enemy for ${D}.`; break; case 'rain': s = `${n} fall on the target area for ${D} each.`; break;
    case 'strike': s = `Strikes ${n} enemies from above for ${D}.`; break; case 'fissure': s = `Tears ${n > 1 ? n + ' lines' : 'a line'} through the ground for ${D}.`; break; case 'corpse': s = `Bursts up to ${n} corpses for ${D}${m.heal ? ' and heals you' : ''}.`; break; default: s = `Deals ${D}.`;
  }
  const f = [m.pierce && 'pierces', m.home && 'seeks', m.exp && 'explodes', m.ret && 'comes back', m.bounce && `bounces ${m.bounce} times`, m.ricochet && `ricochets ${m.ricochet} times`, m.burn && 'burns', m.poison && 'poisons', m.bleed && 'bleeds', m.freeze && 'freezes', m.slow && k.kind !== 'curse' && 'slows', m.stun && k.kind !== 'curse' && 'stuns', m.knock && 'hurls back', m.leech && 'steals life', m.pull && 'drags in'].filter(Boolean); return s + (f.length ? ` <i>${f.join(' · ')}</i>` : '');
}
