// A body on the stage: model, rig, clothes, what it holds, and everything that can happen to flesh. Bodies are pooled: a dead husk becomes the next one.
import { LIFT } from '../render/lift.js';
import * as THREE from 'three';
import { loadGLB, instance, releaseLand, forget } from '../core/glb.js';
import { HELD, modelMaterial, surface, WORLD } from '../render/surface.js';
import { Outfit, subset } from '../core/outfit.js';
import { Rig } from '../anim/rig.js';
import { CREATURES } from '../anim/creatures.js';
import { BEASTS, rigOf } from '../anim/beasts.js';
import { SERVANTS } from '../anim/servants.js';
import { HEROES, FOLK } from '../anim/heroes.js';
import { arm } from '../anim/arms.js';
import { jointed, sway } from '../anim/sway.js';
import { hang } from '../anim/cloth.js';
import { need, setsOf } from '../anim/motion.js';
import { setsFor } from '../skills/gestures.js';
import { KIT_HANDS, STOUT_OF } from '../data/hands.js';

/** Blood on a hero (body.stain): the most of it, what is left when it has dried, and how quickly that goes (seconds). */
export const STAIN = { most: .42, old: .16, dry: 11 };
export const REG = { torso: 1, head: 2, armL: 4, armR: 8, legL: 16, legR: 32, gear: 64, extra: 128, all: 255 };
/** The body as a falling thing feels it: from bone to bone, half as thick as that (metres, for a man of 1.8). */
const FLESH = [['hips', 'chest', .19], ['chest', 'head', .17], ['thighL', 'shinL', .11], ['shinL', 'footL', .09], ['thighR', 'shinR', .11], ['shinR', 'footR', .09], ['armL', 'foreL', .08], ['foreL', 'handL', .08], ['armR', 'foreR', .08], ['foreR', 'handR', .08], ['footL', 'toe', .07], ['footR', 'toe', .07]];          // toe: the point of the boot, a hand and a half before the ankle
const V = THREE.Vector3, UPY = new V(0, 1, 0), v3 = new V(), v4 = new V(), v1 = new V(), v2 = new V(), m4 = new THREE.Matrix4(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler();
export const ASSETS = { base: '', tex: 1024, lod: 0 };
/** Thin things are drawn thicker than they are (data/hands.js). */
function stout(m, g) { const q = STOUT_OF[g.name]; if (!q) return; const b = g.geo.boundingBox, wide = b.max.x - b.min.x > b.max.z - b.min.z; m.scale.x *= q[wide ? 0 : 1]; m.scale.z *= q[wide ? 1 : 0]; m.scale.y *= q[2]; }
export const load = (n) => loadGLB(`${ASSETS.base}assets/models/${n}.glb`, { maxTex: ASSETS.tex, aniso: 2, soft: !!ASSETS.soft }).then((g) => { g.name ||= n; return g; });

/** What a summoned body lives by: animals have rigs of their own kind, servants the ordinary one with more laid over it. */
export const petOf = (name) => BEASTS[name] || SERVANTS[name];

/** Out of the picture and its shadow too: such a body is not drawn, its bones are not put in place, and it moves in half as many steps. `visible` stays the game's own word. */
function mayLeave(root) { let own = true; root.away = false; Object.defineProperty(root, 'visible', { get() { return own && !root.away; }, set(v) { own = v; } }); const up = root.updateMatrixWorld; root.updateMatrixWorld = function (f) { if (!root.away) up.call(this, f); }; }

/** The triangles of some regions of a model at some level of detail; shares the vertices. */
export function cutGeo(model, mask, lod = 0) {
  const c = model.geos ||= {}, key = mask + ':' + lod; if (c[key]) return c[key]; const G = model.geo, X = model.extras, [a, n] = X.lods ? X.lods[Math.min(lod, 2)] : (lod && X.wholeLow) || X.whole || [0, G.index.count], g = new THREE.BufferGeometry(); for (const k in G.attributes) g.setAttribute(k, G.attributes[k]); g.boundingBox = G.boundingBox; g.boundingSphere = G.boundingSphere;
  if (mask === 255) { g.setIndex(G.index); g.setDrawRange(a, n); g.lod = [a, n]; g.low = X.lods ? X.lods[2] : X.wholeLow || [a, n]; return (c[key] = g); }
  const S = sorted(model, lod, a, n), one = Math.log2(mask); if (one === (one | 0)) { g.setIndex(S.index); g.lod = [S.at[one], S.at[one + 1] - S.at[one]]; } else { const I = S.index.array, L = []; let m = 0; for (let i = 0; i < 8; i++) if (mask & (1 << i)) { L.push(I.subarray(S.at[i], S.at[i + 1])); m += L[L.length - 1].length; } const out = new I.constructor(m); m = 0; for (const q of L) { out.set(q, m); m += q.length; } g.setIndex(new THREE.BufferAttribute(out, 1)); g.lod = [0, m]; }
  g.low = g.lod; g.setDrawRange(g.lod[0], g.lod[1]); return (c[key] = g);
}
/** The triangles of one level of detail, put in order of the region they belong to, once: every limb is then a run of the same list. */
function sorted(model, lod, a, n) {
  const c = model.sorts ||= {}; if (c[lod]) return c[lod]; const I = model.geo.index.array, A = model.geo.attributes.region, R = A.array, S = A.itemSize, of = new Uint8Array(n / 3), at = new Array(9).fill(0); for (let i = 0; i < n; i += 3) { const x = R[I[a + i] * S], y = R[I[a + i + 1] * S], z = R[I[a + i + 2] * S], r = y === z ? y : x; of[i / 3] = r; at[r + 1] += 3; }
  for (let i = 1; i < 9; i++) at[i] += at[i - 1]; const to = at.slice(), out = new I.constructor(n); for (let i = 0; i < n; i += 3) { const o = to[of[i / 3]]; to[of[i / 3]] += 3; out[o] = I[a + i]; out[o + 1] = I[a + i + 1]; out[o + 2] = I[a + i + 2]; } return (c[lod] = { index: new THREE.BufferAttribute(out, 1), at });
}
/** Where each region's middle is in the rest pose, how big it is, and the bone that carries it. */
function regions(model) {
  if (model.regs) return model.regs; const G = model.geo, R = G.attributes.region, P = G.attributes.position, J = G.attributes.skinIndex, W = G.attributes.skinWeight, out = Array.from({ length: 8 }, () => ({ n: 0, c: new V(), w: {}, r: 0 })); for (let i = 0; i < P.count; i += 3) { const o = out[R.array[i * R.itemSize]]; if (!o) continue; o.n++; o.c.x += P.getX(i); o.c.y += P.getY(i); o.c.z += P.getZ(i); const j = J.array[i * 4]; o.w[j] = (o.w[j] || 0) + W.getX(i); }
  for (const o of out) if (o.n) { o.c.divideScalar(o.n); let b = 0, m = -1; for (const j in o.w) if (o.w[j] > m) { m = o.w[j]; b = +j; } o.bone = b; } for (let i = 0; i < P.count; i += 7) { const o = out[R.array[i * R.itemSize]]; if (o?.n) o.r = Math.max(o.r, Math.min(.5, v1.fromBufferAttribute(P, i).distanceTo(o.c) * .55)); } return (model.regs = out);
}
const shadowLow = (m) => { m.onBeforeShadow = function (R, o, c, s, g) { if (g.low) g.setDrawRange(g.low[0], g.low[1]); }; m.onAfterShadow = function (R, o, c, s, g) { if (g.lod) g.setDrawRange(g.lod[0], g.lod[1]); }; };

export class Body {
  constructor(name, model, def, { lod = 0, outfit = false } = {}) {
    this.name = name; this.model = model; this.def = def; this.lod = lod; this.mats = []; this.mask = 255; const mat = this.material(model); this.o = instance(model, mat); const M = this.o.mesh; M.castShadow = M.receiveShadow = true; this.root = this.o.root; mayLeave(this.root); this.u = mat.userData.u;
    if (outfit) this.outfit = new Outfit(this.o, model, (m) => this.material(m), lod > 0); if (!outfit) M.geometry = cutGeo(model, 255, lod); shadowLow(M);
    if (model.bones.length > 1) this.rig = def.kind ? rigOf(this.o, def, model) : new Rig(this.o, def, model); this.height = model.height; this.st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1, vx: 0, vz: 0, look: null }; this.w = 0; this.hands = {};
  }
  material(m, held) { const f = this.mats[0]?.userData.u, mat = modelMaterial(m, { ...(held && HELD), both: !!held, wounds: true, wrap: true, uniforms: f, slime: /^slime_lord/.test(m.name || '') && ({ slime_lord_deadmanscoat: 1.794, slime_lord_deepdiver: 1.760 }[m.name] || 1.776) }); this.mats.push(mat); return mat; }
  set(k, v) { const u = this.u[k]; if (u.value?.set && typeof v === 'object') u.value.set(...v); else if (u.value?.setRGB) u.value.setRGB(...v); else u.value = v; }
  tint(c, k = 1) { this.u.uTint.value.setRGB(c[0] * k, c[1] * k, c[2] * k); }
  /** Another skin over the whole of it (src/live/coats.js): colour, how much, how much of a metal, how rough. Nothing: its own again. */
  coat(c) { const u = this.u; if (!c) { u.uCoat.value.w = 0; return; } u.uCoat.value.set(...c.c, c.k ?? .9); u.uCoat2.value.set(...(c.c2 || c.c), c.c2 ? c.k2 ?? 1 : 0); u.uCoatM.value.set(c.metal ?? 0, c.rough ?? .8, 1.5 / this.height); }
  flash(c = [1.6, 1.3, 1.1], a = .7) { this.u.uFlash.value.set(c[0], c[1], c[2], a); }
  // Geometry and textures are shared by the model. Materials and skeletons belong to this body.
  discard(mat) {
    const i = this.mats.indexOf(mat);
    if (i >= 0) { this.mats.splice(i, 1); mat.dispose(); }
  }
  dispose() {
    this.disposed = true;
    this.pickUp(); this.root.removeFromParent();
    for (const m of this.mats) m.dispose();
    for (const m of Object.values(this.hands)) m?.skeleton?.dispose();
    if (this.outfit) for (const m of this.outfit.meshes.values()) m.skeleton.dispose();
    else this.o.mesh.skeleton?.dispose();
  }
  /** Dress a hero: worn = {slot: suit model}. */
  dress(worn) { const O = this.outfit; O.worn = {}; for (const s in worn) if (worn[s]) O.worn[s] = worn[s]; O.apply();
    for (const [m, mat] of O.mats) if (!O.meshes.has(m)) { O.mats.delete(m); this.discard(mat); }
    if (this.rig) { this.rig.dressed = (this.rig.dressed || 0) + 1; this.rig.wears = () => [...O.meshes].filter(([, k]) => k.visible).map(([m, k]) => [m, k.geometry]); }
    O.each((k) => { shadowLow(k); k.castShadow = k.receiveShadow = true; }); }
  /** Put models in hands: {R, L, back, sheath}: {model, scale}. */
  hold(h, kind, what) { this.pickUp(); const easy = this.rig?.easy; if (easy) this.rig.change(false, 'now'); if (this.rig) this.rig.dressed = (this.rig.dressed || 0) + 1; for (const m of Object.values(this.hands)) if (m) { m.removeFromParent(); m.skeleton?.dispose(); this.discard(m.material); } this.hands = {}; for (const k in h) { if (!h[k]) continue; const g = h[k].model, m = g.moves ? jointed(cutGeo(g, 255, this.lod), this.material(g, true), g) : new THREE.Mesh(cutGeo(g, 255, this.lod), this.material(g, true)); m.userData.held = true; shadowLow(m); m.scale.setScalar(h[k].scale || 1); stout(m, g); m.userData.hook = /_rang$/.test(g.name || ''); m.userData.g = g; m.castShadow = m.receiveShadow = true; m.userData.top = g.geo.boundingBox.max.y; m.userData.g = g; this.hands[k] = m; } this.sways = Object.values(this.hands).filter((m) => m.isSkinnedMesh).map((m) => sway(m, m.userData.g)).filter(Boolean); if (this.rig) { this.rig.model = this.model; this.rig.glove = this.outfit?.worn.gloves; } this.arms = arm(this.o, this.rig, this.hands, kind, what); if (this.rig?.clips.drink?.flask) this.brought = this.cup(); if (easy) this.rig.change(true, 'now'); return this; }
  /** What he drinks from is in his hand while he drinks (anim/flask.js). It is fetched once he is there; until then the hand is empty. */
  async cup() { const A = this.arms; if (!this.cupped) { this.cupped = true; try { const g = await load('l_life_flask'); if (this.disposed) return; const m = new THREE.Mesh(cutGeo(g, 255, 2), this.material(g, true)); m.userData.g = g; m.castShadow = m.receiveShadow = true; this.bottle = m; } catch { return; } } if (this.bottle) (this.arms || A).cup(this.bottle); }
  /** Nobody about who wants anything from him: weapon and shield go onto hip and back, and into his hands again when somebody comes (own/<class>.js, peace). now: at once, for somebody nobody has looked at yet. */
  peace(on, now) { const R = this.rig; if (!R?.def.peace) return; this.calm = on; if (now) { R.stop(.01); R.change(on, 'now'); } }
  /** How a thing lies: the points it can touch the floor with, and for each of its two flat sides the plane it rests on. A staff with a heavy head lies on the head and on its foot, not level in the air. */
  lies(m) {
    const g = m.userData.g; if (g.lies) return g.lies; const P = g.geo.attributes.position, b = g.geo.boundingBox, d = b.getSize(new V()), thin = d.x < d.z ? 'x' : 'z', pts = [], far = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (i || j || k) { far.push([i / (d.x || 1), j / (d.y || 1), k / (d.z || 1), -1e9]); pts.push(new V()); }
    const N = 24, ext = [new Float32Array(N).fill(-9), new Float32Array(N).fill(-9)]; for (let i = 0; i < P.count; i++) { v1.fromBufferAttribute(P, i); for (let f = 0; f < far.length; f++) { const F = far[f], e = v1.x * F[0] + v1.y * F[1] + v1.z * F[2]; if (e > F[3]) { F[3] = e; pts[f].copy(v1); } } const k = Math.min(N - 1, Math.floor((v1.y - b.min.y) / (d.y || 1) * N)), t = v1[thin]; ext[0][k] = Math.max(ext[0][k], t); ext[1][k] = Math.max(ext[1][k], -t); }
    const down = ext.map((E, w) => { const Q = []; for (let k = 0; k < N; k++) if (E[k] > -8) Q.push([b.min.y + (k + .5) / N * d.y, E[k]]); const H = []; for (const p of Q) { while (H.length > 1 && (H.at(-1)[1] - H.at(-2)[1]) * (p[0] - H.at(-2)[0]) <= (p[1] - H.at(-2)[1]) * (H.at(-1)[0] - H.at(-2)[0])) H.pop(); H.push(p); } const c = (b.min.y + b.max.y) / 2; let i = 0; while (i < H.length - 2 && H[i + 1][0] < c) i++; const n = new V(); if (H.length < 2) n[thin] = 1; else { n[thin] = H[i + 1][0] - H[i][0]; n.y = H[i][1] - H[i + 1][1]; } if (w) n[thin] *= -1; return n.normalize(); });
    return (g.lies = { pts, down });
  }
  /** Dead hands hold nothing: what they held tumbles and comes to lie flat on the floor. */
  letGo() {
    const P = this.root.parent; if (!P || this.loose) return; this.loose = []; this.root.updateMatrixWorld(true); const s = this.st;
    for (const k of ['R', 'L']) { const m = this.hands[k]; if (!m || !m.parent || m.userData.charm /* what hangs on his belt is in no hand: it stays on him */) continue; const home = m.parent, p = m.position.clone(), q = m.quaternion.clone(), z = m.scale.clone(); P.attach(m); const b = m.userData.g.geo.boundingBox, d = b.getSize(new V()), out = v1.set(m.position.x - s.x, 0, m.position.z - s.z).normalize(); this.loose.push({ m, home, p, q, z, b, t: 0, v: new V(out.x * 1.1, .2, out.z * 1.1), out: out.clone(), w: new V(Math.random() - .5, (Math.random() - .5) * .8, Math.random() - .5).multiplyScalar(5), thin: d.x < d.z ? 0 : 2, on: this.lies(m), long: d.y > Math.min(d.x, d.z) * 1.5 }); }
  }
  /** The falling body shoves aside what lies where it comes down: nobody lies on his own sword, and none stands out of his back. The thing goes the way it was dropped and turns until it lies along the body. */
  shove(o, dt, y0) {
    const R = this.rig, m = o.m, k = this.height / 1.8, a = v3.set((o.b.min.x + o.b.max.x) / 2, o.b.min.y, (o.b.min.z + o.b.max.z) / 2).multiply(m.scale).applyQuaternion(m.quaternion).add(m.position), b = v4.set((o.b.min.x + o.b.max.x) / 2, o.b.max.y, (o.b.min.z + o.b.max.z) / 2).multiply(m.scale).applyQuaternion(m.quaternion).add(m.position); if (Math.min(a.y, b.y) - y0 > .5) return false;
    const fat = Math.min(.24, Math.max(.025, (o.thin === 0 ? o.b.max.z - o.b.min.z : o.b.max.x - o.b.min.x) * m.scale.x * (o.long && b.distanceTo(a) > .9 ? .12 : .42))), cx = (a.x + b.x) / 2, cz = (a.z + b.z) / 2; R.at('hips', v1); R.at('chest', v2); let nx = cx - (v1.x + v2.x) / 2, nz = cz - (v1.z + v2.z) / 2, l = Math.hypot(nx, nz); const g = Math.min(1, l / .5); nx = nx / (l || 1) * g + o.out.x * (1.2 - g); nz = nz / (l || 1) * g + o.out.z * (1.2 - g); l = Math.hypot(nx, nz) || 1; o.out.set(nx / l, 0, nz / l); nx = o.out.x; nz = o.out.z; let far = 0;
    for (const [p, q, rad] of FLESH) { if (R.id[p] === undefined || (q === 'toe' ? !R.bootTip : R.id[q] === undefined)) continue; R.at(p, v1); if (q === 'toe') R.bootTip(p, v2); else R.at(q, v2); const r0 = rad * k + fat; for (let i = 0; i <= 4; i++) { const u = i / 4, x = v1.x + (v2.x - v1.x) * u, y = v1.y + (v2.y - v1.y) * u, z = v1.z + (v2.z - v1.z) * u; if (y - y0 > .8 * k) continue; for (let j = 0; j <= 8; j++) { const w = j / 8, dx = a.x + (b.x - a.x) * w - x, dz = a.z + (b.z - a.z) * w - z, on = dx * nx + dz * nz, off = Math.abs(dx * nz - dz * nx); if (off < r0) far = Math.max(far, Math.sqrt(r0 * r0 - off * off) - on); } } }
    if (R.id.head !== undefined) {          // the skull reaches a hand beyond its joint, and the head of an axe is as wide as it is: without both his axe lay under his crown in every third fall
      R.at('head', v1); const h = R.id.head * 4; v2.set(0, .12 * k, 0).applyQuaternion(q1.set(R.wq[h], R.wq[h + 1], R.wq[h + 2], R.wq[h + 3])); const x = v1.x + v2.x, z = v1.z + v2.z, wide = Math.min(.3, (o.thin === 0 ? o.b.max.z - o.b.min.z : o.b.max.x - o.b.min.x) * m.scale.x * .5);
      if (v1.y + v2.y - y0 < .6 * k) for (let j = 0; j <= 8; j++) { const w = j / 8, dx = a.x + (b.x - a.x) * w - x, dz = a.z + (b.z - a.z) * w - z, on = dx * nx + dz * nz, off = Math.abs(dx * nz - dz * nx), r0 = .20 * k + (w > .6 ? wide : Math.min(wide, fat)); if (off < r0) far = Math.max(far, Math.sqrt(r0 * r0 - off * off) - on); }
    }
    for (const e of this.loose) { if (e === o) break; const p = e.m.position; const dx = cx - p.x, dz = cz - p.z, d = Math.hypot(dx, dz); if (d < fat + .16) far = Math.max(far, fat + .16 - d); }
    if (far < .004) return false; const h = Math.min(far, 3.4 * dt); m.position.x += nx * h; m.position.z += nz * h; if (o.long) { let ax = b.x - a.x, az = b.z - a.z; const e = Math.hypot(ax, az); if (e > .1) { const c = (ax * nx + az * nz) / e, s = (ax * -nz + az * nx) / e, t = Math.max(-1, Math.min(1, -c * Math.sign(s || 1) * 1.2)) * Math.min(1, far * 6) * 5 * dt; q1.setFromAxisAngle(UPY, -t); m.position.x -= cx; m.position.z -= cz; m.position.applyQuaternion(q1); m.position.x += cx; m.position.z += cz; m.quaternion.premultiply(q1); } }
    return true;
  }
  tumble(dt) {
    dt = Math.min(dt, .034); if (dt <= 0) return; const y0 = this.st.y || 0;
    for (const o of this.loose) {
      const m = o.m; if (o.t < 3.5 && this.shove(o, dt, y0) && o.still) { o.still = false; o.hit = Math.min(o.hit || 0, .3); } if (o.still) { o.t += dt; continue; } o.t += dt; o.v.y -= 15 * dt; m.position.addScaledVector(o.v, dt); q1.setFromEuler(e1.set(o.w.x * dt, o.w.y * dt, o.w.z * dt)); m.quaternion.premultiply(q1).normalize(); let low = 9; const corner = () => { low = 9; for (const p of o.on.pts) { v2.copy(p).multiply(m.scale).applyQuaternion(m.quaternion); low = Math.min(low, v2.y + m.position.y - y0); } }; corner();
      if (low < .05 || o.hit) { o.hit = (o.hit || 0) + dt; v2.set(o.thin === 0 ? 1 : 0, 0, o.thin === 2 ? 1 : 0).applyQuaternion(m.quaternion); if (!o.long && Math.abs(v2.y) < .3) { /* a round thing rests on whatever side it has */ } else { v2.copy(o.on.down[v2.y < 0 ? 0 : 1]).divide(m.scale).normalize().applyQuaternion(m.quaternion); q2.setFromUnitVectors(v2, v1.set(0, -1, 0)).multiply(m.quaternion); m.quaternion.slerp(q2, 1 - Math.exp(-(9 + o.hit * 60) * dt)); } corner(); if (low < 0) { m.position.y -= o.t < .3 ? Math.max(low, -4.5 * dt) : low; if (o.v.y < 0) o.v.y *= o.hit < .05 ? -.22 : 0; } const f = Math.exp(-10 * dt); o.v.x *= f; o.v.z *= f; o.w.multiplyScalar(Math.exp(-9 * dt)); if (o.hit > .45) { corner(); m.position.y -= low - .004; o.still = true; } }
    }
  }
  pickUp() { if (!this.loose) return; for (const o of this.loose) { o.home.add(o.m); o.m.position.copy(o.p); o.m.quaternion.copy(o.q); o.m.scale.copy(o.z); } this.loose = null; }
  /** Two points of the blade in the world, for its trail. */
  blade(side, a, b) { const m = this.hands[side] || this.hands.R; if (!m) return false; m.updateWorldMatrix(true, false); const t = m.userData.top; a.set(0, t * .45, 0).applyMatrix4(m.matrixWorld); b.set(0, t, 0).applyMatrix4(m.matrixWorld); return true; }
  update(dt) { if (this.root.away) { this.lag = Math.min(.2, (this.lag || 0) + dt); if ((this.odd = !this.odd) || this.loose) { const r = this.rig; if (r) r.events.length = 0; return; } } if (this.lag) { dt += this.root.away ? this.lag - dt : this.lag; this.lag = 0; } const f = this.u.uFlash.value; if (f.w > 0) f.w = Math.max(0, f.w - dt * 7); if (this.dries) this.dry(dt); if (this.rig) { const R = this.rig; if (this.calm !== undefined && !R.fell) { const l = R.playing(); if (this.calm) { if (!R.easy && !R.layers.length) R.play('stow'); } else if (l?.c.stows) { if (R.easy) R.play('fetch'); else R.stop(.16); } else if (R.easy && !l) R.play('fetch'); } R.update(dt, this.st); if (this.arms) { const k = this.rig.falling(); if (this.loose) { if (this.rig.layers.some((l) => l.name.startsWith('die'))) { this.tumble(dt); this.arms.down(dt); } else this.pickUp(); } else if (k > .12 || (this.rig.layers.at(-1)?.t > this.rig.layers.at(-1)?.c.drops)) this.letGo(); if (!this.loose) this.arms.update(dt); if (this.sways?.length) { this.root.updateWorldMatrix(true, false); for (const s of this.sways) s(dt, this.root.matrixWorld.elements[13]); } } } else { const s = this.st; this.root.position.set(s.x, s.y, s.z); this.root.rotation.set(s.pitch || 0, s.yaw, s.roll || 0, 'YXZ'); this.root.scale.setScalar(s.scale); } this.u.uFoot.value.set(this.st.x, this.st.z, this.loose ? 0 : 1); /* what he holds goes up with the ground under him; what he has dropped, with the ground under itself */ }
  at(bone, out = new V()) { return this.rig ? this.rig.at(bone, out) : out.set(this.st.x, this.st.y + this.height * .5 * this.st.scale, this.st.z); }
  /** Tear a hole: which bone, from which side (world direction the blow came along), how wide. */
  wound(bone, dx, dz, r, blood = 1) { const R = this.rig, i = R?.id[bone]; if (i === undefined) return; const c = Math.cos(this.st.yaw), s = Math.sin(this.st.yaw), lx = -(dx * c - dz * s), lz = -(dx * s + dz * c), n = this.w++ % 4, w = this.u.uWound.value[n], k = this.height * .055, l = Math.hypot(lx, lz) || 1; this.u.uBled.value[n].set(WORLD.uTime.value, lx / l, lz / l, blood); this.cut = { bone, t: WORLD.uTime.value, blood, r }; w.set(R.rw[i * 3] + lx * k + (Math.random() - .5) * .1, R.rw[i * 3 + 1] + (Math.random() - .2) * .16, R.rw[i * 3 + 2] + lz * k, r); }
  /** Blood on a hero. Every blow adds some, never more than STAIN.most: what they wear must still be seen. Then it dries and flakes off, down to STAIN.old within half a minute, and the cuts close. */
  stain(k) { this.u.uBlood.value = Math.min(STAIN.most, this.u.uBlood.value + k); this.dries = true; }
  dry(dt) { const b = this.u.uBlood, e = Math.exp(-dt / STAIN.dry); if (b.value > STAIN.old) b.value = STAIN.old + (b.value - STAIN.old) * e; for (const w of this.u.uWound.value) if (w.w > 0 && (w.w *= e) < .012) w.w = 0; }
  /** Clean: in the bag, in the hall, in a town. Gives back what was on them, for soil(). */
  wash() { const u = this.u, was = { b: u.uBlood.value, w: u.uWound.value.map((w) => w.w) }; u.uBlood.value = 0; for (const w of u.uWound.value) w.w = 0; this.cut = null; return was; }
  soil(was) { this.u.uBlood.value = was.b; was.w.forEach((r, i) => (this.u.uWound.value[i].w = r)); }
  /** Make everything whole again. */
  heal() { this.pickUp(); this.dries = false; const u = this.u; for (const w of u.uWound.value) w.set(0, 0, 0, 0); this.cut = null; u.uBlood.value = u.uIce.value = u.uGone.value = 0; u.uFlash.value.w = 0; u.uTint.value.setRGB(0, 0, 0); u.uEdge.value.setRGB(1, .25, .04); u.uRimK.value = 1; u.uCoat.value.w = 0; this.mask = 255; const M = this.o.mesh; if (this.outfit) this.outfit.apply(); /* under a whole suit his own body stays hidden */ else { M.visible = true; M.geometry = cutGeo(this.model, 255, this.lod); M.material = this.mats[0]; } if (this.rig) { this.rig.layers.length = 0; this.rig.k.fill(0); this.rig.sc.fill(1); this.rig.spr.forEach((s) => (s.on = false)); this.rig.moveW = this.rig.run = 0; this.rig.st.yaw0 = undefined; } this.fled = false; if (this.rig?.easy) this.rig.change(false, 'now'); this.calm = undefined; }
  get flesh() { if (!this._f) { const m = this._f = modelMaterial(this.model, { wounds: true, flesh: true, up: 'vW.xz', uniforms: this.u }); this.mats.push(m); } return this._f; }
  /** Region i as a piece of its own. A body keeps its pieces: eight new things for every death were a frame that stood still, and the card's side of them was never given back. One that still flies about is left alone. */
  piece(i) {
    const g = cutGeo(this.model, 1 << i, Math.min(2, this.lod + 1)); if (g.lod[1] < 12) return null; const L = this.bits ||= []; let m = L[i]; if (m?.onstage) { m.onstage = false; m.removeFromParent(); } if (!m || m.parent || m.geometry !== g) { m = L[i] = new THREE.SkinnedMesh(g, this.flesh); m.bindMode = 'detached'; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; }
    m.material = this.flesh; m.matrix.identity(); m.matrixWorldNeedsUpdate = true; m.bind(this.o.mesh.skeleton, new THREE.Matrix4()); return m;
  }
  /** Take regions off; returns loose pieces for Gibs, still where they were. */
  sever(mask) {
    const out = [], regs = regions(this.model); mask &= this.mask; this.root.updateMatrixWorld(true); const sk = this.o.mesh.skeleton;
    for (let i = 0; i < 8; i++) { if (!(mask & (1 << i)) || !regs[i].n) continue; const m = this.piece(i); if (!m) continue; const c = regs[i].c.clone().applyMatrix4(sk.boneInverses[regs[i].bone]).applyMatrix4(sk.bones[regs[i].bone].matrixWorld); out.push({ mesh: m, c, r: Math.max(.08, regs[i].r * .5) * this.st.scale, region: i, own: null }); }
    this.mask &= ~mask; if (!this.mask || mask === 255) this.o.mesh.visible = false; else { this.o.mesh.geometry = cutGeo(this.model, this.mask, this.lod); this.o.mesh.material = this.flesh; } return out;
  }
  /** The skeleton as it is now, so that a limb keeps its pose while the rest of the body goes on falling. */
  freeze(pieces) { const sk = this.o.mesh.skeleton; sk.update(); const f = new THREE.Skeleton(sk.bones, sk.boneInverses); f.update(); f.update = () => {}; for (const p of pieces) { p.mesh.skeleton = f; p.own = f; } return pieces; }
}

