// The body of somebody too big to walk about: he stands (or sits, or lies) where he is, and what moves is all of him above it. Breath and weight come from `live`, what he does from clips, and three things
// from outside, every frame, because they must be exactly where the floor has said they will be:
//   goal.L, goal.R      a hand goes there: { x, y, z (in the world), w (0 to 1: how much he wants it), k (how fast), palm: 'down' | 'up' | 'in', bend: [x, y, z] (where the elbow goes) }; an arm that is too short grows
//   strings.NAME        a row of bones laid along points of the world: { P: [[x, y, z], ...], w }: sleeves, tails, antennae
//   free.NAME           a function(b, i) that puts one bone where it belongs: a house that stands level on a head that does not
// The channels gripL and gripR close his hands: 0 as they were made, 1 a fist, below nought spread flat.
// A land's beasts entry: { kind: Huge, clips, live(b, dt, st, live), late(b, dt), more: { channel: kind }, chains, later: [bones reckoned last] }.
import { Beast, mix4 } from '../../anim/beast.js';
import { MAKE } from '../../anim/beasts.js';
import { qRot, qEuler, clamp, lerp } from '../../core/math.js';
import { Lair, T, M, TAU, rnd } from './play.js';
import * as THREE from 'three';
export const K = MAKE.K, struck = MAKE.struck, S = Math.sin, C = Math.cos;
const V = new Float64Array(16), Q = new Float64Array(16), len = (x, y, z) => Math.hypot(x, y, z) || 1e-6;
export class Huge extends Beast {
  constructor(inst, def, model) {
    super(inst, def, model, { limp: 1, gripL: 1, gripR: 1, ...(def.more || {}) }); this.low = this.ch.map(() => false); const n = this.names.length, done = new Set(), all = []; while (all.length < n) for (let i = 0; i < n; i++) if (!done.has(i) && (this.par[i] < 0 || done.has(this.par[i]))) { done.add(i); all.push(i); }
    const roots = new Set((def.later || ['armL', 'armR']).map((b) => this.id[b])), late = (i) => { for (; i >= 0; i = this.par[i]) if (roots.has(i)) return true; return false; }; this.order = [...all.filter((i) => !late(i)), ...all.filter(late)];
    this.goal = { L: null, R: null }; this.went = { L: 0, R: 0 }; this.strings = {}; this.free = {}; this.wk = 1; this.air = Math.random() * 6; this.arm = {}; this.skip = new Set(); this.SC = {}; this.fin = new Map();
    for (const q of 'LR') { const [a, k, f] = ['arm', 'fore', 'hand'].map((b) => this.id[b + q]); if (f === undefined) continue; const d = (i, j) => len(this.rw[i * 3] - this.rw[j * 3], this.rw[i * 3 + 1] - this.rw[j * 3 + 1], this.rw[i * 3 + 2] - this.rw[j * 3 + 2]); this.arm[q] = { a, k, f, l1: d(a, k), l2: d(k, f), s: q === 'L' ? 1 : -1 }; for (const i of [a, k, f]) this.skip.add(i);
      const h = this.id['fing' + q]; if (h !== undefined) { const p = (i, j, c) => this.rw[i * 3 + c] - this.rw[j * 3 + c], L = d(h, f), D = [0, 1, 2].map((c) => p(h, f, c) / L), F = [-D[0] * D[2], -D[1] * D[2], 1 - D[2] * D[2]], l = len(...F), ax = F.map((x) => x / l * (q === 'L' ? -1 : 1)); for (const [b, w] of [['fing', 50], ['fin2', 74], ['thum', 26]]) this.fin.set(this.id[b + q], [ax, w * Math.PI / 360, 'grip' + q]); } }
    this.def.born?.(this);
  }
  v(c, k = 0) { return this.cur[this.ci[c] * 3 + k]; }
  /** A point of the world, as he sees it. */
  here(x, y, z) { const s = this.st, c = C(s.yaw), n = S(s.yaw), a = x - s.x, b = z - s.z, k = s.scale; return [(a * c - b * n) / k, (y - s.y) / k, (a * n + b * c) / k]; }
  /** Where a bone is, in the world. off: from the bone, as it is turned. */
  there(name, off) { const i = this.id[name] * 3, s = this.st, c = C(s.yaw), n = S(s.yaw), k = s.scale; let x = this.wp[i], y = this.wp[i + 1], z = this.wp[i + 2]; if (off) { qRot(V, 0, this.wq, this.id[name] * 4, off[0], off[1], off[2]); x += V[0]; y += V[1]; z += V[2]; } return [s.x + (x * c + z * n) * k, s.y + y * k, s.z + (z * c - x * n) * k]; }
  /** Puts a bone at a point (his own metres). */
  pin(i, x, y, z) { const { wp, wq, rp, tp, sc } = this, p = this.par[i], a = i * 3; if (p < 0) { tp[a] = x - rp[a]; tp[a + 1] = y - rp[a + 1]; tp[a + 2] = z - rp[a + 2]; } else { V[4] = -wq[p * 4]; V[5] = -wq[p * 4 + 1]; V[6] = -wq[p * 4 + 2]; V[7] = wq[p * 4 + 3]; qRot(V, 0, V, 4, x - wp[p * 3], y - wp[p * 3 + 1], z - wp[p * 3 + 2]); for (let c = 0; c < 3; c++) tp[a + c] = V[c] / sc[p] - rp[a + c]; } wp[a] = x; wp[a + 1] = y; wp[a + 2] = z; }
  /** Bones in a row, along points (his own metres): one more point than bones. As long as they have to be. in_: where their front looks. */
  lay(B, P, w = 1, in_ = null) { for (let j = 0; j < B.length; j++) { const i = B[j], a = i * 3; this.eul(i); this.fk(i); const q = i * 4; for (let c = 0; c < 4; c++) Q[c] = this.wq[q + c]; qRot(V, 8, this.wq, q, 0, 0, 1); const u = in_ || [V[8], V[9], V[10]], x = lerp(this.wp[a], P[j][0], w), y = lerp(this.wp[a + 1], P[j][1], w), z = lerp(this.wp[a + 2], P[j][2], w); this.pin(i, x, y, z); const n = P[j + 1]; this.aim(i, n[0] - P[j][0], n[1] - P[j][1], n[2] - P[j][2], u[0], u[1], u[2]); if (w < 1) { for (let c = 0; c < 4; c++) { Q[4 + c] = this.wq[q + c]; this.wq[q + c] = Q[c]; } mix4(this.wq, q, Q, 4, w); this.local(i); } } }
  /** An arm, and where its hand has to be. */
  hand(q, dt) {
    const A = this.arm[q], g = this.goal[q], { a, k, f, s } = A, wp = this.wp; for (const i of [a, k, f]) { this.eul(i); this.fk(i); } this.went[q] += ((g ? g.w ?? 1 : 0) - this.went[q]) * (1 - Math.exp(-(g?.k ?? 7) * dt)); const u = this.went[q]; if (g) this.last = { ...(this.last || {}), [q]: g }; const G = g || this.last?.[q]; if (u < .002 || !G) return;
    const [gx, gy, gz] = this.here(G.x, G.y, G.z), W = f * 3, X = lerp(wp[W], gx, u), Y = lerp(wp[W + 1], gy, u), Z = lerp(wp[W + 2], gz, u), i = a * 3; let sx = wp[i], sy = wp[i + 1], sz = wp[i + 2]; { const far = len(X - sx, Y - sy, Z - sz), own = (A.l1 + A.l2) * .97, on = Math.min((far - own) * .4, own * .22); if (on > 0) { sx += (X - sx) / far * on; sy += (Y - sy) / far * on; sz += (Z - sz) / far * on; } } /* out of reach: first the shoulder goes with it, only then the arm grows, and what grows gets no thinner */ const dx = X - sx, dy = Y - sy, dz = Z - sz, D = len(dx, dy, dz), r = Math.max(1, D / ((A.l1 + A.l2) * .97)), l1 = A.l1 * r, l2 = A.l2 * r, t = clamp((l1 * l1 - l2 * l2 + D * D) / (2 * D), 0, D), h = Math.sqrt(Math.max(0, l1 * l1 - t * t)), b = G.bend || [s * .75, .8, -.35], e = (b[0] * dx + b[1] * dy + b[2] * dz) / (D * D), bx = b[0] - dx * e, by = b[1] - dy * e, bz = b[2] - dz * e, bl = len(bx, by, bz), E = [sx + dx / D * t + bx / bl * h, sy + dy / D * t + by / bl * h, sz + dz / D * t + bz / bl * h];
    const fat = 1 + Math.min(.32, (r - 1) * .5) * u; this.sc[a] *= fat; this.lay([a, k], [[sx, sy, sz], E, [X, Y, Z]], u); this.eul(f); this.fk(f); for (let c = 0; c < 4; c++) Q[8 + c] = this.wq[f * 4 + c]; this.pin(f, X, Y, Z);
    if (G.palm) { let ax = X - sx, az = Z - sz; if (G.dir) { const [p, , o] = [G.dir[0], 0, G.dir[1]], cy = C(this.st.yaw), n = S(this.st.yaw); ax = p * cy - o * n; az = p * n + o * cy; } const l = len(ax, 0, az); ax /= l; az /= l; const dn = G.palm === 'down' ? -.10 : G.palm === 'up' ? .15 : -.05, up = G.palm === 'down' ? 1 : G.palm === 'up' ? -1 : 0; if (up) this.aim(f, ax, dn, az, -az * s * up, 0, ax * s * up); else this.aim(f, ax, dn, az, 0, 1, 0); for (let c = 0; c < 4; c++) { Q[12 + c] = this.wq[f * 4 + c]; this.wq[f * 4 + c] = Q[8 + c]; } mix4(this.wq, f * 4, Q, 12, u); this.local(f); }
  }
  update(dt, st) {
    this.sense(dt, st); const dead = !!st.still; this.tp.fill(0); this.sc.fill(1); this.wk += ((dead ? .0 : 1) - this.wk) * (1 - Math.exp(-2.5 * dt)); this.air += dt * (this.def.breath || 1.2); this.def.live?.(this, dt, st, this.wk); this.act(dt, 0); this.limp = clamp(this.v('limp')); this.def.late?.(this, dt, st); for (let c = 0; c < 3; c++) this.tp[c] += this.v('root', c); for (const b in this.SC) this.sc[this.id[b]] = this.SC[b];
    const strung = new Map(); for (const n in this.strings) { const s = this.strings[n]; if (s && s.w > .002) strung.set(s.B[0], s); } const held = new Set([...strung.values()].flatMap((s) => s.B)); let arms = '';
    for (const i of this.order) {
      if (this.skip.has(i)) { const q = this.names[i].at(-1); if (!arms.includes(q)) { arms += q; this.hand(q, dt); } continue; }
      if (held.has(i)) { const s = strung.get(i); if (s) this.lay(s.B, s.P.map((p) => this.here(...p)), Math.min(1, s.w), s.in_); continue; }
      const f = this.free[this.names[i]]; this.eul(i); this.place(i); const g = this.fin.get(i); if (g) { const a = this.v(g[2]) * g[1], n = S(a); this.lq[i * 4] = g[0][0] * n; this.lq[i * 4 + 1] = g[0][1] * n; this.lq[i * 4 + 2] = g[0][2] * n; this.lq[i * 4 + 3] = C(a); } if (f) { this.turn(i); f(this, i); continue; } const j = this.sprOf[i]; if (j >= 0) this.dangle(this.spr[j], dt); this.turn(i);
    } this.show(st);
  }
  /** For free: level with the world, tipped by so many degrees. */
  level(i, x = 0, y = 0, z = 0) { qEuler(this.wq, i * 4, x, y, z); this.local(i); }
}
/** What a land gives the engine for one of these. */
export const huge = (name, o) => ({ beasts: { [name]: { kind: Huge, H: 2.4, speed: 0, idles: [], gaits: [], attacks: ['atk'], ...o } }, who: {}, die: {}, is: {}, falls: {}, own: {} });
/** Both sides of something in one word. */
export const both = (n, x, y = 0, z = 0) => ({ [n + 'L']: [x, y, z], [n + 'R']: [x, -y, -z] });
/** What every one of them falls with, if his lair does not say otherwise. */
export const falls = (bow = { chest: [28, 0, 6], spine: [18, 0, 4], head: [30, 10, 12], jaw: 18 }) => { const c = K([[0, {}], [.18, { chest: [-14, 0, -4], head: [-20, 0, 0], jaw: 24 }, 'o'], [1.1, { ...bow, limp: 1 }, 'i'], [1.3, { ...bow, limp: .9 }, 'o'], [1.6, { ...bow, limp: 1 }]], { hold: true }); return { die: c, dieB: c, dieF: c, dieS: c }; };

