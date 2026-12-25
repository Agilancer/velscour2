// Puts a generated area on the screen: the floor, the broken edges over the drop, and thousands of props of which only the near ones are drawn.
import * as THREE from 'three';
import { surface, WORLD } from '../render/surface.js';
import { loadGLB } from '../core/glb.js';
import { texture } from '../render/stage.js';
import { groundMap, U } from './gen.js';
import { rng, noise2, clamp } from '../core/math.js';
import { SPLAT } from '../render/gore.js';
import { CANDLES, Wicks, wicks } from './wicks.js';

const SIZE = { t_skull_candles: 1.55, t_candle_floor: 1.5 };                               // small things that must be seen from above

// what glows on a model, told by colour: [how, from, to, strength]
const GLOW = { t_wall_window: ['red', .10, .42, 5], t_brazier: ['warm', .30, .62, 9], t_candelabra: ['pale', .50, .80, 5], t_chandelier: ['pale', .5, .8, 5], t_skull_candles: ['pale', .62, .9, 4], t_candle_floor: ['pale', .5, .85, 4], t_wall_skulls: ['pale', .62, .9, 3], t_wall_torch: ['warm', .28, .6, 9], t_waypoint: ['blue', .06, .3, 8], t_portal_arch: ['red', .14, .4, 9], t_shrine: ['warm', .32, .6, 6], t_altar: ['pale', .66, .95, 2], h_lamp_post: ['warm', .35, .7, 8], h_forge: ['warm', .3, .6, 9], h_cauldron: ['green', .1, .35, 5], h_enchant_table: ['blue', .1, .4, 5], h_heresy_altar: ['red', .15, .45, 6], h_reliquary_vault: ['warm', .4, .8, 3] };
export const glowGLSL = (g) => (g ? `{ vec3 q = diffuseColor.rgb; float h = ${{ red: 'q.r - max(q.g, q.b) * 1.25', warm: 'min(q.r, q.g * 1.9) - q.b * .7', pale: 'min(q.r, q.g) * 1.1 - max(0., q.b - q.g * .8)', blue: 'q.b - q.r * 1.05', green: 'q.g - max(q.r, q.b) * 1.05', violet: 'min(q.r, q.b) - q.g * 1.1' }[g[0]]}; totalEmissiveRadiance += q / max(.08, max(q.r, max(q.g, q.b))) * smoothstep(${g[1].toFixed(3)}, ${g[2].toFixed(3)}, h) * ${g[3].toFixed(2)} * (.85 + .3 * texture2D(tNoise, vec2(uTime * .6, vW.x * .1 + vW.z * .13)).r); }` : '');

