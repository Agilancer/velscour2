// Puts things in hands. Everything held is modelled upright: +Y along the haft, -X the edge or the front of a bow, shields and charms look along +Z.
// See STYLES in heroes.js for which hand does what.
import * as THREE from 'three';
import { archery, strung } from './bow.js';
import { fit } from './fist.js';
import { baldric } from './baldric.js';
import { hung, straps } from './buckle.js';
import { HILT, TURN } from '../data/hands.js';
import { edges, flat } from './edge.js';
import { put } from './sway.js';
import { flask } from './flask.js';

const V = THREE.Vector3, tmp = new V(), tmp2 = new V(), neck = new V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), UP = new V(0, 1, 0);
const HAFTS = new WeakMap(), PALMS = new WeakMap(), BARE = new WeakMap(), mid2 = (a, k) => { a.sort((x, y) => x - y); const n = a.length - 1; return a[Math.round(n * k)]; };
/** Where the middle of a haft is at the height y, and how thick it is there: a bow's wood stands a hand before its string, a flail has two sticks. The model is cut across at three heights; of the pieces that gives, the stoutest is held (of two alike, the one in front). */
export function haft(g, y = 0) {
  let c = HAFTS.get(g); if (!c) HAFTS.set(g, c = {}); const key = y.toFixed(3); if (c[key]) return c[key];
  const b = g.geo.boundingBox; if (b) y = Math.max(b.min.y + .015, Math.min(b.max.y - .015, y)); const near = [-.022, 0, .022].map((d) => cores(g, y + d)), far = [-.30, -.21, -.13, -.09, -.05, .05, .09, .13, .21, .30].map((d) => cores(g, y + d)), P = near.flat(); if (!P.length) return (c[key] = { x: 0, z: 0, r: .016 });
  const like = (p, q) => Math.hypot(p.x - q.x, p.z - q.z) < .012 + p.r * .5 && q.r > p.r * .45 && q.r < p.r * 2.2, rate = (p) => { let s = Math.min(p.r, .03) * 18 - Math.max(0, p.r - .045) * 60 - Math.max(0, p.x) * 8;          // of two alike the one in front
    for (const L of near) if (L.some((q) => like(p, q))) s += 1; for (const L of far) if (L.some((q) => like(p, q))) s += .8; return s; };          // a haft goes on, a trinket does not
  // the middle is taken over five slices without the two outermost: one groove or knob does not move it
  let best = null, top = -99; for (const p of P) { const s = rate(p); if (s > top) { top = s; best = p; } } const mean = (L, k) => { const B = L.filter((p) => like(best, p)); return B.length ? B.reduce((s, p) => s + p[k], 0) / B.length : null; }, of = (k) => { const M = [...near, far[4], far[5]].map((L) => mean(L, k)).filter((v) => v !== null).sort((a, b) => a - b), n = M.length; return n > 3 ? M.slice(1, -1).reduce((s, v) => s + v, 0) / (n - 2) : M.reduce((s, v) => s + v, 0) / n; }; return (c[key] = { x: of('x'), z: of('z'), r: Math.min(.034, of('w')) });
}
/** The thick places of a slice through a thing at height h: middle, the greatest circle that fits in (r) and half the breadth of what lies round it (w). A ribbon tied to a haft is thin, so it never counts as the haft. */
function cores(g, h) {
  const P = g.geo.attributes.position, I = g.geo.index, L = [], out = []; let x0 = 9, x1 = -9, z0 = 9, z1 = -9; for (let f = 0; f < I.count; f += 3) { const q = []; let n = 0; for (let k = 0; k < 3; k++) { const a = I.getX(f + k), b = I.getX(f + (k + 1) % 3), u = P.getY(a) - h, v = P.getY(b) - h; if ((u < 0) === (v < 0)) continue; const t = u / (u - v), o = u < 0 ? 0 : 2; q[o] = P.getX(a) + (P.getX(b) - P.getX(a)) * t; q[o + 1] = P.getZ(a) + (P.getZ(b) - P.getZ(a)) * t; n++; } if (n !== 2) continue; L.push(q); x0 = Math.min(x0, q[0], q[2]); x1 = Math.max(x1, q[0], q[2]); z0 = Math.min(z0, q[1], q[3]); z1 = Math.max(z1, q[1], q[3]); }
  if (L.length < 4) return out; const inside = (x, z) => { let c = 0; for (const [a, b, e, f] of L) if ((b > z) !== (f > z) && x < a + (e - a) * (z - b) / (f - b)) c += f > b ? 1 : -1; return c !== 0; };          // counted by the way each edge runs: many of these models are one shell inside another
  const E = L.filter(([a, b, e, f]) => { const l = Math.hypot(e - a, f - b); if (l < 1e-6) return false; const nx = -(f - b) / l * 6e-4, nz = (e - a) / l * 6e-4, x = (a + e) / 2, z = (b + f) / 2; return inside(x + nx, z + nz) !== inside(x - nx, z - nz); }), deep = (x, z) => { let d = 9; for (const [a, b, e, f] of E) { const dx = e - a, dz = f - b, t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz))); d = Math.min(d, Math.hypot(x - a - dx * t, z - b - dz * t)); } return inside(x, z) ? d : -d; };
  const s = Math.max(.005, Math.max(x1 - x0, z1 - z0) / 44), C = []; for (let x = x0 + s / 2; x < x1; x += s) for (let z = z0 + s / 2; z < z1; z += s) { const d = deep(x, z); if (d > 0) C.push([x, z, d]); } C.sort((a, b) => b[2] - a[2]);
  for (const [x, z, d] of C) { if (out.length > 4) break; if (out.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + d + .004)) continue; let bx = x, bz = z, r = d; for (let k = s / 2; k > s / 9; k /= 2) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const e = deep(bx + i * k, bz + j * k); if (e > r) { r = e; bx += i * k; bz += j * k; } }
    const reach = (i, j) => { let t = r; while (t < .05 && deep(bx + i * t, bz + j * t) > 0) t += .003; return Math.min(t, r * 1.5); }, a = reach(1, 0), b = reach(-1, 0), e = reach(0, 1), f = reach(0, -1); out.push({ x: bx + (a - b) / 2, z: bz + (e - f) / 2, r, w: (a + b + e + f) / 4 }); }
  return out;
}
/** The model without its thumbs, for whoever measures palm and fingers: a thumb hangs on the hand and lies over the closed fingers. tools/rig/thumb.py has marked it: its points name their hand twice. A model without such points is given back as it is. */
function bare(model) {
  let c = BARE.get(model); if (c) return c; const A = model.geo.attributes, J = A.skinIndex, hand = new Set(['L', 'R'].map((s) => model.bones.findIndex((b) => b.name === 'hand' + s))); let W = null;
  for (let i = 0; i < J.count; i++) if (J.getX(i) === J.getW(i) && hand.has(J.getX(i)) && A.skinWeight.getX(i) > 0) { W ||= A.skinWeight.clone(); W.setXYZW(i, 0, 0, 0, 0); }
  c = W ? { ...model, geo: { attributes: { ...A, skinWeight: W }, index: model.geo.index, lod: model.geo.lod } } : model; BARE.set(model, c); return c;
}
/** A hand as it was modelled, in its own bone's frame: r where the fingers lie, n where the palm looks (curl: where the fingers close to, which is what a fist round a haft goes by: they bend about z, and beside a hanging arm that is up to sixty degrees away from "down"), k along the knuckles; L from the wrist to the knuckles, skin how far the palm's skin is from the bone, side the middle of the knuckles, fat half a finger. */
export function palmOf(model, s, curl = false) {
  model = bare(model); const key = s + (curl ? 'c' : ''); let c = PALMS.get(model); if (!c) PALMS.set(model, c = {}); if (c[key]) return c[key]; const W = [], id = {}; model.bones.forEach((b, i) => { W[i] = new V(...b.pos); if (b.parent >= 0) W[i].add(W[b.parent]); id[b.name] = i; }); const h = id['hand' + s], f = id['fing' + s]; if (h === undefined || f === undefined) return null;
  const r = W[f].clone().sub(W[h]), L = r.length(); r.normalize(); const n = (curl ? new V(0, 0, s === 'L' ? -1 : 1).cross(r) : new V(0, -1, 0).addScaledVector(r, r.y)).normalize(), k = new V().crossVectors(r, n), P = model.geo.attributes.position, J = model.geo.attributes.skinIndex, S = model.geo.attributes.skinWeight, t = new V(), B = [], K = [], Fg = [], ax = ['X', 'Y', 'Z', 'W'];
  for (let i = 0; i < P.count; i++) { let wh = 0, wf = 0; for (const a of ax) { const j = J['get' + a](i), w = S['get' + a](i); if (j === h) wh += w; else if (j === f) wf += w; } if (wh + wf < .6) continue; t.fromBufferAttribute(P, i).sub(W[h]); const a = t.dot(r) / L; if (a > .5 && a < 1.05) { B.push(t.dot(n)); if (a > .75) K.push(t.dot(k)); } if (wf > .5) Fg.push(t.dot(n)); }
  if (B.length < 12) return (c[key] = { r, n, k, L, skin: .016, side: 0, fat: .010 }); return (c[key] = { r, n, k, L, skin: Math.min(.05, Math.max(.008, mid2(B, .88))), side: K.length ? (mid2(K, .15) + mid2(K, .85)) / 2 : 0, fat: Fg.length > 8 ? Math.min(.02, (mid2(Fg, .85) - mid2(Fg, .15)) / 2) : .010 });
}
/** The hollow of a closed fist (rad: half as thick as what it holds) or, open, the middle of the palm; from the hand's own point. */
function hollow(o, rig, s, rad, open, up) { const g = rig.glove || rig.model, p = palmOf(g, s, !!up && !!g.extras?.fingers);          // new fingers (tools/rig/fingers.py) close straight about their joints and are fitted that way; the old mittens lie as they always lay
  if (!p) return new V(); if (up) { const f = fit(bare(rig.glove || rig.model), s, p, up, Math.max(.009, rad)); (rig.close ||= {})[s] = [f.fing / 74, f.tip / 85]; return f.at.clone().sub(o.points['hand' + s].position); } const a = open ? p.L * .82 : p.L - Math.max(.004, rad * .55), d = open ? p.skin : p.skin + rad * .72; return new V().addScaledVector(p.r, a).addScaledVector(p.n, d).addScaledVector(p.k, p.side).sub(o.points['hand' + s].position); }
