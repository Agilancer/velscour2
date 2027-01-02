// Outlines: a thin line with a dark hair outside it round whoever the player wants to keep an eye on, drawn through walls and columns. Each kind is off,
// shown only where something stands in front of it, or always there. Bodies are drawn once more as flat patches of colour into a picture of their own
// (`mask`), all their parts together, so that a whole figure is one patch; post.js draws the line where a patch ends, never inside it. rgb: the colour, where the
// line is wanted; a: how much of the pixel the figure covers (the mask is multisampled: the line is thin and still smooth).
// Behind something is what lies nearer than the front of the whole body (uB: its middle and its reach), so that a broad back never counts as hiding its own belly.
import * as THREE from 'three';
import { UP, UPGLSL } from './lift.js';
import { GPU } from './gpu.js';

const VS = `#include <common>
#include <skinning_pars_vertex>
${UPGLSL}
uniform vec3 uFoot;
#ifdef SHY
uniform vec4 uB; varying float vZ;
#endif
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
  vec4 q = modelViewMatrix * vec4(transformed, 1.);
  vec2 o = mix(modelMatrix[3].xz, uFoot.xy, uFoot.z);
  vec4 h = upOf(o); vec3 e = mat3(viewMatrix) * vec3(0., 1., 0.);
  vec2 a = (modelMatrix * vec4(transformed, 1.)).xz - o;
#ifndef FAR
  a = clamp(a, -1.2, 1.2);
#endif
  q.xyz += e * (h.x + dot(a, h.yz));
#ifdef SHY
  vec4 m = modelViewMatrix * vec4(uB.xyz, 1.); m.xyz += e * h.x;
  vZ = max(q.z, m.z + uB.w * .75 * length(modelViewMatrix[0].xyz));
#endif
  gl_Position = projectionMatrix * q; }`;
const FS = `uniform vec3 uC;
#ifdef SHY
uniform sampler2D tDepth; uniform vec4 uP; varying float vZ;
#endif
#ifdef CUT
uniform sampler2D tMap; varying vec2 vU;
#endif
void main(){
#ifdef CUT
  if (texture2D(tMap, vU).a < .5) discard;                                      // hair and feathers end where they are painted to end, not where their cards do
#endif
#ifdef SHY
  float d = texture2D(tDepth, gl_FragCoord.xy * uP.xy).r, z = uP.z * uP.w / ((uP.w - uP.z) * d - uP.w); 
#ifdef OPEN
  // A thing that breaks: only what can be seen of it has a line, or the wall before it would look as if it broke. Asked of thirteen points round about, and the most of them decide:
  // the arm of a candle stand, a blade of grass or a flying shard before it does not cut the line to pieces, and no crumb of the thing behind a wall gets a line of its own.
  float hid = step(vZ + .3, z), R = max(4., .0065 / uP.y * .5);
  for (int i = 0; i < 12; i++) { float a = float(i) * 1.0472 + (i < 6 ? 0. : .5236); float e = texture2D(tDepth, (gl_FragCoord.xy + vec2(cos(a), sin(a)) * R * (i < 6 ? 1. : 2.)) * uP.xy).r; hid += step(vZ + .3, uP.z * uP.w / ((uP.w - uP.z) * e - uP.w)); }
  if (hid > 6.5) discard; gl_FragColor = vec4(uC, 1.);
#else
  gl_FragColor = vec4(z > vZ + .3 ? uC : vec3(0.), 1.);
#endif

#else
  gl_FragColor = vec4(uC, 1.);
#endif
}`;
/** The twenty colours a line may have. One channel of each is full: the mask keeps the number of the body in the brightest one (mat, below) and post.js takes it out again, so a darker shade would come out as this one all the same. */
export const HUES = Object.fromEntries([
  ['blood', 'Blood red', '#ff1a12'], ['ember', 'Ember', '#ff5c1f'], ['amber', 'Amber', '#ff981a'], ['gold', 'Gold', '#ffc82e'], ['candle', 'Candlelight', '#ffe08f'],
  ['sulphur', 'Sulphur', '#f2ff33'], ['bile', 'Bile', '#a2ff1f'], ['green', 'Green', '#1fff45'], ['verdigris', 'Verdigris', '#1fffa4'], ['turquoise', 'Turquoise', '#1fffee'],
  ['ice', 'Ice', '#a8eeff'], ['sky', 'Sky', '#38b8ff'], ['royalblue', 'Royal blue', '#2e62ff'], ['royal', 'Royal purple', '#7f2bff'], ['lavender', 'Lavender', '#b9a0ff'],
  ['orchid', 'Orchid', '#d05cff'], ['magenta', 'Magenta', '#ff1fe0'], ['rose', 'Rose', '#ff3f8e'], ['blush', 'Blush', '#ffa6c4'], ['white', 'White', '#ffffff'],
].map(([id, name, css]) => [id, { name, css, c: [1, 3, 5].map((i) => parseInt(css.slice(i, i + 2), 16) / 255) }]));
/** Who can have a line: the name in the settings, and the colour nobody had to choose. Loot without a choice shines in the colour of its rarity. */
export const CHARACTERS = {
  me: ['The hero', 'royal'], mates: ['Other players', 'green'], pets: ['Pets and servants', 'green'], folk: ['Townsfolk and allies', 'green'],
  foes: ['Enemies', 'blood'], elites: ['Champions and gods', 'blood'],
};
export const EXTRAS = { loot: ['Loot', null], vermin: ['Critters', 'ice'], breaks: ['Things that break', 'gold'] };
const KINDS = { ...CHARACTERS, ...EXTRAS };
/** The colour of a kind as it stands in the settings (want.hues holds only what was chosen); null: loot by its rarity. */
export const hueOf = (want, kind) => HUES[want.hues?.[kind]] || HUES[KINDS[kind][1]] || null;