export class Wardrobe {                                                       // where bodies come from and go back to
  constructor(stage) {
    this.stage = stage; this.landNames = new Set(); this.free = {}; this.ready = {}; this.unseen = []; this.onstage = { b: null, L: [], culled: true }; const out = this.out = new Set(), S = stage.sight;
    S.jobs.add(() => { for (const b of out) { const s = b.st, k = s.scale || 1; b.root.away = !S.casts(s.x, (s.y || 0) + b.height * k * .5, s.z, Math.max(b.height * .6, b.model.geo.boundingSphere.radius) * k + 1, LIFT.at(s.x, s.z)); } });
  }
  // Discard a land as a unit, including summons whose delayed return job was cancelled.
  // Pending fetches write to the old table, never to the new land.
  clear(hero) {
    for (const m of this.onstage.L) if (m.onstage) m.removeFromParent(); this.onstage.L.length = 0; this.onstage.b?.dispose(); this.onstage.b = null; this.unseen.length = 0; for (const b of new Set([...this.out, ...Object.values(this.free).flat()])) b.dispose();
    this.out.clear(); this.free = {};
    if (hero?.redress) hero.dressing++;
    const keep = new Set();
    if (hero) {
      keep.add(hero.model);
      for (const model of hero.outfit.meshes.keys()) keep.add(model);
      for (const m of Object.values(hero.hands)) if (m?.userData.g) keep.add(m.userData.g);
    }
    for (const [name, m] of Object.entries(this.ready)) if (name.startsWith('g_gib_') && m) keep.add(m);
    this.previews = null; this.landNames = new Set();
    this.ready = Object.fromEntries([...keep].map((m) => [m.name, m]));
    releaseLand([...keep]);
  }
  // Only retire models first requested by a hall preview. The town and its tools,
  // allies, loot and delayed loads have their own reasons to keep a model alive.
  async fetch(names, preview = false) {
    const ready = this.ready;
    if (this.previews) for (const n of names) {
      if (!preview) this.previews.delete(n);
      else if (!ready[n] && !this.landNames.has(n)) this.previews.add(n);
    }
    if (!preview) for (const n of names) this.landNames.add(n);
    await Promise.all(names.map(async (n) => { const [g] = await Promise.all([ready[n] || load(n), (SERVANTS[n] || CREATURES[n]) && need(setsOf(SERVANTS[n] || CREATURES[n]))]); ready[n] ||= hang(n, g); })); }
  trimPreviews(hero, loot) {
    if (!this.previews) return;
    const keep = new Set([...hero.outfit.meshes.keys(), ...loot.mats.keys()]);
    for (const m of Object.values(hero.hands)) if (m) keep.add(m.userData.g);
    for (const n of this.previews) {
      const g = this.ready[n];
      if (!g || keep.has(g) || n === 'paladin_pilgrim') continue;
      this.previews.delete(n); delete this.ready[n]; forget(g.url);
    }
  }
  has(n) { return !!this.ready[n]; }
  /** What a body needs before it can walk in without a hitch: its pictures on the card, its limbs sorted, `n` of it standing ready. As small chores. */
  warm(name, n, def) { const g = this.ready[name], R = this.stage.R, L = []; if (!g) return L; for (const t of Object.values(g.tex || {})) if (t.isTexture && !t.warm) { t.warm = true; L.push(() => { if (!this.stage.lost) R.initTexture(t); }); } if (n && g.geo.attributes.region) { const lod = Math.min(2, this.stage.Q.lod + 1); L.push(() => regions(g), () => cutGeo(g, 1, lod), () => cutGeo(g, 1, Math.min(2, lod + 1))); } for (let i = 0; i < Math.min(12, n || 0); i++) L.push(() => { const had = this.free[name] || []; if (had.length >= n) return; this.free[name] = []; /* or it would be the same one again and again */ const b = this.take(name, def); this.give(b); this.free[name].push(...had); if (this.stage.gpu) { if (!i) this.stage.ready(b.root); this.unseen.push(b); } }); return L; }
  /** WebGPU prepares a thing when it is first drawn, once for the picture and once for its shadow, and a pack that walked in or fell apart all at once was a frame of a sixth of a second on a phone. So everybody is drawn once beforehand, deep under the floor, a little in every frame: first the pieces of whoever is already out there, then who stands ready, then their pieces. */
  rehearse(x, z, most = 2) {
    const s = this.onstage; for (const m of s.L) if (m.onstage) { m.onstage = false; m.removeFromParent(); } s.L.length = 0;
    if (s.b) { const b = s.b; s.b = null; if (!b.disposed) { b.o.mesh.frustumCulled = s.culled; b.root.position.set(0, 0, 0); this.give(b); } }
    for (const b of this.out) if (this.torn(b, most)) return; let b;
    while ((b = this.unseen.shift())) { const L = this.free[b.name], i = L ? L.indexOf(b) : -1; if (b.disposed || i < 0) continue; /* is out there already */ L.splice(i, 1); s.b = b; s.culled = b.o.mesh.frustumCulled; b.o.mesh.frustumCulled = false; b.root.visible = true; b.root.away = false; b.root.position.set(x, -60, z); this.stage.S.add(b.root); return; }
    for (const n in this.free) for (const b of this.free[n]) if (this.torn(b, most)) return;
  }
  /** As much of that as goes into `sec` seconds while the curtain is still down (main.js, load); the rest while the hero walks. */
  async rehearsal(sec) { const s = this.onstage, st = this.stage, t0 = performance.now(), done = () => Promise.race([st.R.backend.device.queue.onSubmittedWorkDone().catch(() => {}), new Promise((ok) => setTimeout(ok, 2500))]); /* the card is slower than the script: without waiting for it the picture stood still for most of a second after the curtain had gone */ do { this.rehearse(st.at.x, st.at.z, 8); if (!s.b && !s.L.length) break; st.render(0); await done(); } while (performance.now() - t0 < sec * 1000 && !st.lost); if (!st.lost) await done(); }
  /** Some of its pieces, if there are any left that nobody has seen. */
  torn(b, most) {
    if (b.shown === 8 || b.disposed || b.outfit || !b.model.geo.attributes.region || !b.o.mesh) return false; const R = regions(b.model), s = this.onstage; b.shown ||= 0;
    while (b.shown < 8 && s.L.length < most) { const i = b.shown++; if (!R[i].n || b.bits?.[i]) continue; const m = b.piece(i); if (!m) continue; m.onstage = true; m.matrix.makeTranslation(0, -60, 0); s.L.push(m); this.stage.S.add(m); } return s.L.length > 0;
  }
  take(name, def, opts = {}) { const L = this.free[name] ||= [], lod = opts.lod ?? Math.min(2, this.stage.Q.lod + 1), i = L.findLastIndex((q) => q.lod === lod), b = i < 0 ? new Body(name, this.ready[name], petOf(name) || def || CREATURES[name] || FOLK, { ...opts, lod }) : L.splice(i, 1)[0]; b.heal(); this.stage.S.add(b.root); b.root.visible = true; b.root.away = false; b.lag = 0; this.out.add(b); return b; }
  give(b) { if (b.disposed) return; this.out.delete(b); b.root.away = false; b.root.removeFromParent(); (this.free[b.name] ||= []).push(b); }
  /** A hero in full dress. gear: {helm: item...}; items name a class and a suit. */
  async hero(cls, gear = {}) {
    const { SUITS } = await import('../data/items.js'), own = `${cls}_${SUITS[cls][0]}`, K = KIT_HANDS[cls], names = [own]; for (const s in gear) if (gear[s]?.suit) names.push(`${gear[s].cls}_${gear[s].suit}`); const was = ASSETS.tex; ASSETS.tex = was ? Math.max(was, this.stage.phone ? 1024 : 2048) : 0; const got = this.fetch(names, true); ASSETS.tex = was; await Promise.all([got, need([...setsOf(HEROES[cls]), ...setsFor(cls)])]);          /* the hero is the one body that is looked at from near by (hall, bag, conversations): his paint is read at its full size, a phone at 1024 */ const b = new Body(own, this.ready[own], HEROES[cls], { lod: this.stage.Q.lod ? 1 : 0, outfit: true }); b.cls = cls; b.u.uRimK.value = 2.1; await this.dress(b, gear); return b;
  }
  async dress(b, gear) {
    b.redress = true;
    const ticket = b.dressing = (b.dressing || 0) + 1;
    const K = KIT_HANDS[b.cls], worn = {}, need = []; for (const s of ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots']) if (gear[s]?.suit) need.push(`${gear[s].cls}_${gear[s].suit}`); const w = gear.weapon?.model || K.show[0], off = K.twin ? gear.offhand?.model || w : gear.offhand?.model || K.show[1], back = K.back ? gear.offhand?.model || K.show[2] : null, sheath = HEROES[b.cls].peace?.slung?.sheath || HEROES[b.cls].peace?.mounts?.sheath; for (const n of [w, K.back || K.mainKind === 'lute' ? null : off, back, sheath]) if (n) need.push('w_' + n); await this.fetch(need, true).catch(() => {});
    if (b.disposed || ticket !== b.dressing) return b;
    b.redress = false;
    for (const s in gear) if (gear[s]?.suit) worn[s] = this.ready[`${gear[s].cls}_${gear[s].suit}`]; b.dress(worn); const g = (n, scale) => (n && this.ready['w_' + n] ? { model: this.ready['w_' + n], scale } : null); b.hold({ R: g(w, K.scale), L: K.back || K.mainKind === 'lute' ? null : g(off, K.scaleL ?? (K.twin ? K.scale : 1)), back: g(back, 1), sheath: g(sheath, 1) }, K.off, K.offKind); return b;
  }
}
