// Half-shade behind whoever stands: a soft dark pool on the ground, from the feet away from the eye, so that a body has something darker than itself behind it from the boots to the chest.
// It is the other half of POP (post.js): light on the figure tells it from dark ground, the pool tells a pale figure from pale ground. Nothing is brightened by it. One draw call for all of them, both renderers.
//   who: Game.figures (game/game.js) names everybody in the picture, as it does for the outlines       size: the height of the body       order: under every warning, ring and spell
import * as THREE from 'three';
import { lifted } from './lift.js';

const MOST = 72;
/** k: how dark in the middle (0..1 of the light is left); wide and deep: in heights of the body; back: how far its middle lies behind the feet. */
export const POOL = { k: .34, wide: .62, deep: .88, back: .42 };
/** A soft round spot: what is left of the light, 1 at the rim. */
function spot(n = 64) {
  const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const r = Math.min(1, Math.hypot((x + .5) / n * 2 - 1, (y + .5) / n * 2 - 1)), w = (1 - r * r) ** 2, i = (y * n + x) * 4;
    d[i] = d[i + 1] = d[i + 2] = Math.round(255 * (1 - (1 - POOL.k) * w)); d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UPWARD = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), Z = new THREE.Vector3();
export class Pools {
  constructor(scene) {
    const g = new THREE.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2); g.translate(0, 0, -POOL.back / POOL.deep);      // the foot is the middle of the copy: the ground is asked there
    const m = lifted(new THREE.MeshBasicMaterial({ map: spot(), transparent: true, depthWrite: false, fog: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    this.mesh = new THREE.InstancedMesh(g, m, MOST); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = false; this.mesh.renderOrder = -1; this.mesh.visible = false; this.mesh.count = 0; this.k = 1; scene.add(this.mesh);
  }
  /** Before everybody is named: which way the eye looks. */
  begin(yaw, k = 1) { this.n = 0; this.k = k; Q.setFromAxisAngle(UPWARD, yaw); }
  /** Somebody stands here. */
  body(kind, b) {
    const s = b?.st; if (!s || !b.root?.visible || this.k <= 0 || this.n >= MOST || !(s.x === s.x)) return;
    const gone = Math.min(1, b.u?.uGone?.value ?? 0), h = Math.min(7, (b.height || 1.8) * (s.scale || 1)) * (1 - gone) * this.k, up = Math.max(0, s.y || 0); if (h < .1 || up > 4) return;
    const w = h * (1 - up * .2); this.mesh.setMatrixAt(this.n++, M.compose(P.set(s.x, .025, s.z), Q, Z.set(w * POOL.wide, 1, w * POOL.deep)));
  }
  end() { const m = this.mesh; m.count = this.n; m.visible = this.n > 0; if (this.n) { m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, this.n * 16); m.instanceMatrix.needsUpdate = true; } }
}
