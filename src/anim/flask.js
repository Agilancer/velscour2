// The flask he drinks from. A clip says when it is in which hand: `flask: { L: [from, to] }`, in seconds, beside `gone`, which takes the weapon out of that hand for as long.
// It lies with its belly in the palm, upright on the way, and the nearer it comes to the mouth the more its neck looks there and its bottom goes up. The hand is the clip's own; only the flask is turned.
import * as THREE from 'three';

const V = THREE.Vector3, UP = new V(0, 1, 0), LOOSE = .55, a = new V(), b = new V(), m = new V(), q = new THREE.Quaternion(), p = new THREE.Quaternion();
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** o, rig: whose it is; mesh: the flask, upright, its foot at the origin; at: { L, R }, the middle of its belly against the hand. A clip's `flask.slide`: how far at most it slides through the fingers, if not 7 cm. Returns what is called for every picture: the clip on top of all others (or nothing), and the time that has gone by. */
export function flask(o, rig, mesh, at) {
  const box = mesh.geometry.boundingBox || mesh.userData.g.geo.boundingBox, tall = box.max.y - box.min.y, belly = box.min.y + tall * .34; let in_ = null, was = null; mesh.visible = false;
  return (L) => {
    const F = L && L.out === null && !rig.easy && L.c.flask, s = F && Object.keys(F).find((k) => k !== 'slide' && L.t >= F[k][0] && L.t < F[k][1]);
    if (!s) { if (in_) { mesh.visible = false; if (was && rig.close) rig.close[in_] = was; in_ = was = null; } return; }
    if (s !== in_) { in_ = s; o.points['hand' + s].add(mesh); mesh.visible = true; const c = rig.close?.[s]; was = c || null; if (c) rig.close[s] = [c[0] * LOOSE, c[1] * LOOSE]; }          // a belly is stouter than a haft: the fingers lie round it half as far closed
    const hand = o.points['hand' + s], head = o.byName.head; hand.updateWorldMatrix(true, false); head.updateWorldMatrix(true, false); hand.localToWorld(a.copy(at[s])); head.localToWorld(m.set(0, .05, .12)); b.copy(m).sub(a); const far = b.length() / (rig.st?.scale || 1);
    b.normalize(); b.y -= .2; b.normalize(); const k = 1 - ease((far - .26) / .24); b.lerp(UP, 1 - k).normalize();          // near the mouth the neck looks there and somewhat down: it runs out of it
    p.setFromUnitVectors(UP, b); hand.getWorldQuaternion(q).invert(); mesh.quaternion.copy(q).multiply(p); mesh.position.copy(at[s]).sub(a.set(0, belly, 0).multiply(mesh.scale).applyQuaternion(mesh.quaternion));
    const on = k * Math.max(0, Math.min(F.slide ?? .07, far - (tall - .34 * tall) * mesh.scale.y - .015)); mesh.position.addScaledVector(a.set(0, 1, 0).applyQuaternion(mesh.quaternion), on);          // the fingers slide back towards its foot until the neck is at his lips
  };
}
