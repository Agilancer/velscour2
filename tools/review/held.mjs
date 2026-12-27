// What a hero holds, as lines and triangles, without a browser: the haft in the right hand and the shield on the left arm. For tools/tests/door.mjs (does the one go through the other?) and tools/motion/ward.mjs (how the shield makes way).
//   const h = await held('paladin'); h.b.update(1 / 60); h.see(); h.cut(h.shield, h.a, h.z)
import { hero, imp } from './bare.mjs';
export async function held(c) {
  const THREE = await import('three'), { gestureOf, signGesture } = await imp('src/skills/gestures.js'), { CLASS_SKILLS } = await imp('src/data/skills.js'), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), b = await hero(c), R = b.rig, grip = R.shy?.find((h) => h.s === 'R'), door = b.hands.L; b.update(1 / 60); b.root.updateMatrixWorld(true); if (!grip || !door?.isObject3D || R.id.handL === undefined) return null;
  const T = [], I = new THREE.Matrix4(), S = new THREE.Quaternion(), box = new THREE.Box3(), p = V(), q = V(); door.traverse((m) => { const G = m.geometry; if (!m.isMesh || !G?.attributes?.position) return; I.copy(door.matrixWorld).invert().multiply(m.matrixWorld); const P = G.attributes.position, X = G.index, n = X ? X.count : P.count; for (let i = 0; i + 2 < n; i += 3) { const v = [0, 1, 2].map((k) => V().fromBufferAttribute(P, X ? X.getX(i + k) : i + k).applyMatrix4(I)), e = v[1].clone().sub(v[0]), f = v[2].clone().sub(v[0]); v.forEach((x) => box.expandByPoint(x)); T.push([v[0].x, v[0].y, v[0].z, e.x, e.y, e.z, f.x, f.y, f.z]); } });
  const L = Object.keys(R.clips).filter((k) => !/die|wake/.test(k)); for (const w of ['signature', 'great']) { const C = signGesture(c, w); if (C) { R.learn('sign ' + w, C); L.push('sign ' + w); } } for (const k of CLASS_SKILLS[c]) (gestureOf(c, k, null, R.clips.cast) || []).forEach((C, i) => { const n = k.name + (i ? ' ' + (i + 1) : ''); R.learn(n, C); L.push(n); });
  const o = { b, R, L, THREE, door, box, a: V(), z: V(), shield: new THREE.Matrix4(), size: q.set(1, 1, 1).setFromMatrixScale(door.matrixWorld).x,
    /** Where the foot and the head of the haft and the shield are now. */
    see() { b.root.updateMatrixWorld(true); const h = b.o.byName.handR; h.getWorldQuaternion(S); h.getWorldPosition(p).add(q.set(...grip.p).applyQuaternion(S)); q.set(...grip.u).applyQuaternion(S); o.a.copy(p).addScaledVector(q, -grip.back); o.z.copy(p).addScaledVector(q, grip.len); o.shield.copy(door.matrixWorld); return o; },
    /** Is the way from a to z (world) through the boards of a shield that stands at M? */
    cut(M, a0, z0, away = 0) {
      I.copy(M).invert(); const a = p.copy(a0).applyMatrix4(I), d = q.copy(z0).applyMatrix4(I).sub(a); a.z += away; if (Math.min(a.x, a.x + d.x) > box.max.x || Math.max(a.x, a.x + d.x) < box.min.x || Math.min(a.y, a.y + d.y) > box.max.y || Math.max(a.y, a.y + d.y) < box.min.y || Math.min(a.z, a.z + d.z) > box.max.z || Math.max(a.z, a.z + d.z) < box.min.z) return false;
      for (const [x, y, w, ex, ey, ez, fx, fy, fz] of T) { const hx = d.y * fz - d.z * fy, hy = d.z * fx - d.x * fz, hz = d.x * fy - d.y * fx, k = ex * hx + ey * hy + ez * hz; if (Math.abs(k) < 1e-12) continue; const sx = a.x - x, sy = a.y - y, sz = a.z - w, u = (sx * hx + sy * hy + sz * hz) / k; if (u < 0 || u > 1) continue; const qx = sy * ez - sz * ey, qy = sz * ex - sx * ez, qz = sx * ey - sy * ex, v = (d.x * qx + d.y * qy + d.z * qz) / k; if (v < 0 || u + v > 1) continue; const t = (fx * qx + fy * qy + fz * qz) / k; if (t > 0 && t < 1) return true; }
      return false;
    } };
  return o;
}
