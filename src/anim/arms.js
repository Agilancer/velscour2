// Puts the hammer in the Paladin's fist and the shield on his arm. The hammer follows the hand; the shield is steered straight from the chest,
// so the 'sh' channel says exactly which way it faces.
import * as THREE from 'three';

export function armHero(o, hammer, shield) {
  const up = new THREE.Vector3(.105, .172, .979).multiply(new THREE.Vector3(-1, 1, 1)).normalize(), along = new THREE.Vector3(-.539, -.818, .2).normalize();
  const z = along.clone().addScaledVector(up, -along.dot(up)).normalize(), x = new THREE.Vector3().crossVectors(up, z), m = new THREE.Matrix4().makeBasis(x, up, z);
  hammer.quaternion.setFromRotationMatrix(m); o.points.handR.add(hammer); o.root.add(shield); const v = new THREE.Vector3(), off = new THREE.Vector3(), inv = new THREE.Matrix4();
  return { hammer, shield, update(rig) { o.points.handL.getWorldPosition(v); o.root.worldToLocal(v); shield.quaternion.copy(rig.shield); off.set(.02, -.02, .055).applyQuaternion(shield.quaternion); shield.position.copy(v).add(off); } };
}