/** Many copies of one model, streamed: only those near the hero are sent to the card. */
class Herd {
  constructor(name, model, Q, opts = {}) {
    this.name = name; this.model = model; this.list = []; this.box = model.extras.box || [[-.5, 0, -.5], [.5, 1, .5]]; const T = model.tex, lod = model.extras.lods?.[Math.min(Q.lod, 2)] || [0, model.geo.index.count], g = this.geo = new THREE.BufferGeometry(); for (const k in model.geo.attributes) g.setAttribute(k, model.geo.attributes[k]); g.setIndex(model.geo.index); g.setDrawRange(lod[0], lod[1]); this.lod = lod; const c = CANDLES[name]; this.tips = c ? wicks(model.geo, this.box, c[0]) : null; this.tall = c?.[1];
    const cut = opts.cut; this.mat = surface(new THREE.MeshStandardMaterial({ map: T.base, normalMap: T.normal, roughnessMap: T.orm, metalnessMap: T.orm, aoMap: T.orm, metalness: 1, roughness: 1, side: cut || opts.two ? THREE.DoubleSide : THREE.FrontSide }), { gore: true, fade: this.box[1][1] > 1.2, ao: !!model.geo.attributes.ao, key: 'herd' + (cut ? 'cut' : '') + (GLOW[name] || ''), vertHead: 'attribute vec4 ext; varying vec4 vExt;', vert: 'vExt = ext;', head: 'varying vec4 vExt;',
      map: `${cut ? 'if (vP.y > vExt.x + (texture2D(tNoise, vec2(vP.x * .11 + vExt.y, vP.y * .07)).r - .5) * 2.6 + floor(sin(vP.x * 1.9 + vExt.y * 9.) * 2.) * .22) discard;' : ''}\n#include <map_fragment>\n diffuseColor.rgb *= vExt.z * (${(opts.tint ?? 1).toFixed(2)});${cut ? ' if (!gl_FrontFacing) diffuseColor.rgb *= .35;' : ''}`, emissive: `#include <emissivemap_fragment>\n${glowGLSL(GLOW[name])}` });
  }
  add(p) { this.list.push(p); return p; }
  done(scene) {
    const n = Math.max(1, this.list.length); this.mesh = new THREE.InstancedMesh(this.geo, this.mat, n); this.ext = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.geo.setAttribute('ext', this.ext); this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(this.mesh);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(); for (const p of this.list) { q.setFromEuler(e.set(p.rx || 0, p.yaw || 0, p.rz || 0, 'YXZ')); const k = (p.s || 1) * (SIZE[this.name] || 1); p.mat = new Float32Array(16); m.compose(v.set(p.x, p.y || 0, p.z), q, s.set(k * (p.sx || 1), k * (p.sy || 1), k)).toArray(p.mat); }
  }
  refresh(x, z, R, W) { let n = 0; const M = this.mesh.instanceMatrix.array, E = this.ext.array; for (const p of this.list) { if (p.gone) continue; const dx = p.x - x, dz = p.z - z, r = R + (p.far || 0); if (dx * dx + dz * dz > r * r) continue; M.set(p.mat, n * 16); E[n * 4] = (p.cut ?? 99) / (p.sy || 1); E[n * 4 + 1] = p.seed ??= Math.random(); E[n * 4 + 2] = p.tint ?? 1; E[n * 4 + 3] = 0; n++; if (this.tips && W && !(p.cut < 9)) for (let i = 0; i < this.tips.length; i++) W.put(p.mat, this.tips[i], this.tall, p.seed * 7 + i * .37); } this.mesh.count = n; this.mesh.visible = n > 0; this.mesh.instanceMatrix.clearUpdateRanges(); this.mesh.instanceMatrix.addUpdateRange(0, n * 16); this.mesh.instanceMatrix.needsUpdate = true; this.ext.needsUpdate = true; }
}

const TEX = new Map(), tex = (k, w, Q, base) => { const u = `${base}assets/tex/${k}_${w}.webp`; if (!TEX.has(u)) TEX.set(u, texture(u, { srgb: false, aniso: 4, max: Q.tex < 1024 ? Q.tex : 0 })); return TEX.get(u); };
const LIN = 'vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }';