/** Lines are off until somebody wants them (the owner, 2 January 2027: "Just turn it off by default, leave the outlines in the game"): figures stand out by light.
 *  The menu has always saved every row, also those nobody touched. So what was saved before that day (no `since`) counts as a wish only where it differs from what everybody had then. */
export function lineSettings(saved) {
  const hues = Object.fromEntries(Object.entries(saved?.hues || {}).filter(([k, v]) => KINDS[k] && HUES[v]));
  const usual = { characters: 0, me: 2, mates: saved?.me ?? 2 /* they had the hero's switch once */, pets: 2, folk: 2, foes: 2, elites: 2, loot: 0, vermin: 0, breaks: 0 }, kinds = Object.keys(CHARACTERS);
  if (!saved || saved.since) return { ...usual, ...saved, hues, since: 2 };
  const older = saved.characters == null && saved.me === 1 && saved.foes === 0 && ((saved.pets === 1 && saved.elites === 1) || (saved.pets === 0 && saved.elites === 0));
  const wished = !older && saved.characters !== 0 && kinds.some((k) => saved[k] != null && saved[k] !== 2);
  return { ...usual, ...(older ? {} : saved), characters: wished ? 1 : 0, loot: saved.loot ?? 0, vermin: saved.vermin === 1 ? 1 : 0, hues, since: 2 };
}

const NOBODY = { value: new THREE.Vector3() }; let feet = 0;          // what is held goes up with its bearer (HELD in surface.js)

