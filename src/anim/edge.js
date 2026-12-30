import * as THREE from 'three';

// An axe is round in the fist and has one edge. His hand is laid by where the haft points, and nothing says how the haft is turned about itself: so he struck with the flat, and with the back of the head. Here the haft turns in the fist, all the time and not only when it lands:
// at rest and in every wind-up the edge lies as in a real hand (lying()): down when the haft points ahead, ahead when it points up, up when it hangs behind his shoulder; through a whole blow, from where the arm turns round to the end of the follow-through, it looks where the head is flying.
// That way is worked out beforehand for every deed, because the haft must be on its way round before the arm is: `rolls` on the deed, { R: [[second, degrees]...], L }, written by tools/tests/edges.mjs write=1 into <class>_edge.js. For whoever says `moves: { edge: true }` (own/<class>.js).
const V = THREE.Vector3, UP = new V(0, 1, 0), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), t = new V(), h = new V(), e = new V(), wrap = (a) => a - 2 * Math.PI * Math.round(a / 2 / Math.PI), ease = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
/** Which way the edge of a hafted weapon looks, in its own frame: an angle about its haft. */
export const edgeOf = (geo) => { const P = geo.attributes.position, top = geo.boundingBox.max.y; let far = 0, a = 0; for (let i = 0; i < P.count; i++) { if (P.getY(i) < top * .6) continue; const x = P.getX(i), z = P.getZ(i), r = Math.hypot(x, z); if (r > far) { far = r; a = Math.atan2(x, z); } } return a; };
/** How the edge lies in a hand that is not striking. h: where the haft points (world), fx fz: which way his breast looks, flat on the floor; out: the way of the edge, square to the haft. */
export const lying = (h, fx, fz, out) => {
  const ahead = h.x * fx + h.z * fz, side = h.x * fz - h.z * fx, w = Math.max(ease((ahead - .12) / .4), side * side * .85);          // plumb as soon as the haft points ahead or straight out to the side; else about the line through his shoulders
  const x = fz, z = -fx; out.set(-z * h.y, z * h.x - x * h.z, x * h.y).multiplyScalar(1 - w); out.x += h.x * h.y * w; out.y += (h.y * h.y - 1) * w; out.z += h.z * h.y * w; return out.length() > 1e-3 ? out.normalize() : out.set(fx, 0, fz); };
/** A curve [[second, degrees]...] at a second, in radians. */
const along = (L, s) => { let i = 0; while (i < L.length - 1 && s >= L[i + 1][0]) i++; const a = L[i], b = L[i + 1]; return (b && s > a[0] ? a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]) : a[1]) * Math.PI / 180; };
/** hold: { R, L } the axes in his hands. Gives { off(): each as the hand was given it, on(dt): turned }. */
export const edges = (rig, root, hold) => {
  const A = ['R', 'L'].filter((s) => hold[s]).map((s) => ({ s, m: hold[s], a: 0, at: edgeOf(hold[s].userData.g.geo), q: new THREE.Quaternion(), p: new V(), done: false })), C = () => rig.id.chest * 4, W = () => rig.wq;
  return { off() { for (const o of A) if (o.done) { o.m.quaternion.copy(o.q); o.m.position.copy(o.p); o.done = false; } },
    on(dt) { const w = W(), c0 = C(); let fx = 2 * (w[c0] * w[c0 + 2] + w[c0 + 1] * w[c0 + 3]), fz = 1 - 2 * (w[c0] * w[c0] + w[c0 + 1] * w[c0 + 1]); const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
      for (const o of A) { const m = o.m; if (rig.away?.[o.s] > .5 || rig.fell) { o.a *= Math.exp(-12 * dt); } else {
      m.updateWorldMatrix(true, false); m.getWorldQuaternion(q); h.copy(UP).applyQuaternion(q); let k = 15 + 34 * (rig.run || 0) * (rig.moveW || 0); lying(h, fx, fz, e).applyQuaternion(q2.copy(q).invert()); let want = wrap(Math.atan2(e.x, e.z) - o.at);
      const Y = rig.layers[rig.layers.length - 1], L = Y && Y.out === null && Y.c.rolls?.[o.s]; if (L) { want = along(L, Y.c.loop ? Y.t % Y.c.dur : Y.t); k = 40 + 200 * ease(Y.t / .10); } else if (Y && Y.out === null) k = Math.max(k, 28);
      o.a = wrap(o.a + wrap(want - o.a) * (1 - Math.exp(-k * dt))); }
      o.q.copy(m.quaternion); o.p.copy(m.position); o.done = true; m.userData.roll = o.a; const mid = m.userData.mid || t.set(0, 0, 0), c = e.copy(mid).applyQuaternion(m.quaternion).add(m.position); m.quaternion.multiply(q2.setFromAxisAngle(UP, o.a)); m.position.copy(c).sub(t.copy(mid).applyQuaternion(m.quaternion)); } } };
};
/** A broad blade that rests shows its flat, not its rim: while he stands and goes it lies turned by so many degrees in the fist (`lies` in his own file), and for a blow it comes back to where the edge leads. */
export const flat = (rig, m, deg) => { const Q = new THREE.Quaternion(), P = new V(); let done = false, w = 0; return { off() { if (done) { m.quaternion.copy(Q); m.position.copy(P); done = false; } }, on(dt) { const Y = rig.layers[rig.layers.length - 1], busy = rig.fell || rig.away?.R > .02 || (Y && Y.out === null && !/^(guard|hurt|idle)/.test(Y.name || '')); w += ((busy ? 0 : 1) - w) * (1 - Math.exp(-(busy ? 22 : 6) * dt)); if (w < .002) return; Q.copy(m.quaternion); P.copy(m.position); done = true; const mid = m.userData.mid || t.set(0, 0, 0), c = e.copy(mid).applyQuaternion(m.quaternion).add(m.position); m.quaternion.multiply(q2.setFromAxisAngle(UP, deg * Math.PI / 180 * w)); m.position.copy(c).sub(t.copy(mid).applyQuaternion(m.quaternion)); } }; };
/** H: a hero as his file gives him; E: { 'name of the deed': { R: [[t, degrees]...], L } }. */
export const edged = (H, E) => { const on = (c, n) => { if (c && E[n]) c.rolls = E[n]; }; for (const k in H.clips) on(H.clips[k], k); for (const k in H.skills) [H.skills[k]].flat().forEach((c, i) => on(c, i ? `${k} ${i + 1}` : k)); for (const k in H.signs) on(H.signs[k], 'sign ' + k); return H; };