/** Seats a haft in a fist so that hL / hR point it (heroes.js). */
function seat(o, rig, s, mesh, y = 0) {
  const g = rig.def.weapon[s] || rig.def.weapon.R, sg = s === 'L' ? 1 : -1, up = new V(g[0] * sg, g[1], g[2]).normalize(), i = (n) => rig.id[n + s] * 3, along = new V(rig.rw[i('fing')] - rig.rw[i('hand')], rig.rw[i('fing') + 1] - rig.rw[i('hand') + 1], rig.rw[i('fing') + 2] - rig.rw[i('hand') + 2]), k = mesh.scale, G = mesh.userData.g, hk = mesh.userData.hook, w = hk ? { x: 0, z: 0, r: .02 } : haft(G, y / k.y);
  const edge = along.addScaledVector(up, -along.dot(up)).normalize(), x = edge.clone().negate(), z = new V().crossVectors(x, up); mesh.quaternion.setFromRotationMatrix(m4.makeBasis(x, up, z)); if (TURN[G?.name]) mesh.quaternion.multiply(q1.setFromAxisAngle(tmp.set(0, 1, 0), TURN[G.name] * Math.PI / 180)); mesh.userData.mid = new V(w.x * k.x, y, w.z * k.z); mesh.position.copy(hollow(o, rig, s, w.r * (k.x + k.z) / 2, false, up)); if (hk) hook(mesh); else mesh.position.sub(tmp.copy(mesh.userData.mid).applyQuaternion(mesh.quaternion)); o.points['hand' + s].add(mesh); return mesh;
}
/** A boomerang is not held by its middle, there is nothing there: the fist closes round one arm of it, a hand's breadth from the tip; the elbow stands beyond the fist and the other arm points forwards, clear of the wrist. */
function hook(mesh) {
  const g = mesh.userData.g, k = mesh.scale; if (!g.hook) {
    const P = g.geo.attributes.position, b = g.geo.boundingBox, e = new V(b.max.x, b.min.y, 0), d = new V(0, b.max.y, 0).sub(e), l = d.length(); d.normalize(); const mid = (t) => { const m = new V(); let n = 0; for (let i = 0; i < P.count; i++) { tmp.fromBufferAttribute(P, i); if (tmp.x < 0) continue; const a = tmp.clone().sub(e).dot(d) / l; if (Math.abs(a - t) < .07) { m.add(tmp); n++; } } return n ? m.multiplyScalar(1 / n) : e.clone().addScaledVector(d, l * t); };
    const a = mid(.1), at = mid(.17), c = mid(.44), up = c.sub(a).setZ(0).normalize(), W = [9, -9], Z = [9, -9], side = new V(up.y, -up.x, 0); for (let i = 0; i < P.count; i++) { tmp.fromBufferAttribute(P, i); if (tmp.x < 0 || Math.abs(tmp2.copy(tmp).sub(e).dot(d) / l - .17) > .05) continue; const w = tmp2.copy(tmp).sub(at).dot(side); W[0] = Math.min(W[0], w); W[1] = Math.max(W[1], w); Z[0] = Math.min(Z[0], tmp.z); Z[1] = Math.max(Z[1], tmp.z); }
    if (W[1] > W[0]) { at.addScaledVector(side, (W[0] + W[1]) / 2); at.z = (Z[0] + Z[1]) / 2; } g.hook = { at, up, len: l * .85 }; }          // the middle of the board, not of its corners: those stand thicker on the carved side
  const { at, up, len } = g.hook, u = up.clone().multiply(k).normalize(); mesh.quaternion.multiply(q1.setFromUnitVectors(u, UP)); mesh.userData.q0 = mesh.quaternion.clone(); mesh.userData.p0 = mesh.position.clone(); mesh.userData.at0 = at; mesh.position.sub(tmp.copy(at).multiply(k).applyQuaternion(mesh.quaternion)); mesh.userData.up = u; mesh.userData.len = len * k.y;
}
const FRONTS = new WeakMap();
/** How far forward a shield's face stands at (x, y): a coarse map, made once. */
function front(g, x, y) {
  let M = FRONTS.get(g); const b = g.geo.boundingBox, N = 12, sx = (b.max.x - b.min.x) / N, sy = (b.max.y - b.min.y) / N; if (!M) { M = new Float32Array(N * N).fill(-9); const P = g.geo.attributes.position, I = g.geo.index; for (let f = 0; f < I.count; f += 3) { let X = 0, Y = 0, Z = 0; for (let k = 0; k < 3; k++) { const i = I.getX(f + k); X += P.getX(i) / 3; Y += P.getY(i) / 3; Z += P.getZ(i) / 3; } const c = Math.min(N - 1, ((X - b.min.x) / sx) | 0) + Math.min(N - 1, ((Y - b.min.y) / sy) | 0) * N; M[c] = Math.max(M[c], Z); } FRONTS.set(g, M); }
  let z = 9; const cx = Math.floor((x - b.min.x) / sx), cy = Math.floor((y - b.min.y) / sy); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const X = cx + i, Y = cy + j; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const v = M[X + Y * N]; if (v > -8) z = Math.min(z, v); } return z > 8 ? b.max.z : z;
}
/** Is there board at all at (x, y)? */
const board = (g, x, y) => { front(g, 0, 0); const M = FRONTS.get(g), b = g.geo.boundingBox, i = Math.floor((x - b.min.x) / (b.max.x - b.min.x) * 12), j = Math.floor((y - b.min.y) / (b.max.y - b.min.y) * 12); return i >= 0 && j >= 0 && i < 12 && j < 12 && M[i + j * 12] > -8; };
export { front as face, board as boards };
/** The points of everything a hero wears, as he stood when it was made, measured from one of his bones; arms and hands are left out, they are never where they were then. each(x, y, z, the bone that has most of it, where the left hip joint and the neck are, which suit it is of). fine: not only the corners: over broad pieces (a parasol, a tail) a point every so many metres, and where it lies on him, not on the one it was made for. */
function cloth(rig, bone, each, fine) {
  for (const [m, g] of rig.wears?.() || [[rig.model, rig.model.geo]]) {
    const W = [], P = m.geo.attributes.position, J = m.geo.attributes.skinIndex, K = m.geo.attributes.skinWeight, I = g.index.array, [a, n] = g.lod || [0, I.length]; let o = null, th = null, nk = null; m.bones.forEach((b, i) => { W[i] = new V(...b.pos); if (b.parent >= 0) W[i].add(W[b.parent]); if (b.name === bone) o = W[i]; if (b.name === 'thighL') th = W[i]; if (b.name === 'neck') nk = W[i]; }); if (!o) continue; const leg = th ? th.clone().sub(o) : new V(), neck = nk ? nk.clone().sub(o) : new V();
    const limb = m.bones.map((b) => /^(arm|fore|hand|fing|tip)/.test(b.name)), inv = fine && (rig.model.fits?.get(m) || m.inverses), H = {}; if (fine) { const U = []; rig.model.bones.forEach((b, i) => { U[i] = H[b.name] = new V(...b.pos); if (b.parent >= 0) U[i].add(U[b.parent]); }); } const on = (v) => { const p = new V(); let s = 0; for (let c = 0; c < 4; c++) { const j = J.getComponent(v, c), k = K.getComponent(v, c), h = H[m.bones[j].name]; if (!(k > 0) || !h) continue; p.addScaledVector(tmp.fromBufferAttribute(P, v).applyMatrix4(inv[j]).add(h), k); s += k; } return p.multiplyScalar(1 / (s || 1)).sub(H[bone]); };          // hung on his own bones, as he stood when he was made
    for (let i = a; i < a + n; i += 3) { const v = I[i]; let w = 0, best = 0, most = ''; for (const c of ['X', 'Y', 'Z', 'W']) { const j = J['get' + c](v), k = K['get' + c](v); if (limb[j]) w += k; if (k > best) { best = k; most = m.bones[j].name; } } if (w >= .4) continue; if (!fine) { each(P.getX(v) - o.x, P.getY(v) - o.y, P.getZ(v) - o.z, most, leg, neck, m.name); continue; } const [A, B, C] = [0, 1, 2].map((k) => on(I[i + k])), N = Math.min(24, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / fine)); for (let p = 0; p <= N; p++) for (let q = 0; q <= N - p; q++) { const r = 1 - (p + q) / N, a1 = p / N, a2 = q / N; each(A.x * r + B.x * a1 + C.x * a2, A.y * r + B.y * a1 + C.y * a2, A.z * r + B.z * a1 + C.z * a2, most, leg, neck, m.name); } }
  }
}
/** Where a hafted weapon hangs at the left hip, in the frame of the hips: the grip before the belt, the head behind the thigh, both just outside the cloth. at: height and place of the grip (y, z), way: where the haft goes (y, z). */
function hip(rig, m, { at = [-.02, .11], way = [-.88, -.47] } = {}) {
  const b = m.userData.g.geo.boundingBox, k = m.scale, top = b.max.y * k.y, wide = Math.max(b.max.x, -b.min.x) * k.x, fat = Math.max(b.max.z, -b.min.z) * k.z, l = Math.hypot(...way), uy = way[0] / l, uz = way[1] / l, L = []; let A = .13, B = .15;
  cloth(rig, 'hips', (x, y, z, of, leg) => {
    if (x < .04) return; let t = (y - at[0]) * uy + (z - at[1]) * uz, d = Math.abs((y - at[0]) * uz - (z - at[1]) * uy);
    if (/^(thigh|shin|foot|sk)/.test(of)) { const r = Math.hypot(y - leg.y, z - leg.z), by = at[0] - leg.y, bz = at[1] - leg.z, h = by * uy + bz * uz, q = h * h - (by * by + bz * bz - r * r); if (q > 0 && y < leg.y) { const k = -h + Math.sqrt(q); if (Math.abs(Math.atan2(at[1] + uz * k - leg.z, -(at[0] + uy * k - leg.y)) - Math.atan2(z - leg.z, leg.y - y)) < .75) { t = k; d = 0; } } }          // what goes with the leg swings past the haft: it counts wherever it comes to lie
    if (t > -.16 && t < .20 && d < .05) A = Math.max(A, x + .032); if (t > top - .26 && t < top + .02 && d < wide + .01) B = Math.max(B, x + fat + .008); else if (t > .12 && t < top && d < .035) L.push([t, x + .03]);
  });
  A = Math.min(A, .36); B = Math.min(B, .50); let up = 0; const far = top - .12; for (const [t, x] of L) up = Math.max(up, x - (A + (B - A) * t / far)); up = Math.min(up, .08); const u = new V((B - A) / far, uy, uz).normalize(), z = new V(1, 0, 0).addScaledVector(u, -u.x).normalize(), q = new THREE.Quaternion().setFromRotationMatrix(m4.makeBasis(new V().crossVectors(u, z), u, z)), mid = m.userData.mid || new V();
  return { q, u, p: new V(A + up, at[0], at[1]).sub(mid.clone().setY(0).applyQuaternion(q)) /* by its own middle, not by where the fist was */, g: new V(A + up, at[0], at[1]) };
}
/** Keep the normal parent and grip. Restore them before solving the next frame, so
 * swapping outfits or interrupting a draw never leaves a weapon behind. */
function mounts(o, rig, hold, profile) {
  const chest = o.byName.chest, slots = [], inv = new THREE.Matrix4(), target = new THREE.Matrix4();
  const pos = new V(), rot = new THREE.Quaternion(), scale = new V();
  // Follow the moving handle with the whole arm through the hand-off. Turning
  // about the shoulder keeps the elbow bend and wrist limits of the solved pose.
  // Preserve the weapon path independently of the hand that normally parents it.
  const grip = new V(), origin = new V(), from = new V(), to = new V();
  const swing = new THREE.Quaternion(), parent = new THREE.Quaternion(), weapon = new THREE.Matrix4();
  function follow(m, s, k) {
    const arm = o.byName['arm' + s], hand = o.byName['fing' + s] || o.byName['hand' + s];
    hand.getWorldPosition(from);
    arm.getWorldPosition(origin);
    arm.parent.getWorldQuaternion(parent).invert();
    m.updateWorldMatrix(true, false);
    weapon.copy(m.matrixWorld);
    to.copy(grip).applyMatrix4(weapon).sub(origin).applyQuaternion(parent).normalize();
    from.sub(origin).applyQuaternion(parent).normalize();
    swing.setFromUnitVectors(from, to);
    const a = Math.min(1, (1 - k) / .48);
    const weight = a * a * (3 - 2 * a);
    arm.quaternion.slerp(swing.multiply(arm.quaternion), weight);
    m.parent.updateWorldMatrix(true, false);
    // A rigid arm cannot change length. Keep the grip in the palm until the
    // release, allowing a spear to slide lengthwise through the hand.
    hand.getWorldPosition(from).sub(to.copy(grip).applyMatrix4(weapon));
    if (profile.pole && s === 'R') {
      to.set(0, 1, 0).transformDirection(weapon);
      from.addScaledVector(to, -from.dot(to));
    }
    weapon.elements[12] += from.x * weight;
    weapon.elements[13] += from.y * weight;
    weapon.elements[14] += from.z * weight;
    weapon.premultiply(inv.copy(m.parent.matrixWorld).invert()).decompose(m.position, m.quaternion, scale);
  }
  // The back as a relief: how far everything he wears stands out behind the chest's own point, in fields of 1.5 cm.
  // Each item is laid on that relief where it really hangs, leaning as its own weight pulls it: it touches above and below
  // its middle, like a thing on a strap. What already hangs there (quiver, the first of two weapons) is ground for the next one.
  const CELL = .015, WIDE = 100, HIGH = 150, LOW = -1.35;
  const ground = new Float32Array(WIDE * HIGH).fill(-9), hair = ground.slice();
  const cell = (u, v) => {
    const i = Math.round(u / CELL) + WIDE / 2, j = Math.round((v - LOW) / CELL);
    return i < 0 || j < 0 || i >= WIDE || j >= HIGH ? -1 : i + j * WIDE;
  };
  // As he stood when he was made, hung on his own bones: every point once, and of the triangles only those behind him.
  const born = {}; rig.model.bones.forEach((b, i) => { born[b.name] = new V(...b.pos); if (b.parent >= 0) born[b.name].add(born[rig.model.bones[b.parent].name]); });
  for (const [m, g] of rig.wears?.() || [[rig.model, rig.model.geo]]) {
    const { position: P, skinIndex: J, skinWeight: K } = m.geo.attributes, I = g.index.array, [a, n] = g.lod || [0, I.length], inv = rig.model.fits?.get(m) || m.inverses;
    const X = new Float32Array(P.count * 3), of = new Int16Array(P.count).fill(-1), home = m.bones.map((b) => born[b.name]);
    // Loose tails give way, under a pole more than under a board; plate and coat do not.
    const kind = m.bones.map((b) => (/^(foot|toe|shin|scarf|arm|fore|hand|fing|tip)/.test(b.name) ? 0 : /^head/.test(b.name) ? 2 : /^sk/.test(b.name) ? 3 : 1)), give = profile.pole ? .06 : .02;
    const one = (i) => {
      if (of[i] >= 0) return; let x = 0, y = 0, z = 0, all = 0, most = 0;
      for (let c = 0; c < 4; c++) { const w = K.getComponent(i, c), j = J.getComponent(i, c); if (!(w > 0) || !home[j]) continue; tmp.fromBufferAttribute(P, i).applyMatrix4(inv[j]).add(home[j]); x += tmp.x * w; y += tmp.y * w; z += tmp.z * w; all += w; if (w > most) { most = w; of[i] = j; } }
      if (of[i] < 0) of[i] = 0; X[i * 3] = x / (all || 1) - born.chest.x; X[i * 3 + 1] = y / (all || 1) - born.chest.y; X[i * 3 + 2] = z / (all || 1) - born.chest.z;
    };
    for (let f = a; f < a + n; f += 3) {
      const p = I[f], q = I[f + 1], r = I[f + 2]; one(p); one(q); one(r); const t = kind[of[p]], A = p * 3, B = q * 3, C = r * 3; if (!t || Math.min(X[A + 2], X[B + 2], X[C + 2]) > -.02) continue;
      const N = Math.min(24, Math.ceil(Math.max(Math.abs(X[A] - X[B]), Math.abs(X[A] - X[C]), Math.abs(X[B] - X[C]), Math.abs(X[A + 1] - X[B + 1]), Math.abs(X[A + 1] - X[C + 1]), Math.abs(X[B + 1] - X[C + 1])) / CELL)) || 1, G = t === 2 ? hair : ground, soft = t === 3 ? give : 0;
      for (let i = 0; i <= N; i++) for (let j = 0; j <= N - i; j++) { const v = i / N, w = j / N, u = 1 - v - w, c = cell(X[A] * u + X[B] * v + X[C] * w, X[A + 1] * u + X[B + 1] * v + X[C + 1] * w); if (c >= 0) G[c] = Math.max(G[c], -(X[A + 2] * u + X[B + 2] * v + X[C + 2] * w) - soft); }
    }
  }
  const e1 = new V(), e2 = new V(), e3 = new V(), at = new V();
  // Every point of a thing as it lies there: each(u, v, how far out behind).
  const surface = (g, M, each) => {
    const P = g.geo.attributes.position, I = g.geo.index, n = g.extras?.lods?.[0]?.[1] ?? I.count;
    for (let f = 0; f < n; f += 3) {
      e1.fromBufferAttribute(P, I.getX(f)).applyMatrix4(M);
      e2.fromBufferAttribute(P, I.getX(f + 1)).applyMatrix4(M).sub(e1);
      e3.fromBufferAttribute(P, I.getX(f + 2)).applyMatrix4(M).sub(e1);
      const N = Math.min(40, Math.ceil(Math.max(e2.length(), e3.length(), e2.distanceTo(e3)) / CELL)) || 1;
      for (let i = 0; i <= N; i++) for (let j = 0; j <= N - i; j++) {
        at.copy(e1).addScaledVector(e2, i / N).addScaledVector(e3, j / N);
        each(at.x, at.y, -at.z);
      }
    }
  };
  if (hold.back) {
    chest.updateWorldMatrix(true, false); hold.back.updateWorldMatrix(true, false);
    target.copy(chest.matrixWorld).invert().multiply(hold.back.matrixWorld);
    surface(hold.back.userData.g, target, (u, v, d) => { const c = cell(u, v); if (c >= 0) ground[c] = Math.max(ground[c], d); });
  }
  const toHips = born.chest.clone().sub(born.hips);
  for (const s of profile.over ? ['L', 'R'] : ['R', 'L']) {
    const m = hold[s], mount = profile[s];
    if (!m || !mount || !m.parent) continue;
    const [x, y, roll, gap, bone = 'chest', lean = .3] = mount, turn = new THREE.Quaternion().setFromAxisAngle(new V(0, 0, 1), roll * Math.PI / 180);
    const box = m.userData.g.geo.boundingBox, mid = box.getCenter(new V()).multiply(m.scale);
    // Shield fronts face away from the back. The lute faces out as well.
    if ((rig.def.left === 'shield' && s === 'L') || rig.def.left === 'lute') turn.multiply(q1.setFromAxisAngle(UP, Math.PI));
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new V(), put = (k, out) => {
      q.setFromAxisAngle(e1.set(1, 0, 0), Math.atan(k)).multiply(turn);
      p.set(x, y, -out).sub(at.copy(mid).applyQuaternion(q)); M.compose(p, q, m.scale);
    };
    const hull = profile.sheath && hold.sheath, skin = (each) => { surface(m.userData.g, M, each); if (hull) surface(hull.userData.g, M, each); };          // what it sleeps in hangs in the same frame, and lies on him before the blade does
    const half = box.getSize(new V()).y * m.scale.y * .5; let best = [9, 0, 9];          // how far out, how far aslant, what that is worth
    // Its two faces, field by field, as it hangs straight; leaning, each field goes in or out by its height.
    const near = new Map(), far = new Map(); put(0, 0);
    skin((u, v, d) => { const c = cell(u, v); if (c < 0) return; if (!(near.get(c) < d)) near.set(c, d); if (!(far.get(c) > d)) far.set(c, d); });
    // k: how far its upper end leans in towards him, for every metre up.
    for (let i = -6; i <= 6; i++) {
      const k = lean * i / 6; let need = -9;
      for (const [c, d] of near) {
        const in1 = k * (Math.floor(c / WIDE) * CELL + LOW - y);
        if (ground[c] > -.5) need = Math.max(need, ground[c] - d + in1 + gap);
        // Long hair is pressed flat under a board and never comes out through it. It falls over a pole.
        if (!profile.pole && hair[c] > -.5) need = Math.max(need, hair[c] - far.get(c) + in1 + .012);
      }
      // What hangs on the back swings in below until it touches; only what is on the belt may lie aslant on his seat.
      const cost = need + (k > 0 && bone === 'chest' ? k * Math.min(half, .30) * .8 : Math.abs(k) * .03);
      if (need > -8 && cost < best[2]) best = [need, k, cost];
    }
    if (best[0] > 8) best = [.13, 0];
    put(best[1], best[0]);
    skin((u, v, d) => { const c = cell(u, v); if (c >= 0) ground[c] = Math.max(ground[c], d); });
    if (bone === 'hips') p.add(toHips);
    if (hull) { put(best[1], best[0]); if (bone === 'hips') M.setPosition(p.add(toHips)); if (s === 'R') { M.decompose(hull.position, hull.quaternion, hull.scale); hull.visible = true; } else { hull.updateMatrix(); hull.children.find((c) => c.name === 'other').matrix.copy(hull.matrix).invert().multiply(M); } }
    slots.push({ m, s, bone: o.byName[bone], mount: new THREE.Matrix4().compose(p, q, new V(1, 1, 1)), p: new V(), q: new THREE.Quaternion() });
  }
  return {
    restore() {
      for (const item of slots) if (item.saved) {
        item.m.position.copy(item.p); item.m.quaternion.copy(item.q); item.saved = false;
      }
    },
    update() {
      if (!rig.away.R && !rig.away.L) return;
      chest.updateWorldMatrix(true, false);
      for (const item of slots) {
        const { m, s } = item, k = rig.away[s];
        if (!k || !m.parent) continue;
        const guide = k < .999 && ((s === 'L' && (rig.def.left === 'shield' || profile.pole || profile.goblet)) || ((profile.blade || (profile.pole && /shield|both/.test(rig.def.left))) && s === 'R'));
        if (guide) m.worldToLocal((o.byName['fing' + s] || o.byName['hand' + s]).getWorldPosition(grip));
        item.p.copy(m.position); item.q.copy(m.quaternion); item.saved = true;
        m.parent.updateWorldMatrix(true, false);
        inv.copy(m.parent.matrixWorld).invert();
        item.bone.updateWorldMatrix(true, false);
        target.multiplyMatrices(item.bone.matrixWorld, item.mount);
        const arc = Math.sin(k * Math.PI);
        if (arc > .001) {
          const dir = s === 'L' || rig.def.left === 'bow' ? 1 : -1;
          // The hand-to-mount lerp below multiplies the offset by k as well.
          const wide = profile.pole || profile.blade || profile.goblet;
          const reach = profile.near ?? (profile.lute ? .55 : profile.belt ? .12 : profile.crescents ? .39 : wide ? .47 : .34);
          const lift = profile.near !== undefined ? .02 : profile.lute ? -.14 : profile.belt || profile.crescents ? .02 : .16;
          pos.set(dir * reach, lift, 0).transformDirection(chest.matrixWorld).multiplyScalar(reach * arc / k);
          target.elements[12] += pos.x; target.elements[13] += pos.y; target.elements[14] += pos.z;
        }
        target.premultiply(inv).decompose(pos, rot, scale);
        m.position.lerp(pos, k); m.quaternion.slerp(rot, k);
        if (guide) follow(m, s, k);
      }
    },
  };
}

