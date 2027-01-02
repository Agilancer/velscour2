// What a plain blow does besides, once it has been turned (data/turns.js): ten ways for the nineteen who have no storm of hammers. Called once a blow, from the first one who is hit (game.js, hurt).
// Nothing here sets itself off again (proc), and everything is gone after five seconds at most.
//   pool  a patch on the floor             jump  to others near, over a thread of light     rain   falls from above, one after the other      ring  all round whoever was hit       again  the same place once more, later
//   star  pieces fly on in a fan           lane  straight on behind them                     pull   everybody near into one heap               mine  stays in them: later, or when they die   sip / self  for the hero
import { EL } from '../data/elements.js';
import { T, M, B } from '../render/fx.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), mul = (c, k) => c.map((v) => v * k);
/** Its own dust and its own mark: no two of the fifty-seven have both in common. */
function sign(G, q, x, z, r = 1, n = 10, y = .5, o) {
  const e = EL[q.el], dark = q.p === 'smoke' || q.p === 'skull' || q.p === 'crow' || q.p === 'bat';
  G.fx.m.add({ type: M[q.mark], x, z, y: .05, r, yaw: rnd(0, TAU), grow: .25, c: mul(e.c, .75), a: .75, life: q.mark === 'gore' ? .9 : .55, fout: .35, ...o });
  if (q.el === 'blood' && y > .4) { const a = rnd(0, TAU); G.vfx.gore(x, 1, z, Math.cos(a), Math.sin(a), .8); } /* what is cut open runs */
  G.fx.p.burst(x, y, z, { n, r: r * .35, v: [.8, 1.6 + r], vy: [.6, 2.6], g: dark ? 0 : 5, s: dark ? [.18, .32] : [.08, .17], s1: .03, c: mul(e.c, .9), a: .85, life: [.35, .75], t: T[q.p], spin: 4 });
}
const WAYS = {
  pool(G, W, x, z) {
    const { q } = W, mine = W.c.turnPool = {}; let t = 0; const o = { seed: rnd(0, 10), yaw: rnd(0, TAU), life: .95, fin: .3, fout: .45, grow: 1.04, p: .6, a: q.el === 'fire' ? .8 : .42 }; /* the same patch every time: one picture goes over into the next */ G.every(q.t, .5, () => { if (W.c.turnPool !== mine) return; /* one patch at a time: the newest */ G.circle(W.c, x, z, q.r, (u) => W.hit(u, q.s, 0, 0, true)); sign(G, q, x, z, q.r, 6, .15, o); t += .5; });
  },
  jump(G, W, x, z, u) {
    const L = G.around(W.c, x, z, 6).map((e) => (Array.isArray(e) ? e[1] : e)).filter((v) => v !== u).slice(0, W.q.n), c = mul(EL[W.q.el].c, .8);
    L.forEach((v, i) => G.after(.07 + i * .06, () => { if (v.dead) return; if (W.q.p === 'zap' || W.q.p === 'spark') G.fx.b.add({ type: B.bolt, a: [x, .95, z], b: [v.x, .95, v.z], w: .07, c, k: .8, life: .16 }); else for (let j = 0; j < 4; j++) G.fx.p.one({ x: x + (v.x - x) * j * .12, y: .9 + rnd(-.15, .25), z: z + (v.z - z) * j * .12, vx: (v.x - x) * 4, vz: (v.z - z) * 4, s: rnd(.16, .26), s1: .1, c, a: .95, life: .2, t: T[W.q.p], spin: 3 }); W.hit(v, W.q.s, v.x - x, v.z - z); sign(G, W.q, v.x, v.z, .8, 6, .9); }));
  },
  rain(G, W, x, z) {
    const { q } = W, e = EL[q.el]; for (let i = 0; i < q.n; i++) { const a = i / q.n * TAU + rnd(0, 1), d = q.n > 1 ? rnd(.3, 1.5) : 0, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; G.after(.3 + i * .13, () => { G.fx.b.add({ type: B.pillar, a: [X, 0, Z], b: [X + .8, 7, Z - .8], w: .16 * q.r, w2: .03, c: mul(e.c, .8), k: .8, life: .2 }); G.circle(W.c, X, Z, q.r, (u) => W.hit(u, q.s, u.x - X, u.z - Z)); sign(G, q, X, Z, q.r, 8, .2); }); }
  },
  ring(G, W, x, z, u) { const { q } = W; sign(G, q, x, z, q.r, 14); G.circle(W.c, x, z, q.r, (v) => { if (v !== u) W.hit(v, q.s, v.x - x, v.z - z); }); },
  again(G, W, x, z, u) { const { q } = W; G.after(q.t, () => { const X = u.dead ? x : u.x, Z = u.dead ? z : u.z; sign(G, q, X, Z, q.r, 12, .8); G.circle(W.c, X, Z, q.r, (v) => W.hit(v, q.s, v.x - X, v.z - Z)); }); },
  star(G, W, x, z, u, dx, dz) {
    const { q } = W, yaw = Math.atan2(dx, dz), e = EL[q.el], had = new Set([u]);
    for (let i = 0; i < q.n; i++) { const a = yaw + (q.n > 1 ? (i / (q.n - 1) - .5) * 2 : 0), sx = Math.sin(a), sz = Math.cos(a); G.fx.p.one({ x, y: .9, z, vx: sx * 13, vz: sz * 13, s: .2, s1: .09, c: e.c, a: .95, life: q.l / 13, t: T[q.p], rot: a, spin: 6 }); G.after(.04 + i * .01, () => { for (const v of [...G.foes]) { if (v.dead || had.has(v) || v.asleep) continue; const f = (v.x - x) * sx + (v.z - z) * sz, w = Math.abs((v.x - x) * sz - (v.z - z) * sx); if (f > 0 && f < q.l && w < v.r + .3) { had.add(v); W.hit(v, q.s, sx, sz); } } }); }
    sign(G, q, x, z, .7, 4, .9);
  },
  lane(G, W, x, z, u, dx, dz) {
    const { q } = W, n = Math.round(q.l / 1.1), had = new Set([u]); for (let i = 1; i <= n; i++) { const X = x + dx * i * 1.1, Z = z + dz * i * 1.1; if (!G.nav.ok(X, Z)) break; if (i === 1 && (q.el === 'light' || q.p === 'sweep')) G.fx.b.add({ type: q.el === 'light' ? B.beam : B.thread, a: [x, 1, z], b: [x + dx * q.l, 1, z + dz * q.l], w: q.el === 'light' ? .2 : .32, w2: q.el === 'light' ? .05 : .02, c: mul(EL[q.el].c, .8), k: .8, life: .24 }); G.after(i * .035, () => { sign(G, q, X, Z, .62, 4, .25, { yaw: Math.atan2(dx, dz) }); G.circle(W.c, X, Z, .85, (v) => { if (!had.has(v)) { had.add(v); W.hit(v, q.s, dx, dz); } }); }); }
  },
  pull(G, W, x, z) { const { q } = W; sign(G, q, x, z, q.r * .6, 14); G.circle(W.c, x, z, q.r, (v) => { G.shove(v, x - v.x, z - v.z, 5); G.after(.22, () => W.hit(v, q.s, 0, 0)); }); },
  mine(G, W, x, z, u) {
    const { q } = W; if (u.turnMine > G.t) return; u.turnMine = G.t + q.t; let gone = false; const go = () => { if (gone) return; gone = true; sign(G, q, x, z, q.r, 16); G.circle(W.c, x, z, q.r, (v) => W.hit(v, q.s, v.x - x, v.z - z)); };
    let k = 0; G.during(q.t, (dt) => { if (gone) return; if (u.dead || u.hp <= 0) return go(); x = u.x; z = u.z; if ((k += dt) > .3) { k = 0; G.fx.p.one({ x, y: 1.3, z, vy: .5, s: .15, s1: .05, c: mul(EL[q.el].c, .9), a: .9, life: .5, t: T[q.p], spin: 2 }); } }, go);
  },
  sip(G, W, x, z, u) { const { q, c } = W, h = c, e = EL[q.el]; W.hit(u, q.s, 0, 0); for (let i = 0; i < 4; i++) G.fx.b.add({ type: q.p === 'skull' ? B.chain : q.p === 'bat' ? B.blood : B.thread, a: [x, .8 + i * .12, z], b: [h.x, 1, h.z], w: q.p === 'skull' ? .11 : .05, c: mul(e.c, .8), k: .7, life: .18 + i * .05 }); sign(G, q, h.x, h.z, .8, 6, .8); G.mend(h, h.hpMax * q.heal / 100, true, 'power'); },
  self(G, W, x, z, u) { const { q, c } = W; W.hit(u, q.s, 0, 0); if (!c.blessings?.turned || c.blessings.turned.t < q.t * .6) sign(G, q, c.x, c.z, 1.2, 16, .3, { life: 1.1 }); c.bless('turned', q.what, q.amt, q.t); },
};
/** c: the hero; u: whoever was hit first; H: the blow; dx, dz: which way it went. */
export function turned(G, c, u, H, dx, dz) {
  const q = H.k.mod?.turn; if (!q || !WAYS[q.way]) return; const m = q.m ? { [q.m]: true } : {}, d = Math.hypot(dx, dz) > .1 ? [dx, dz] : [Math.sin(c.yaw), Math.cos(c.yaw)];
  const W = { q, c, hit: (v, s, x, z, dot) => { if (v.dead || !(v.hp > 0)) return; G.hurt(v, { c, k: H.k, el: q.el, d: [H.d[0] * s, H.d[1] * s], crit: dot ? 0 : H.crit, critD: H.critD, m, knock: q.m === 'knock' ? 3 : 0, proc: true, dot: !!dot }, x, z); } };
  WAYS[q.way](G, W, u.x, u.z, u, d[0], d[1]); G.sound(q.el === 'phys' ? 'hit' : EL[q.el].snd + '_hit', u.x, u.z, .22);
}
export const WAY_NAMES = Object.keys(WAYS);
