// Puts things in hands. Everything held is modelled upright: +Y along the haft, -X the edge or the front of a bow, shields and charms look along +Z.
// See STYLES in heroes.js for which hand does what.
import * as THREE from 'three';

const V = THREE.Vector3, tmp = new V(), neck = new V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), UP = new V(0, 1, 0);
/** Seats a haft in a fist so that hL / hR point it (heroes.js). */
function seat(o, rig, s, mesh, inward = .028) {
  const g = rig.def.weapon[s] || rig.def.weapon.R, sg = s === 'L' ? 1 : -1, up = new V(g[0] * sg, g[1], g[2]).normalize(), i = (n) => rig.id[n + s] * 3, along = new V(rig.rw[i('fing')] - rig.rw[i('hand')], rig.rw[i('fing') + 1] - rig.rw[i('hand') + 1], rig.rw[i('fing') + 2] - rig.rw[i('hand') + 2]);
  const edge = along.addScaledVector(up, -along.dot(up)).normalize(), x = edge.clone().negate(), z = new V().crossVectors(x, up); mesh.quaternion.setFromRotationMatrix(m4.makeBasis(x, up, z)); mesh.position.set(-sg * inward, 0, 0); if (mesh.userData.hook) hook(mesh); o.points['hand' + s].add(mesh); return mesh;
}
/** A boomerang is not held by its middle, there is nothing there: the fist closes round one arm of it, a hand's breadth from the tip; the elbow stands beyond the fist and the other arm points forwards, clear of the wrist. */
function hook(mesh) {
  const g = mesh.userData.g, k = mesh.scale; if (!g.hook) {
    const P = g.geo.attributes.position, b = g.geo.boundingBox, e = new V(b.max.x, b.min.y, 0), d = new V(0, b.max.y, 0).sub(e), l = d.length(); d.normalize(); const mid = (t) => { const m = new V(); let n = 0; for (let i = 0; i < P.count; i++) { tmp.fromBufferAttribute(P, i); if (tmp.x < 0) continue; const a = tmp.clone().sub(e).dot(d) / l; if (Math.abs(a - t) < .07) { m.add(tmp); n++; } } return n ? m.multiplyScalar(1 / n) : e.clone().addScaledVector(d, l * t); };
    const a = mid(.14), at = mid(.27), c = mid(.44); g.hook = { at, up: c.sub(a).setZ(0).normalize(), len: l * .75 }; }
  const { at, up, len } = g.hook, u = up.clone().multiply(k).normalize(); mesh.quaternion.multiply(q1.setFromUnitVectors(u, UP)); mesh.position.sub(tmp.copy(at).multiply(k).applyQuaternion(mesh.quaternion)); mesh.userData.up = u; mesh.userData.len = len * k.y;
}
/** How each kind of thing lies in the off hand: hover (over the open palm), rest (on it), grip (in the fist, that far up its height), hang (from the fist). */
const HOW = { tome: ['hover', .05], sutra: ['hover', .05], orb: ['hover', .09], skull: ['rest', 0], frost: ['rest', 0], jar: ['rest', 0], drum: ['rest', 0], bomb: ['rest', 0], chalice: ['grip', .30], idol: ['grip', .34], lantern: ['hang', 0] };
/** hold = {R: mesh, L: mesh, back: mesh}, meshes already scaled. Returns {update(rig, dt)}. */
export function arm(o, rig, hold, kind, what) {
  const D = rig.def, left = D.left, root = o.root, S = { t: Math.random() * 9 }, inv = new THREE.Quaternion(); rig.holds = null; rig.palm = null; const [how, gap] = HOW[what] || [kind === 'hang' ? 'hang' : kind === 'cup' ? 'grip' : 'hover', kind === 'cup' ? .3 : .07], curl = (s, d) => { for (const [c, k] of [['fing', 1], ['tip', 1.15]]) if (rig.ci[c + s] !== undefined) rig.base[rig.ci[c + s] * 3 + 2] = (s === 'L' ? -1 : 1) * d * k; }; const local = (p, out) => { p.getWorldPosition(out); return root.worldToLocal(out); };
  if (hold.R && left !== 'bow' && left !== 'lute') seat(o, rig, 'R', hold.R);
  if (left === 'bow') { if (hold.R) seat(o, rig, 'L', hold.R, .02); } else if (left === 'twin' && hold.L) seat(o, rig, 'L', hold.L); else if (left === 'hand' && hold.L) seat(o, rig, 'L', hold.L); else if (hold.L && left === 'float' && how === 'grip') { seat(o, rig, 'L', hold.L, .02); curl('L', 72); S.at = hold.L.position.clone(); } else if (hold.L && left !== 'both') { root.add(hold.L); if (left === 'float' && how !== 'hang') { curl('L', how === 'rest' ? 30 : 16); rig.palm = { s: 'L', w: 1, to: what === 'tome' || what === 'sutra' ? [.06, -.06, .40] : [-.05, .10, .42] }; } }
  if (hold.R && left === 'lute') { o.byName.chest.add(hold.R); hold.R.position.set(-.02, -.20, .25); hold.R.quaternion.setFromEuler(new THREE.Euler(.10, .0, -1.18)); hold.R.updateMatrix(); }
  if (hold.back) { o.points.back.add(hold.back); hold.back.position.set(-.04, -.02, -.05); hold.back.rotation.set(.12, Math.PI, -.42); }
  if (hold.L && left === 'both') { o.byName.hips.add(hold.L); hold.L.position.set(.21, -.08, .08); }
  const w = D.left === 'both' ? { s: 'L', w: 1, pull: true, at(out) { grip(D.grip2 ?? -.2, out); } } : left === 'lute' ? { s: 'L', w: 1, at(out) { if (!hold.R) { chestPoint(.34, -.06, .26, out); return; } neck.set(0, hold.R.userData.neck ?? .46, .03).applyMatrix4(hold.R.matrix); chestPoint(neck.x, neck.y, neck.z, out); } } : null; if (w) rig.holds = [w];
  rig.shy = null; for (const s of ['R', 'L']) { const m = s === 'R' ? hold.R : left === 'twin' ? hold.L : null; if (!m || left === 'bow' || left === 'lute' || left === 'guns' || !m.parent || rig.id['hand' + s] === undefined) continue; const b = m.userData.g.geo.boundingBox, u = (m.userData.up || UP).clone().applyQuaternion(m.quaternion), p = m.position.clone().add(o.points['hand' + s].position); if (m.userData.up) p.copy(o.points['hand' + s].position); (rig.shy ||= []).push({ s, u: u.toArray(), p: p.toArray(), len: m.userData.len || b.max.y * m.scale.y, r: Math.min(.10, (b.max.x - b.min.x) * m.scale.x * .25) }); }
  function grip(along, out) {                                                    // a point on the haft, worked out from the hand bone alone so that it is ready before the scene graph is
    const h = rig.id.handR, k = h * 3, qk = h * 4, P = o.points.handR.position, Q = rig.wq; tmp.copy(hold.R ? hold.R.position : tmp.set(0, 0, 0)).add(P); q1.set(Q[qk], Q[qk + 1], Q[qk + 2], Q[qk + 3]); const u = new V(0, along, 0); if (hold.R) u.applyQuaternion(hold.R.quaternion); tmp.add(u).applyQuaternion(q1); out[0] = rig.wp[k] + tmp.x; out[1] = rig.wp[k + 1] + tmp.y; out[2] = rig.wp[k + 2] + tmp.z;
  }
  function chestPoint(x, y, z, out) { const c = rig.id.chest, k = c * 3, qk = c * 4, Q = rig.wq; q1.set(Q[qk], Q[qk + 1], Q[qk + 2], Q[qk + 3]); tmp.set(x, y, z).applyQuaternion(q1); out[0] = rig.wp[k] + tmp.x; out[1] = rig.wp[k + 1] + tmp.y; out[2] = rig.wp[k + 2] + tmp.z; }
  return { hold, left, grip,
    update(dt = .016) {
      S.t += dt; const L = hold.L; if (!L) return; if (left === 'shield') { local(o.points.handL, tmp); L.quaternion.copy(rig.shield); const e = o.byName.foreL; const f = e.getWorldPosition(new V()); root.worldToLocal(f); tmp.lerp(f, .35); L.position.copy(tmp).add(new V(0, 0, .075).applyQuaternion(L.quaternion)); }
      else if (left === 'float' && how === 'grip') {                          // upright in the fist whatever the arm does, held by its stem
        const b = L.userData.g.geo.boundingBox, s = L.scale.y, h = L.parent; h.getWorldQuaternion(q1).invert(); root.getWorldQuaternion(q2); q2.premultiply(q1); L.quaternion.slerp(q2, 1 - Math.exp(-16 * dt)); tmp.set(0, -(b.min.y + (b.max.y - b.min.y) * gap) * s, 0).applyQuaternion(L.quaternion); L.position.copy(S.at).add(tmp);
      } else if (left === 'float' && how !== 'hang') {
        local(o.points.handL, tmp); const b = L.userData.g.geo.boundingBox, s = L.scale.y, lift = how === 'hover'; if (!S.p) S.p = tmp.clone(); S.p.lerp(tmp, 1 - Math.exp(-(lift ? 16 : 40) * dt)); L.position.copy(S.p); L.position.y += .028 - b.min.y * s + (lift ? gap + Math.sin(S.t * 1.7) * .014 : 0); if (rig.palm?.a) { L.position.x += rig.palm.a[0] * .085; L.position.y += rig.palm.a[1] * .085; L.position.z += rig.palm.a[2] * .085; } if (lift) L.quaternion.setFromEuler(new THREE.Euler((what === 'orb' ? 0 : -.38) + Math.sin(S.t * .9) * .05, (what === 'orb' ? S.t * .5 : Math.PI) + Math.sin(S.t * .6) * .18, Math.sin(S.t * 1.1) * .05)); else L.quaternion.setFromEuler(new THREE.Euler((tmp.z - S.p.z) * 1.5, 0, (S.p.x - tmp.x) * 1.5));
      } else if (left === 'float') { local(o.points.handL, tmp); const hang = kind === 'hang', b = Math.sin(S.t * 1.7) * .02; if (!S.p) S.p = tmp.clone(); S.p.lerp(tmp, 1 - Math.exp(-14 * dt)); L.position.copy(S.p); L.position.y += hang ? -.24 : kind === 'cup' ? .10 : .20 + b; L.quaternion.setFromEuler(new THREE.Euler(hang ? (S.p.z - tmp.z) * 2.5 : 0, kind === 'hang' ? 0 : Math.sin(S.t * .6) * .35, hang ? (tmp.x - S.p.x) * 2.5 : Math.sin(S.t * 1.1) * .05)); }
    } };
}
