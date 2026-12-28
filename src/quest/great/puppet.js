// The body of a lord: far too large for the gaits of men, and always on their knees. Few moves, slow and heavy, each made for the spot it lands on: a hand is told where in the world it has to lie, a knee where it stands,
// and everything between is worked out here. All of it in the measure of the model (a kneeling man of 1.9 m); `scale` makes him as tall as a tower.
//
//   to({ bend: 30, L: [.4, .9, .5], ... }, sec, how)   moves these channels there and leaves the others where they are
//     bend, twist, roll   the trunk: forward, to his left, sideways, in degrees · rise: hips up (or down) · fore: hips forward · nod, turn, tilt: the head
//     L, R (A, B: the second pair of arms)   where a hand is, from the middle of the floor between his knees: x to his left, y up from the floor, z forward
//     fL, fR (fA, fB)   how far the fingers are closed, 0 to 1 · pL, pR   0 the hand goes on where the arm points, 1 it lies flat on the floor, 2 it stands up with the palm forward, 3 it is as it was made, whatever the arm does (what it holds stays upright)
//   pose({ ... })   the same as to(), for the outline that announces a deed: quick, one part after the other, and then it stands · trim(bones, channels, dt): what else moves with him (his canopy, her fan)
//   hold('L', { x, y, z }, sec)   the hand goes to a spot of the world and stays there whatever the rest does; let('L', sec) gives it back
//   step(length, sec, side)   one step on one knee: weight over, knee forward, down it comes. Says when it lands: on.knee(side, x, z)
import * as THREE from 'three';
import { loadGLB, instance } from '../../core/glb.js';
import { modelMaterial } from '../../render/surface.js';
import { ASSETS } from '../../game/body.js';
const V = () => new THREE.Vector3(), D = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), hyp = Math.hypot, UP = new THREE.Vector3(0, 1, 0);
const A = V(), B = V(), C = V(), P = V(), E = V(), Tg = V(), n0 = V(), n1 = V(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m0 = new THREE.Matrix4(), m1 = new THREE.Matrix4(), eul = new THREE.Euler(0, 0, 0, 'YXZ');
export const EASE = { soft: (t) => t * t * (3 - 2 * t), in: (t) => t * t * t, out: (t) => 1 - (1 - t) ** 3, back: (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, line: (t) => t, slam: (t) => (t < .72 ? -.10 * Math.sin(t / .72 * Math.PI) : ((t - .72) / .28) ** 2.4) };
/** How far the body has come when the knee leaves the floor, and when it is down again. */
const OFF = EASE.soft((.22 - .14) / .66), DOWN = EASE.soft((.62 - .14) / .66);
/** What he does with his hands when he does nothing: they are joined, as whoever gives thanks. */
export const REST = { bend: 10, twist: 0, roll: 0, rise: 0, fore: 0, nod: 6, turn: 0, tilt: 0, L: [.10, .72, .42], R: [-.10, .72, .42], fL: .25, fR: .25, pL: 0, pR: 0 };
const SIDES = { L: ['armL', 'foreL', 'handL', 'fingL', 1], R: ['armR', 'foreR', 'handR', 'fingR', -1], A: ['hngA1', 'hngA2', 'hngA3', null, 1], B: ['hngB1', 'hngB2', 'hngB3', null, -1] };

/** What only bodies of this size need, on top of what every creature has (render/surface.js): the hole about the hero is wider and begins lower, for a hem or a hand can stand before him; cloth has a weave one can see; what can be struck has a thin
 *  warm edge, brighter while it feels more; and whoever is out of it (the twin who is pointed at) is grey and blue from his crown to his hem. */
const WEAVE = (() => { let T = null; return () => { if (T) return T; const n = 64, a = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / 8, v = y / 8, over = ((Math.floor(u) + Math.floor(v) * 3) % 4 + 4) % 4 < 2, k = over ? Math.sin((u % 1) * Math.PI) : Math.sin((v % 1) * Math.PI) * .72, s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453, r = s - Math.floor(s), h = clamp(.18 + .62 * k + .20 * (r - .5)); a.set([h * 255, h * 255, h * 255, 255], (y * n + x) * 4); } T = new THREE.DataTexture(a, n, n); T.wrapS = T.wrapT = THREE.RepeatWrapping; T.minFilter = THREE.LinearMipmapLinearFilter; T.magFilter = THREE.LinearFilter; T.generateMipmaps = true; T.anisotropy = 4; T.needsUpdate = true; return T; }; })();
const PARTS = 7, GRAND = { key: 'grand', head: `uniform sampler2D tWeave; uniform vec4 uPart[${PARTS}]; uniform float uPartK[${PARTS}]; uniform float uSafe, uHole;`,
  map: `#include <map_fragment>
  { vec3 toE = uEye - uHero; float L = length(toE); vec3 u = toE / L, q = vW - uHero + vec3(0., vUp - uUp.w - 1., 0.); float t = dot(q, u), d = length(q - u * t), o9 = uHole * (1. + .7 * smoothstep(7., 15., t)), k = smoothstep(o9 + .55, o9 - .35, d) * smoothstep(.5, 1.5, t) * uFade * smoothstep(.12, .5, vW.y); if (k * .97 > bayer(gl_FragCoord.xy)) discard; }
  { float cloth = smoothstep(.70, .82, texture2D(roughnessMap, vRoughnessMapUv).g); vec3 w = abs(normalize(cross(dFdx(vP), dFdy(vP)))); w = w * w; w /= w.x + w.y + w.z + 1e-4; vec3 q = vP * 13.; float a = texture2D(tWeave, q.zy).r * w.x + texture2D(tWeave, q.xz).r * w.y + texture2D(tWeave, q.xy).r * w.z; diffuseColor.rgb *= mix(1., .56 + .92 * a, cloth); }
  if (uSafe > 0.) { float l = dot(diffuseColor.rgb, vec3(.33)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .74, 1.10) * (.05 + l * .72), uSafe * .92); }`,
  out: `{ float nv = abs(dot(normalize(vNormal), normalize(vViewPosition))), e = smoothstep(.62, 1., 1. - nv), on = 0.; for (int i = 0; i < ${PARTS}; i++) on = max(on, uPartK[i] * smoothstep(uPart[i].w, uPart[i].w * .55, length(vW - uPart[i].xyz))); outgoingLight += vec3(1., .56, .20) * on * (e * e * .85 + .035); outgoingLight += vec3(.10, .20, .52) * uSafe * e * .8; }` };

export class Puppet {
  /** The model is fetched with its pictures in full: his face is as large as a door. */
  static async fetch(name, base = ASSETS.base, tex = 1024) { return loadGLB(`${base}assets/models/${name}.glb`, { maxTex: tex, aniso: 8 }); }
  constructor(model, { scale = 7, floor = .46, hands = 1.6, tint, rest } = {}) {
    this.model = model; const M = this.mat = modelMaterial(model, { wounds: true, wrap: true, fade: true, glow: 4, ...GRAND, uniforms: { tWeave: { value: WEAVE() }, uPart: { value: Array.from({ length: PARTS }, () => new THREE.Vector4(0, -99, 0, 1)) }, uPartK: { value: new Array(PARTS).fill(0) }, uSafe: { value: 0 }, uHole: { value: 2.7 } } }), I = instance(model, M); this.root = new THREE.Group(); this.root.add(I.root); this.in = I; this.b = I.byName; this.points = I.points; this.u = M.userData.u; this.u.uRimK.value = .22;      /* the light along an outline is made for somebody as large as a thumb; on him it is a grey veil over every fold */
    this.u.uTops = { value: new THREE.Vector2(0, 0) };      /* a wood whose trunks end in the dark (kit.tops) would take his head off with them */ this.scale = scale; this.floor = floor; I.mesh.castShadow = true; I.mesh.receiveShadow = true; I.root.position.y = -floor; this.root.scale.setScalar(scale);
    this.x = this.z = this.y = 0; this.yaw = 0; this.t = 0; this.on = {}; this.tw = {}; this.c = structuredClone({ ...REST, ...rest }); if (this.b.hngA1) { this.c.A ||= [.62, .95, .30]; this.c.B ||= [-.62, .95, .30]; this.c.fA ||= 0; this.c.fB ||= 0; this.c.pA ||= 0; this.c.pB ||= 0; } this.fix = {}; this.alive = 1; if (tint) this.u.uTint.value.setRGB(...tint);
    this.o = {}; for (const k in this.b) this.o[k] = this.b[k].position.clone(); const O = this.o; this.Q = {}; I.root.updateMatrixWorld(true); this.at0 = {}; for (const k in this.b) this.at0[k] = V().setFromMatrixPosition(this.b[k].matrixWorld);
    this.len = {}; for (const s in SIDES) { const [a, f, h] = SIDES[s]; if (O[a]) this.len[s] = [O[f].length(), O[h].length()]; } for (const h of ['handL', 'handR', 'hngA3', 'hngB3']) if (this.b[h]) this.b[h].scale.setScalar(hands);
    this.thigh = O.shinL ? O.shinL.length() : .44; this.knee = { L: { z: 0, y: 0, x: O.thighL.x + O.shinL.x }, R: { z: 0, y: 0, x: O.thighR.x + O.shinR.x } }; this.hip = this.at0.hips.y - floor; this.kneeUp = this.at0.shinL.y - floor; this.going = null; this.drag = 0;
  }
  get ground() { return this.y; }
  put(x, z, yaw) { this.x = x; this.z = z; if (yaw !== undefined) this.yaw = yaw; this.knee.L.z = -.19; this.knee.R.z = .19; this.going = null; return this; }
  to(goal, sec = 1, how = 'soft', wait = 0) { for (const k in goal) { const b = goal[k]; this.tw[k] = { a: Array.isArray(b) ? this.c[k].slice() : this.c[k], b, t: -wait, d: Math.max(.01, sec), e: EASE[how] || EASE.soft }; } return sec + wait; }
  /** A deed announces itself: the hips go first, the trunk follows, then the arms, and what is heaviest last; it stands within a third of a second, and stays. */
  pose(o, sec = .32) { for (const k in o) { const w = k === 'rise' || k === 'fore' || k === 'roll' ? 0 : k === 'bend' || k === 'twist' ? .05 : k === 'nod' || k === 'turn' || k === 'tilt' ? .12 : .08; this.to({ [k]: o[k] }, sec, 'back', w); } return sec + .12; }
  hold(s, p, sec = .8, how = 'soft') { const w = this.fix[s]?.w || 0; this.fix[s] = { p, w, from: w, t: 0, d: Math.max(.01, sec), e: EASE[how] || EASE.soft, to: 1, was: this.fix[s]?.at?.clone() }; if (this.fix[s].was) this.fix[s].w = 1; }
  let(s, sec = .8) { const f = this.fix[s]; if (f) { f.from = f.w; f.t = 0; f.d = Math.max(.01, sec); f.to = 0; f.e = EASE.soft; f.was = null; } }
  /** From his own measure to the world. */
  world(x, y, z, out = V()) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), k = this.scale; return out.set(this.x + (x * c + z * s) * k, this.y + y * k, this.z + (z * c - x * s) * k); }
  step(len, sec = 2, side = 'L') { this.going = { len: len / this.scale, sec, side, t: 0, down: false, z0: this.knee[side].z }; return sec; }
  /** Turns on his knees, a little at a time. */
  face(yaw, sec = 2) { this.tw.yaw = { a: this.yaw, b: this.yaw + Math.atan2(Math.sin(yaw - this.yaw), Math.cos(yaw - this.yaw)), t: 0, d: sec, e: EASE.soft }; }
  at(bone, out = V()) { const b = this.points[bone] || this.b[bone] || this.b.chest; return out.setFromMatrixPosition(b.matrixWorld); }
  update(dt) {
    this.t += dt; const c = this.c, k = this.scale, b = this.b, T = this.t, live = this.alive;
    for (const n in this.tw) { const w = this.tw[n]; w.t += dt; if (w.t < 0) { w.a = Array.isArray(w.a) ? c[n].slice() : n === 'yaw' ? this.yaw : c[n]; continue; } const e = w.e(clamp(w.t / w.d)); if (n === 'yaw') this.yaw = w.a + (w.b - w.a) * e; else if (Array.isArray(w.b)) for (let i = 0; i < 3; i++) c[n][i] = w.a[i] + (w.b[i] - w.a[i]) * e; else c[n] = w.a + (w.b - w.a) * e; if (w.t >= w.d) delete this.tw[n]; }
    // the step: over goes the weight, the free knee swings, down it comes, and the rest of him follows
    let lean = 0, lift = 0, dip = 0; const G = this.going; if (G) { G.t += dt; const u = clamp(G.t / G.sec), s = G.side, o = s === 'L' ? 'R' : 'L', sg = s === 'L' ? 1 : -1, sw = clamp((u - .22) / .40), go = EASE.soft(clamp((u - .14) / .66)), adv = G.len * (go - (G.was || 0)); G.was = go; const f = Math.sin(this.yaw), g = Math.cos(this.yaw); this.x += f * adv * k; this.z += g * adv * k; this.knee[o].z = Math.max(-.40, this.knee[o].z - adv); this.knee[s].z = sw <= 0 ? G.z0 - G.len * go : sw < 1 ? G.z0 - G.len * OFF + (G.len * (1.5 - DOWN) - G.z0 + G.len * OFF) * EASE.soft(sw) : G.len * (1.5 - go); this.knee[s].y = .20 * Math.sin(Math.PI * clamp(sw)) * (u < .62 ? 1 : 0); lean = -sg * 7 * Math.sin(Math.PI * clamp(u / .72)); lift = Math.sin(Math.PI * clamp(u / .62)) * .03; dip = u > .60 ? -.035 * Math.exp(-(u - .60) * 9) * Math.cos((u - .60) * 22) : 0;
      if (!G.down && u >= .62) { G.down = true; this.knee[s].y = 0; const p = this.world(this.knee[s].x, 0, this.knee[s].z); this.on.knee?.(s, p.x, p.z); } if (u >= 1) this.going = null; }
    const br = Math.sin(T * 1.15) * live, br2 = Math.sin(T * .53 + 1) * live, R = this.root; R.position.set(this.x, this.y, this.z); R.rotation.set(0, this.yaw, 0);
    // the hips stand over the knees; a knee far off pulls them down
    const L2 = this.thigh, far = Math.max(Math.abs(this.knee.L.y > .01 ? 0 : this.knee.L.z), Math.abs(this.knee.R.y > .01 ? 0 : this.knee.R.z)), h = Math.sqrt(Math.max(.02, L2 * L2 - Math.min(far, L2 * .94) ** 2)) - L2 + lift + dip + c.rise + br * .004; const H = b.hips; H.position.set(0, this.o.hips.y + h, this.o.hips.z + c.fore); const roll = c.roll + lean;
    H.quaternion.setFromEuler(eul.set(c.bend * .18 * D, c.twist * .15 * D, -roll * .5 * D)); b.spine.quaternion.setFromEuler(eul.set((c.bend * .42 + br * .7) * D, c.twist * .40 * D, -(roll * .3 + br2 * .8) * D)); b.chest.quaternion.setFromEuler(eul.set((c.bend * .40 + br * .9) * D, c.twist * .45 * D, -roll * .2 * D)); if (b.neck) b.neck.quaternion.setFromEuler(eul.set((c.nod * .45 - c.bend * .10) * D, c.turn * .45 * D, -c.tilt * .4 * D)); b.head.quaternion.setFromEuler(eul.set((c.nod * .55 + br2 * 1.2) * D, (c.turn * .55 + br2 * 1.5) * D, -c.tilt * .6 * D)); if (b.jaw) b.jaw.quaternion.setFromEuler(eul.set((this.open || 0) * D, 0, 0));
    R.updateMatrixWorld(true);
    this.trim?.(b, c, dt); for (const s in SIDES) if (c[s] && this.len[s]) this.arm(s, dt);
    // thighs to the knees, shins flat behind them
    for (const s of ['L', 'R']) { const K = this.knee[s], t = b['thigh' + s], sh = b['shin' + s]; if (!t) continue; A.setFromMatrixPosition(t.matrixWorld); this.world(K.x, this.kneeUp + K.y, K.z, B); this.turnTo(t, this.o['shin' + s], C.subVectors(B, A)); t.updateMatrixWorld(true); q0.setFromEuler(eul.set(K.y * 150 * D, this.yaw, 0)); sh.parent.getWorldQuaternion(q1).invert(); sh.quaternion.copy(q1.multiply(q0)); }
    // the train lies on the floor whatever he does above it, and swings out behind when he turns
    if (b.hngT1) { const v = Math.atan2(Math.sin(this.yaw - (this.yaw9 ?? this.yaw)), Math.cos(this.yaw - (this.yaw9 ?? this.yaw))); this.yaw9 = this.yaw; this.drag = clamp((this.drag - v) * Math.exp(-dt * .8), -.6, .6); const T1 = b.hngT1; H.getWorldQuaternion(q1).invert(); q0.setFromAxisAngle(UP, this.yaw + this.drag * .5); T1.quaternion.copy(q1.multiply(q0)); this.world(0, this.at0.hngT1.y - this.floor, this.at0.hngT1.z + c.fore * .5, P); H.worldToLocal(P); T1.position.copy(P); if (b.hngT2) b.hngT2.quaternion.setFromAxisAngle(UP, this.drag * .8); }
    this.in.root.updateMatrixWorld(true); const F = this.u.uFlash?.value; if (F && F.w > 0) F.w = Math.max(0, F.w - dt * 5);
  }
  /** Turns a bone so that what hangs on it lies that way. */
  turnTo(bone, rest, dir) { bone.parent.getWorldQuaternion(q1); n0.copy(rest).normalize().applyQuaternion(q1); n1.copy(dir).normalize(); q0.setFromUnitVectors(n0, n1).multiply(q1); bone.quaternion.copy(q1.invert().multiply(q0)); }
  arm(s, dt) {
    const [a, f, h, g, sd] = SIDES[s], b = this.b, c = this.c, [l1, l2] = this.len[s], k = this.scale, F = this.fix[s]; this.world(c[s][0], c[s][1], c[s][2], Tg);
    if (F) { F.t += dt; const e = F.e(clamp(F.t / F.d)); if (F.was) { P.copy(F.was).lerp(F.p, e); Tg.copy(P); } else { F.w = F.from + (F.to - F.from) * e; Tg.lerp(F.p, F.w); } (F.at ||= V()).copy(Tg); if (F.to === 0 && F.t >= F.d) delete this.fix[s]; }
    A.setFromMatrixPosition(b[a].matrixWorld); C.subVectors(Tg, A); let d = C.length() || .01; const R1 = l1 * k, R2 = l2 * k, m = (R1 + R2) * .995; if (d > m) { C.multiplyScalar(m / d); d = m; } d = Math.max(d, Math.abs(R1 - R2) * 1.05); C.normalize(); const x = (R1 * R1 - R2 * R2 + d * d) / (2 * d), y = Math.sqrt(Math.max(0, R1 * R1 - x * x));
    // elbows out, down and back
    const sn = Math.sin(this.yaw), cs = Math.cos(this.yaw); P.set(cs * sd * .85 - sn * .45, -.55, -sn * sd * .85 - cs * .45); P.addScaledVector(C, -P.dot(C)).normalize(); E.copy(A).addScaledVector(C, x).addScaledVector(P, y); this.turnTo(b[a], this.o[f], B.subVectors(E, A)); b[a].updateMatrixWorld(true); E.setFromMatrixPosition(b[f].matrixWorld); B.copy(A).addScaledVector(C, d); this.turnTo(b[f], this.o[h], P.subVectors(B, E)); b[f].updateMatrixWorld(true);
    // the hand
    const p = c['p' + s] || 0; b[h].quaternion.identity(); if (p > 2) { q0.setFromAxisAngle(UP, this.yaw); b[f].getWorldQuaternion(q1).invert(); q2.copy(q1.multiply(q0)); b[h].quaternion.slerp(q2, Math.min(1, p - 2)); } else if (p > 0) { const rest = n0.copy(this.o[h]).normalize(), dn = n1.set(0, -1, 0).addScaledVector(rest, rest.y).normalize(); m0.makeBasis(rest, dn, C.crossVectors(rest, dn)); const flat = p <= 1, dir = A.set(sn, flat ? -.05 : 1.6, cs).addScaledVector(P.set(cs * sd, 0, -sn * sd), flat ? -.25 : .1).normalize(), pal = B.set(flat ? 0 : sn, flat ? -1 : 0, flat ? 0 : cs); pal.addScaledVector(dir, -pal.dot(dir)).normalize(); m1.makeBasis(dir, pal, E.crossVectors(dir, pal)); q0.setFromRotationMatrix(m1.multiply(m0.transpose())); b[f].getWorldQuaternion(q1).invert(); q2.copy(q1.multiply(q0)); b[h].quaternion.slerp(q2, Math.min(1, flat ? p : p - 1)); }
    if (g && b[g]) { const q = (c['f' + s] || 0) * 78 * D; b[g].quaternion.setFromAxisAngle(P.set(this.o[h].z, 0, -this.o[h].x).normalize(), -q); } b[h].updateMatrixWorld(true);
  }
  /** What of him can be struck now: L the list of his parts (lord.js). Each has a thin warm edge; what feels more than usual a bright one; what is shut none. */
  rim(L, dt) { const K = this.u.uPartK.value, W = this.u.uPart.value; let i = 0; for (const p of L) { if (p.P !== this || i >= PARTS || p.own.life) continue; const to = p.shut || p.fixed ? 0 : p.weak9 > 20 && p.till ? 1.5 + .35 * Math.sin(this.t * 5) : p.high < 3.4 || p.own.low ? .55 : 0; K[i] += (to - K[i]) * Math.min(1, dt * 7); W[i].set(p.x, p.high, p.z, p.own.edge || this.scale * .26); i++; } for (; i < PARTS; i++) K[i] = 0; }
  // ---- what the rest of the game asks of a body
  flash(c, k = .4) { const u = this.u.uFlash?.value; if (u) u.set(c[0], c[1], c[2], Math.min(.16, k * .3)); }
  wound() {}
  dispose() { this.root.removeFromParent(); this.mat.dispose(); }
}