function groundMaterial(T, scale, area, k) {
  return surface(new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1, metalness: 0 }), { gore: true, ground: true, key: 'ground', uniforms: { tA: { value: T[0] }, tAn: { value: T[1] }, tB: { value: T[2] }, tBn: { value: T[3] }, tI: { value: T[4] }, tIn: { value: T[5] }, tArea: WORLD.tArea, uArea: WORLD.uArea, uS: { value: new THREE.Vector4(...scale, k) } },
    head: `uniform sampler2D tA, tAn, tB, tBn, tI, tIn, tArea; uniform vec4 uArea, uS; vec4 gN; float gAo, gPud; ${LIN}`,
    map: `{ vec2 p = vW.xz; vec4 ar = texture2D(tArea, p * uArea.xy); float big = n1(p * .031), mix2 = smoothstep(.44, .56, n1(p * .043 + .37)); vec2 pa = p / uS.x, pr = vec2(p.y, -p.x) / uS.x + .37;
      vec4 a = texture2D(tA, pa), an = texture2D(tAn, pa); vec4 a2 = texture2D(tA, pr), an2 = texture2D(tAn, pr); an2.xy = vec2(1. - an2.y, an2.x); mix2 = smoothstep(.35, .65, mix2 + (a2.a - a.a) * .5); a = mix(a, a2, mix2); an = mix(an, an2, mix2);
      vec4 b = texture2D(tB, p / uS.y), bn = texture2D(tBn, p / uS.y), c = texture2D(tI, p / uS.z), cn = texture2D(tIn, p / uS.z);
      float kc = smoothstep(.35, .65, ar.b * 1.2 - .1 + (c.a - a.a) * .35), kb = smoothstep(.42, .62, ar.g * 1.25 - .12 + (b.a - mix(a.a, c.a, kc)) * .45); vec4 q = mix(mix(a, c, kc), b, kb); gN = mix(mix(an, cn, kc), bn, kb); gAo = ar.r * (.55 + .45 * gN.a);
      vec3 col = lin(q.rgb) * uS.w * (.72 + .6 * big); gPud = smoothstep(.30, .62, ar.a * uWet * 1.6 - q.a * .42 + .05); col *= mix(1., .42, gPud); col *= mix(.5, 1., ar.r); diffuseColor.rgb = col; }`,
    rough: 'float roughnessFactor = mix(gN.z, .045, gPud * .96); roughnessFactor = mix(roughnessFactor, roughnessFactor * .62, uWet * .6);', metal: 'float metalnessFactor = 0.;',
    normal: 'vec2 nn = (gN.xy * 2. - 1.) * (1. - gPud * .97); if (gPud > .1) nn += (vec2(n1(vW.xz * .5 + uTime * .02), n1(vW.xz * .5 - uTime * .02 + .5)) - .5) * .05 * gPud; normal = normalize((viewMatrix * vec4(normalize(vec3(nn.x, 1., -nn.y)), 0.)).xyz);',
    aoFrag: 'reflectedLight.indirectDiffuse *= gAo; reflectedLight.indirectSpecular *= mix(gAo, 1., gPud); reflectedLight.directDiffuse *= mix(.55, 1., gAo);' });
}
/** Masonry without uvs: the picture is laid on from the side the face looks to. */
export function brickMaterial(C, N, scale, k = 1, opts = {}) {
  return surface(new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1, metalness: 0, side: opts.two ? THREE.DoubleSide : THREE.FrontSide }), { gore: true, key: 'brick' + (opts.key || ''), uniforms: { tC: { value: C }, tN: { value: N }, uK: { value: new THREE.Vector2(scale, k) } }, head: `uniform sampler2D tC, tN; uniform vec2 uK; vec4 gN; vec3 gT, gB2; ${LIN}`,
    map: '{ vec3 w = abs(normalize(vWN)); vec2 p; if (w.y > .7) { p = vW.xz; gT = vec3(1., 0., 0.); gB2 = vec3(0., 0., 1.); } else if (w.x > w.z) { p = vec2(vW.z, -vW.y); gT = vec3(0., 0., 1.); gB2 = vec3(0., -1., 0.); } else { p = vec2(vW.x, -vW.y); gT = vec3(1., 0., 0.); gB2 = vec3(0., -1., 0.); } p /= uK.x; vec4 c = texture2D(tC, p); gN = texture2D(tN, p); diffuseColor.rgb = lin(c.rgb) * uK.y * (.7 + .6 * n1(vW.xz * .05 + vW.y * .06)) * (.4 + .6 * gN.a); }',
    rough: 'float roughnessFactor = gN.z;', metal: 'float metalnessFactor = 0.;', normal: '{ vec2 nn = gN.xy * 2. - 1.; vec3 wn = normalize(normalize(vWN) + gT * nn.x * 1.2 - gB2 * nn.y * 1.2); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz); }' });
}

