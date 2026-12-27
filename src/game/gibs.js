// What comes off. Limbs keep their skin, their pose and their cut ends; lumps of meat are instanced. All of it flies, bounces, bleeds and lies about.
import * as THREE from 'three';
import { modelMaterial } from '../render/surface.js';
import { SPLAT } from '../render/gore.js';
import { T } from '../render/fx.js';

const V = THREE.Vector3, Q = THREE.Quaternion, M = THREE.Matrix4, a = new V(), q = new Q(), m = new M(), t1 = new M(), rnd = (x, y) => x + (y - x) * Math.random();
const LUMPS = ['g_gib_meat', 'g_gib_ribs', 'g_gib_guts', 'g_gib_spine', 'g_gib_heart', 'g_gib_skull'];

export class Gibs {
  constructor(G, cap) { this.G = G; this.cap = cap; this.parts = []; this.sets = []; this.jets = []; this.lump = []; }
  /** The instanced lumps, once their models are here. */
  build() { for (const n of LUMPS) { const g = this.G.wardrobe.ready[n]; if (!g) continue; const mat = modelMaterial(g, { wounds: true, env: 1.6, roughness: .75, key: 'lump' }); mat.userData.u.uBlood.value = .75; const k = new THREE.InstancedMesh(g.geo.clone(), mat, 34), L = g.extras.lods?.[Math.min(2, this.G.stage.Q.lod + 1)]; if (L) k.geometry.setDrawRange(L[0], L[1]); k.frustumCulled = false; k.castShadow = k.receiveShadow = true; k.count = 0; this.G.stage.S.add(k); this.lump.push({ k, L: [] }); } }
  add(p, o) { this.parts.push({ p: p.c.clone(), c: p.c.clone(), v: new V(), w: new V(), q: new Q(), r: p.r, mesh: p.mesh, t: 0, life: 14, wet: 1, ...o }); this.G.stage.S.add(p.mesh); }
  /** Pull a body apart. dir x z, force; mask: what comes off (all of it by default). done() when the last piece is gone. */
  burst(body, dx, dz, k, mask = 255, done) {
    const P = body.sever(mask); if (mask !== 255) body.freeze(P); const set = { n: P.length, done, body }; if (!P.length) { done?.(); return; } const C = body.at('chest', new V());
    for (const p of P) { const o = a.copy(p.c).sub(C); o.y *= .4; const l = o.length() || 1; this.add(p, { v: new V(o.x / l * rnd(1, 3.4) * k + dx * rnd(1.5, 5) * k, rnd(2.2, 5.6) * Math.sqrt(k) + (p.region === 1 ? 1.6 : 0), o.z / l * rnd(1, 3.4) * k + dz * rnd(1.5, 5) * k), w: new V(rnd(-9, 9), rnd(-7, 7), rnd(-9, 9)), set, life: rnd(9, 14) }); }
    // Parts are appended in birth order. Fade the excess once, keeping the newest hit.
    for (let i = this.parts.length - this.cap - 1; i >= 0; i--) {
      const old = this.parts[i]; if (old.end) break;
      old.life = Math.min(old.life, old.t + .1); old.end = true;
    }
  }
  /** Loose lumps of meat. */
  meat(x, y, z, n, dx, dz, k = 1) { if (!this.lump.length) return; n = Math.round(n * this.G.stage.Q.amount); for (let i = 0; i < n; i++) { const L = this.lump[Math.random() < .62 ? 0 : 1 + (Math.random() * (this.lump.length - 1) | 0)] || this.lump[0]; if (L.L.length >= 34) L.L.shift(); L.L.push({ p: new V(x + rnd(-.2, .2), y + rnd(-.3, .4), z + rnd(-.2, .2)), v: new V(dx * rnd(1, 6) * k + rnd(-2.6, 2.6) * k, rnd(2.4, 7) * Math.sqrt(k), dz * rnd(1, 6) * k + rnd(-2.6, 2.6) * k), w: new V(rnd(-12, 12), rnd(-12, 12), rnd(-12, 12)), q: new Q().random(), s: rnd(.45, 1), r: .06, t: 0, life: rnd(8, 15), wet: 1 }); } }
  /** A stump that pumps: from a bone of a body, for some seconds. */
  jet(body, bone, sec, up = 1, k = 1) { this.jets.push({ body, bone, t: 0, sec, up, k, e: 0 }); }
  fall(o, dt) {                                                               // one step; true while it still moves
    const G = this.G; o.t += dt; if (o.still) return false; o.v.y -= 15 * dt; o.p.addScaledVector(o.v, dt); const w = o.w.length(); if (w > .01) { q.setFromAxisAngle(a.copy(o.w).divideScalar(w), w * dt); o.q.premultiply(q); }
    if (!G.nav.ok(o.p.x, o.p.z) && o.p.y < 1.6 && o.p.y > -.2 && G.solidAt(o.p.x, o.p.z)) { o.p.x -= o.v.x * dt * 1.5; o.p.z -= o.v.z * dt * 1.5; o.v.x *= -.3; o.v.z *= -.3; }
    const fl = G.floorAt(o.p.x, o.p.z) ? o.r * .8 : -99; if (o.p.y < fl) { const sp = Math.hypot(o.v.x, o.v.z), hit = -o.v.y; o.p.y = fl; if (hit > 1.2) { const s = Math.min(1.7, .35 + hit * .11) * (o.r > .1 ? 1.25 : .7); G.stage.gore.splat(o.p.x, o.p.z, s, s * (1 + sp * .16), -Math.atan2(o.v.x, o.v.z), sp > 2 ? SPLAT.smear + (Math.random() < .5 ? 0 : 1) : SPLAT.burst + (Math.random() * 3 | 0), .5 + Math.random() * .4); if (hit > 3.5 && o.r > .1) G.sound('squelch', o.p.x, o.p.z, .35); } o.v.y = hit > 1.4 ? hit * .28 : 0; o.v.x *= .55; o.v.z *= .55; o.w.multiplyScalar(.5); if (hit < 1.4 && sp < .5) { o.still = true; G.stage.gore.splat(o.p.x, o.p.z, o.r * 7, o.r * 7, undefined, SPLAT.pool + (Math.random() * 3 | 0), .8); } }
    if (o.wet > 0 && Math.random() < dt * 26 * o.wet) { o.wet -= .035; G.fx.p.one({ x: o.p.x, y: o.p.y, z: o.p.z, vx: o.v.x * .3 + rnd(-.5, .5), vy: o.v.y * .3 + rnd(0, 1), vz: o.v.z * .3 + rnd(-.5, .5), s: rnd(.03, .07), c: [.34, .012, .010], a: 1, life: 1.2, t: T.drop, add: 0, g: 13, land: 2, st: 1.6, lit: 1 }); }
    return true;
  }
  update(dt) {
    const G = this.G; for (let i = this.parts.length - 1; i >= 0; i--) {
      const o = this.parts[i], moved = this.fall(o, dt), left = o.life - o.t; if (left < 1) { o.p.y -= dt * .35; } if (moved || left < 1) { o.mesh.matrix.compose(o.p, o.q, a.set(1, 1, 1)).multiply(t1.makeTranslation(-o.c.x, -o.c.y, -o.c.z)); o.mesh.matrixWorldNeedsUpdate = true; }
      if (left <= 0 || o.p.y < -14) { o.mesh.removeFromParent(); if (o.mesh.skeleton !== o.set.body.o.mesh.skeleton && (o.set.frozen = (o.set.frozen ?? o.set.n) - 1) <= 0) o.mesh.skeleton.dispose(); this.parts.splice(i, 1); if (--o.set.n <= 0) o.set.done?.(); }
    }
    for (const { k, L } of this.lump) { let n = 0; for (let i = L.length - 1; i >= 0; i--) { const o = L[i]; this.fall(o, dt); if (o.t > o.life || o.p.y < -10) { L.splice(i, 1); continue; } const s = o.s * Math.min(1, (o.life - o.t) * 1.5); m.compose(o.p, o.q, a.set(s, s, s)); k.setMatrixAt(n++, m); } k.count = n; k.visible = n > 0; k.instanceMatrix.needsUpdate = true; }
    for (let i = this.jets.length - 1; i >= 0; i--) { const j = this.jets[i]; j.t += dt; if (j.t > j.sec) { this.jets.splice(i, 1); continue; } const beat = Math.max(0, Math.sin(j.t * 15)) ** 1.5 * (1 - j.t / j.sec); j.e += dt * 170 * beat * j.k * G.stage.Q.amount; if (j.e < 1) continue; j.body.at(j.bone, a); while (j.e > 1) { j.e--; G.fx.p.one({ x: a.x, y: a.y, z: a.z, vx: rnd(-1.2, 1.2), vy: rnd(2.2, 4.8) * j.up * (.4 + beat), vz: rnd(-1.2, 1.2), s: rnd(.025, .075), c: [.42, .014, .012], a: 1, life: 1.4, t: Math.random() < .8 ? T.drop : T.gob, add: 0, g: 11, land: 2, st: 1.8, lit: 1 }); } }
  }
  clear() {
    const frozen = new Set();
    for (const o of this.parts) {
      o.mesh.removeFromParent();
      if (o.mesh.skeleton !== o.set.body.o.mesh.skeleton) frozen.add(o.mesh.skeleton);
    }
    for (const sk of frozen) sk.dispose();
    this.parts.length = this.jets.length = 0;
    for (const l of this.lump) l.k.count = l.L.length = 0;
  }
}
