// A bow that is drawn. The models have a string of their own, straight from tip to tip: it is taken off and strung anew, so that it runs to the fingers that pull it,
// the limbs give, and an arrow lies on it from the moment she reaches for the string until it flies.
import * as THREE from 'three';
import { HELD, surface } from '../render/surface.js';
import { put } from './sway.js';

const V = THREE.Vector3, UP = new V(0, 1, 0), a = new V(), b = new V(), STR = new WeakMap();
/** What is wood and what is string: a string is all long thin triangles; wood never is. */
function part(g) {
  let c = STR.get(g); if (c) return c; const P = g.geo.attributes.position, I = g.geo.index.array, H = g.geo.boundingBox.max.y - g.geo.boundingBox.min.y, is = (i) => { const y = [P.getY(I[i]), P.getY(I[i + 1]), P.getY(I[i + 2])]; return Math.max(...y) - Math.min(...y) > H * .22; }, S = new Set();
  for (let i = 0; i < I.length; i += 3) if (is(i)) for (let k = 0; k < 3; k++) S.add(I[i + k]); const end = (s) => { let m = -9; for (const i of S) m = Math.max(m, P.getY(i) * s); const v = new V(); let n = 0; for (const i of S) if (P.getY(i) * s > m - .03) { v.add(a.fromBufferAttribute(P, i)); n++; } return v.multiplyScalar(1 / n); };
  c = { is, ok: S.size > 5 }; if (c.ok) { c.up = end(1); c.dn = end(-1); c.half = (c.up.y - c.dn.y) / 2; } const line = (i) => { const y = P.getY(i), u = (y - c.dn.y) / (c.up.y - c.dn.y || 1); return Math.abs(y) < c.half * .88 && Math.hypot(P.getX(i) - c.dn.x - (c.up.x - c.dn.x) * u, P.getZ(i) - c.dn.z - (c.up.z - c.dn.z) * u) < .016; }, long = is; if (c.ok) c.is = (i) => long(i) || (line(I[i]) && line(I[i + 1]) && line(I[i + 2]));      // and the windings on it
  STR.set(g, c); return c;
}
let cordG, shaftG; const cord = () => (cordG ||= new THREE.CylinderGeometry(1, 1, 1, 5, 1, true).translate(0, .5, 0));
/** An arrow from its nock, along +Y: shaft, a broad iron head, three goose feathers. */
function shaft() {
  if (shaftG) return shaftG; const G = [[new THREE.CylinderGeometry(.0065, .0065, .74, 6).translate(0, .37, 0), [.34, .23, .13]], [new THREE.ConeGeometry(.019, .075, 4).scale(1, 1, .35).translate(0, .775, 0), [.30, .30, .33]], ...[0, 1, 2].map((k) => { const f = new THREE.BoxGeometry(.030, .13, .003); f.attributes.position.setX(0, f.attributes.position.getX(0)); return [f.translate(.019, .085, 0).rotateY(k * Math.PI * 2 / 3), [.62, .57, .46]]; })], p = [], n = [], c = [], ix = [];
  for (const [g, k] of G) { const o = p.length / 3; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(...k); ix.push(...Array.from(g.index.array, (i) => i + o)); }
  shaftG = new THREE.BufferGeometry(); for (const [k, v] of [['position', p], ['normal', n], ['color', c]]) shaftG.setAttribute(k, new THREE.Float32BufferAttribute(v, 3)); shaftG.setIndex(ix); return shaftG;
}
/** Strings the bow in a mesh made of model g. pull(N, k): the string to the point N (in the bow's own frame), k of the way; arrow: whether one lies on it. */
export function strung(mesh, g) {
  const c = part(g); if (!c.ok) return null; const G = mesh.geometry, I = G.index.array, [f, n] = G.lod || [0, G.index.count], keep = []; for (let i = f; i < f + n; i += 3) if (!c.is(i)) keep.push(I[i], I[i + 1], I[i + 2]);
  const own = new THREE.BufferGeometry(); for (const k in G.attributes) own.setAttribute(k, G.attributes[k]); own.setIndex(keep); own.lod = own.low = [0, keep.length]; own.boundingBox = G.boundingBox; own.boundingSphere = G.boundingSphere; mesh.geometry = own; if (mesh.boundingSphere) mesh.boundingSphere.radius = G.boundingSphere.radius * 1.5;
  // String and arrow are measured in true metres: the bow is drawn stouter than it is (data/hands.js), and what hung in that room and was turned came out skewed.
  const S = mesh.scale.clone(), room = new THREE.Group(); room.scale.set(1 / S.x, 1 / S.y, 1 / S.z); mesh.add(room);
  const foot = mesh.material.userData.u?.uFoot, its = foot && { ...HELD, uniforms: { uFoot: foot } }, M = surface(new THREE.MeshStandardMaterial({ color: '#8d7f63', roughness: .8 }), its), W = surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .1 }), its), str = [0, 1].map(() => { const m = new THREE.Mesh(cord(), M); m.castShadow = true; m.userData.string = 1; room.add(m); return m; }), arrow = new THREE.Mesh(shaft(), W); arrow.castShadow = true; arrow.visible = false; room.add(arrow);
  // Each limb is three stiff pieces on joints of the model (tools/forge/bones.py), from the grip outwards; the last carries the nock.
  const J = g.joints || [], limbs = [['up', c.up], ['low', c.dn]].map(([n, end]) => ({ end, L: [1, 2, 3].map((k) => J.findIndex((q) => q.name === n + k)).filter((k) => k >= 0).map((k) => ({ bone: mesh.skeleton?.bones[k], at: new V(...J[k].at) })) }));
  const mid = c.up.clone().add(c.dn).multiplyScalar(.5), N = mid.clone(), n0 = new V(), T = limbs.map((l) => l.end.clone().multiply(S)), long = T.map((t) => t.distanceTo(n0.copy(mid).multiply(S))), P = new V(), to = new V(), q = new THREE.Quaternion(), Z = new V(0, 0, 1), last = new V(9, 9, 9);
  const give = (o, p, d) => { const u = Math.min(1.1, Math.abs(p.y) / c.half), e = u * u * d; return o.set(p.x + e * .30, p.y * (1 - e * .16), p.z).multiply(S); };          // the limbs give where they are thinnest: at the tips most of all, and come nearer to one another
  /** One limb bent by d: a piece turns until its end lies where it should, and is never stretched for it. The nock is where the last one ends. */
  const bend = ({ end, L }, d, out) => { if (!L[0]?.bone) return out.copy(end).multiply(S); P.copy(L[0].at).multiply(S); L.forEach((o, k) => { const next = L[k + 1]?.at || end; a.copy(next).sub(o.at).multiply(S); give(to, next, d).sub(P); q.setFromAxisAngle(Z, Math.atan2(a.x * to.y - a.y * to.x, a.x * to.x + a.y * to.y)); put(o.bone, S, o.at, P, q); P.add(a.applyQuaternion(q)); }); return out.copy(P); };
  const all = long[0] + long[1], way = (d) => bend(limbs[0], d, T[0]).distanceTo(n0) + bend(limbs[1], d, T[1]).distanceTo(n0);
  const lay = () => {                                                      // a string has one length, wherever on it the fingers are: both limbs give, as much as one another, until it reaches from nock to nock by way of them
    if (N.distanceToSquared(last) > 1e-8) { last.copy(N); n0.copy(N).multiply(S); let d = 0; if (way(0) > all + 1e-4) { let hi = 1.5; for (let k = 0; k < 11; k++) { const m = (d + hi) / 2; if (way(m) > all) d = m; else hi = m; } way(d); } }
    str.forEach((m, i) => { a.copy(T[i]).sub(n0); const l = a.length(); m.position.copy(n0); m.quaternion.setFromUnitVectors(UP, a.divideScalar(l)); m.scale.set(.0042, l, .0042); });
  }; lay();
  return { mid, pull(at, k, nocked, rest) { N.copy(mid).lerp(at, k); lay(); arrow.visible = nocked; if (nocked) { arrow.position.copy(n0); arrow.quaternion.setFromUnitVectors(UP, b.copy(rest).sub(N).multiply(S).normalize()); } } };
}