/** Where a sword hangs across the back, in the frame of the chest: at: its guard (behind which shoulder, how high), way: where the blade goes; as deep as cloth and collar need. */
function slung(rig, m, { at = [-.13, .17], way = [.56, -.83], off = .03 } = {}) {
  const b = m.userData.g.geo.boundingBox, l = Math.hypot(...way), ux = way[0] / l, uy = way[1] / l, far = b.max.y * m.scale.y; let A = -.10, B = -.10; cloth(rig, 'chest', (x, y, z, of) => { if (/^(head|sk|thigh|shin|foot|scarf)/.test(of)) return; const t = (x - at[0]) * ux + (y - at[1]) * uy, d = Math.abs((x - at[0]) * uy - (y - at[1]) * ux); if (d > .05) return; if (t > -.22 && t < .16) A = Math.min(A, z); else if (t < Math.min(.62, far)) B = Math.min(B, z); });
  A = Math.max(A, -.24) - off; B = Math.max(B, -.28) - off; const u = new V(ux, uy, (B - A) / .40).normalize(), z = new V(0, 0, -1).addScaledVector(u, u.z).normalize(), q = new THREE.Quaternion().setFromRotationMatrix(m4.makeBasis(new V().crossVectors(u, z), u, z)), mid = m.userData.mid || new V(); return { bone: 'chest', q, u, p: new V(at[0], at[1], A).sub(mid.clone().applyQuaternion(q)), g: new V(at[0], at[1], A) };
}
/** A scabbard strapped across the back, and the sword in it: both are made in one frame (tools/forge/ninja_arms.py), so one place does for both. at, q: where their own point is in the frame of the chest, measured on the suit it was made for; another suit pushes it off as far as it stands out, and tilts it. wide: how stout the scabbard is: as much as the broadest of the three blades needs to lie in it as it is (a blade is never made narrower for it: that was a sword that shrank as it was put away). tails: the suit whose scarf falls over it: the upper half of its tails hangs on the chest itself, and what stands off further than three centimetres is that, not his back. */
function strapped(rig, { at, q, wide = [1.46, 1.2], tails }) {
  const Q = new THREE.Quaternion(...q), I = Q.clone().invert(), p = new V(...at), B = Array.from({ length: 8 }, () => []); cloth(rig, 'chest', (x, y, z, of, leg, neck, suit) => { if (/^(head|sk|thigh|shin|foot|scarf)/.test(of)) return; tmp.set(x, y, z).sub(p).applyQuaternion(I); if (tmp.y > .22 && tmp.y < .96 && Math.abs(tmp.x) < .045 && !(suit === tails && tmp.z > .03)) B[((tmp.y - .22) / .10) | 0].push(tmp.z); }, .015);
  const need = B.map((L, k) => [.27 + k * .10, L.length > 5 ? Math.max(0, L.sort((a, b) => a - b)[Math.floor(L.length * .97)] + .024) : 0]); let best = [9, 0, 0]; for (const k of [0, -.06, .06, -.12, .12, -.18, .18, -.24, .24]) { const z = Math.max(...need.map(([y, h]) => h - k * y)), m = z + k * .55; if (m < best[0] - .004) best = [m, z, k]; }          // it lies on what stands out furthest above and below, aslant if one of them stands out less; the tips of feathers and fur give way
  p.addScaledVector(tmp.set(0, 0, 1).applyQuaternion(Q), Math.min(.28, best[1])); Q.multiply(q1.setFromAxisAngle(tmp.set(1, 0, 0), Math.atan(best[2]))); return { bone: 'chest', q: Q, u: new V(0, 1, 0).applyQuaternion(Q), p, g: p, wide };
}
/** How high above its lower end a hand lies on a weapon: `up`, or as much more as a stout pommel needs. Fingers go round a haft; round a knob with a cross on it they stood off like claws. */
function clear(g, up) {
  const P = g.geo.attributes.position, I = g.geo.index, n = g.extras?.lods?.[0]?.[1] ?? I.count, lo = g.geo.boundingBox.min.y, out = new Float32Array(20); for (let i = 0; i < n; i++) { const q = I.getX(i), k = Math.floor((P.getY(q) - lo) / .01); if (k < 20) out[k] = Math.max(out[k], Math.hypot(P.getX(q), P.getZ(q))); }
  let y = up; while (y < up + .07 && Math.max(...out.slice(Math.floor((y - .02) / .01), Math.ceil((y + .02) / .01))) > .045) y += .01; return lo + y;
}
const PLATES = new WeakMap(), NX = 40, NY = 54;
/** The face of a shield, finely: how far forward it stands at every place, the lowest of the places round it (so it reaches a finger's breadth over its own rim), and -9 where there is no board. */
function plate(g) {
  let M = PLATES.get(g); if (M) return M; const P = g.geo.attributes.position, I = g.geo.index, b = g.geo.boundingBox, sx = (b.max.x - b.min.x) / NX, sy = (b.max.y - b.min.y) / NY, R = new Float32Array(NX * NY).fill(-9), a = new V(), c = new V(), d = new V();
  for (let f = 0; f < I.count; f += 3) { a.fromBufferAttribute(P, I.getX(f)); c.fromBufferAttribute(P, I.getX(f + 1)); d.fromBufferAttribute(P, I.getX(f + 2)); const m = Math.min(60, Math.ceil(Math.max(Math.abs(a.x - c.x), Math.abs(a.x - d.x), Math.abs(c.x - d.x)) / sx + Math.max(Math.abs(a.y - c.y), Math.abs(a.y - d.y), Math.abs(c.y - d.y)) / sy) + 1); for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const u = i / m, v = j / m, w = 1 - u - v, k = Math.min(NX - 1, ((a.x * w + c.x * u + d.x * v - b.min.x) / sx) | 0) + Math.min(NY - 1, ((a.y * w + c.y * u + d.y * v - b.min.y) / sy) | 0) * NX, z = a.z * w + c.z * u + d.z * v; if (z > R[k]) R[k] = z; } }
  M = new Float32Array(NX * NY).fill(-9); for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { let z = 9; for (let j = Math.max(0, y - 1); j <= Math.min(NY - 1, y + 1); j++) for (let i = Math.max(0, x - 1); i <= Math.min(NX - 1, x + 1); i++) { const v = R[i + j * NX]; if (v > -8 && v < z) z = v; } if (z < 9) M[x + y * NX] = z; }
  PLATES.set(g, M); return M;
}
/** Where a shield hangs on the back, in the frame of the chest: its face to the rear, its upper rim at the nape, lying against whatever he has there, as a board lies that is pulled in by its strap: on his shoulders above, on his seat below. y: how far below the chest's own point its middle hangs, roll: how far its foot swings to his right, in degrees.
 *  lie(dt, lag) says it for this moment. What stands out furthest on him is followed, each point with the bones it hangs on; what comes nearer (a thigh, an elbow, a coat tail) pushes the shield off at once, and the room it has made closes again slowly. lag: how far it is behind the body, in radians. */
