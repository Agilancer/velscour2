// How much room somebody takes up in the picture as they stand now: their clothes to the last horn, and what they hold.
import * as THREE from 'three';

const v = new THREE.Vector3(), m = new THREE.Matrix4();
/** Metres from the point the camera looks at (.9 over the ground), as an eye D metres away sees them at this pitch: foot, head (top of what is on it), top (with what is held), body and wide (across), mid (how far the middle lies to the right). */
export function measure(b, st, pitch, D) {
  const s = b.st, c = Math.cos(st.yaw), q = Math.sin(st.yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), B = [9, -9, 9, -9], A = [9, -9, 9, -9], see = (p, R) => { const x = p.x - s.x, y = p.y - (s.y || 0) - .9, z = p.z - s.z, f = x * q + z * c, near = D / (D - f * cp - y * sp), a = (x * c - z * q) * near, u = (y * cp - f * sp) * near; if (a < R[0]) R[0] = a; if (a > R[1]) R[1] = a; if (u < R[2]) R[2] = u; if (u > R[3]) R[3] = u; }; b.root.updateMatrixWorld(true);
  const skin = (k) => { if (!k.visible) return; const g = k.geometry, I = g.index.array, P = g.attributes.position, [o, n] = g.lod || [0, I.length], step = Math.max(3, Math.round(n / 900)); k.skeleton.update(); for (let i = o; i < o + n; i += step) { v.fromBufferAttribute(P, I[i]); k.applyBoneTransform(I[i], v); v.applyMatrix4(k.matrixWorld); see(v, B); } }; if (b.outfit) b.outfit.each(skin); else skin(b.o.mesh);
  for (const k in b.hands) { const h = b.hands[k], g = h?.geometry; if (!h?.parent || !g) continue; const P = g.attributes.position, n = P.count, step = Math.max(1, Math.round(n / 160)); m.copy(h.matrixWorld); for (let i = 0; i < n; i += step) see(v.fromBufferAttribute(P, i).applyMatrix4(m), A); }
  return { foot: B[2], head: B[3], top: Math.max(B[3], A[3]), body: B[1] - B[0], wide: Math.max(B[1], A[1]) - Math.min(B[0], A[0]), mid: (B[0] + B[1]) / 2 };
}
