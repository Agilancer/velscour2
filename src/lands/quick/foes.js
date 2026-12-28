// The lines of the foes, out of a role and the names of their deeds. All numbers are those of level 1: what a level, a Night or a crowd makes of them is data/scale.js and nobody else, so a line is right on every level.
import { SHAPES } from './act.js';
import { hash } from './matter.js'; import { EL } from '../../data/elements.js';
/** role: [life, blow, radius, speed, experience, other things, how long a deed rests (times), its two plain blows: [reach, degrees, rest, more]] */
export const ROLES = {
  grunt: [66, 12, .50, 2.4, 20, {}, 1, [[2.2, 100, 1.7, { knock: 3 }], [2.5, 130, 2.3, {}]]],
  bruiser: [124, 17, .64, 1.9, 31, { heavy: 1.2, blood: 1.2 }, 1.1, [[2.4, 100, 1.9, { knock: 5 }], [2.6, 140, 2.6, { knock: 7 }]]],
  heavy: [184, 22, .80, 1.65, 42, { heavy: 1.7, blood: 1.4 }, 1.15, [[2.6, 100, 2.1, { knock: 6 }], [2.4, 70, 2.9, { knock: 9 }]]],
  guard: [150, 14, .66, 1.8, 34, { heavy: 1.4 }, 1.05, [[2.3, 90, 1.9, { knock: 6 }], [2.2, 160, 2.8, { knock: 4 }]]],
  runner: [48, 10, .44, 3.9, 17, { runs: 1 }, .95, [[2.0, 80, 1.2, { bleed: true }], [2.3, 120, 1.7, {}]]],
  swarm: [27, 6, .32, 4.0, 9, { runs: 1, blood: .7 }, 1.3, [[1.7, 80, 1.1, {}]]],
  ambusher: [54, 13, .44, 3.5, 21, { runs: .8 }, .95, [[2.1, 90, 1.3, { bleed: true }], [2.4, 60, 1.8, {}]]],
  caster: [56, 11, .46, 2.2, 24, { keeps: 5.2 }, .85, [[2.1, 100, 1.9, { knock: 4 }]]],
  healer: [52, 8, .46, 2.3, 27, { keeps: 6.4, blood: .9 }, 1, [[2.0, 110, 2.0, { knock: 4 }]]],
  flyer: [44, 10, .42, 3.2, 20, { keeps: 3.4 }, .9, [[2.1, 80, 1.4, { bleed: true }]]],
};
/** From how near to how far a shape is of any use: [least, most] of its own size; and how long it rests. */
const REACH = { line: (o) => [1.4, o.l * .92, 6], trio: (o) => [1.4, o.l * .88, 7], cross: (o) => [1, o.l * .9, 7.5], cone: (o) => [0, o.r * .82, 6.5], spot: () => [.8, 8, 5.5], round: (o) => [0, o.r * .8, 7], ring: (o) => [0, o.r * .75, 8.5], wall: () => [1.8, 8, 8.5], spots: () => [1, 8.5, 7.5], rain: () => [1, 9, 8.5], path: (o) => [1.6, o.l * .85, 7.5], leap: (o) => [2.2, o.l * .92, 6], dash: (o) => [2, o.l * .86, 6], hook: (o) => [2.6, o.l * .92, 8], lob: () => [2, 9, 5.5], bolt: (o) => [1.4, o.l * .85, 4.6], seek: () => [1.5, 9, 8.5], beam: (o) => [0, o.l * .78, 9], pool: () => [1, 8, 8.5], trap: () => [0, 7.5, 10], totem: () => [0, 8, 13], egg: () => [0, 8, 12], call: () => [0, 10, 13], ward: () => [0, 9, 9.5], mend: () => [0, 9, 7.5], swap: () => [3, 9, 10], curse: () => [1.5, 9, 9], eat: () => [0, 4.5, 8], orbit: () => [0, 4.5, 11], suck: (o) => [0, o.r * .95, 9], dive: () => [2.4, 9, 9] };
/** The clip a shape is done with if nobody says another: what throws from the hand, what comes down from above, what leaps. */
const CLIP = { leap: ['leap', 'cast'], dash: ['charge', 'atk', 'cast'], cone: ['breathe', 'cast'], round: ['slam', 'cast'], spot: ['slam', 'cast'], ring: ['slam', 'cast'], hook: ['throw', 'cast'], lob: ['throw', 'cast'], bolt: ['cast', 'throw'], call: ['call', 'cast'], ward: ['call', 'cast'], mend: ['call', 'cast'] };
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
/**
 * foes({ name: { role, name, acts: [...], voice, ... } }, deeds): what an index.js gives as `foes`. deeds: the acts() of the land, so that ranges fit what is done.
 *   role   grunt bruiser heavy guard runner swarm ambusher caster healer flyer guardian
 *   acts   names of deeds, the most important first. A guardian: the first from the start, the second when a third of his life is gone, the third when two thirds are (stages: [0, 1, 2, 0] says otherwise)
 *   clips  { deed: 'clip' } or what the deed itself says (clip: 'atk2'); hits: ['atk', 'atk2'] the clips of the plain blows, or whole blows { clip, range, cd, hit }
 *   life, blow, pace  times: 1.2 is a fifth more; anything else (r, speed, xp, glow, tall, title, blood, heavy, keeps...) goes into the line as it is
 *   stands seconds a guardian stands (45 to 120, 75 if nothing is said)
 */