/** Aimed shots only. The recordings have different shoulder widths and draw lengths.
 * Resolve the anchor and arrow rest in the hero's frame, after the spine and gaze
 * are known. Leave the feet, timing and authored follow-through to the clip. */
export function archery(rig, mesh, socket, palmed, rest) {
  const { id, wp, wq, lq, par } = rig, Q = THREE.Quaternion, ik = new Float64Array(8);
  const bow = mesh.quaternion.clone().invert(), nock = palmed.clone().add(socket.handR.position);
  const shelf = rest.clone().multiply(mesh.scale).applyQuaternion(mesh.quaternion).add(mesh.position).add(socket.handL.position);
  const point = new V(), delta = new V(), from = new V(), to = new V(), target = new V(), axis = new V();
  const q = new Q(), parent = new Q(), hand = new Q(), basis = new THREE.Matrix4();
  const anchor = new V(), aim = new V(), up = new V(), side = new V(), fore = new V();
  const smooth = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
  function place(i, rotation, w) {
    q.fromArray(wq, i * 4).slerp(rotation, w).toArray(wq, i * 4);
    parent.fromArray(wq, par[i] * 4).invert().multiply(q).toArray(lq, i * 4);
    rig.follow(i);
  }
  // Keep the roll originally given to the sleeve. Only swing each bone onto its solved line.
  const turn = new Q(), goal = new Q();
  function segment(i, next, j, w) {
    axis.fromArray(rig.rp, next * 3).normalize();
    from.copy(axis).applyQuaternion(goal.fromArray(wq, i * 4));
    to.copy(axis).applyQuaternion(turn.fromArray(ik, j));
    place(i, goal.premultiply(turn.setFromUnitVectors(from, to)), w);
  }
  function reach(s, p, offset, w) {
    const left = s === 'L', a = id['arm' + s], f = id['fore' + s], h = id['hand' + s];
    point.fromArray(wp, a * 3);
    const old = parent.fromArray(wq, h * 4);
    if (left) hand.setFromRotationMatrix(basis).multiply(bow);
    else {
      // The fingers point along the shaft, the elbow stays high and outside the string.
      from.fromArray(rig.rp, id.fingR * 3).normalize().applyQuaternion(old);
      hand.setFromUnitVectors(from, aim).multiply(old);
    }
    delta.copy(offset).applyQuaternion(hand);
    target.copy(p).sub(delta);
    // Take the longest comfortable draw available on this frame. When the
    // shoulder falls back, shorten along the arrow instead of pointing sideways.
    if (left) {
      const arm = rig.armR.L.ik, radius = (arm.l1 + arm.l2) * .986;
      delta.subVectors(target, point);
      const along = delta.dot(aim), normalSq = delta.lengthSq() - along * along;
      target.addScaledVector(aim, Math.min(0, Math.sqrt(Math.max(0, radius * radius - normalSq)) - along));
    }
    rig.reach(ik, 0, rig.armR[s].ik, point.x, point.y, point.z, target.x, target.y, target.z,
      left ? .72 : -1 - aim.x, left ? -.85 : .34 - aim.y * 1.45, left ? -.1 : -1.45 * aim.z);
    segment(a, f, 0, w);
    segment(f, h, 4, w);
    place(h, hand, w);
  }
  return (layer) => {
    const shot = layer?.c.archery;
    if (!shot || layer.out !== null) return;
    const { time, pitch, yaw, cant, length } = shot, t = layer.t - time;
    const settle = smooth((t + Math.min(.20, time)) / Math.min(.15, time - .025));
    const w = settle * (1 - smooth((t - .055) / .14)) * layer.w;
    if (w < .001) return;
    aim.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    side.set(Math.cos(yaw), 0, -Math.sin(yaw));
    up.crossVectors(aim, side).applyAxisAngle(aim, cant);
    basis.makeBasis(fore.copy(aim).negate(), up, side.crossVectors(fore, up));
    anchor.set(-.086, .022, .086).applyQuaternion(q.fromArray(wq, id.head * 4)).add(point.fromArray(wp, id.head * 3));
    reach('L', fore.copy(anchor).addScaledVector(aim, length), shelf, w);
    anchor.addScaledVector(aim, -.105 * smooth(t / .085));
    reach('R', anchor, nock, w);
    rig.wrist('R', false);
  };
}
