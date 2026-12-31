// The Paladin's storm of hammers. No wait and next to no mana: he throws three small ones, and three more, and three more, and all of them wheel out from him in one widening spiral
// for as long as he goes on. A skill with the word `chant` in its mods (data/skilldata.js) comes here instead of to Caster.orbit. What it can be turned into: data/mods.js.
// The look has: mote (a hammer starts), die (it is spent), field (a burning patch), link (lightning from a hammer home to him), land (a heavy one has struck).
import { HAMMER } from '../data/mods.js';

const TAU = Math.PI * 2, share = (H, k, o) => ({ ...H, d: [H.d[0] * k, H.d[1] * k], dot: true, knock: 0, ...o });
/** Hammers in the air for one hero. A shape is drawn 48 times at most (render/forms.js), so that the oldest throw goes before the newest is refused. */
export const MOST = 42;
/** Burning patches for one hero, and how far apart they lie. */
const PATCHES = 24, APART = .95, PATCH = .68;

const state = (c, G) => (c.storm?.G === G ? c.storm : (c.storm = { G, a: 0, throws: [], fires: [], burnt: new WeakMap(), shocked: new WeakMap(), bolt: 0 }));

export function hammers(G, c, k, H, caster) {
  const E = state(c, G), S = H.s, m = k.m, id = k.mod?.id, n = m.n || 3, dur = m.dur || 2.8, reach = (m.reach || 5.3) * (c.area || 1), size = .55 * (id === 'big' ? 1.5 : 1);
  const o = { S, x: c.x, z: c.z, t: 0, a: E.a, p: [], hit: new Map(), H: { ...H, dot: true, ...(id === 'ice' ? { el: 'cold' } : null) }, fire: .1, blast: 0, over: false };
  E.a = (E.a + (n > 1 ? 2.4 : 5.2)) % TAU;                                                              // between two throws the storm turns by about 2.8: three at a time stand a little behind the last and make the arms of a spiral, a single great one goes to the other side
  E.throws = E.throws.filter((q) => !q.over); let up = n; for (const q of E.throws) up += q.p.length; for (const q of E.throws) { if (up <= MOST) break; up -= q.p.length; q.end(); }
  o.end = () => {
    if (o.over) return; o.over = true;
    for (const p of o.p) { p.gone = true; S.m.die?.(S, p); if (id === 'ice' && !c.dead) G.circle(c, p.x, p.z, 1.3, (u) => G.hurt(u, share(o.H, HAMMER.burst), u.x - p.x, u.z - p.z)); }
  };
  for (let i = 0; i < n; i++) { const p = { x: c.x, y: .6, z: c.z, vx: 0, vz: 0, a: 0, i, n }; o.p.push(p); place(o, p, reach, dur); S.m.mote?.(S, p, i, n); }
  E.throws.push(o);
  G.during(dur, (dt) => {
    if (o.over) return; if (c.dead) return o.end();
    o.t += dt; if (id === 'walk') { const e = 1 - Math.exp(-9 * dt); o.x += (c.x - o.x) * e; o.z += (c.z - o.z) * e; }
    o.a += speed(o, reach, dur) * dt;
    for (const p of o.p) { place(o, p, reach, dur); p.tick?.(dt, o.t); G.circle(c, p.x, p.z, size, (u) => strike(G, c, o, p, u, id)); }
    if (id === 'fire' && (o.fire -= dt) <= 0) { o.fire = .12; const p = o.p[(o.t * 8.3 | 0) % n]; ignite(G, c, E, o, p, caster); }
    if (id === 'bolt' && E.bolt <= G.t) home(G, c, E);
  }, o.end);
}
/** Out at an even pace; round as fast as an arm throws, so that far out they do not whip. */
const far = (o, reach, dur) => .7 + reach * Math.min(1, o.t / dur), speed = (o, reach, dur) => Math.min(6.6, 13 / far(o, reach, dur));
function place(o, p, reach, dur) {
  const r = far(o, reach, dur), a = o.a + p.i / p.n * TAU, w = speed(o, reach, dur) * r;
  p.x = o.x + Math.cos(a) * r; p.z = o.z + Math.sin(a) * r; p.y = .55 + r * .17; p.a = a; p.vx = -Math.sin(a) * w; p.vz = Math.cos(a) * w;      // low at his boots, high at the rim: a funnel
}
function strike(G, c, o, p, u, id) {
  if (o.t < (o.hit.get(u) || 0)) return; o.hit.set(u, o.t + .45);
  const H = id === 'ice' && Math.random() < .12 ? { ...o.H, m: { ...o.H.m, freeze: true } } : o.H; G.hurt(u, H, p.vx, p.vz);
  if (id !== 'big' || o.t < o.blast) return; o.blast = o.t + .16; const { x, z } = u;
  o.S.m.land?.(o.S, x, z, 1.7, 1); G.circle(c, x, z, 1.7, (v) => { if (v !== u) G.hurt(v, share(o.H, HAMMER.blast), v.x - x, v.z - z); });
}
/** A patch of burning floor where a hammer has just been, unless it burns there already or he stands there himself. However many a foe stands in, he burns once. */
function ignite(G, c, E, o, p, caster) {
  const x = p.x, z = p.z; E.fires = E.fires.filter((f) => f.t > G.t); if (E.fires.length >= PATCHES || Math.hypot(x - c.x, z - c.z) < 1.2 || !G.floorAt(x, z) || E.fires.some((f) => Math.hypot(f.x - x, f.z - z) < APART)) return;
  const dur = HAMMER.burns, f = { x, z, r: PATCH, t: 0, dur, i: E.fires.length, n: PATCHES }, H = share(o.H, HAMMER.fire, { el: 'fire' }), F = caster.part(o.S), tick = F.m.field?.(F, f); E.fires.push({ x, z, t: G.t + dur });
  G.during(dur, (dt) => { f.t += dt; tick?.(dt, f.t); }, () => F.end(.5));
  G.every(dur, .5, () => G.circle(c, x, z, PATCH, (u) => { if ((E.burnt.get(u) || 0) > G.t) return; E.burnt.set(u, G.t + .45); G.hurt(u, H, 0, 0); }));
}
/** One hammer after another calls, and the lightning goes home to the hand that threw them. */
function home(G, c, E) {
  const L = E.throws.flatMap((q) => (q.over || q.t < .15 ? [] : q.p.map((p) => [q, p]))); if (!L.length) return; E.bolt = G.t + .13; E.turn = ((E.turn || 0) + 5) % 997; const [q, p] = L[E.turn % L.length], H = share(q.H, HAMMER.bolt, { el: 'light' });
  q.S.m.link?.(q.S, p, c, E.turn); G.line(c, p.x, p.z, c.x, c.z, .7, (u) => { if ((E.shocked.get(u) || 0) > G.t) return; E.shocked.set(u, G.t + .4); G.hurt(u, H, c.x - p.x, c.z - p.z); });
}
