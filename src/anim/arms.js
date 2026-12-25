// Puts things in hands. Everything held is modelled upright: +Y along the haft, -X the edge or the front of a bow, shields and charms look along +Z.
// See STYLES in heroes.js for which hand does what.
import * as THREE from 'three';

const V = THREE.Vector3, tmp = new V(), neck = new V(), q1 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), UP = new V(0, 1, 0);
/** Seats a haft in a fist so that hL / hR point it (heroes.js). */
function seat(o, rig, s, mesh, inward = .028) {
  const g = rig.def.weapon[s] || rig.def.weapon.R, sg = s === 'L' ? 1 : -1, up = new V(g[0] * sg, g[1], g[2]).normalize(), i = (n) => rig.id[n + s] * 3, along = new V(rig.rw[i('fing')] - rig.rw[i('hand')], rig.rw[i('fing') + 1] - rig.rw[i('hand') + 1], rig.rw[i('fing') + 2] - rig.rw[i('hand') + 2]);
  const edge = along.addScaledVector(up, -along.dot(up)).normalize(), x = edge.clone().negate(), z = new V().crossVectors(x, up); mesh.quaternion.setFromRotationMatrix(m4.makeBasis(x, up, z)); mesh.position.set(-sg * inward, 0, 0); o.points['hand' + s].add(mesh); return mesh;
}
/** hold = {R: mesh, L: mesh, back: mesh}, meshes already scaled. Returns {update(rig, dt)}. */
export function arm(o, rig, hold, kind) {
  const D = rig.def, left = D.left, root = o.root, S = { t: Math.random() * 9 }, inv = new THREE.Quaternion(); rig.holds = null; const local = (p, out) => { p.getWorldPosition(out); return root.worldToLocal(out); };
  if (hold.R && left !== 'bow' && left !== 'lute') seat(o, rig, 'R', hold.R);
  if (left === 'bow') { if (hold.R) seat(o, rig, 'L', hold.R, .02); } else if (left === 'twin' && hold.L) seat(o, rig, 'L', hold.L); else if (left === 'hand' && hold.L) seat(o, rig, 'L', hold.L); else if (hold.L && left !== 'both') root.add(hold.L);
  if (hold.R && left === 'lute') { o.byName.chest.add(hold.R); hold.R.position.set(-.02, -.20, .25); hold.R.quaternion.setFromEuler(new THREE.Euler(.10, .0, -1.18)); hold.R.updateMatrix(); }
  if (hold.back) { o.points.back.add(hold.back); hold.back.position.set(-.04, -.02, -.05); hold.back.rotation.set(.12, Math.PI, -.42); }
  if (hold.L && left === 'both') { o.byName.hips.add(hold.L); hold.L.position.set(.21, -.08, .08); }
  const w = D.left === 'both' ? { s: 'L', w: 1, at(out) { grip(D.grip2 ?? -.2, out); } } : left === 'lute' ? { s: 'L', w: 1, at(out) { if (!hold.R) { chestPoint(.34, -.06, .26, out); return; } neck.set(0, hold.R.userData.neck ?? .46, .03).applyMatrix4(hold.R.matrix); chestPoint(neck.x, neck.y, neck.z, out); } } : null; if (w) rig.holds = [w];
  function grip(along, out) {                                                    // a point on the haft, worked out from the hand bone alone so that it is ready before the scene graph is
    const h = rig.id.handR, k = h * 3, qk = h * 4, P = o.points.handR.position, Q = rig.wq; tmp.copy(hold.R ? hold.R.position : tmp.set(0, 0, 0)).add(P); q1.set(Q[qk], Q[qk + 1], Q[qk + 2], Q[qk + 3]); const u = new V(0, along, 0); if (hold.R) u.applyQuaternion(hold.R.quaternion); tmp.add(u).applyQuaternion(q1); out[0] = rig.wp[k] + tmp.x; out[1] = rig.wp[k + 1] + tmp.y; out[2] = rig.wp[k + 2] + tmp.z;
  }
  function chestPoint(x, y, z, out) { const c = rig.id.chest, k = c * 3, qk = c * 4, Q = rig.wq; q1.set(Q[qk], Q[qk + 1], Q[qk + 2], Q[qk + 3]); tmp.set(x, y, z).applyQuaternion(q1); out[0] = rig.wp[k] + tmp.x; out[1] = rig.wp[k + 1] + tmp.y; out[2] = rig.wp[k + 2] + tmp.z; }
  return { hold, left, grip,
    update(dt = .016) {
      S.t += dt; const L = hold.L; if (!L) return; if (left === 'shield') { local(o.points.handL, tmp); L.quaternion.copy(rig.shield); const e = o.byName.foreL; const f = e.getWorldPosition(new V()); root.worldToLocal(f); tmp.lerp(f, .35); L.position.copy(tmp).add(new V(0, 0, .075).applyQuaternion(L.quaternion)); }
      else if (left === 'float') { local(o.points.handL, tmp); const hang = kind === 'hang', b = Math.sin(S.t * 1.7) * .02; if (!S.p) S.p = tmp.clone(); S.p.lerp(tmp, 1 - Math.exp(-14 * dt)); L.position.copy(S.p); L.position.y += hang ? -.24 : kind === 'cup' ? .10 : .20 + b; L.quaternion.setFromEuler(new THREE.Euler(hang ? (S.p.z - tmp.z) * 2.5 : 0, kind === 'hang' ? 0 : Math.sin(S.t * .6) * .35, hang ? (tmp.x - S.p.x) * 2.5 : Math.sin(S.t * 1.1) * .05)); }
    } };
}
