// Only here: the procession. A drum, then two hundred candles down the tunnel, from wall to wall, in step. Where a candle burns in the wall it goes by; everything else is trodden flat, whoever it is.
import * as THREE from 'three'; import { rule } from '../quick.js'; import { M } from '../../render/fx.js';
const CALM = '#d6e08a', hyp = Math.hypot, TAU = Math.PI * 2, TALLOW = [2.1, 1.05, .32];
/** Two of them side by side, as they are seen from above in the dark: a surplice, two ears, a nose, a tail. */
const put = (g, x, y, z, rx = 0, rz = 0, s = 1) => { const q = (g.index ? g.toNonIndexed() : g).applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, rz)), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s))); q.computeVertexNormals(); return q; };
const join = (L) => { const g = new THREE.BufferGeometry(); for (const a of ['position', 'normal']) { const n = L.reduce((s, q) => s + q.attributes[a].array.length, 0), F = new Float32Array(n); let o = 0; for (const q of L) { F.set(q.attributes[a].array, o); o += q.attributes[a].array.length; } g.setAttribute(a, new THREE.BufferAttribute(F, 3)); } return g; };
const rat = (x, z, k) => [put(new THREE.CylinderGeometry(.13, .33, 1.0, 7, 1, true), x, .56 * k, z, .10, 0, k), put(new THREE.IcosahedronGeometry(.17, 0), x, 1.16 * k, z + .10 * k, .3, 0, [k, k * .95, k * 1.2]), put(new THREE.ConeGeometry(.095, .34, 5, 1, true), x, 1.11 * k, z + .36 * k, 1.75, 0, k), ...[-1, 1].map((s) => put(new THREE.ConeGeometry(.12, .20, 5, 1, true), x + s * .13 * k, 1.34 * k, z + .03 * k, -.2, s * -.5, [k, k, k * .5])), put(new THREE.CylinderGeometry(.035, .04, .34, 4, 1, true), x + .20 * k, .98 * k, z + .36 * k, 0, 0, k), put(new THREE.ConeGeometry(.05, .7, 4, 1, true), x, .10, z - .55 * k, -1.5, 0, k)];
const SHAPES = (F) => { if (F.models.gully_two) return; F.model('gully_two', join([...rat(-.44, 0, 1), ...rat(.44, .06, 1.05)])); F.model('gully_lights', join([-.24, .65].map((x, i) => put(new THREE.OctahedronGeometry(.085, 0), x, 1.24 + i * .05, .37, 0, 0, [.75, 2.1, .75])))); };
const procession = (Part, Clock) => class extends Clock {
  get D() { return { tell: 3.6, last: 5.4 }; }
  /** Lit are the men of wax in the wall. Where none is near, somebody has set candles down. */
  shelter() {
    const { G } = this, h = G.hero; if (h.dead || (G.boss && !G.boss.dead && !G.boss.asleep)) return false; const F = G.nav.field(h.x, h.z, null, 26), L = [];
    for (const w of G.A.walls) { if (w.m !== 'v_gully_niche' || hyp(w.x - h.x, w.z - h.z) > 11) continue; const q = G.nav.free(w.x + Math.sin(w.yaw) * 1.7, w.z + Math.cos(w.yaw) * 1.7, 1.4); if (q && F[G.nav.i(q.x, q.z)] < 12) L.push(q); }
    L.sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); if (L.length < 2) L.push(...this.reach(3 - L.length, 7.5, 4.2, 1.8)); if (!L.length) return false; const r = 1.75;
    this.safe = L.slice(0, 3).map((p) => ({ x: p.x, z: p.z, r, all: [this.mark({ type: M.ring, x: p.x, z: p.z, r, c: [1.9, 1.1, .4], a: 1, fin: .4 }), this.mark({ type: M.select, x: p.x, z: p.z, r: r * .86, c: [.8, .42, .12], a: .8, fin: .5 }), this.lamp({ x: p.x, z: p.z, c: [1, .56, .2], p: 40, r: 6.5, halo: .6 }), ...Array.from({ length: 9 }, (_, i) => { const a = i / 9 * TAU, x = p.x + Math.sin(a) * r * .97, z = p.z + Math.cos(a) * r * .97; return G.nav.ok(x, z) ? [this.solid({ body: 'tallow', mat: 'bone', x, z, s: .24 + (i * 7 % 4) * .04, yaw: a, c: [1, .85, .56], d: [.4, .28, .14], how: 'rise' }), this.solid({ body: 'flame', mat: 'plasma', x, z, y: .26, s: .20, c: TALLOW, d: [.8, .2, .04], how: 'pop' })] : []; }).flat()] }));
  }
  /** Which way they come: along the tunnel, which is where one can see furthest. */
  told() { const { G } = this, h = G.hero; let best = -1; for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; let n = 0; for (const s of [1, -1]) for (let d = 1; d < 22 && G.nav.ok(h.x + Math.sin(a) * d * s, h.z + Math.cos(a) * d * s); d += 1) n++; if (n > best) { best = n; this.a = a; } } this.beat = 0; this.n = 0; }
  drum(dt, every, v) { if ((this.beat -= dt) > 0) return; this.beat = every; this.n++; const { G } = this, h = G.hero; this.play('hit', h.x - Math.sin(this.a) * 9, h.z - Math.cos(this.a) * 9, v, this.n % 4 === 1 ? .42 : .55); G.stage.quake(.05 + .10 * v); }
  coming(dt, u) { this.R.light(1 - .46 * u, 1 - .06 * u); this.drum(dt, .60, .35 + .55 * u); }
  start() {
    const { G } = this, h = G.hero; SHAPES(G.fx.f); this.ox = h.x; this.oz = h.z; this.hit = new Map(); this.row = []; const low = G.stage.Q?.name === 'low', R = low ? 8 : 11, W = 8;
    for (let r = 0; r < R; r++) for (let i = 0; i < W; i++) { const o = { b: -r * 1.12, u: (i - (W - 1) / 2) * 1.80, p: (r + i) % 2 }; o.k = this.solid({ shape: 'gully_two', mat: 'bone', x: h.x, y: -9, z: h.z, s: 1.0 + (i * 5 + r * 3) % 4 * .03, yaw: this.a, c: r % 4 === 3 ? [.62, .26, .17] : [.92, .80, .58], d: [.22, .13, .08], in: .05, how: 'fade' }); o.l = this.solid({ shape: 'gully_lights', mat: 'plasma', x: h.x, y: -9, z: h.z, s: 1.05, yaw: this.a, c: [3.2, 1.7, .5], d: [1.4, .4, .06], in: .05, how: 'fade' }); this.row.push(o); }
    this.glow = [0, 5.5].map((b) => ({ b, l: this.lamp({ x: h.x, z: h.z, y: 1.6, c: [1, .55, .2], p: 46, r: 9, halo: .5 }) })); this.w = -13; this.deep = R * 1.12;
  }
  during(dt) {
    const { G } = this, s = Math.sin(this.a), c = Math.cos(this.a), N = G.nav; this.w += dt * 6.4; const w = this.w; this.drum(dt, .30, .9); const step = Math.floor(this.t / .30) % 2, lift = Math.abs(Math.sin(this.t / .30 * Math.PI));
    for (const o of this.row) { const d = w + o.b, x = this.ox + c * o.u + s * d, z = this.oz - s * o.u + c * d, ok = N.ok(x, z) && N.ok(x + c * .7, z - s * .7) && N.ok(x - c * .7, z + s * .7) && !this.safe.some((p) => hyp(p.x - x, p.z - z) < p.r + .75), y = ok ? lift * .07 : -9; for (const k of [o.k, o.l]) { if (!k) continue; k.x = x; k.z = z; k.y = y; k.roll = (step ? 1 : -1) * lift * .07; } }
    for (const g of this.glow) if (g.l) { g.l.x = this.ox + s * (w - g.b); g.l.z = this.oz + c * (w - g.b); }
    this.all((q) => { const d = (q.x - this.ox) * s + (q.z - this.oz) * c, e = (q.x - this.ox) * c - (q.z - this.oz) * s; if (d > w + .4 || d < w - this.deep || Math.abs(e) > 7.4 || (q.kind || '') === 'v_gully_rat' || this.safe.some((p) => hyp(p.x - q.x, p.z - q.z) < p.r + .15)) return; const last = this.hit.get(q) ?? -9; if (this.t - last < .75) return; this.hit.set(q, this.t); this.bite(q, last < 0 ? 1.25 : .35, s, c, { knock: last < 0 ? 7 : 2 }); });
    if (Math.random() < dt * 5) this.play('run', this.ox + s * w, this.oz + c * w, .6);
  }
  stop() { for (const o of this.row || []) { this.drop(o.k); this.drop(o.l); } for (const g of this.glow || []) this.drop(g.l); this.row = []; this.glow = []; this.R.light(1, 1); }
  clear() { this.stop(); super.clear(); }
};
/** Every rat that has been killed on the way is missing in the last room: the fewer there are, the shorter it is. */
const count = (R) => { const { G } = R; for (const f of G.foes) if (f.dead && f.kind === 'v_gully_rat' && !f.counted) { f.counted = true; R.dead = (R.dead || 0) + 1; } const b = G.boss; if (!b || b.dead || b.asleep || R.shorn) return; R.shorn = true; const k = Math.min(.22, (R.dead || 0) * .012); if (k < .03) return; b.hpMax *= 1 - k; b.hp = Math.min(b.hp, b.hpMax); G.after(2.6, () => G.banner(`${R.dead} of them are missing in it`, CALM, 1.5)); };
export const March = rule({ march: { kind: 'procession', of: 'wax', every: 36, first: .42, foes: 1.6, says: ['A drum. Into the light', 'They are here', ''] } }, { own: { procession }, more: count, says: ['It has come apart. Two of them cross', 'The drum is broken. The doctor has seen you'] });
