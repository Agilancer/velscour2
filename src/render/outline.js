// Outlines: a line one pixel wide round whoever the player wants to keep an eye on, drawn through walls and columns. Each kind (the hero, foes, champions, pets,
// loot) is off, shown only where something stands in front of it, or always there. Bodies are drawn once more as flat patches of colour into a picture of their own
// (`mask`), all their parts together, so that a whole figure is one patch; post.js draws the line where a patch ends, never inside it. rgb: the colour, where the
// line is wanted; a: how much of the pixel the figure covers (the mask is multisampled: the line is one pixel wide and still smooth).
// Behind something is what lies nearer than the front of the whole body (uB: its middle and its reach), so that a broad back never counts as hiding its own belly.
import * as THREE from 'three';
import { UP, UPGLSL } from './lift.js';
import { GPU } from './gpu.js';

const VS = `#include <common>
#include <skinning_pars_vertex>
${UPGLSL}
uniform vec3 uFoot;
uniform vec4 uB; varying float vZ;
#ifdef CUT
varying vec2 vU;
#endif
void main(){ 
#ifdef CUT
  vU = uv;
#endif
#include <skinbase_vertex>
#include <begin_vertex>
#include <skinning_vertex>
  vec4 q = modelViewMatrix * vec4(transformed, 1.); vec4 m = modelViewMatrix * vec4(uB.xyz, 1.); { vec2 o = mix(modelMatrix[3].xz, uFoot.xy, uFoot.z); vec4 h = upOf(o); vec3 e = mat3(viewMatrix) * vec3(0., 1., 0.); m.xyz += e * h.x; q.xyz += e * (h.x + dot(clamp((modelMatrix * vec4(transformed, 1.)).xz - o, -1.2, 1.2), h.yz)); } vZ = max(q.z, m.z + uB.w * .75 * length(modelViewMatrix[0].xyz)); gl_Position = projectionMatrix * q; }`;
const FS = `uniform sampler2D tDepth; uniform vec3 uC; uniform vec4 uP; varying float vZ;
#ifdef CUT
uniform sampler2D tMap; varying vec2 vU;
#endif
void main(){
#ifdef CUT
  if (texture2D(tMap, vU).a < .5) discard;                                      // hair and feathers end where they are painted to end, not where their cards do
#endif
#ifdef SHY
  float d = texture2D(tDepth, gl_FragCoord.xy * uP.xy).r, z = uP.z * uP.w / ((uP.w - uP.z) * d - uP.w); gl_FragColor = vec4(z > vZ + .3 ? uC : vec3(0.), 1.);
#else
  gl_FragColor = vec4(uC, 1.);
#endif
}`;
export const KINDS = { me: ['The hero', [1, .84, .5]], foes: ['Enemies', [1, .13, .07]], elites: ['Champions and gods', [1, .5, .04]], pets: ['Pets and servants', [.2, 1, .62]], loot: ['Loot', [1, 1, 1]], vermin: ['Vermin', [1, .84, .3]] };
export const USUAL = { me: 1, foes: 0, elites: 1, pets: 1, loot: 0, vermin: 2 };

const NOBODY = { value: new THREE.Vector3() }; let feet = 0;          // what is held goes up with its bearer (HELD in surface.js)

export class Outline {
  constructor(samples = 0) { this.mask = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, samples, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.S = new THREE.Scene(); this.S.matrixWorldAutoUpdate = false; this.mats = {}; this.list = []; this.kept = []; this.px = new THREE.Vector4(1, 1, 1, 100); this.want = { ...USUAL }; this.depth = { value: null }; this.on = false; }
  clear() {
    for (const m of Object.values(this.mats)) m.dispose();
    this.mats = {}; this.S.children.length = this.list.length = this.kept.length = 0;
  }
  size(w, h) { this.mask.setSize(w, h); this.px.x = 1 / w; this.px.y = 1 / h; }
  mat(c, shy, skin, b, map, foot = NOBODY) { const k = `${foot.n ||= ++feet}${shy}${skin}${map ? map.id : ''}${shy ? b.radius.toFixed(2) + b.center.y.toFixed(2) : ''}${c.map((v) => Math.round(v * 20)).join()}`; if (this.mats[k]) return this.mats[k]; const U = { ...UP, uFoot: foot, tDepth: this.depth, tMap: { value: map }, uC: { value: new THREE.Vector3(...c) }, uP: { value: this.px }, uB: { value: new THREE.Vector4(b.center.x, b.center.y, b.center.z, b.radius) } }; return (this.mats[k] = GPU.on ? GPU.outline(U, shy, !!map, GPU.samples > 1) : new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: U, defines: { ...(shy ? { SHY: 1 } : {}), ...(map ? { CUT: 1 } : {}) }, depthTest: false, depthWrite: false, side: THREE.DoubleSide })); }
  /** Ask for a line round everything under `root`. kind: see KINDS; c: a colour of its own. */
  add(kind, root, c = KINDS[kind][1]) { const w = this.want[kind]; if (w && root) this.list.push(root, w === 1, c); }
  /** The one a finger chose: a line in plain sight, whatever the settings say about its kind. */
  mark(root, c) { this.list.push(root, false, c); }
  /** Draw the patches; true if there are any. */
  draw(R, C, depth) {
    const L = this.list, ch = this.S.children; if (!L.length) return (this.on = false); this.depth.value = depth; this.px.z = C.near; this.px.w = C.far; ch.length = 0; let n = 0;
    for (let i = 0; i < L.length; i += 3) L[i].traverseVisible((o) => { if (!o.isMesh || !o.material?.userData?.u || o.userData.noLine) return; const g = o.geometry; this.kept.push(o, o.material); const M = o.material; o.material = this.mat(L[i + 2], L[i + 1], o.isSkinnedMesh, g.boundingSphere || (g.computeBoundingSphere(), g.boundingSphere), M.alphaTest > 0 ? M.map : null, o.userData.held ? M.userData.u.uFoot : undefined); ch.push(o); n++; });
    L.length = 0; const a = R.getClearAlpha(), K = this.kept;
    try {
      if (n) { R.setRenderTarget(this.mask); R.setClearAlpha(0); if (!R.autoClear) R.clear(); R.render(this.S, C); }
    } finally {
      if (n) R.setClearAlpha(a);
      for (let i = 0; i < K.length; i += 2) K[i].material = K[i + 1];
      K.length = 0; ch.length = 0;
    }
    return (this.on = n > 0);
  }
}