function back(rig, m, { y = -.24, roll = 9 } = {}) {
  const g = m.userData.g, k = m.scale, B = g.geo.boundingBox, H = B.max.y * k.y, M = plate(g), wx = NX / (B.max.x - B.min.x) / k.x, wy = NY / (B.max.y - B.min.y) / k.y, x0 = B.min.x * k.x, y0 = B.min.y * k.y, cr = Math.cos(roll * Math.PI / 180), sr = Math.sin(roll * Math.PI / 180), ROOM = .009, GIVE = .010, IN = .28, OUT = .32, SIDE = .10, COST = .06, RIM = 3; y = Math.max(y, Math.min(-.10, H - .68)); if (H > .46) roll = Math.min(roll, 4);          // a tall one hangs higher and straighter: his heels come up behind him when he runs, and its foot is between them
  const S = points(rig), n = S.length, X = new Float64Array(n * 3), CX = 22, CY = 38, G = new Float64Array(CX * CY * 4).fill(-9), N = new Float64Array(CX * CY * 3), ch = rig.id.chest, C = new V(0, y, 0), res = { p: new V(), q: new THREE.Quaternion() }, E = new THREE.Euler(0, Math.PI, 0); let c = 0, P0 = null, R0 = 0, S0 = 0, odd = 0;
  /** What is under the board when it leans by p (for every metre up) and turns by r (for every metre to the side): how far each thing stands out behind its face. */
  const under = (p, r) => { const a = Math.atan(p), b = Math.atan(r * Math.cos(a)), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); let top = -9, d = 0; for (let i = 0; i < G.length; i += 4) { const z = G[i + 2]; if (z < -.6) continue; const x = G[i], u = G[i + 1] - C.y, u1 = u * ca + z * sa, z1 = z * ca - u * sa, x1 = x * cb + z1 * sb, i1 = ((x1 * cr + u1 * sr - x0) * wx) | 0, j1 = ((u1 * cr - x1 * sr - y0) * wy) | 0; if (j1 < 0 || j1 >= NY) continue; let f = i1 < 0 || i1 >= NX ? -9 : M[i1 + j1 * NX]; if (f < -8 && G[i + 3]) for (let q = 1; q <= RIM && f < -8; q++) { const i2 = i1 + (i1 > NX / 2 ? -q : q); if (i2 >= 0 && i2 < NX) f = M[i2 + j1 * NX]; } if (f < -8) continue; const e = z1 * cb - x * sb - f * k.z; N[d] = x1; N[d + 1] = u1; N[d + 2] = e; d += 3; if (e > top) top = e; } c = 0; for (let i = 0; i < d; i += 3) if (N[i + 2] > top - .22) { N[c] = N[i]; N[c + 1] = N[i + 1]; N[c + 2] = N[i + 2]; c += 3; } return top; };          // what lies deeper than a span does not matter; an arm has its girth: it counts so many cells beyond the rim too, or an elbow that swings by comes through the edge of the board
  /** Of all the ways it can lie without anything coming through, the one that is nearest at the middle: something carries it above and something below, or it leans in as far as it may. */
  const rests = (p = 0, r = 0) => {
    for (let go = 0; go < 2; go++) { if (under(p, r) < -8) return [.05, 0, 0];
      const lean = (r1) => { let lo = -IN - p, hi = OUT - p, e = 0; for (let q = 0; q < 9; q++) { const t = (lo + hi) / 2; let u = 0; e = -9; for (let i = 0; i < c; i += 3) { const d = N[i + 2] - t * N[i + 1] - r1 * N[i]; if (d > e) { e = d; u = N[i + 1]; } } if (u > 0) lo = t; else hi = t; } lean.p = (lo + hi) / 2; return e + Math.abs(r1 + r) * COST; };
      let lo = -SIDE - r, hi = SIDE - r, a = hi - (hi - lo) * .618, b = lo + (hi - lo) * .618, fa = lean(a), fb = lean(b); for (let q = 0; q < 7; q++) { if (fa < fb) { hi = b; b = a; fb = fa; a = hi - (hi - lo) * .618; fa = lean(a); } else { lo = a; a = b; fa = fb; b = lo + (hi - lo) * .618; fb = lean(b); } }
      const r1 = (lo + hi) / 2; lean(r1); p += lean.p; r += r1; } return [under(p, r), p, r]; };
  /** Where he is now goes on to a map of what was there a moment ago: that sinks back at `gone` metres a second. */
  const mark = (gone, i0 = 0, by = 1, head = true) => { for (let i = 2; i < G.length; i += 4) G[i] -= gone; for (let i = i0; i < n; i += by) { if (!head && S[i].head) continue; const x = X[i * 3], u = X[i * 3 + 1], z = X[i * 3 + 2], a = Math.floor(x / .04 + CX / 2), b = Math.floor(u / .04 + 24), j = (a + b * CX) * 4; if (a < 0 || b < 0 || a >= CX || b >= CY || z < G[j + 2]) continue; G[j] = x; G[j + 1] = u; G[j + 2] = z; G[j + 3] = S[i].arm; } };
  { const cb = Math.cos(.30), sb = Math.sin(.30), W = rig.rw, o = ch * 3, nk = rig.id.neck * 3, ny = W[nk + 1] - W[o + 1], nz = W[nk + 2] - W[o + 2]; S.forEach((s, i) => { let [x, a, z] = s.at; if (s.head) { const dy = a - ny, dz = z - nz; a = ny + dy * cb + dz * sb; z = nz + dz * cb - dy * sb; } X[i * 3] = -x; X[i * 3 + 1] = a; X[i * 3 + 2] = s.arm ? -9 : -z; }); for (let low = 0; low < .145; low += .02) { C.y = y - low; G.fill(-9); mark(0, 0, 1, false); const s = rests()[0]; mark(0); if (rests()[0] < s + .006) break; } G.fill(-9); }          // a head goes back as far as he looks up out of a run, and what stands on the helmet with it: a helmet that reaches back sends the shield lower down
  return { rest() { P0 = null; G.fill(-9); }, lie(dt, lag = 0) {
    const P = rig.wp, Q = rig.wq, o = ch * 3, q = ch * 4, qx = -Q[q], qy = -Q[q + 1], qz = -Q[q + 2], qw = Q[q + 3];
    const by = P0 === null ? 1 : 2; odd = by > 1 ? 1 - odd : 0; for (let i = odd; i < n; i += by) { const s = S[i], B = s.b, L = s.l; let x = 0, yy = 0, z = 0; for (let j = 0; j < B.length; j++) { const b = B[j], u = b * 4, w = L[j * 4 + 3], lx = L[j * 4], ly = L[j * 4 + 1], lz = L[j * 4 + 2], ax = Q[u], ay = Q[u + 1], az = Q[u + 2], aw = Q[u + 3], tx = 2 * (ay * lz - az * ly), ty = 2 * (az * lx - ax * lz), tz = 2 * (ax * ly - ay * lx); x += w * (P[b * 3] + lx + aw * tx + ay * tz - az * ty); yy += w * (P[b * 3 + 1] + ly + aw * ty + az * tx - ax * tz); z += w * (P[b * 3 + 2] + lz + aw * tz + ax * ty - ay * tx); }
      x -= P[o]; yy -= P[o + 1]; z -= P[o + 2]; const tx = 2 * (qy * z - qz * yy), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * yy - qy * x); X[i * 3] = -(x + qw * tx + qy * tz - qz * ty); X[i * 3 + 1] = yy + qw * ty + qz * tx - qx * tz; X[i * 3 + 2] = -(z + qw * tz + qx * ty - qy * tx); }          // every other point this time, the rest the next: two neighbours are never far apart
    mark((rig.moveW > .1 ? .10 : .12) * dt, odd, by); const [, p, r] = rests(P0 || 0, R0), soft = P0 === null ? 1 : 1 - Math.exp(-14 * dt); P0 = (P0 || 0) + (p - (P0 || 0)) * soft; R0 += (r - R0) * soft; const off = Math.max(0, -lag), now = Math.max(-.1, under(P0, R0)); S0 = Math.max(now - GIVE, S0 + (now - S0) * soft); const s = S0 + ROOM + off * H, a = Math.atan(P0 - off), b = Math.atan(R0 * Math.cos(a));
    res.q.setFromEuler(E).multiply(q1.setFromAxisAngle(tmp2.set(1, 0, 0), a)).multiply(q1.setFromAxisAngle(tmp2.set(0, 1, 0), -b)).multiply(q1.setFromAxisAngle(tmp2.set(0, 0, 1), roll * Math.PI / 180)); res.p.copy(C).add(tmp2.set(0, 0, s).applyQuaternion(res.q)); return res;
  } };
}
/** The points of what he wears that may touch what hangs on his back, one for each place on each bone, the one furthest out: at (from the chest's own point, as he stood when he was made), b (their bones), l (where they are from each of these, and how much of them it has). Between two points far apart some of the edge counts too. Shins and boots are not among them: a heel kicked up behind him is behind what hangs there, not in it. */
function points(rig) {
  const M = new Map(), W = rig.rw, c = rig.id.chest * 3, v = new V(), at = (n) => new V(W[rig.id[n] * 3], W[rig.id[n] * 3 + 1], W[rig.id[n] * 3 + 2]), limb = {}; for (const [a, b] of [['arm', 'fore'], ['fore', 'hand']]) for (const s of 'LR') { const o = at(a + s), u = at(b + s).sub(o); limb[rig.id[a + s]] = { o, u: u.normalize(), e: new V(0, 0, 1), f: new V().crossVectors(u, new V(0, 0, 1)).normalize() }; }
  for (const [m, g] of rig.wears?.() || [[rig.model, rig.model.geo]]) { const P = m.geo.attributes.position, J = m.geo.attributes.skinIndex, K = m.geo.attributes.skinWeight, I = g.index.array, [a, n] = g.lod || [0, I.length], inv = rig.model.fits?.get(m) || m.inverses, had = new Map(), did = new Set(), kind = m.bones.map((b) => (/^(shin|foot|toe|hand|fing|tip)/.test(b.name) ? 0 : /^(arm|fore)/.test(b.name) ? 2 : /^(head|neck)/.test(b.name) ? 3 : /^(thigh|sk)/.test(b.name) ? 4 : 1));
    const one = (q) => { let o = had.get(q); if (o) return o; o = { p: new V(), b: [], l: [], of: 0 }; let best = 0; for (let e = 0; e < 4; e++) { const j = J.getComponent(q, e), s = K.getComponent(q, e); if (!s) continue; if (s > best) { best = s; o.of = j; } v.fromBufferAttribute(P, q).applyMatrix4(inv[j]); o.b.push(j); o.l.push(v.x, v.y, v.z, s); o.p.x += s * (v.x + W[j * 3]); o.p.y += s * (v.y + W[j * 3 + 1]); o.p.z += s * (v.z + W[j * 3 + 2]); } had.set(q, o); return o; };
    const see = (o) => { const t = kind[o.of]; if (!t || o.seen) return; o.seen = true; const x = o.p.x - W[c], y = o.p.y - W[c + 1], z = o.p.z - W[c + 2]; let key, far; if (t === 2) { const L = limb[o.of]; v.copy(o.p).sub(L.o); const h = v.dot(L.u), p = v.dot(L.e), q = v.dot(L.f); key = (Math.floor(h / .05) + 20) * 16 + Math.floor((Math.atan2(q, p) / Math.PI + 1) * 3.99); far = Math.hypot(p, q); } else { if (z > (t === 4 ? .08 : -.01) || y < -.95 || Math.abs(x) > .42) return; key = (Math.floor(x / .022) + 24) * 128 + Math.floor((y + 1) / .022); far = -z; } key += o.of * 16384; const h = M.get(key); if (!h || far > h.far) M.set(key, { at: [x, y, z], b: o.b, l: o.l, far, arm: +(t === 2), head: t === 3 }); };
    const mix = (L) => { const p = new V(), b = [], l = []; for (const [o, t] of L) { p.addScaledVector(o.p, t); b.push(...o.b); l.push(...o.l.map((x, i) => (i % 4 === 3 ? x * t : x))); } see({ p, of: L.reduce((q, r) => (r[1] > q[1] ? r : q))[0].of, b, l }); };
    for (let i = a; i < a + n; i += 3) { const T = [one(I[i]), one(I[i + 1]), one(I[i + 2])], D = [0, 1, 2].map((e) => T[e].p.distanceTo(T[(e + 1) % 3].p)); T.forEach(see); if (T.some((o) => !kind[o.of])) continue; for (let e = 0; e < 3; e++) { const q = I[i + e], r = I[i + (e + 1) % 3], k = q < r ? q * P.count + r : r * P.count + q; if (did.has(k)) continue; did.add(k); const s = Math.min(8, Math.floor(D[e] / .026)); for (let j = 1; j < s; j++) mix([[T[e], 1 - j / s], [T[(e + 1) % 3], j / s]]); } const s = Math.min(6, Math.floor(Math.max(...D) / .04)); if (Math.min(...D) > .03) for (let j = 1; j < s; j++) for (let k = 1; k < s - j; k++) mix([[T[0], j / s], [T[1], k / s], [T[2], (s - j - k) / s]]); } }
  for (const { p, b, l } of rig.o.belt?.pts || []) M.set(M.size + .5, { at: [p.x - W[c], p.y - W[c + 1], p.z - W[c + 2]], b, l, arm: 0 });          // and the strap
  return [...M.values()];
}
const BARS = new WeakMap();
/** Where the straps are on the back of a shield (tools/forge/backs.py): y and z of the bar the hand holds, and y of the broad one the arm goes through. What stands out behind the boards near the middle line, felt in slices from below. Null: it has none. */
export function bars(g) {
  if (BARS.has(g)) return BARS.get(g); const P = g.geo.attributes.position, I = g.geo.index, b = g.geo.boundingBox, H = .008, n = Math.ceil((b.max.y - b.min.y) / H) + 1, Z = new Float32Array(n).fill(9), a = new V(), c = new V(), d = new V(), mid = (b.min.x + b.max.x) / 2;
  for (let f = 0; f < I.count; f += 3) { a.fromBufferAttribute(P, I.getX(f)); c.fromBufferAttribute(P, I.getX(f + 1)); d.fromBufferAttribute(P, I.getX(f + 2)); if (Math.min(a.x, c.x, d.x) - mid > .035 || Math.max(a.x, c.x, d.x) - mid < -.035) continue; const m = Math.min(24, Math.ceil(Math.max(a.distanceTo(c), a.distanceTo(d), c.distanceTo(d)) / .007)); for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const u = i / m, v = j / m, w = 1 - u - v; if (Math.abs(a.x * w + c.x * u + d.x * v - mid) > .035) continue; const k = Math.floor((a.y * w + c.y * u + d.y * v - b.min.y) / H); Z[k] = Math.min(Z[k], a.z * w + c.z * u + d.z * v); } }
  const B = []; for (let i = 0; i < n; i++) { const near = []; for (let j = Math.max(0, i - 8); j < Math.min(n, i + 9); j++) if (Z[j] < 9) near.push(Z[j]); near.sort((p, q) => q - p); const board = near[Math.floor(near.length * .3)] ?? 9; if (Z[i] < board - .026) { const L = B.at(-1); if (L && i - L.i < 3) { L.i = i; L.z = Math.min(L.z, Z[i]); } else B.push({ s: i, i, z: Z[i] }); } }
  const L = B.map((o) => ({ y: b.min.y + ((o.s + o.i + 1) / 2) * H, z: o.z, wide: (o.i - o.s + 1) * H })).filter((o) => o.wide > .015 && o.wide < .09); let out = null; for (let i = 0; i + 1 < L.length; i++) { const gap = L[i + 1].y - L[i].y; if (gap > .10 && gap < .27 && (!out || Math.abs(gap - .23) < Math.abs(out.arm - out.y - .23))) out = { x: mid, y: L[i].y, z: L[i].z + .010, arm: L[i + 1].y }; } BARS.set(g, out); return out;
}
const DISC = /cliff_buckler|sunburst_shield/;
/** A shield is strapped to the forearm: whatever the arm does, its elbow never comes out through the face. A disc that would stand across the arm the wrong way round turns until it lies along it. f, h: elbow and fist, all in the creature's frame. */
const s1 = new V(), s2 = new V(), s3 = new V(), SLANT = .22;
function strap(q, f, h) {
  s1.copy(h).sub(f).normalize(); s2.set(0, 0, 1).applyQuaternion(q); const c = s2.dot(s1); if (c >= -SLANT) return; s3.copy(s2).addScaledVector(s1, -c); const l = s3.length(); tmp2.set(.5, .2, .85).addScaledVector(s1, -(s1.x * .5 + s1.y * .2 + s1.z * .85)); s3.addScaledVector(tmp2, (1 - l) * .6).normalize().multiplyScalar(Math.sqrt(1 - SLANT * SLANT)).addScaledVector(s1, -SLANT); q.premultiply(q1.setFromUnitVectors(s2, s3)).normalize();
}
/** A board laid on the forearm lies on it. The steel of a sleeve stands out ten centimetres and more from the bone, and a board is bent like a roof: where the arm crosses the rim its face stands further back than in the middle. There the sleeve came out through the paint (tools/tests/forearm.mjs). So the board is asked about the outline of the sleeve he wears (sleeve: its points, in the frame of the forearm): it turns about the fist, as far as LEAN, until the arm is behind it everywhere, and what is left is made by standing off. h, f: fist and elbow; A: from the forearm into the frame of the creature; was: how far it was turned a moment ago. */
const LEAN = .50, ROOM = .012, A1 = new THREE.Matrix4();
function sleeve(rig) { const id = rig.id.foreL, out = []; for (const { b, l, arm } of points(rig)) { if (!arm) continue; let w = 0, k = -1; for (let i = 0; i < b.length; i++) if (b[i] === id) { w += l[i * 4 + 3]; k = i; } if (w > .5) out.push(new V(l[k * 4], l[k * 4 + 1], l[k * 4 + 2])); } return out; }
function stands(m, p) { const g = m.userData.g, M = plate(g), b = g.geo.boundingBox, x = Math.floor((p.x / m.scale.x - b.min.x) / (b.max.x - b.min.x) * NX), y = Math.floor((p.y / m.scale.y - b.min.y) / (b.max.y - b.min.y) * NY); if (x < 0 || y < 0 || x >= NX || y >= NY || M[x + y * NX] < -8) return -9; return p.z - M[x + y * NX] * m.scale.z; }
function lean(m, h, f, grip, pts, A, was, dt) {
  const s = m.scale.x, d = s1.copy(f).sub(h).applyQuaternion(q1.copy(m.quaternion).invert()), l = d.length(), r = Math.hypot(d.x, d.y), base = -grip.z * s; let to = 0; if (r > .02) for (const p of pts) { s2.copy(p).applyMatrix4(A).sub(h).applyQuaternion(q1); const a = (s2.x * d.x + s2.y * d.y) / r; if (a < .07) continue; s2.x += grip.x * s; s2.y += grip.y * s; to = Math.max(to, Math.atan2(stands(m, s2) + ROOM - base, a)); } to = Math.min(LEAN, to);
  const w = was === undefined ? to : was + (to - was) * (1 - Math.exp(-(to > was ? 34 : 10) * dt)); if (w > 1e-3 && r > .02) m.quaternion.multiply(q1.setFromAxisAngle(s3.set(d.y / r, -d.x / r, 0), w)); return w;
}
/** And his legs: in a crouch, a prayer, at every stride of the run the left knee came out through the sun on the board. What of thighs and shins stands before the boards while the rest of the leg is behind them pushes the foot of the board forwards, about the fist, as far as KNEE; the arm keeps its place. */
const KNEE = .42, LEGS = ['thighL', 'shinL', 'thighR', 'shinR'];
function limbs(rig) {
  const N = LEGS.map((n) => ({ n, M: new THREE.Matrix4(), P: new Map() })), v = new V(); for (const [m, g] of rig.wears?.() || [[rig.model, rig.model.geo]]) { const P = m.geo.attributes.position, J = m.geo.attributes.skinIndex, K = m.geo.attributes.skinWeight, I = g.index.array, [a, n] = g.lod || [0, I.length], inv = rig.model.fits?.get(m) || m.inverses, of = m.bones.map((b) => LEGS.indexOf(b.name)), did = new Set();
    for (let i = a; i < a + n; i++) { const q = I[i]; if (did.has(q)) continue; did.add(q); for (let e = 0; e < 4; e++) { const j = J.getComponent(q, e), k = of[j]; if (k < 0 || K.getComponent(q, e) < .7) continue; v.fromBufferAttribute(P, q).applyMatrix4(inv[j]); const key = Math.floor(v.y / .05) * 16 + Math.floor((Math.atan2(v.x, v.z) / Math.PI + 1) * 4.99), r = Math.hypot(v.x, v.z), h = N[k].P.get(key); if (!h || r > h.r) N[k].P.set(key, { p: v.clone(), r }); } } }
  for (const g of N) g.P = [...g.P.values()].map((o) => o.p); return N;
}
function passes(m, h, at, off, legs, o, root, was, dt) {
  const w1 = A1.copy(root.matrixWorld).invert(); q2.copy(m.quaternion).invert(); s1.copy(h).sub(at).applyQuaternion(q2); let to = 0; for (const g of legs) { const B = o.byName[g.n]; B.updateWorldMatrix(true, false); g.M.copy(w1).multiply(B.matrixWorld); let hi = 0, lo = 1; for (const p of g.P) { s2.copy(p).applyMatrix4(g.M).sub(at).applyQuaternion(q2); s2.z -= off; const d = stands(m, s2); if (d < -8) { lo = Math.min(lo, s2.z); continue; } lo = Math.min(lo, d); const a = s1.y - s2.y; if (d + ROOM > 0 && a > .10) hi = Math.max(hi, Math.atan2(d + ROOM, a)); } if (lo < 0) to = Math.max(to, hi); } to = Math.min(KNEE, to);
  const w = was === undefined ? to : was + (to - was) * (1 - Math.exp(-(to > was ? 40 : 8) * dt)); if (w > 1e-3) { m.quaternion.multiply(q1.setFromAxisAngle(s3.set(1, 0, 0), -w)); at.copy(h).sub(s1.applyQuaternion(m.quaternion)); } return w;
}
/** How each kind of thing lies in the off hand: hover (over the open palm), rest (on it), lie (a book, on its back, open to the reader; the third number tips its far edge down, radians, the fourth lays it that much nearer to the finger tips, metres), grip (in the fist, that far up its height), hang (from the fist). */
const HOW = { tome: ['lie', .008, 0, -.06], sutra: ['lie', .004, .22, -.04], orb: ['hover', .08], skull: ['rest', 0], frost: ['rest', 0], jar: ['rest', 0], drum: ['rest', 0], bomb: ['rest', 0], chalice: ['grip', .30], idol: ['rest', 0], lantern: ['hang', 0] };
const STICKS = /nunchaku/;
/** Two sticks on a chain: one is in the fist, the other hangs from the top link and swings by its own weight; quick hands throw it out to its full length. */
const g1 = new V(), g2 = new V();
function chucks(m) {
  const g = m.userData.g, J = g.joints || [], loose = J.flatMap((q, i) => (/^(chain|stick)\d/.test(q.name) ? [m.skeleton.bones[i]] : [])), b = g.geo.boundingBox; if (!loose.length) return null; m.frustumCulled = false;          // chain and second stick are two joints of the model; they go as one, out to their full length
  const top = new V(0, b.max.y - .012, 0), hub = new V(.064, -.10, 0), at = new V(), old = new V(), A = new V(), B = new V(), dA = new V(), q = new THREE.Quaternion(), qi = new THREE.Quaternion(), rest = hub.clone().multiply(m.scale).sub(g1.copy(top).multiply(m.scale)), len = rest.length(), tip = new V(.064, b.min.y, 0).sub(top).multiply(m.scale).length(), off = new V(); let was = false; rest.normalize();
  return (dt, floor, calm, skull) => {                                       // calm: how fast its swing dies away against the hand, a second; skull: the middle of his own head, which it slides off
    m.updateWorldMatrix(true, false); B.copy(A); A.copy(top).applyMatrix4(m.matrixWorld); m.getWorldQuaternion(q); const down = g2.copy(rest).applyQuaternion(q); if (!was || at.distanceTo(A) > 1.5) { at.copy(A).addScaledVector(down, len); old.copy(at); B.copy(A); was = true; } const all = Math.max(1e-5, Math.min(dt, .05)); let done = 0; dA.copy(A).sub(B); if (dA.length() > .6) dA.setLength(.6); const to = A.clone();
    for (let left = Math.min(dt, .05); left > 1e-5; left -= .0084) { const h = Math.min(left, .0084), k = Math.exp(-calm * h), part = h / all; done += part; A.copy(to).addScaledVector(dA, done - 1); g1.copy(at).sub(old).addScaledVector(dA, -part).multiplyScalar(k).addScaledVector(dA, part); if (g1.length() > 16 * h) g1.setLength(16 * h); old.copy(at); at.add(g1); at.y -= 11 * h * h; if (skull && off.copy(at).sub(skull).lengthSq() < .0484) at.copy(skull).addScaledVector(off.normalize(), .22); g1.copy(at).sub(A); if (g1.lengthSq() < 1e-6) g1.copy(down); g1.normalize(); const c = g1.dot(down); if (c > .985) { g1.addScaledVector(down, -(c - .985)).normalize(); } const y = Math.min(.98, (floor + .022 - A.y) / tip); if (g1.y < y) { let f = Math.hypot(g1.x, g1.z); if (f < .02) { g1.x = down.x || .1; g1.z = down.z; f = Math.hypot(g1.x, g1.z); } const w = Math.sqrt(1 - y * y) / f; g1.set(g1.x * w, y, g1.z * w); } at.copy(A).addScaledVector(g1, len); }          // its far end lies on the floor, never in it
     A.copy(to);
    g1.copy(at).sub(A).normalize().applyQuaternion(qi.copy(q).invert()); q2.setFromUnitVectors(rest, g1); g2.copy(top).multiply(m.scale); for (const o of loose) put(o, m.scale, top, g2, q2);
  };
}
/** hold = {R: mesh, L: mesh, back: mesh}, meshes already scaled. Returns {update(rig, dt)}. */
export function arm(o, rig, hold, kind, what) {
  const D = rig.def, left = D.left, root = o.root, S = { t: Math.random() * 9 }; rig.archery = null; rig.holds = null; rig.palm = null; rig.close = null; if (D.straps && rig.glove) rig.glove = hung(rig.model, rig.glove); const [how, gap, dip = 0, out = 0] = HOW[what] || [kind === 'hang' ? 'hang' : kind === 'cup' ? 'grip' : 'hover', kind === 'cup' ? .3 : .07], curl = (s, d) => { for (const [c, k] of [['fing', 1], ['tip', 1.15]]) if (rig.ci[c + s] !== undefined) rig.base[rig.ci[c + s] * 3 + 2] = (s === 'L' ? -1 : 1) * d * k; }; const local = (p, out) => { p.getWorldPosition(out); return root.worldToLocal(out); };
  const hilt = HILT[hold.R?.userData.g?.name] || [], up1 = hilt[0] ?? (left === 'both' ? D.grip1 || 0 : 0), up2 = hilt[1] ?? D.grip2 ?? -.2;          // under the guard, not on the pommel
  if (hold.L && D.peace?.back) baldric(o, rig);          // what the shield hangs on
  if (hold.R && left !== 'bow' && left !== 'lute') seat(o, rig, 'R', hold.R, up1);          // grip1: how far up the haft the first hand is, when the second one goes below it
  if (left === 'bow') { if (hold.R) { seat(o, rig, 'L', hold.R); S.bow = strung(hold.R, hold.R.userData.g); S.mid = hold.R.userData.mid.clone(); hold.R.position.add(tmp.copy(S.mid).applyQuaternion(hold.R.quaternion)); hold.R.quaternion.multiply(q1.setFromAxisAngle(tmp.set(0, 1, 0), .44)); hold.R.position.sub(tmp.copy(S.mid).applyQuaternion(hold.R.quaternion)); S.q0 = hold.R.quaternion.clone(); S.p0 = hold.R.position.clone(); /* a quarter of a right angle about its own grip: the string runs past the forearm and not through it */ S.rest = new V(hold.R.userData.mid.x / hold.R.scale.x, .03, .022); S.N = new V(); S.k = 0; S.palm = hollow(o, rig, 'R', .008); if (S.bow) rig.archery = archery(rig, hold.R, o.points, S.palm, S.rest); } } else if (left === 'twin' && hold.L) seat(o, rig, 'L', hold.L, HILT[hold.L.userData.g?.name]?.[0] || 0); else if (left === 'hand' && hold.L) seat(o, rig, 'L', hold.L); else if (hold.L && left === 'float' && how === 'grip') { const b = hold.L.userData.g.geo.boundingBox; S.y = (b.min.y + (b.max.y - b.min.y) * gap) * hold.L.scale.y; seat(o, rig, 'L', hold.L, S.y); curl('L', 72); S.at = hold.L.position.clone().add(tmp.copy(hold.L.userData.mid).applyQuaternion(hold.L.quaternion)); S.mid = hold.L.userData.mid.clone().setY(S.y); } else if (hold.L && left !== 'both') { root.add(hold.L); if (left === 'float' && how !== 'hang') { curl('L', how === 'rest' ? 26 : how === 'lie' ? 10 : -4); rig.palm = { s: 'L', w: 1, to: how === 'lie' ? [.06, -.02, .40] : [-.05, .10, .42] }; S.open = hollow(o, rig, 'L', 0, true); } else if (left === 'float') { curl('L', 76); S.ring = hollow(o, rig, 'L', .008); S.w = [0, 0, 0, 0]; } }
  if (D.straps && left === 'shield' && hold.L) { const g = hold.L.userData.g, B = bars(g), t = B && straps(g, hold.L.geometry, hold.L.scale.x, B, DISC.test(g.name), D.straps); if (t) { S.strap = t; hold.L.geometry = t.geo; S.hole = hollow(o, rig, 'L', .012, false, s1.set(0, 0, 1)).add(o.points.handL.position); const f = -74 / (rig.base[rig.ci.fingL * 3 + 2] || -74); rig.close.L = rig.close.L.map((x) => x * f); } }          // the fist closes on the strap as it does on a haft
  if (hold.R && left === 'lute') { o.byName.chest.add(hold.R); hold.R.position.set(-.011, -.171, .215); hold.R.quaternion.setFromEuler(new THREE.Euler(-.217, -.155, -1.02)); hold.R.updateMatrix(); }
  if (hold.R && !/bow|lute/.test(left) && hold.R.userData.g.geo.boundingBox.min.y * hold.R.scale.y < -.6) { S.cane = left === 'both' ? 'post' /* a spear for two hands stands on the floor only where a deed says so (post) */ : true; S.mid = hold.R.userData.mid?.clone() || new V(); hold.R.userData.slid = 0; }
  if (hold.back) { o.points.back.add(hold.back); hold.back.position.set(-.04, -.02, -.05); hold.back.rotation.set(.12, Math.PI, -.42); }
  if (hold.sheath && !D.peace.slung) { const m = hold.sheath, l = new THREE.Mesh(m.geometry, m.material); m.visible = false; l.castShadow = l.receiveShadow = true; l.customDepthMaterial = m.customDepthMaterial; l.layers.mask = m.layers.mask; l.matrixAutoUpdate = false; l.name = 'other'; m.add(l); o.byName.hips.add(m); }          // two of them on the belt: mounts() says where
  else if (hold.sheath) { const m = hold.sheath, P = (S.sheath = strapped(rig, D.peace.slung)); m.scale.set(P.wide[0], hold.R?.scale.y || 1, P.wide[1]); o.byName.chest.add(m); m.position.copy(P.p); m.quaternion.copy(P.q); }          // empty in the fight, and it stays where it is
  if (hold.L && left === 'both') { o.byName.hips.add(hold.L); if (STICKS.test(hold.L.userData.g.name || '')) { const m = hold.L, k = m.scale.y * .56, b = (S.belt = new THREE.Mesh(m.geometry, m.material)); b.customDepthMaterial = m.customDepthMaterial; b.castShadow = m.castShadow; b.receiveShadow = m.receiveShadow; b.layers.mask = m.layers.mask; b.userData = m.userData; b.scale.setScalar(k); b.position.set(.0, .055, -.135); b.rotation.set(.12, 0, 1.74); o.byName.hips.add(b); m.add(new THREE.Object3D()); m.removeFromParent(); seat(o, rig, 'L', m); m.visible = false; } else { hold.L.position.set(...(D.charm || [.21, -.08, .08]).slice(0, 3)) /* charm: [x, y, z, turned, in degrees]: where on the belt it hangs, if the left hand needs that place for itself */; const b = hold.L.userData.g.geo.boundingBox; S.charm = { dip: D.charm && b.max.z - b.min.z > b.max.y - b.min.y ? .72 : 0 /* a skull with a long snout hangs by the back of its head, snout down */, turn: (D.charm?.[3] || 0) * Math.PI / 180, p: hold.L.position.clone(), r: Math.min(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z) * hold.L.scale.x / 2 }; hold.L.userData.charm = true; hold.L.add(loop(hold.L, b)); } }          // two sticks on a chain are thrust through the belt behind him, and in his hand only for a deed that swings them (a clip's `flail`)
  const fist = (s, y) => { const m = hold.R, w = haft(m.userData.g, y / m.scale.y); return hollow(o, rig, s, w.r * (m.scale.x + m.scale.z) / 2, false, s1.set(0, 0, 1)).add(o.points['hand' + s].position); };
  const low = hold.R && !hold.R.userData.up ? hold.R.userData.g.geo.boundingBox.min.y * hold.R.scale.y + .088 : -9, pole = left === 'both' && hold.R && up2 > up1 ? { y: up1, l: up2, a: 0, t: 0, due: 0, off: [0, 0, 0], c: 0 } : null, under = pole ? up2 : Math.min(up1 - .092, Math.max(up2, low));          // the second hand stays on the haft: a hand's half breadth from its end, and below the first
  // A spear in both hands (grip2 above grip1: the second hand is the one near the point). A clip says where the fists are on the shaft, metres from its own point, and how far it has turned in the right one, about the palm: grasp: [[t, y]...] the right, slide: [[t, y]...] the left, twirl: [[t, degrees]...]. Whatever comes between, it goes over smoothly.
  const along = (K, t) => { let i = 0; while (i < K.length - 1 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1]; if (!b || t <= a[0]) return a[1]; const u = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (b[2] === 'l' ? u : u * u * (3 - 2 * u)); };
  const spin = () => { const dt = pole.due; pole.due = 0; if (!(dt > 0)) return; const Y = rig.layers[rig.layers.length - 1], c = Y && Y.out === null ? Y.c : null, to = [c?.grasp ? along(c.grasp, Y.t) : up1, c?.slide ? along(c.slide, Y.t) : up2, c?.twirl ? along(c.twirl, Y.t) * Math.PI / 180 : 0], O = pole.off; if (pole.c !== (c ? Y : 0)) { pole.c = c ? Y : 0; O[0] = pole.y - to[0]; O[1] = pole.l - to[1]; O[2] = pole.a - to[2]; O[2] -= Math.round(O[2] / Math.PI / 2) * Math.PI * 2; } const k = Math.exp(-13 * dt); for (let i = 0; i < 3; i++) O[i] = Math.abs(O[i]) < 1e-4 ? 0 : O[i] * k; pole.y = to[0] + O[0]; pole.l = to[1] + O[1]; pole.a = to[2] + O[2]; rig.fists?.lean?.R?.(pole.t); };
  const w = D.left === 'both' ? { s: 'L', w: 1, pull: true, at(out) { if (pole?.due) spin(); grip(pole ? pole.l : under, out); }, axis: () => { const Q = rig.wq, k = rig.id.handR * 4; tmp.copy(UP); if (hold.R) tmp.applyQuaternion(hold.R.quaternion); tmp.applyQuaternion(q1.set(Q[k], Q[k + 1], Q[k + 2], Q[k + 3])); return [tmp.x, tmp.y, tmp.z]; }, v: hold.R && fist('L', under) } : left === 'lute' ? { s: 'L', w: 1, axis: () => { const Q = rig.wq, k = rig.id.chest * 4; tmp.copy(UP); if (hold.R) tmp.applyQuaternion(hold.R.quaternion); tmp.applyQuaternion(q1.set(Q[k], Q[k + 1], Q[k + 2], Q[k + 3])); return [tmp.x, tmp.y, tmp.z]; }, v: hold.R && fist('L', hold.R.userData.neck ?? .20), at(out) { if (!hold.R) { chestPoint(.34, -.06, .26, out); return; } { const y = hold.R.userData.neck ?? .20, w = haft(hold.R.userData.g, y / hold.R.scale.y); neck.set(w.x, y / hold.R.scale.y, w.z).applyMatrix4(hold.R.matrix); } chestPoint(neck.x, neck.y, neck.z, out); } } : null; if (w) rig.holds = [w];
  rig.shy = null; for (const s of ['R', 'L']) { const m = s === 'R' ? hold.R : left === 'twin' ? hold.L : null; if (!m || left === 'bow' || left === 'lute' || left === 'guns' || !m.parent || rig.id['hand' + s] === undefined) continue; const b = m.userData.g.geo.boundingBox, u = (m.userData.up || UP).clone().applyQuaternion(m.quaternion), p = m.position.clone().add(o.points['hand' + s].position); if (m.userData.up) p.copy(o.points['hand' + s].position); (rig.shy ||= []).push({ s, u: u.toArray(), p: p.toArray(), len: m.userData.len || b.max.y * m.scale.y, back: m.userData.up ? .1 : -b.min.y * m.scale.y, r: Math.min(.10, (b.max.x - b.min.x) * m.scale.x * .25) }); }
  // what each fist is for (rig.js: wrist): a haft lies aslant in it when the arm needs that, a strap goes where the forearm goes, an open hand may bend further
  const aslant = (s, m) => { if (!m || m.userData.at0 || m.parent !== o.points['hand' + s]) return null; const C = rig.armR[s], n = new V().crossVectors(new V(...C.h), new V(...C.f)), q0 = m.quaternion.clone(), p0 = m.position.clone(), mid = m.userData.mid || new V(), at = mid.clone().applyQuaternion(q0).add(p0), y = rig.shy?.find((h) => h.s === s), hp = o.points['hand' + s].position, u0 = y && new V(...y.u), P0 = y && new V(...y.p); if (n.length() < .05) return null; n.normalize(); let was = 0, up = 0; const J = s === 'R' ? pole : null, along = J && UP.clone().applyQuaternion(q0), reel = J && new V(...C.f), qJ = J && new THREE.Quaternion(); if (J) reel.addScaledVector(along, -reel.dot(along)).normalize();          // the shaft wheels about the forearm's own line, across it, never through it
    return (t) => { if (m.parent !== o.points['hand' + s]) return; S.back?.(); let dy = 0; if (J) { J.t = t; dy = J.y - up1; } const g = (rig.turn?.[s] || 0) * Math.PI / 180, mark = t + (J ? J.a * 7 : 0) + g * 7; if (Math.abs(mark - was) < 1e-4 && Math.abs(dy - up) < 1e-4) return; was = mark; up = dy; m.userData.slid = 0; m.userData.bent = null; q1.setFromAxisAngle(n, t + g); if (g) q1.multiply(q2.setFromAxisAngle(tmp.copy(UP).applyQuaternion(q0), g)); if (J && J.a) q1.multiply(qJ.setFromAxisAngle(reel, J.a)); m.quaternion.copy(q1).multiply(q0); m.position.copy(p0).sub(at); if (dy) m.position.addScaledVector(along, -dy); m.position.applyQuaternion(q1).add(at); if (y) { tmp.copy(u0).applyQuaternion(q1).toArray(y.u); tmp.copy(P0).sub(hp).sub(at); if (dy) tmp.addScaledVector(along, -dy); tmp.applyQuaternion(q1).add(at).add(hp).toArray(y.p); } }; };
  if (!D.quad) { const R = hold.R && !/bow|lute/.test(left) ? 'grip' : 'free', L = left === 'shield' || (left === 'float' && how === 'hang') ? 'strap' : left === 'twin' || left === 'hand' || left === 'bow' || left === 'guns' || (left === 'float' && how === 'grip') ? (hold.L || left === 'bow' ? 'grip' : 'free') : left === 'both' || left === 'lute' || (left === 'float' && hold.L) ? null : 'free'; rig.fists = { R, L, lean: { R: R === 'grip' ? aslant('R', hold.R) : null, L: /twin|hand|guns/.test(left) ? aslant('L', hold.L) : null } }; }
  function grip(along, out) {                                                    // a point on the haft, worked out from the hand bone alone so that it is ready before the scene graph is
    const h = rig.id.handR, k = h * 3, qk = h * 4, P = o.points.handR.position, Q = rig.wq; tmp.copy(hold.R ? hold.R.position : tmp.set(0, 0, 0)).add(P); q1.set(Q[qk], Q[qk + 1], Q[qk + 2], Q[qk + 3]); const u = new V(0, along, 0); if (hold.R) { const k = hold.R.scale, w = haft(hold.R.userData.g, along / k.y); u.x = w.x * k.x; u.z = w.z * k.z; u.applyQuaternion(hold.R.quaternion); } tmp.add(u).applyQuaternion(q1); out[0] = rig.wp[k] + tmp.x; out[1] = rig.wp[k + 1] + tmp.y; out[2] = rig.wp[k + 2] + tmp.z;
  }
  function chestPoint(x, y, z, out) { const c = rig.id.chest, k = c * 3, qk = c * 4, Q = rig.wq; q1.set(Q[qk], Q[qk + 1], Q[qk + 2], Q[qk + 3]); tmp.set(x, y, z).applyQuaternion(q1); out[0] = rig.wp[k] + tmp.x; out[1] = rig.wp[k + 1] + tmp.y; out[2] = rig.wp[k + 2] + tmp.z; }
  const swing = /hand|both/.test(left) && hold.L && STICKS.test(hold.L.userData.g.name || '') ? chucks(hold.L) : null;
  /** What hangs on his belt hangs before his thigh, not in it: a knee that comes up pushes it out and up, and it tips with the push. */
  /** The strap a charm hangs by: a flat leather loop from under its crown up behind the belt; without it the skull hung on nothing (two critics, rounds 14 and 15). Dark leather out of the thing's own sheet. */
  function loop(m, b) {
    const s = m.scale.x, dip = S.charm?.dip || 0, top = dip ? (() => { const A = m.geometry.attributes.position; let h = 0; for (let i = 0; i < A.count; i++) if (Math.abs(A.getX(i)) < .04) h = Math.max(h, A.getY(i) * Math.cos(dip) - A.getZ(i) * Math.sin(dip)); return h; })() : b.max.y, turn = (D.charm?.[3] || 0) * Math.PI / 180, l = Math.hypot(m.position.x, m.position.z) || 1, ix = -m.position.x / l, iz = -m.position.z / l, dx = ix * Math.cos(turn) - iz * Math.sin(turn), dz = ix * Math.sin(turn) + iz * Math.cos(turn) /* to his body, as the charm sees it */, x = .10 / s, y0 = top * (dip ? .9 : .7), y1 = top + (dip ? .05 : .075) / s, w = .014 / s, t = .008 / s, N = 7, P = [], U = [], I = []; for (const k of [-1, 1]) for (let i = 0; i <= N; i++) { const u = i / N, z = k * (t + Math.sin(u * Math.PI) * .012 / s), c = u * u * x; for (const e of [-1, 1]) { P.push(dx * (c + z) - dz * e * w, y0 + (y1 - y0) * u, dz * (c + z) + dx * e * w); U.push(.05 + e * .012, .65 + u * .02); } }
    for (const k of [0, 1]) for (let i = 0; i < N; i++) { const a = (k * (N + 1) + i) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2, a + 2, a + 1, a, a + 2, a + 3, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); const n = new Float32Array(P.length); for (let i = 0; i < n.length; i += 3) { const e = i < n.length / 2 ? -1 : 1; n[i] = dx * e; n[i + 2] = dz * e; } g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setIndex(I);
    const o = new THREE.Mesh(g, m.material); o.rotation.x = -dip; o.castShadow = m.castShadow; o.receiveShadow = m.receiveShadow; o.layers.mask = m.layers.mask; return o;
  }
  const cA = new V(), cB = new V(), cN = new V(), charm = () => {
    const C = S.charm, h = rig.id.hips, R = C.p.x < 0, t = R ? rig.id.thighR : rig.id.thighL, k = R ? rig.id.shinR : rig.id.shinL, P = rig.wp; if (t === undefined || k === undefined) return; q1.set(rig.wq[h * 4], rig.wq[h * 4 + 1], rig.wq[h * 4 + 2], rig.wq[h * 4 + 3]).invert(); const see = (i, v) => v.set(P[i * 3] - P[h * 3], P[i * 3 + 1] - P[h * 3 + 1], P[i * 3 + 2] - P[h * 3 + 2]).applyQuaternion(q1); see(t, cA); see(k, cB).sub(cA);
    const u = Math.max(0, Math.min(1, cN.copy(C.p).sub(cA).dot(cB) / (cB.lengthSq() || 1))), far = (rig.tall || 1.8) / 1.8 * .118 + C.r * (C.dip ? .35 : .72); cN.copy(C.p).sub(cA).addScaledVector(cB, -u); const d = cN.length() || 1e-3, push = Math.max(0, far - d); cN.multiplyScalar(1 / d); cN.x += R ? -.8 : .8; cN.normalize(); hold.L.position.copy(C.p).addScaledVector(cN, push * 1.25); if (D.charm) { const l = Math.hypot(C.p.x, C.p.z) || 1, t = .12 + Math.min(.22, push * 1.2); hold.L.quaternion.setFromAxisAngle(cA.set(-C.p.z / l, 0, C.p.x / l), t).multiply(q2.setFromAxisAngle(UP, C.turn)).multiply(q2.setFromAxisAngle(cB.set(1, 0, 0), C.dip)); } /* hung behind the hip: it leans out from him, whichever way it looks, as far as cloth and thigh ask for and no more */ else hold.L.rotation.set(-push * cN.z * 3, C.turn, push * (R ? -3.2 : 3.2));
  };
  const skull = () => { const h = o.byName.head; return h ? h.localToWorld((S.head ||= new V()).set(0, .10, .02)) : null; };
  // ---- put away (rig.js, settle): what hangs on hip and back is led there out of the hand, and from there back into it
  const sc = new V(), W0 = new THREE.Matrix4(), W1 = new THREE.Matrix4(), bP = new V(), bQ = new THREE.Quaternion(), real = (n, P, Q) => { n.updateWorldMatrix(true, false); W1.copy(W0).multiply(n.matrixWorld).decompose(P, Q, sc); },          // the bones as they are seen: a hand that turns very fast comes a little after the rig
    at = (bone, p, q, P, Q) => { real(o.byName[bone], bP, bQ); P.copy(p).applyQuaternion(bQ).add(bP); Q.copy(bQ).multiply(q); }, soft = (x) => x * x * (3 - 2 * x), aP = new V(), aQ = new THREE.Quaternion(), hP = new V(), hQ = new THREE.Quaternion(), W = { n: -1, a: 0, v: 0, y: 0 };
  const pegs = () => { W.n = rig.dressed; W.R = hold.R && left === 'shield' ? hip(rig, hold.R, D.peace.hip) : hold.R && S.sheath ? S.sheath : hold.R && D.peace.slung ? slung(rig, hold.R, D.peace.slung) : null; W.L = hold.L && left === 'shield' ? back(rig, hold.L, D.peace.back) : null; const S1 = rig.sides?.[1]; if (S1 && W.R && !W.R.bone && D.peace.rests) {          /* peace.rests: the other hand lies on what hangs at the hip. Nobody says it now: the owner wants both hands free when the weapon is put away */ const y = clear(hold.R.userData.g, .062 / hold.R.scale.y) * hold.R.scale.y, c0 = rig.close, v = (rig.close = {}, fist('L', y)), close = rig.close; rig.close = c0; const g = W.R.g.clone().addScaledVector(W.R.u, y), H = { s: 'L', w: 0, rest: true, v, axis: () => { const k = rig.id.hips * 4; tmp.copy(W.R.u).applyQuaternion(q1.set(rig.wq[k], rig.wq[k + 1], rig.wq[k + 2], rig.wq[k + 3])); return [tmp.x, tmp.y, tmp.z]; }, at(o3) { const i = rig.id.hips; tmp.copy(g).applyQuaternion(q1.set(rig.wq[i * 4], rig.wq[i * 4 + 1], rig.wq[i * 4 + 2], rig.wq[i * 4 + 3])); for (let c = 0; c < 3; c++) o3[c] = tmp.getComponent(c) + rig.wp[i * 3 + c]; } }; S1.holds = [H]; S1.close = close; if (rig.easy) { rig.holds = S1.holds; rig.close = close; } } };
  const stow = (dt) => {
    const A = rig.away; if (W.n !== rig.dressed && (rig.easy || A.R + A.L > 0 || rig.layers.some((l) => l.c.turns !== undefined))) pegs(); if (!(A.L > 0)) W.L?.rest(); if (A.R + A.L < 1e-4) return;
    root.updateWorldMatrix(true, false); W0.copy(root.matrixWorld).invert(); const R = hold.R, Lh = hold.L, h = Math.min(dt, .034); { const y = rig.wp[rig.chestI * 3 + 1], v = h > 0 ? (y - W.y) / h : 0; W.y = y; W.v += ((Math.max(-1.2, Math.min(1.2, v)) * .055 - W.a) * 190 - W.v * 13) * h; W.a += W.v * h; }          // it hangs on straps: it comes after the body, and knocks against it
    if (R && W.R && A.R > 0 && R.parent === o.points.handR) {
      const k = soft(A.R); S.was0 = { p: R.position.clone(), q: R.quaternion.clone() }; at(W.R.bone || 'hips', W.R.p, W.R.q, aP, aQ); if (!W.R.bone) { const th = rig.id.thighL * 4; tmp.set(0, -1, 0).applyQuaternion(q1.set(rig.wq[th], rig.wq[th + 1], rig.wq[th + 2], rig.wq[th + 3])); const back = Math.max(-.5, Math.min(.9, Math.atan2(-tmp.z, -tmp.y))), swing = back * .30 - W.a * .8; W.s = (W.s ?? swing) + (swing - (W.s ?? swing)) * (1 - Math.exp(-11 * h)); at('hips', W.R.g, q1.identity(), hP, hQ); q1.setFromAxisAngle(tmp.set(1, 0, 0).applyQuaternion(hQ), W.s); aP.sub(hP).applyQuaternion(q1).add(hP); aQ.premultiply(q1); }
      real(o.byName.handR, bP, bQ); hQ.copy(bQ); hP.copy(S.was0.p).add(o.points.handR.position).applyQuaternion(hQ).add(bP); q2.copy(hQ).multiply(S.was0.q); if (W.R.wide) { if (k < 1) { const e = soft(Math.min(1, k * 2)); aP.addScaledVector(tmp.set(0, 1, 0).applyQuaternion(aQ), -.62 * (1 - k)); aP.lerpVectors(hP, aP, e); aQ.copy(q2.slerp(aQ, e)); } } else if (k < 1) { aP.lerpVectors(hP, aP, k).add(tmp.set(.10, 0, .10).multiplyScalar(Math.sin(k * Math.PI))); aQ.copy(q2.slerp(aQ, k)); }          // into a scabbard it goes point first, along its own length
      hQ.invert(); R.position.copy(aP).sub(bP).applyQuaternion(hQ).sub(o.points.handR.position); R.quaternion.copy(hQ).multiply(aQ);
    }
    if (Lh && W.L && A.L > 0 && Lh.parent === root) {
      const k = soft(A.L), B = W.L.lie(h, W.a * 1.2); at('chest', B.p, B.q, aP, aQ);
      if (k < 1) { aP.lerpVectors(Lh.position, aP, k).add(tmp.set(.30, .10, -.04).multiplyScalar(Math.sin(k * Math.PI))); aQ.copy(q2.copy(Lh.quaternion).slerp(aQ, k)); } Lh.position.copy(aP); Lh.quaternion.copy(aQ);
    }
  };
  if (D.moves?.lies && hold.R) S.edge = flat(rig, hold.R, D.moves.lies); else if (D.moves?.edge) S.edge = edges(rig, root, { R: hold.R, L: left === 'twin' ? hold.L : null }, D.moves.edge === 'laid');
  let pack, dressed, packs = []; S.back = () => { pack?.restore(); if (S.was0) { if (hold.R.parent === o.points.handR) { hold.R.position.copy(S.was0.p); hold.R.quaternion.copy(S.was0.q); } S.was0 = null; } };          /* between back or hip and hand a weapon lies elsewhere than in the fist; that is taken back before the fist lays the haft aslant (aslant), not after it: done after, every slant was wiped out until the weapon had arrived, and then came all at once, 8 degrees and 20 cm at the head of a spear */
  // Measure the dressed back only when gear first leaves a hand.
  const buckled = (q, dt, k) => { if (k < .001) return; g1.copy(S.strap.axis).applyQuaternion(q); rig.buckle('L', [g1.x, g1.y, g1.z], dt, k); };
  return { hold, left, grip, /** The flask he drinks from (flask.js), once it is there. */ cup(mesh) { S.cup = flask(o, rig, mesh, { L: hollow(o, rig, 'L', .085, true), R: hollow(o, rig, 'R', .085, true) }); }, down(dt) { if (S.buckle > 0) buckled(rig.shield, dt, (S.buckle = Math.max(0, S.buckle - dt / .2))); if (swing) swing(dt, root.getWorldPosition(g1).y, 4); if (hold.back) hold.back.position.z = -.05 + .09 * (rig.fell || 0); },          // on the dead: a loose stick falls by itself, and what is on the back lies on it
    update(dt = .016) { S.back?.(); S.edge?.off(); this.go(dt); S.edge?.on(dt);
      if (D.peace?.mounts) {
        if (hold.sheath && D.peace.mounts.sheath && rig.dressed !== dressed) { dressed = rig.dressed; packs = [mounts(o, rig, hold, D.peace.mounts)]; }          // empty or not, it hangs there from the first picture
        if (rig.away.R || rig.away.L) {
          // slung on his back in the middle of a fight (slings): then his shield is on his arm and not underneath
          const lone = !rig.easy && hold.L && !(rig.away.L > 0) && rig.layers.some((l) => l.c.slings) ? 1 : 0;
          if (rig.dressed !== dressed) { dressed = rig.dressed; packs = []; }
          pack = packs[lone] ||= mounts(o, rig, lone ? { ...hold, L: null } : hold, D.peace.mounts);
          pack.update();
        }
      } else if (D.peace) stow(dt); },
    go(dt) {
      if (pole) { if (pole.due) spin(); pole.due = dt; }
      if (w?.pull) { const Y = rig.layers[rig.layers.length - 1]; w.free = Y && Y.out === null && !/^hurt|^guard/.test(Y.name || '') ? !!Y.c.one?.some(([a, b]) => Y.t >= a && Y.t < b) : !!(D.moves?.lone && rig.moveW > .4 && rig.run > .4); }          // a deed says when it is one-handed: one: [[from, to]...]; moves.lone: he runs with the weapon in one hand
      if (S.charm) charm();
      if (D.moves?.turned) { const Y = rig.layers[rig.layers.length - 1], c = Y && Y.out === null ? Y.c : null, T = (rig.turn ||= { R: D.moves.turned.R || 0, L: D.moves.turned.L || 0 }), O = (S.turn ||= { R: 0, L: 0, c: null }); for (const s of ['R', 'L']) { const to = c?.flips?.[s] ? along(c.flips[s], Y.t) : D.moves.turned[s] || 0; if (O.c !== c) O[s] = T[s] - to; O[s] *= Math.exp(-13 * dt); T[s] = to + O[s]; } O.c = c; }          // a dagger turned round in the fist, the blade out at the little finger (moves.turned: { L: 180 }): hL is still where the thumb points, the blade points the other way. A deed that changes the grip says so: flips: { R: [[second, degrees] ...] }
      if (S.belt) { const Y = rig.layers[rig.layers.length - 1], on = !!(Y && Y.out === null && Y.c.flail); hold.L.visible = on; S.belt.visible = !on; S.belt.material = hold.L.material; }
      if (swing && hold.L.visible) { S.calm = (S.calm ?? 9) + ((rig.layers.some((l) => l.out === null && !/^hurt|^guard/.test(l.name || '')) ? 1.4 : 9) - (S.calm ?? 9)) * (1 - Math.exp(-14 * dt)); swing(dt, root.getWorldPosition(g1).y, S.calm, skull()); }
      const Y = rig.layers[rig.layers.length - 1], off = Y && Y.out === null && Y.c.gone; if (D.moves?.opens) for (const s of ['R', 'L']) {          /* moves.opens: a hand that has let go of its blade opens, and shuts again when the next one is in it; a flask has its own say (flask.js) */
        const w = off?.[s], F = Y?.c.flask?.[s], held = F && Y.t >= F[0] && Y.t < F[1], k = w && !rig.easy && !held ? soft(Math.max(0, Math.min(1, (Y.t - w[0] + .01) / .07))) * (1 - soft(Math.max(0, Math.min(1, (Y.t - w[1] + .09) / .08)))) : 0; (rig.empty ||= {})[s] = k; }
      if (off || S.off) { S.off = false; for (const s of ['R', 'L']) if (hold[s]) { const w = off?.[s], v = !(w && !rig.easy && Y.t >= w[0] && Y.t < w[1]); hold[s].visible = v; if (!v) S.off = true; } if (off) S.off = true; } S.cup?.(Y);                     // what is thrown leaves the hand and is caught again: gone: { R: [from, to] } in a clip; what hangs on his back while he drinks at peace stays there
      S.t += dt;
      if (hold.back) hold.back.position.z = -.05 + .09 * (rig.fell || 0);
      if (S.cane) {                                                            // whoever stands still has set his staff down: it goes through the fist until its foot is on the floor, and up again as he moves off
        const m = hold.R, y = rig.layers[rig.layers.length - 1], U = m.userData, still = S.cane === true && !(rig.moveW > .25) && !(y && y.out === null) && !rig.fell; tmp.set(0, 1, 0).applyQuaternion(m.quaternion); if (U.slid) m.position.addScaledVector(tmp, U.slid); if (U.bent) { m.quaternion.copy(U.bent.q); m.position.copy(U.bent.p); U.bent = null; }
        let want = 0; m.updateWorldMatrix(true, false); S.hold = S.pin ? (S.hold || 0) + ((still && !S.off2 ? 1 : 0) - (S.hold || 0)) * (1 - Math.exp(-(still && !S.off2 ? 9 : 18) * dt)) : 0; if (S.pin && S.hold < .02 && (!still || S.off2)) { S.pin = null; S.off2 = false; }
        if (S.pin) {                                                              // and where it has been set down there it stays: he sways, and it turns in his fist about its own foot
          const G = s1.copy(S.mid).applyQuaternion(m.quaternion).add(m.position), P = m.parent.worldToLocal(root.localToWorld(s2.copy(S.pin))), a = neck.set(0, 1, 0).applyQuaternion(m.quaternion), t = g1.copy(G).sub(P).normalize(), c = Math.acos(Math.min(1, a.dot(t))); if (c > .42) S.off2 = true;
          if (c > 1e-4) { U.bent = { q: m.quaternion.clone(), p: m.position.clone() }; q1.setFromAxisAngle(g2.crossVectors(a, t).normalize(), c * S.hold); m.quaternion.premultiply(q1); m.position.sub(G).applyQuaternion(q1).add(G); m.updateWorldMatrix(true, false); tmp.set(0, 1, 0).applyQuaternion(m.quaternion); } }
        const deed = y && y.out === null && !rig.fell && !(rig.moveW > .25) && (S.cane === true || y.c.post) && !/^(swing|great|leap|slam|dash|whirl)/.test(y.name || ''); if (deed) { s1.set(S.mid.x / m.scale.x, U.g.geo.boundingBox.min.y, S.mid.z / m.scale.z).applyMatrix4(m.matrixWorld); root.worldToLocal(s1); const v = S.foot && dt > 0 ? s1.distanceTo(S.foot) / dt : S.quiet > .05 ? 0 : 9; (S.foot ||= new V()).copy(s1); S.quiet = v < (S.down > .02 ? 1.2 : .35) ? (S.quiet || 0) + dt : 0; } else { S.foot = null; S.quiet = still ? .06 : 0; }          // in a deed too, while the staff only stands beside him and nothing is done with it
        const post = deed && y.c.post && y.t >= y.c.post[0] && y.t < y.c.post[1];          // post: [from, to] of a clip: here the staff surely stands
        if (still || post || S.cane === true && S.quiet > .05) { s1.set(S.mid.x / m.scale.x, U.g.geo.boundingBox.min.y, S.mid.z / m.scale.z).applyMatrix4(m.matrixWorld); s2.set(0, 1, 0).transformDirection(m.matrixWorld); const h = root.worldToLocal(s1).y - .012, up = s2.y; if (up > .8 && h > -.08 && h < (S.cane === 'post' ? .72 : .54)) want = h / up; }
        S.down = (S.down || 0) + (want - (S.down || 0)) * (1 - Math.exp(-(want ? S.cane === 'post' ? 13 : 7 : 18) * dt)); U.slid = Math.abs(S.down) < .0015 ? 0 : S.down; if (U.slid) m.position.addScaledVector(tmp, -U.slid);
        if (D.moves?.cane) {                                                     // moves.cane { x, z: where its foot goes, from the left boot's ball, metres; lift: how high at most }: he walks with it. The foot of the staff keeps time with the left boot: down and still on the floor while that boot is down, lifted and carried ahead with it
          const T = rig.id.footL, K = D.moves.cane, on = rig.moveW > .25 && rig.run < .3 && !(y && y.out === null) && !rig.fell && !rig.easy; S.goes = (S.goes || 0) + ((on ? 1 : 0) - (S.goes || 0)) * (1 - Math.exp(-(on ? 8 : 16) * dt));
          if (S.goes > .004) {
            m.position.addScaledVector(tmp, U.slid || 0); m.updateWorldMatrix(true, false); const B = s2.set(0, -.07, .14).applyQuaternion(q1.fromArray(rig.wq, T * 4)), ball = [0, 1, 2].map((k) => rig.wp[T * 3 + k] + B.getComponent(k)), X = Math.max(-.78, Math.min(-.20, ball[0] + K.x)) /* sideways it does not go before his own boots */, low = (S.low = Math.min(ball[1], (S.low ?? 9) + .04 * dt)), G = s1.copy(S.mid).applyQuaternion(m.quaternion).add(m.position), P = m.parent.worldToLocal(root.localToWorld(s2.set(X, .012 + Math.min(K.lift, Math.max(0, ball[1] - low - .012, Math.abs(ball[0] + K.x - X) * .5)), ball[2] + K.z))), a = neck.set(0, 1, 0).applyQuaternion(m.quaternion), t = g1.copy(G).sub(P), far = t.length(), c = Math.acos(Math.max(-1, Math.min(1, a.dot(t.divideScalar(far))))), e = S.goes * Math.min(1, .62 / Math.max(c, .01));
            if (c > 1e-4) { U.bent ||= { q: m.quaternion.clone(), p: m.position.clone() }; q1.setFromAxisAngle(g2.crossVectors(a, t).normalize(), c * e); m.quaternion.premultiply(q1); m.position.sub(G).applyQuaternion(q1).add(G); tmp.set(0, 1, 0).applyQuaternion(m.quaternion); }
            U.slid = (U.slid || 0) * (1 - S.goes) + (far - S.mid.y + U.g.geo.boundingBox.min.y * m.scale.y) * S.goes; S.down = U.slid; m.position.addScaledVector(tmp, -U.slid); } }
        if (!S.pin && still && want && Math.abs(S.down - want) < .006) { m.updateWorldMatrix(true, false); S.pin = root.worldToLocal(new V(S.mid.x / m.scale.x, U.g.geo.boundingBox.min.y, S.mid.z / m.scale.z).applyMatrix4(m.matrixWorld)); S.hold = 0; } }
      if (S.bow) {                                                             // the string goes where the fingers are, and the bow turns in the fist until it looks straight along the arrow
        const m = hold.R, y = rig.layers[rig.layers.length - 1], W = y && y.out === null && nock(y.c), on = W && y.t >= W[0] && y.t < W[1]; if (on) { S.k = Math.min(1, S.k + dt * 14); m.quaternion.copy(S.q0); m.position.copy(S.p0); m.updateWorldMatrix(true, false); o.points.handR.updateWorldMatrix(true, false); m.worldToLocal(o.points.handR.localToWorld(S.N.copy(S.palm))); S.ay = Math.max(-1.1, Math.min(1.1, Math.atan2(-(S.N.z - S.rest.z) * m.scale.z, (S.N.x - S.rest.x) * m.scale.x))); S.az = Math.max(-.5, Math.min(.5, Math.atan2((S.N.y - S.rest.y) * m.scale.y, Math.hypot(S.N.x - S.rest.x, S.N.z - S.rest.z) * m.scale.x))); if (S.N.x < S.bow.mid.x) S.ay = S.az = 0; } else S.k = Math.max(0, S.k - dt * (S.snap = 30));
        S.t2 = (S.t2 || 0) + ((on ? 1 : 0) - (S.t2 || 0)) * (1 - Math.exp(-(on ? 22 : 9) * dt)); if (S.t2 > .004) { m.quaternion.copy(S.q0).multiply(q1.setFromEuler(new THREE.Euler(0, (S.ay || 0) * S.t2, (S.az || 0) * S.t2))); m.position.copy(S.p0).add(tmp.copy(S.mid).applyQuaternion(S.q0)).sub(tmp.copy(S.mid).applyQuaternion(m.quaternion)); } else { m.quaternion.copy(S.q0); m.position.copy(S.p0); }
        if (on) { m.updateWorldMatrix(true, false); m.worldToLocal(o.points.handR.localToWorld(S.N.copy(S.palm))); } if (S.k > 0 || S.was) S.bow.pull(S.N, S.k, !!on, S.rest); S.was = S.k > 0;
      }
      const L = hold.L; if (!L) return; const b = L.userData.g.geo.boundingBox, s = L.scale.y;
      if (left === 'shield') {                                                 // along the forearm, and as far out as the fist and the elbow need to stay behind the boards
        local(o.points.handL, tmp); L.quaternion.copy(rig.shield); const f = o.byName.foreL.getWorldPosition(new V()), h = tmp.clone(); root.worldToLocal(f); strap(L.quaternion, f, h); const G = S.bars === undefined ? (S.bars = bars(L.userData.g)) : S.bars, held = G && Math.abs(G.y) < .2;
        if (held) {                                                             // the narrow strap lies in the fist, and a round one turns until the broad one lies over the arm
          q1.copy(L.quaternion).invert(); neck.copy(f).sub(h).applyQuaternion(q1); if (DISC.test(L.userData.g.name)) { const flat = Math.hypot(neck.x, neck.y), want = Math.atan2(-neck.x, neck.y); if (S.phi === undefined) S.phi = want; else { let d = ((want - S.phi + 9.42478) % 6.28319 + 6.28319) % 6.28319 - 3.14159; S.phi += d * Math.min(1, flat / .16) * (1 - Math.exp(-12 * dt)); } L.quaternion.multiply(q1.setFromAxisAngle(neck.set(0, 0, 1), S.phi)); }
          if (S.strap) { S.sleeve ||= sleeve(rig); const F = o.byName.foreL; F.updateWorldMatrix(true, false); S.lean = lean(L, h, f, S.strap.grip, S.sleeve, A1.copy(root.matrixWorld).invert().multiply(F.matrixWorld), S.lean, dt); { const bk = rig.fists?.L === 'strap' ? 1 - soft(rig.away.L) : 0; buckled(L.quaternion, dt, (S.buckle = bk >= (S.buckle || 0) ? bk : Math.max(bk, S.buckle - dt / .2))); }          /* the strap lets the forearm go over a fifth of a second: when the man changed over to his peace with the board still on his arm, its turn was taken away in one picture, 114 degrees of roll (whips.mjs, stow) */ o.byName.handL.updateWorldMatrix(true, false); root.worldToLocal(o.byName.handL.localToWorld(tmp.copy(S.hole))); h.copy(tmp); neck.copy(S.strap.grip).multiplyScalar(-s).setZ(0).applyQuaternion(L.quaternion); }          // laid for this arm: the fist turns until the strap runs through it, and the shield hangs on the fist
          else neck.set(-G.x * L.scale.x, -G.y * s, 0).applyQuaternion(L.quaternion); tmp.add(neck);
        } else tmp.lerp(f, .35); if (S.strap) S.knee = passes(L, h, tmp, S.out || 0, (S.legs ||= limbs(rig)), o, root, S.knee, dt); q1.copy(L.quaternion).invert(); let out = S.strap ? -S.strap.grip.z * s : .075; for (const [p, fat] of [[h, .058], [f, .05]]) { neck.copy(p).sub(tmp).applyQuaternion(q1); out = Math.max(out, neck.z + fat - front(L.userData.g, neck.x / L.scale.x, neck.y / s) * L.scale.z); } if (S.strap) { const F = o.byName.foreL; F.updateWorldMatrix(true, false); A1.copy(root.matrixWorld).invert().multiply(F.matrixWorld); for (const p of (S.sleeve ||= sleeve(rig))) out = Math.max(out, stands(L, g1.copy(p).applyMatrix4(A1).sub(tmp).applyQuaternion(q1)) + ROOM); } S.out = S.out === undefined ? out : S.out + (Math.min(out, .19) - S.out) * (1 - Math.exp(-(S.strap && out > S.out ? 90 : 14) * dt)); L.position.copy(tmp).add(neck.set(0, 0, S.out).applyQuaternion(L.quaternion));
        if (S.strap) { q1.copy(L.quaternion).invert(); root.worldToLocal(o.byName.handL.getWorldPosition(g1)); for (const p of [g1, f]) p.sub(L.position).applyQuaternion(q1).divideScalar(s); S.strap.give(g1, f, S.buckle || 0); }
      } else if (left === 'float' && how === 'grip') {                          // upright in the fist whatever the arm does, held by its stem
        const h = L.parent; h.getWorldQuaternion(q1).invert(); root.getWorldQuaternion(q2); q2.premultiply(q1); L.quaternion.slerp(q2, 1 - Math.exp(-16 * dt)); L.position.copy(S.at).sub(tmp.copy(S.mid).applyQuaternion(L.quaternion));
      } else if (left === 'float' && how !== 'hang') {                          // on the open palm: it goes where the palm goes, only its tilt comes after
        o.points.handL.localToWorld(tmp.copy(S.open)); root.worldToLocal(tmp); if (!S.p) S.p = tmp.clone(); S.p.lerp(tmp, 1 - Math.exp(-14 * dt)); neck.copy(S.p).sub(tmp).clampLength(0, .07); const E = new THREE.Euler();
        if (how === 'lie') { E.set(1.38 + dip - (what === 'tome' ? .32 : .38) * rig.run + neck.z * 2 + Math.sin(S.t * .9) * .02, Math.PI, -.10 + neck.x * 2); L.quaternion.setFromEuler(E); L.position.copy(tmp).sub(neck.set(0, (b.min.y * .12) * s - .10 - out, (b.min.z - gap) * L.scale.z).applyQuaternion(L.quaternion)); }
        else if (how === 'hover') { E.set(Math.sin(S.t * .9) * .05, S.t * .5, Math.sin(S.t * 1.1) * .05); L.quaternion.setFromEuler(E); L.position.copy(tmp).addScaledVector(neck, .4); L.position.y += gap - b.min.y * s + Math.sin(S.t * 1.7) * .008; }
        else {                                                                   // tip: [from, to, forwards, to his left] of a clip, in seconds and degrees: he pours it out, over the edge of his hand
          const y = rig.layers[rig.layers.length - 1], W = y && y.out === null && y.c.tip, on = W && y.t >= W[0] && y.t < W[1], T2 = (S.tip ||= [0, 0]), g = 1 - Math.exp(-(on ? 15 : 9) * dt); for (let i = 0; i < 2; i++) T2[i] += ((on ? (W[2 + i] || 0) / 57.2958 : 0) - T2[i]) * g;
          E.set(-neck.z * 2 + T2[0], 0, neck.x * 2 - T2[1]); L.quaternion.setFromEuler(E); L.position.copy(tmp).sub(neck.set(0, (b.min.y + .012) * s, 0).applyQuaternion(L.quaternion)); }
      } else if (left === 'float') {                                            // hung by its ring in the closed fist: a pendulum, driven by where the fist goes
        o.points.handL.localToWorld(tmp.copy(S.ring)); root.localToWorld(neck.set(0, 0, 0)); const w = tmp.clone(); root.worldToLocal(tmp); const W = S.w; if (!S.p) { S.p = w.clone(); S.v = new V(); } const h = Math.min(dt, .033); if (h > 0) { neck.copy(w).sub(S.p).divideScalar(h); if (neck.length() > 14) neck.setLength(0); const ax = Math.max(-60, Math.min(60, (neck.x - S.v.x) / h)), az = Math.max(-60, Math.min(60, (neck.z - S.v.z) / h)); S.v.copy(neck); S.p.copy(w); W[2] += (-W[0] * 46 - ax * 2.2 - W[2] * 4.2) * h; W[3] += (-W[1] * 46 - az * 2.2 - W[3] * 4.2) * h; W[0] = Math.max(-1.1, Math.min(1.1, W[0] + W[2] * h)); W[1] = Math.max(-1.1, Math.min(1.1, W[1] + W[3] * h)); }
        const len = (b.max.y - b.min.y - .012) * s, r = Math.max(b.max.x - b.min.x, b.max.z - b.min.z) * .42 * s, R = Math.hypot(len, r), root0 = root.getWorldPosition(new V()), fist = w.y - root0.y - .012, high = Math.max(0, fist), was = Math.atan(Math.hypot(W[0], W[1]));       // a fist lower than its lamp is long: the lamp comes to stand on the floor and lies over, away from the body
        const lay = high < len * Math.cos(was) + r * Math.sin(was) && high < len ? Math.min(Math.PI / 2, Math.atan2(r, len) + Math.acos(Math.min(1, high / R))) : 0; S.lay = (S.lay || 0) + (lay - (S.lay || 0)) * (1 - Math.exp(-24 * dt)); if (S.lay < .02 || !S.away) { S.away = new V(w.x - root0.x, 0, w.z - root0.z); if (S.away.length() < .05) S.away.set(1, 0, 0); S.away.normalize(); }
        neck.set(W[0], -1, W[1]).normalize(); if (S.lay > was) neck.copy(S.away).multiplyScalar(Math.sin(S.lay)).setY(-Math.cos(S.lay)); const tilt = Math.max(S.lay, was), up = Math.max(0, len * Math.cos(tilt) + r * Math.sin(tilt) - fist); neck.negate(); root.getWorldQuaternion(q1).invert(); tmp.y += Math.min(.14, up); q2.setFromUnitVectors(UP, neck); L.quaternion.copy(q2.premultiply(q1)).multiply(q1.invert()); L.position.copy(tmp).sub(neck.set(0, (b.max.y - .012) * s, 0).applyQuaternion(L.quaternion));
      }
    } };
}
/** From when to when a clip has an arrow on the string: as it says itself (nock), from the sound of the draw to the shot, or, of a recorded shot, from its first moment. */
function nock(c) { if (c.nock !== undefined) return c.nock; const e = (n) => c.ev.find((v) => n.test(v[1]))?.[0], d = e(/^draw$/), s = e(/^(cast|throw|hit|shot)$/); return (c.nock = s === undefined ? null : d !== undefined ? [d + .02, s] : c.kind === 'shot' || c.kind === 'draw' ? [Math.min(.04, s * .3), s] : null); }