// ------------------------------------------------------------------------------------------------ the lair of somebody who stays where he is
/** What a lair of such a one has beside play.js: want.L and want.R (where his hands are sent; `goes`, `slam`), rests(q, rig) (where a hand is that has nothing to do), water, strips, thump. */
export class Seated extends Lair {
  begin() { this.want = { L: null, R: null }; }
  halt() { this.want = { L: null, R: null }; }
  /** What he says stands before him, not up where his head is: that is out of the picture. static LIP: [metres up, metres before him]. */
  say(text, p) { const f = this.f; if (p || !f || !text) return super.say(text, p || f); const [y, d] = this.C.LIP || [2.6, 4], l = (this.lip ||= { F: f.F, name: f.name, body: { height: y }, scale: 1 }); l.body.height = y; l.x = f.x + S(f.yaw) * d; l.z = f.z + C(f.yaw) * d; this.spoken.push([+(this.G.t - this.t0).toFixed(1), text]); this.G.hud?.above?.(l, text); if (this.mode !== 'end') this.G.voice(f, 'attack'); }
  /** Nobody comes nearer than this to a place: water one does not go into, though one may shoot across it. */
  keepOff(x, z, r) { const G = this.G; for (const u of [G.hero, ...G.allies]) { const a = u.x - x, b = u.z - z, d = Math.hypot(a, b); if (d < r && d > .01) { u.x = x + a / d * r; u.z = z + b / d * r; } } }
  /** His skeleton, asleep or awake. */
  get rig() { const b = this.f && this.mode !== 'way' ? this.f.body : this.sleeper; return b?.rig || null; }
  /** static TILT: how steeply one looks down (the game's own .90): lower, and whoever is as tall as a house is seen from below his roof. */
  idle(dt) { const w = this.mode === 'way' ? .90 : this.C.TILT || .90; this.pitch = (this.pitch ?? .90) + (w - (this.pitch ?? .90)) * (1 - Math.exp(-1.7 * dt)); const fl = this.mode === 'turn' || this.mode === 'end' ? this.f?.body.u?.uFlash?.value : null; if (fl) { fl.w *= Math.exp(-9 * dt); this.f.body.u.uIce.value *= Math.exp(-4 * dt); } /* the last blow's light would stay on him: nobody else puts it out while the place changes */ this.skin9(); const R = this.rig; if (!R?.goal) return; for (const q of 'LR') R.goal[q] = this.want[q] || this.rests?.(q, R, dt) || null; this.live?.(dt, R); }
  /** What a fight leaves on somebody as big as a house. static VAST: [how fine the stains are (1: about a metre), up to where they are whole, above where there are none], in the metres of his model: a face and a roof stay what they are; static STAIN: how much of him at most. A blow lights him up along his edge, frost is a breath on him. */
  skin9() { const u = this.f?.body?.u, C = this.C; if (!u?.uVast) return; const V = C.VAST || [1, 3, 6]; u.uVast.value.set(V[0], V[1], V[2]); u.uBlood.value = Math.min(u.uBlood.value, C.STAIN ?? .38); u.uFlash.value.w = Math.min(u.uFlash.value.w, .16); u.uIce.value = Math.min(u.uIce.value, .15); if (this.mode === 'end' || this.mode === 'turn') u.uIce.value = u.uFlash.value.w = 0; }
  /** A hand goes to a place, in so many seconds. how: 'i' faster and faster, 'o' slower and slower; arch: metres higher in the middle. */
  *goes(q, to, sec, o = {}) { const p = this.rig.there('hand' + q), g = this.want[q] = { x: p[0], y: p[1], z: p[2], w: 1, k: 18, palm: 'down', ...this.want[q], ...o }, a = [g.x, g.y, g.z]; let t = 0; yield (dt) => { t += dt; const u = Math.min(1, t / sec), e = o.how === 'i' ? u * u : o.how === 'o' ? 1 - (1 - u) ** 2 : u * u * (3 - 2 * u); g.x = a[0] + (to.x - a[0]) * e; g.y = a[1] + (to.y - a[1]) * e + (o.arch || 0) * 4 * u * (1 - u); g.z = a[2] + (to.z - a[2]) * e; return u >= 1; }; }
  /** A flat hand comes down there in t seconds, and the floor says so all the while. */
  *slam(q, x, z, r, t, k = 1, o = {}) { this.round(x, z, r, t); yield* this.goes(q, { x, y: o.high || 4.6, z }, t - .18, { how: 'o', palm: 'down' }); yield* this.goes(q, { x, y: o.low ?? .3, z }, .18, { how: 'i' }); this.thump(x, z, r, k); this.hit(x, z, r, k, { knock: 8, ...o }); }
  thump(x, z, r, k = 1) { const { G, C } = this, c = C.DUST || [.20, .15, .10]; G.sound('slam', x, z, .8 * Math.min(1.2, k), .8); G.stage.quake(.3 * k, x, z); this.dust(x, z, r, 20, c, 1.4); G.fx.m.add({ type: M.ring, x, z, r: r * 1.25, c: c.map((v) => v * 1.5), a: .6, life: .5, fin: .02 }); G.fx.m.add({ type: M.crack, x, z, r: r * .8, c: [.05, .04, .03], a: .8, life: 5, fout: .3, add: 0 }); }
  /** Where it is safe: pale, and a rim of light. */
  shade(x, z, r, life, c = [.6, 1.5, 1.7]) { const G = this.G; G.fx.m.add({ type: M.blob, x, z, r: r * 1.2, y: .08, c: c.map((v) => v * .16), a: 1, add: .8, life, fin: .1, fout: .15 }); return G.fx.m.add({ type: M.select, x, z, r: r * 1.15, y: .085, c, a: .95, life, fin: .1, fout: .15 }); }
  /** Standing water, flat, that can rise and sink: { m, y }. hole: metres in the middle where there is none; c: its colour. */
  water(x, z, r, o = {}) {
    const g = new THREE.RingGeometry(o.hole || .01, r, 48, o.hole ? 3 : 6).rotateX(-Math.PI / 2), u = { value: 0 }, m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: new THREE.Color(...(o.c || [.018, .016, .012])), roughness: o.rough ?? .30, metalness: 0, specularIntensity: o.shine ?? .30, transparent: true, opacity: o.a ?? .93 })); m.material.onBeforeCompile = (s) => { s.uniforms.uT = u; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform float uT;').replace('#include <normal_fragment_maps>', 'vec2 q = vW.xz; float w = uT; vec2 d = vec2(cos(q.x * 1.7 + w * 1.1 + sin(q.y * .9 + w * .5)) + .6 * cos(q.x * 3.9 - q.y * 2.3 + w * 1.9), cos(q.y * 1.5 - w * .9 + sin(q.x * 1.1 - w * .4)) + .6 * cos(q.y * 4.3 + q.x * 1.9 - w * 1.6)) * .11; normal = normalize(normal + (viewMatrix * vec4(d.x, 0., d.y, 0.)).xyz);'); };
    m.position.set(x, o.y ?? .09, z); m.receiveShadow = false; m.renderOrder = 1; this.G.stage.S.add(m); const w = { kind: 'water', m, stays: 1, get y() { return m.position.y; }, set y(v) { m.position.y = v; }, tick: (dt) => { u.value += dt; }, end: () => { m.removeFromParent(); g.dispose(); m.material.dispose(); } }; this.mine.add(w); return w;
  }
}
export { T, M, TAU, rnd };