export function foes(rows, deeds) {
  const A = deeds?.rows || deeds || {}, out = {};
  for (const k in rows) {
    const { role = 'grunt', name = k, acts = [], clips = {}, hits, life = 1, blow = 1, pace = 1, stands = 75, stages, voice = 'husk', more = [], rest = 1, ...own } = rows[k], boss = role === 'guardian', B = boss ? [stands * 145, 30, 1.08, 2.3, 880, { boss: 1, heavy: 8, blood: 2, tall: 1.35, title: 'Nobody has asked his name in a long time' }, .95, [[4.2, 170, 3.0, { knock: 6 }]]] : ROLES[role]; if (own.glow && !EL[own.glow[0]]) throw new Error(`quick: ${k} glows '${own.glow[0]}'. There are: ${Object.keys(EL).join(' ')}`); if (!B) throw new Error(`quick: no role '${role}' (${k}). There are: ${Object.keys(ROLES).join(' ')} guardian`);
    const dial = (w, a, b) => a + hash(k + ':' + w) * (b - a), [hp, dmg, r, speed, xp, base, slow, blows] = B, list = [];
    acts.forEach((n, i) => { const d = A[n]; if (!d && !deeds?.hand?.includes(n)) console.error(`quick: ${k} has a deed '${n}' that is not there`); const o = d ? { ...SHAPES[d.shape].o, ...d.o } : { l: 7, r: 2 }, [a, b, cd] = (REACH[d?.shape] || (() => [1, 8, 7]))(o), st = boss ? (stages ? stages[i] : Math.min(2, i)) : 0, tall = boss ? own.tall ?? base.tall : 1;
      list.push(clean({ st, clip: clips[n] || o.clip || (boss && d ? CLIP[d.shape] : null)?.[0] || 'cast', range: o.range || (boss ? [-2, +(Math.max(4, b * Math.min(1.3, tall)) + 1).toFixed(1)] : [+a.toFixed(1), +b.toFixed(1)]), cd: +((o.rest || cd) * slow * rest * dial('cd' + i, .92, 1.1) * (boss ? [1, 1.05, 1.2][st] : 1)).toFixed(1), strike: [n, clean({ of: o.call ? [[].concat(o.call)[0]] : undefined, prop: o.prop })], below: st ? [0, .67, .34][st] : undefined })); });
    list.sort((p, q) => q.st - p.st); for (const q of list) delete q.st; const H = (hits || blows.map((_, i) => 'atk' + (i ? i + 1 : ''))).map((h, i) => { if (typeof h !== 'string') return h; const [rr, arc, cd, o] = blows[Math.min(i, blows.length - 1)], R = rr * (boss ? 1 : dial('reach', .95, 1.08)) + (own.r ? Math.max(0, own.r - r) : 0); return { clip: h, range: [boss ? -2 : 0, +(R - .3).toFixed(2)], cd: +(cd * dial('blow' + i, .92, 1.1)).toFixed(2), hit: { arc, r: +R.toFixed(2), ...o } }; });
    const V = (v, w, lo, hi) => +(v * dial(w, lo, hi)).toFixed(2); out[k] = { name, role, hp: Math.round(V(hp, 'hp', boss ? 1 : .93, boss ? 1 : 1.08) * life), dmg: Math.round(V(dmg, 'dmg', .95, 1.06) * blow), r, speed: +(V(speed, 'speed', .95, 1.06) * pace).toFixed(2), xp: Math.round(xp * (boss ? 1 : life ** .5)), blood: 1, voice, ...base, ...own, do: [...list, ...more, ...H] };
  }
  return out;
}
/** Packs for the kit out of the same lines: every kind alone in its number, and some together. first: who is met from the start. */
export const crowd = (F, guardian) => { const N = { swarm: [5, 7], runner: [2, 4], grunt: [3, 5], ambusher: [2, 3], caster: [1, 2], healer: [1, 1], flyer: [2, 3], bruiser: [1, 2], guard: [1, 2], heavy: [1, 1] }, K = Object.keys(F).filter((k) => k !== guardian && !F[k].boss), n = (k) => N[F[k].role || 'grunt'] || [1, 2], out = []; K.forEach((k, i) => { const j = K[(i + 1) % K.length], a = n(k), b = n(j); out.push({ w: 3 - i * .2, ...(i > 1 && { from: +(i * .07).toFixed(2) }), of: [[k, ...a]] }); if (K.length > 1) out.push({ w: 2.2 - i * .1, ...(i && { from: +(i * .08).toFixed(2) }), of: [[k, Math.max(1, a[0] - 1), Math.max(1, a[1] - 1)], [j, 1, Math.max(1, b[1] - 1)]] }); }); return out; };
