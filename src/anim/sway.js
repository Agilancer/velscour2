// What hangs on a weapon swings by its own weight: ribbons, bells, chains, a pennant, the lamp under its ring. The joints lie in the model itself (tools/forge/bones.py, `moves`); whatever has none is stiff and stays a plain Mesh.
// Every joint is a pendulum in the world: a weight below it, held back a little by the air and a little by what it hangs on. It never knows what the arm is doing, only where its own ring has gone. So it streams behind whoever runs, flies out in a blow, and hangs still when he stands still.
// Reckoned in steps of 1/120 of a second, however many pictures are drawn: at 30 and at 60 a second it swings the same.
import * as THREE from 'three';

const V = THREE.Vector3, Q = THREE.Quaternion, STEP = 1 / 120, DOWN = new V(0, -1, 0), G = 11.5, FASTEST = 14;
/** How quickly a swing dies away, a second: against the air (it is also what makes a ribbon stream), in the ring it hangs from, and there once more for every metre a second it is fast: a man who stops dead must not have his lamp over his head. */
const FEEL = { cloth: [1.5, 4.2, 3.2], feather: [2.1, 4.8, 3.2], metal: [.14, 3, 4], lamp: [.10, 6, 2] }, BEND = Math.cos(.87), TAUT = .6;          // no joint is bent against the one above it by more than 50 degrees
const X = new V(), A = new V(), d = new V(), u = new V(), v = new V(), p = new V(), q = new Q(), qi = new Q(), Q1 = new Q(), S = new V(), T = new V(), W = new V(), R3 = new THREE.Matrix4();

/** A weapon with parts that move. Its bones are children of the mesh and lie in the mesh's own room, where at rest all of them are nothing: so whoever hangs it, turns it or scales it need not know that it has any. */
export function jointed(geo, mat, g) {
  const m = new THREE.SkinnedMesh(geo, mat), B = g.joints.map((j) => { const b = new THREE.Bone(); b.name = j.name; b.matrixAutoUpdate = false; m.add(b); return b; });
  m.bind(new THREE.Skeleton(B, B.map(() => new THREE.Matrix4())), new THREE.Matrix4()); m.boundingSphere = geo.boundingSphere.clone(); m.boundingSphere.radius *= 1.25; return m;
}

/** One stiff piece in its place: turned by R about the point `at` of the model, which itself has gone to P. P and s in metres of the world, seen from the mesh; the scale of the mesh is uneven, so the turn has to be taken outside of it, or the piece would be skewed. */
export function put(bone, s, at, P, R) {
  const e = bone.matrix.elements, r = R3.makeRotationFromQuaternion(R).elements, k = [s.x, s.y, s.z], a = [at.x * s.x, at.y * s.y, at.z * s.z], o = [P.x, P.y, P.z];
  for (let i = 0; i < 3; i++) { let t = o[i]; for (let j = 0; j < 3; j++) { e[j * 4 + i] = r[j * 4 + i] * k[j] / k[i]; t -= r[j * 4 + i] * a[j]; } e[12 + i] = t / k[i]; } bone.matrixWorldNeedsUpdate = true;
}

