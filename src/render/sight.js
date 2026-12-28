// What the eye can see and what throws a shadow into it. The picture of an upright phone is seven metres wide while the world round the hero is loaded thirty
// metres deep: whatever is outside is not sent to the card at all. Also fits the moon's shadow picture to the piece of ground on the screen, so that its points
// are spent where they are seen.
import * as THREE from 'three';

const F = new THREE.Frustum(), M = new THREE.Matrix4(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), Q1 = new THREE.Quaternion(), L = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0), O = new THREE.Vector3(), W = new THREE.Vector3();

export class Sight {
  constructor() { this.P = new Float32Array(24); this.D = new THREE.Vector3(0, 1, 0); this.on = false; this.hx = this.hy = 0; this.jobs = new Set(); }
  /** After the camera has been put in its place. D: towards the moon. */
  look(C, D) {
    C.matrixWorldInverse.copy(C.matrixWorld).invert(); F.setFromProjectionMatrix(M.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse), C.coordinateSystem, C.reversedDepth);      /* under WebGPU depth runs 0..1: the near side lies elsewhere in the matrix */ F.planes.forEach((p, i) => { const o = i * 4; this.P[o] = p.normal.x; this.P[o + 1] = p.normal.y; this.P[o + 2] = p.normal.z; this.P[o + 3] = p.constant; }); this.D.copy(D); this.on = true; for (const j of this.jobs) j(C);
  }
  /** Is any of this ball in the picture? */
  sees(x, y, z, r) { if (!this.on) return true; const P = this.P; for (let i = 0; i < 24; i += 4) if (P[i] * x + P[i + 1] * y + P[i + 2] * z + P[i + 3] < -r) return false; return true; }
  /** Is it, or its shadow on the floor? */
  casts(x, y, z, r, up = 0) { if (!this.on) return true; const P = this.P, D = this.D, k = Math.min(9, Math.max(0, y + r) / Math.max(.2, D.y)); y += up; const a = x - D.x * k, b = y - D.y * k, c = z - D.z * k; for (let i = 0; i < 24; i += 4) if (Math.max(P[i] * x + P[i + 1] * y + P[i + 2] * z, P[i] * a + P[i + 1] * b + P[i + 2] * c) + P[i + 3] < -r) return false; return true; }
  /** Put the moon's camera over the ground that is on the screen. Shadows fall in the flat world (lift.js): what is seen of it, however high it lies (h: the hero's ground; band: the lowest and the highest round about), is what has to be covered. */
  fit(moon, C, dir, at, h = 0, band = null) {
    const sh = moon.shadow, c = sh.camera; W.copy(dir).multiplyScalar(30); Q.setFromRotationMatrix(L.lookAt(W, O, UP)); Q1.copy(Q).invert(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < 8; i++) { V.set(i & 1 ? 1 : -1, i & 2 ? 1 : -1, .5).unproject(C).sub(C.position); const y = i & 4 ? 2.6 : 0, g = band ? (i & 4 ? Math.min(h + 5, band[1]) : Math.max(h - 5, band[0])) : h, k = V.y < -.02 ? Math.min(70 / V.length(), (y + g - C.position.y) / V.y) : 70 / V.length(); V.multiplyScalar(k).add(C.position); V.y -= g; V.applyQuaternion(Q1); x0 = Math.min(x0, V.x); x1 = Math.max(x1, V.x); y0 = Math.min(y0, V.y); y1 = Math.max(y1, V.y); }
    const need = (h, was) => { const n = Math.min(34, Math.ceil(h + .8)); return n > was || n < was * .78 ? n : was; }; this.hx = need((x1 - x0) / 2, this.hx); this.hy = need((y1 - y0) / 2, this.hy); if (c.right !== this.hx || c.top !== this.hy) { c.left = -this.hx; c.right = this.hx; c.bottom = -this.hy; c.top = this.hy; c.updateProjectionMatrix(); }
    const ux = 2 * this.hx / sh.mapSize.x, uy = 2 * this.hy / sh.mapSize.y; V.set(Math.round((x0 + x1) / 2 / ux) * ux, Math.round((y0 + y1) / 2 / uy) * uy, W.set(at.x, 0, at.z).applyQuaternion(Q1).z).applyQuaternion(Q); moon.position.copy(dir).multiplyScalar(30).add(V); moon.target.position.copy(V); moon.updateMatrixWorld(); moon.target.updateMatrixWorld();
  }
}