/** Broken battlements and the foundations under them, one mesh for the whole area. */
function edges(A, seed) {
  const P = [], N = [], I = [], r = rng(seed + 5), quad = (a, b, c, d, n) => { const o = P.length / 3; P.push(...a, ...b, ...c, ...d); for (let k = 0; k < 4; k++) N.push(...n); I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  const box = (f, u0, u1, v0, v1, y0, y1, tip = 0) => { const p = (u, v, y) => [f.x + f.tx * u + f.nx * v, y, f.z + f.tz * u + f.nz * v], n = [f.nx, 0, f.nz], t = [f.tx, 0, f.tz], neg = (a) => a.map((q) => -q), e = tip * (u1 - u0) * .12; quad(p(u0, v1, y0), p(u1, v1, y0), p(u1 - e, v1 - e, y1), p(u0 + e, v1 - e, y1), n); quad(p(u1, v0, y0), p(u0, v0, y0), p(u0 + e, v0 + e, y1), p(u1 - e, v0 + e, y1), neg(n)); quad(p(u1, v1, y0), p(u1, v0, y0), p(u1 - e, v0 + e, y1), p(u1 - e, v1 - e, y1), t); quad(p(u0, v0, y0), p(u0, v1, y0), p(u0 + e, v1 - e, y1), p(u0 + e, v0 + e, y1), neg(t)); quad(p(u0 + e, v1 - e, y1), p(u1 - e, v1 - e, y1), p(u1 - e, v0 + e, y1), p(u0 + e, v0 + e, y1), [0, 1, 0]); };
  for (const e of A.fronts) {
    const f = { x: e.x, z: e.z, nx: e.d === 0 ? -1 : e.d === 2 ? 1 : 0, nz: e.d === 1 ? -1 : e.d === 3 ? 1 : 0 }; f.tx = f.nz; f.tz = -f.nx; const h = U / 2; if (e.d > 1) { quad(...[[-h, .1, 0], [h, .1, 0], [h, .7, -14], [-h, .7, -14]].map(([u, v, y]) => [f.x + f.tx * u + f.nx * v, y, f.z + f.tz * u + f.nz * v]).reverse().slice().reverse(), [f.nx, .05, f.nz]); box(f, -h, h, -.18, .16, -.35, .03); for (const u of [-h + .5, h - .5]) box(f, u - .5, u + .5, -.1, .55 + r.range(0, .15), -14, r.range(-.5, -.15), .4); for (let k = 0; k < 3; k++) { const u = r.range(-h, h - 1), y = -r.range(.8, 4); box(f, u, u + r.range(.5, 1), 0, r.range(.25, .45), y - .4, y); } }
    let u = -h; while (u < h - .05) { const w = Math.min(h - u, r.range(.42, .95)), n = noise2((f.x + f.tx * u) * .35, (f.z + f.tz * u) * .35), H = e.bridge ? (n > .62 ? r.range(.2, .5) : 0) : n > .34 ? clamp((n - .3) * 1.9, .2, 1.05) + r.range(-.06, .1) : r.chance(.3) ? r.range(.1, .22) : 0; if (H > .08) { let y = 0; while (y < H - .04) { const q = Math.min(H - y, r.range(.28, .42)), o = r.range(-.03, .03); box(f, u + .01, u + w - .01, -.3 + o, .06 + o, y - .02, y + q, y + q >= H - .05 ? .5 : .08); y += q; } } u += w; }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); g.computeBoundingSphere(); return g;
}

export async function buildArea(A, stage, base = '', onProgress = () => {}) {
  const Q = stage.Q, S = new THREE.Group(), kit = A.kit, herds = new Map(), r = rng(A.seed + 77), W = A.W * U, H = A.H * U;
  const names = new Set([...A.walls, ...A.posts, ...A.props].map((p) => p.m)); names.add('t_column'); const models = {}; let k = 0; await Promise.all([...names].map(async (n) => { models[n] = await loadGLB(`${base}assets/models/${n}.glb`, { maxTex: Q.tex, aniso: 2 }).catch(() => null); onProgress(++k / names.size * .8); }));
  const herd = (n, cut) => { const key = n + (cut ? '*' : ''); if (!models[n]) return null; if (!herds.has(key)) herds.set(key, new Herd(n, models[n], Q, { cut, two: /cage|banner|organ|arcade|chandelier|root|tree/.test(n) })); return herds.get(key); };
  for (const w of A.walls) { const g = herd(w.m, w.cut < 9); if (!g) continue; const [lo, hi] = g.box, sx = (U + .12) / (hi[0] - lo[0]); g.add({ x: w.x, z: w.z, y: -.04, yaw: w.yaw, s: .84, sx: sx / .84, cut: w.cut, tint: .8 + r() * .35, far: 5 }); if (w.cut < 4) A.props.push({ m: r.pick(['t_rubble_a', 't_rubble_b']), x: w.x + (w.d === 0 ? 1 : r.range(-1, 1)), z: w.z + (w.d === 1 ? 1 : r.range(-1, 1)), yaw: r.range(0, 6), s: r.range(.7, 1.1) }); }
  for (const p of A.posts) herd(p.m)?.add({ ...p, tint: .85 + r() * .3, far: 3, ...(p.m === 't_buttress' ? { sx: 1.3 } : {}) }); for (const p of A.props) { p.inst = herd(p.m)?.add(Object.assign(p, { tint: .85 + r() * .3 })); }
  // pillars that rise out of the dark
  for (let j = 0; j < A.H; j++) for (let i = 0; i < A.W; i++) if (!A.floor(i, j) && ![[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]].some(([a, b]) => A.floor(i + a, j + b)) && r.chance(.16)) herd('t_column')?.add({ x: (i + r()) * U, z: (j + r()) * U, y: -15 - r() * 4, yaw: 0, s: 2 + r() * .5, far: 4, tint: .7 });
  for (const h of herds.values()) h.done(S); const wk = new Wicks(S);
  // floor
  const [a, b, c] = kit.floors, maps = await Promise.all([tex(a, 'c', Q, base), tex(a, 'n', Q, base), tex(b, 'c', Q, base), tex(b, 'n', Q, base), tex(c, 'c', Q, base), tex(c, 'n', Q, base), tex(kit.brick, 'c', Q, base), tex(kit.brick, 'n', Q, base)]), gm = groundMap(A), at = new THREE.DataTexture(gm.d, gm.w, gm.h, THREE.RGBAFormat); at.magFilter = at.minFilter = THREE.LinearFilter; at.needsUpdate = true; WORLD.tArea.value = at; WORLD.uArea.value.set(1 / W, 1 / H, W, H);
  const P = [], I = []; for (let j = 0; j < A.H; j++) for (let i = 0; i < A.W; i++) if (A.floor(i, j)) { const o = P.length / 3; P.push(i * U, 0, j * U, (i + 1) * U, 0, j * U, (i + 1) * U, 0, (j + 1) * U, i * U, 0, (j + 1) * U); I.push(o, o + 2, o + 1, o, o + 3, o + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(I);
  const floor = new THREE.Mesh(g, groundMaterial(maps, kit.scale || [4, 3, 3], null, kit.bright ?? 1.5)); floor.receiveShadow = true; S.add(floor); const rim = new THREE.Mesh(edges(A, A.seed), brickMaterial(maps[6], maps[7], 4, kit.bright ?? 1.4)); rim.castShadow = rim.receiveShadow = true; S.add(rim); stage.S.add(S); onProgress(1);
  // stains that were here before the hero came
  const old = []; for (const z of A.zones) if (z.type === 'blood') for (let q = 0; q < 7; q++) old.push([z.x + r.range(-1, 1) * z.r * .5, z.z + r.range(-1, 1) * z.r * .5, z.r * r.range(.8, 1.5), z.r * r.range(.8, 1.5), r.range(0, 6), SPLAT.pool + r.int(0, 2), r.range(.6, .9)]); for (const p of A.packs) if (r.chance(.6)) for (let q = 0; q < r.int(1, 4); q++) { const s = r.range(.7, 2); old.push([p.x + r.range(-3, 3), p.z + r.range(-3, 3), s, s * r.range(1, 1.8), r.range(0, 6), r.int(0, 14), r.range(.4, .75)]); }
  const wet = new Array(old.length).fill(false), lights = A.lights.map((l) => stage.lights.add({ ...l })), fires = lights.filter((l) => l.fire), marks = A.marks.map((m) => stage.fx.m.add({ life: 0, add: 1, ...m })), D = stage.moonDir;
  for (const z of A.zones) if (z.type === 'shaft') stage.fx.b.add({ type: 3, a: [z.x, -.5, z.z], b: [z.x + D.x * 13, D.y * 13, z.z + D.z * 13], w: z.r * .8, w2: z.r * .55, c: [.16, .22, .40], k: .55, life: 0 });
  let lx = 1e9, lz = 1e9, em = 0; const fx = stage.fx;
  return { A, group: S, lights, herds, models,
    refresh() { lx = 1e9; },
    update(dt, x, z) {
      const R = Math.max(19, stage.dist * .92); if ((x - lx) ** 2 + (z - lz) ** 2 > 2.2) { lx = x; lz = z; wk.begin(); for (const h of herds.values()) h.refresh(x - 2.5, z - 2.5, R, wk); wk.end(); old.forEach((s, i) => { const d = Math.max(Math.abs(s[0] - x), Math.abs(s[1] - z)); if (!wet[i] && d < 22) { wet[i] = true; stage.gore.splat(...s); } else if (wet[i] && d > 40) wet[i] = false; }); }
      em += dt; if (em > .045) { em = 0; for (const l of fires) { if (l.gone || Math.hypot(l.x - x, l.z - z) > 17) continue; const big = l.fire > 1 ? 1.5 : .8; fx.p.one({ x: l.x + (Math.random() - .5) * .3 * big, y: l.y - .35 * big + Math.random() * .1, z: l.z + (Math.random() - .5) * .3 * big, vy: .7 + Math.random() * .7, vx: (Math.random() - .5) * .2, vz: (Math.random() - .5) * .2, s: .20 * big, s1: .05, c: [3.4, 1.15, .22], a: .7, life: .35 + Math.random() * .35, t: 21 + (Math.random() * 4 | 0), rot: (Math.random() - .5) * .5, add: 1, weak: true }); if (Math.random() < .10) fx.p.one({ x: l.x, y: l.y, z: l.z, vy: 1.1 + Math.random(), vx: (Math.random() - .5) * .9, vz: (Math.random() - .5) * .9, s: .025, c: [7, 2.4, .5], life: 1.2 + Math.random() * 1.4, t: 5, g: -.35, d: .6, weak: true }); if (Math.random() < .05) fx.p.one({ x: l.x, y: l.y + .3, z: l.z, vy: .7, s: .2, s1: .7, c: [.03, .028, .027], a: .28, life: 2.2, t: 1 + (Math.random() * 3 | 0), add: 0, spin: .4, weak: true }); } 
        if (Math.random() < .5) { const a = Math.random() * 6.28, d = Math.random() * 13; fx.p.one({ x: x + Math.cos(a) * d, y: .3 + Math.random() * 4, z: z + Math.sin(a) * d, vx: .15, vy: .05 + Math.random() * .12, vz: .1, s: .014 + Math.random() * .014, c: kit.mote || [.9, .5, .25], a: .8, life: 4 + Math.random() * 4, t: 33, add: 1, fade: .4, weak: true }); } }
    },
    dispose() { stage.S.remove(S); for (const l of lights) stage.lights.remove(l); for (const m of marks) m.gone = true; stage.fx.b.clear(); for (const h of herds.values()) { h.mesh.dispose(); h.mat.dispose(); h.geo.deleteAttribute('ext'); } g.dispose(); rim.geometry.dispose(); at.dispose(); stage.gore.clearAll(); } };
}