export class Outline {
  constructor(samples = 0) { this.mask = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: true, resolveDepthBuffer: false, samples, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.S = new THREE.Scene(); this.S.matrixWorldAutoUpdate = false; this.mats = {}; this.list = []; this.kept = []; this.px = new THREE.Vector4(1, 1, 1, 100); this.want = lineSettings(); this.depth = { value: null }; this.on = false; this.frame = 0; }
  clear() {
    for (const m of Object.values(this.mats)) m.dispose();
    this.mats = {}; this.S.children.length = this.list.length = this.kept.length = 0;
  }
  /** How many pixels of the drawn picture: two of the page's and never fewer than two drawn, so that the line is as wide on every glass and at every quality. */
  width(w) { return Math.max(2, Math.round(2 * w / innerWidth)); }
  size(w, h) { this.mask.setSize(w, h); this.px.x = 1 / w; this.px.y = 1 / h; }
  // The brightest channel is a body number in the 8-bit mask. All meshes under a root get the same number.
  // Post normalizes it back out of the colour. Loot and vermin keep full intensity. Depth belongs to the mask
  // alone, so a nearer character wins at a crossing even when both are behind a wall.
  mat(root, c, actor, slot, shy, skin, b, map, foot = NOBODY) {
    // Cache per root, not per position in the list. Passing a crowd must not give every mesh a new material.
    const key = `${actor ? root.id : c.join()}/${foot.n ||= ++feet}/${shy}/${!!skin}/${map?.id}/${shy ? b.center.x + ':' + b.center.y + ':' + b.center.z + ':' + b.radius : ''}`;
    let mat = this.mats[key];
    if (!mat) {
      const U = { ...UP, uFoot: foot, tDepth: this.depth, tMap: { value: map }, uC: { value: new THREE.Vector3(...c) }, ...(shy ? { uP: { value: this.px }, uB: { value: new THREE.Vector4(b.center.x, b.center.y, b.center.z, b.radius) } } : {}) };
      mat = this.mats[key] = GPU.on ? GPU.outline(U, shy, !!map, GPU.samples > 1, foot !== NOBODY) : new THREE.ShaderMaterial({
        vertexShader: VS, fragmentShader: FS, uniforms: U, defines: { ...(shy ? { SHY: 1 } : {}), ...(shy === 2 ? { OPEN: 1 } : {}), ...(map ? { CUT: 1 } : {}), ...(foot !== NOBODY ? { FAR: 1 } : {}) }, side: THREE.DoubleSide,
      });
    }
    mat.userData.lastOutline = this.frame;
    if (actor) mat.uniforms.uC.value.fromArray(c).multiplyScalar((254 - slot % 128) / 255);
    return mat;
  }
  /** Ask for a line round everything under `root`. kind: see KINDS; c: a colour of its own where the settings name none. */
  add(kind, root, c) { const w = this.want[kind]; if (w && root?.visible) this.list.push(root, kind === 'breaks' && !GPU.on ? 2 /* only what can be seen of it; WebGPU draws it through walls, like everybody's */ : w === 1 ? 1 : 0, hueOf(this.want, kind)?.c || c || HUES.white.c, kind in CHARACTERS); }
  /** A body can be loading, out of view, or dissolved. Leave those out even in Always mode. */
  body(kind, b) { if (b?.root && (b.u?.uGone?.value ?? 0) < .95) this.add(kind, b.root); }
  /** Draw the patches; true if there are any. */
  draw(R, C, depth) {
    const L = this.list, ch = this.S.children, K = this.kept;
    // Release materials (and their alpha maps) left by despawned summons,
    // changed outfits or loot in long sessions without changing areas.
    if (++this.frame % 300 === 0) {
      for (const key in this.mats) {
        const mat = this.mats[key];
        if (this.frame - mat.userData.lastOutline > 600) { mat.dispose(); delete this.mats[key]; }
      }
    }
    if (!L.length) return (this.on = false);
    this.depth.value = depth; this.px.z = C.near; this.px.w = C.far;
    const a = R.getClearAlpha();
    try {
      for (let i = 0; i < L.length; i += 4) { const take = (o) => {
        const M = o.material;
        if (!o.isMesh || !M?.userData?.u || o.userData.noLine) return;
        const g = o.geometry;
        if (L[i + 1] && !g.boundingSphere) g.computeBoundingSphere();
        K.push(o, M);
        o.material = this.mat(L[i], L[i + 2], L[i + 3], i / 4, L[i + 1], o.isSkinnedMesh, g.boundingSphere, M.alphaTest > 0 ? M.map : null, o.userData.held ? M.userData.u.uFoot : undefined);
        ch.push(o);
      }; L[i].traverseVisible(take); for (const o of L[i].userData.also || []) if (o.visible) take(o); }      // also: what is his and stands beside him in the world (the Lancer's banner): one figure, one line
      if (!ch.length) return (this.on = false);
      R.setRenderTarget(this.mask); R.setClearAlpha(0);
      if (!R.autoClear) R.clear();
      R.render(this.S, C);
      return (this.on = true);
    } finally {
      R.setClearAlpha(a);
      for (let i = 0; i < K.length; i += 2) K[i].material = K[i + 1];
      L.length = K.length = ch.length = 0;
    }
  }
}