/** Everything about m that swings by itself. -> (dt, floor): call it when m has got its place in this picture. Nothing swings: null. */
export function sway(m, g) {
  const L = [], of = new Map(), B = m.skeleton.bones;
  for (const w of g.moves || []) { const feel = FEEL[w.feel]; if (!feel) continue; const end = new V(...w.end);
    w.j.forEach((j, i) => { const J = g.joints[j], up = of.get(J.parent) || null, at = new V(...J.at), to = i + 1 < w.j.length ? new V(...g.joints[w.j[i + 1]].at) : end, [toward, away, aside] = i ? [w.lim[0], 3, 3] : w.lim, o = { bone: B[j], up, at, own: at.distanceTo(to), len: 0, all: at.distanceTo(end), air: feel[0], hinge: feel[1], fast: feel[2], pole: w.pole || 1, wall: w.wall ? new V(w.wall[0], 0, w.wall[1]).normalize() : null, toward: Math.sin(toward), away, aside, prev: i > 0, side: 1, pull: 0, W: new V(), r: w.r || .01, x: new V(), v: new V(), A: new V(), P: new V(), R: new Q(), d: new V(0, -1, 0) }; of.set(j, o); L.push(o); }); }
  if (!L.length) return null; const X0 = new V(), Q0 = new Q(); let was = false;
  /** Where this one may point (seen from the weapon): never into the haft, never further round than its ring lets it, and not folded against the joint above it. What is pressed against such a stop rubs on it: it stays where it lay on it, the more so the harder it is pressed, or it would whirr round and round. */
  const allowed = (o) => {
    if (o.prev) { const e = o.up.d, c = d.dot(e); if (c < BEND) { u.copy(d).addScaledVector(e, -c); u.addScaledVector(o.d, BEND - c).addScaledVector(e, -(BEND - c) * o.d.dot(e)); const l = u.length(); if (l > 1e-5) d.copy(e).multiplyScalar(BEND).addScaledVector(u, Math.sqrt(1 - BEND * BEND) / l); } }
    let k = 0; if (o.wall) { const w = o.wall, t = d.x * w.x + d.z * w.z, b = d.x * -w.z + d.z * w.x, c = o.pole; if (t - o.toward + Math.abs(b) / c < 0) o.side = b < 0 ? -1 : 1; const e = o.side, over = t - o.toward - e * b / c;          // a haft is round: what is pressed against it slides off to one side and hangs down beside it; to the other side it only gets by way of the front
      if (over > 0) { const f = over / (1 + 1 / (c * c)), g = e * f / c; d.x += -w.x * f - w.z * g; d.z += -w.z * f + w.x * g; const h = Math.hypot(d.x, d.z), y = Math.sqrt(Math.max(0, 1 - h * h)); if (h > 1) { d.x /= h; d.z /= h; } d.y = d.y > 0 ? y : -y; } if (t < 0) k = t * t / Math.max(1e-6, d.x * d.x + d.z * d.z); }
    const most = o.aside + (o.away - o.aside) * k; if (most < 3) { const c = -Math.cos(most); if (d.y > c) { const f = d.y - c; d.x += o.d.x * f; d.z += o.d.z * f; const h = Math.hypot(d.x, d.z), s = Math.sin(most) / (h || 1); if (h < 1e-5) { d.set(o.wall ? -o.wall.x * Math.sin(most) : Math.sin(most), c, o.wall ? -o.wall.z * Math.sin(most) : 0); } else { d.x *= s; d.z *= s; d.y = c; } } } d.normalize();
  };
  return (dt, floor = -1e9) => {
    m.updateWorldMatrix(true, false); const e = m.matrixWorld.elements; S.set(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), Math.hypot(e[8], e[9], e[10])); if (!(S.x > 1e-4 && S.y > 1e-4 && S.z > 1e-4)) { was = false; return; }
    R3.copy(m.matrixWorld); const r = R3.elements; for (let i = 0; i < 3; i++) { r[i] /= S.x; r[4 + i] /= S.y; r[8 + i] /= S.z; } Q1.setFromRotationMatrix(R3); X.set(e[12], e[13], e[14]); const size = Math.cbrt(S.x * S.y * S.z), fresh = !was || X.distanceToSquared(X0) > 1.44; if (fresh) { X0.copy(X); Q0.copy(Q1); }          // it was somewhere else a moment ago: then it hangs there, it has not flown there
    const all = Math.min(dt, .2), n = fresh ? 1 : all > 1e-5 ? Math.max(1, Math.round(all / STEP)) : 0, h = all / Math.max(1, n);
    for (let s = 1; s <= n; s++) { const t = s / n; T.lerpVectors(X0, X, t); q.slerpQuaternions(Q0, Q1, t); qi.copy(q).invert();
      for (const o of L) {
        const U = o.up; if (U) o.P.copy(o.at).sub(U.at).multiply(S).applyQuaternion(U.R).add(U.P); else o.P.copy(o.at).multiply(S); A.copy(o.P).applyQuaternion(q).add(T); const len = Math.max(o.own, o.all * .7) * size;
        if (fresh) { d.copy(DOWN).applyQuaternion(qi); allowed(o); o.v.set(0, 0, 0); o.W.set(0, 0, 0); o.pull = 0; } else {
          W.copy(A).sub(o.A).divideScalar(h || 1); o.pull += (W.distanceTo(o.W) - o.pull * h) / .03; o.W.copy(W); const calm = Math.max(o.hinge, TAUT * Math.sqrt((G + o.pull) / len));          // the harder it is torn about, the quicker a short thing would whirr to and fro: it is held back as much the more
          v.copy(o.v); v.y -= G * h; v.multiplyScalar(Math.exp(-o.air * h)).sub(W).multiplyScalar(Math.exp(-(calm + o.fast * v.length()) * h)); if (v.lengthSq() > FASTEST * FASTEST) v.setLength(FASTEST); v.add(W); p.copy(o.x).addScaledVector(v, h).sub(A); if (p.lengthSq() < 1e-10) p.copy(o.d).applyQuaternion(q); d.copy(p).normalize().applyQuaternion(qi); allowed(o); }
        p.copy(d).applyQuaternion(q); const low = -(A.y - floor - o.r * size) / (o.own * size); if (p.y < low && low < .97) { const y = Math.max(-.97, low), f = Math.hypot(p.x, p.z); if (f < .02) { p.x = 1; p.z = 0; } const c = Math.sqrt(1 - y * y) / Math.hypot(p.x, p.z); p.set(p.x * c, y, p.z * c); d.copy(p).applyQuaternion(qi); }          // on the floor it lies, never in it
        o.d.copy(d); p.multiplyScalar(len).add(A); if (!fresh && h > 0) o.v.copy(p).sub(o.x).divideScalar(h); o.x.copy(p); o.A.copy(A); o.R.setFromUnitVectors(DOWN, d);
      } }
    X0.copy(X); Q0.copy(Q1); was = true; for (const o of L) put(o.bone, S, o.at, o.P, o.R);
  };
}
