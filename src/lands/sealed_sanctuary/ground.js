// The floor of the Sealed Sanctuary, as far as it is not like other floors: ink that stands on it like a mirror, seeps along the joints before it stands, and can be used up; and boards where they worked.
// A pool shows what is behind it: every pool that is near gets a small picture of everything solid round it, taken once from below along the way the eye's own look would go on after the ink. Candles hang in it as
// points, and whoever walks past is a pale shape upside down. One picture of 512 for the four nearest, taken again only when something was broken.
import * as THREE from 'three';
import { GPU } from '../../render/gpu.js';
const N = 4, C = 5, W = 6, YAW = Math.PI / 4, PITCH = .90, ALONG = [-Math.SQRT1_2, -Math.SQRT1_2], SLOPE = Math.tan(PITCH);          // ALONG: away from the eye, over the floor
const vecs = (n) => ({ value: Array.from({ length: n }, () => new THREE.Vector4(0, 0, 0, 0)) });
const HEAD = `uniform sampler2D tD, tMir; uniform vec4 uPool[${N}], uCan[${C}], uWho[${W}], uRoom[3]; uniform float uDry[${N}]; float gInk = 0.;`;
// Pictures: every floor uses 14 of the 16 that a phone's card can hold in one go; this one may add two and not one more (with three the whole floor was black on a real card, and the processor that draws the tests never said so).
// So the boards have no picture of their relief: it is read off the height that lies in the fourth channel of their colour.
// boards: a rectangle to each of the rooms that have them, its edge broken where the flags begin
const MIX = `{ float kd = 0.; for (int i = 0; i < 3; i++) { vec2 e = abs(p - uRoom[i].xy) - uRoom[i].zw; kd = max(kd, smoothstep(.10, -.10, max(e.x, e.y) + (n1(p * .21) - .5) * .5)); } if (kd > .001) { vec2 pd = p.yx * vec2(1., -1.) / 3.1; vec4 dc = texture2D(tD, pd); float hx = texture2D(tD, pd + vec2(0., -.0026)).a, hz = texture2D(tD, pd + vec2(.0026, 0.)).a; q = mix(q, dc, kd); gN = mix(gN, vec4(clamp(vec2(dc.a - hx, hz - dc.a) * 1.6, -.5, .5) + .5, .66, .45 + .55 * smoothstep(.10, .55, dc.a)), kd); } }`;
const COL = `{
  float w0 = ar.a + (n1(p * .47) - .5) * .16 + (n1(p * 1.9) - .5) * .05, dry = 0.; vec3 mir = vec3(0.); gPud = 0.; gDamp = 0.;
  if (w0 > .10) {
    vec3 e = normalize(vW - uEye), r = vec3(e.x, -e.y, e.z); vec2 go = r.xz / max(r.y, .2), wob = (vec2(n1(p * .60 + uTime * .004), n1(p.yx * .60 - uTime * .004)) - .5) * .16 + (vec2(n1(p * 2.7), n1(p.yx * 2.7)) - .5) * .03; vec2 along = vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)}), across = vec2(-along.y, along.x);
    for (int i = 0; i < ${N}; i++) { vec2 d = p - uPool[i].xy, o = p + (go - along * ${(1 / SLOPE).toFixed(5)}) * 1.1 + wob - uPool[i].xy; float R = uPool[i].z; if (R <= 0. || dot(d, d) > R * R) continue; vec2 uv = clamp(vec2(dot(o, across), -dot(o, along)) / R * .5 + .5, .01, .99); float k = float(i); mir = texture2D(tMir, (uv + vec2(mod(k, 2.), floor(k * .5))) * .5).rgb; dry = uDry[i]; }
    float full = smoothstep(.56, .66, w0), seam = smoothstep(.20, .42, w0) * (1. - smoothstep(.66, .92, q.a)), rim = smoothstep(.40, .57, w0) * (1. - smoothstep(.57, .66, w0)); gInk = max(full, seam * .92);
    vec3 soaked = col * mix(vec3(1.), vec3(.30, .29, .30), smoothstep(.34, .60, w0) * .72); col = mix(soaked, vec3(.0044, .0042, .0043), gInk * (1. - dry * .80)); float wet = full * (1. - dry);
    if (wet > .01) {
      vec3 lit = vec3(0.); for (int i = 0; i < ${C}; i++) { if (uCan[i].w <= 0.) continue; vec2 l = p + go * uCan[i].z + wob * 1.6 - uCan[i].xy; float a = dot(l, across), b = dot(l, along); lit += vec3(1., .62, .30) * uCan[i].w * (exp(-a * a * 260. - b * b * 26.) * 1.25 + exp(-a * a * 6. - b * b * 1.6) * .018 + exp(-a * a * .60 - b * b * .26) * .006); }
      float who = 0.; for (int i = 0; i < ${W}; i++) { if (uWho[i].z <= 0.) continue; vec2 l = uWho[i].xy - p - wob; float s = dot(l, along), h = s / max(length(go), .05) / uWho[i].z, a = abs(dot(l, across)), w = uWho[i].w * mix(1., .42, smoothstep(.70, .84, h)) * mix(.8, 1., smoothstep(0., .5, h)); who = max(who, smoothstep(w, w * .55, a) * smoothstep(1., .92, h) * smoothstep(-.12, .02, h)); }
      mir = mix(mir, vec3(.105, .098, .086), who * .8); vec2 fe = p - uEye.xz; float sh = dot(fe, across) + .5 * sin(dot(fe, along) * .7) + (n1(p * .9) - .5) * .5; col += (mix(vec3(dot(mir, vec3(.3, .6, .1))), mir, .6) * .16 + lit + vec3(.010, .0098, .0092) * exp(-(sh + 1.4) * (sh + 1.4) * 1.5) * (.55 + .45 * n1(p * .4 + 3.)) + vec3(.0098, .0100, .0112)) * wet;
    }
    float edge = rim * (1. - dry); col = mix(col, vec3(.010, .010, .012), rim * .55); if (edge > .01) { float ax = texture2D(tArea, (p + vec2(.16, 0.)) * uArea.xy).a - ar.a, az = texture2D(tArea, (p + vec2(0., .16)) * uArea.xy).a - ar.a; vec2 up_ = vec2(-ax, az) * 2.6; gN.xy = mix(gN.xy, clamp(up_ * .5 + .5, .1, .9), edge); float line = smoothstep(.44, .575, w0) * (1. - smoothstep(.575, .74, w0)) * (1. - dry); vec2 g = -vec2(ax, az) / max(length(vec2(ax, az)), .004); col += vec3(.070, .069, .066) * line * (.18 + .82 * max(0., dot(g, vec2(-.86, .50)))) * (.4 + .6 * n1(p * 3.1)); }
    gPud = full * (1. - dry * .75); gDamp = max(full, smoothstep(.42, .60, w0) * .22) * (1. - dry * .5);
  } }`;
const AO = ' reflectedLight.indirectSpecular *= 1. - .92 * gInk; reflectedLight.directSpecular *= 1. - .55 * gInk;';
// The twins of the four pieces above, for WebGPU (render/gpu/surface.js says how; the floor's own twin in world/build.js takes them in at the same places). The pools' picture was rendered: it is read with rt().
/** The helper hands a twin no lists of numbers: under WebGPU every entry of a list is a uniform of its own beside it (uPool0, uPool1 ...: the same vector, so whoever sets one sets both), and the twin puts them into a list again. */
const LISTS = { uPool: N, uCan: C, uWho: W, uRoom: 3 }, listW = (n) => `var ${n} = array<vec4f, ${LISTS[n]}>(${Array.from({ length: LISTS[n] }, (_, i) => n + i).join(', ')});`;
const eachW = (U) => { for (const n in LISTS) U[n].value.forEach((v, i) => { U[n + i] = { value: v }; }); U.uDryV = { value: new THREE.Vector4(0, 0, 0, 0) }; return U; };
const HEADW = 'var<private> gInk: f32;';
const MIXW = `{ ${listW('uRoom')} var kd = 0.; for (var i = 0; i < 3; i++) { let e = abs(p - uRoom[i].xy) - uRoom[i].zw; kd = max(kd, ss(.10, -.10, max(e.x, e.y) + (N(p * .21) - .5) * .5)); } if (kd > .001) { let pd = p.yx * vec2f(1., -1.) / 3.1; let dc = T(tD, pd); let hx = T(tD, pd + vec2f(0., -.0026)).a; let hz = T(tD, pd + vec2f(.0026, 0.)).a; q = mix(q, dc, kd); gN = mix(gN, vec4f(clamp(vec2f(dc.a - hx, hz - dc.a) * 1.6, vec2f(-.5), vec2f(.5)) + .5, .66, .45 + .55 * ss(.10, .55, dc.a)), kd); } }`;
const COLW = `{
  let w0 = ar.a + (N(p * .47) - .5) * .16 + (N(p * 1.9) - .5) * .05; var dry = 0.; var mir = vec3f(0.); gPud = 0.; gDamp = 0.;
  if (w0 > .10) { ${listW('uPool')} ${listW('uCan')} ${listW('uWho')} let uDry = uDryV;
    let e = normalize(vW - uEye); let r = vec3f(e.x, -e.y, e.z); let go = r.xz / max(r.y, .2); let wob = (vec2f(N(p * .60 + uTime * .004), N(p.yx * .60 - uTime * .004)) - .5) * .16 + (vec2f(N(p * 2.7), N(p.yx * 2.7)) - .5) * .03; let along = vec2f(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)}); let across = vec2f(-along.y, along.x);
    for (var i = 0; i < ${N}; i++) { let d = p - uPool[i].xy; let o = p + (go - along * ${(1 / SLOPE).toFixed(5)}) * 1.1 + wob - uPool[i].xy; let R = uPool[i].z; if (R <= 0. || dot(d, d) > R * R) { continue; } let uv = clamp(vec2f(dot(o, across), -dot(o, along)) / R * .5 + .5, vec2f(.01), vec2f(.99)); let k = f32(i); mir = rt(tMir, tMir_s, (uv + vec2f(k % 2., floor(k * .5))) * .5).rgb; dry = uDry[i]; }
    let full = ss(.56, .66, w0); let seam = ss(.20, .42, w0) * (1. - ss(.66, .92, q.a)); let rim = ss(.40, .57, w0) * (1. - ss(.57, .66, w0)); gInk = max(full, seam * .92);
    let soaked = col * mix(vec3f(1.), vec3f(.30, .29, .30), ss(.34, .60, w0) * .72); col = mix(soaked, vec3f(.0044, .0042, .0043), gInk * (1. - dry * .80)); let wet = full * (1. - dry);
    if (wet > .01) {
      var lit = vec3f(0.); for (var i = 0; i < ${C}; i++) { if (uCan[i].w <= 0.) { continue; } let l = p + go * uCan[i].z + wob * 1.6 - uCan[i].xy; let a = dot(l, across); let b = dot(l, along); lit += vec3f(1., .62, .30) * uCan[i].w * (exp(-a * a * 260. - b * b * 26.) * 1.25 + exp(-a * a * 6. - b * b * 1.6) * .018 + exp(-a * a * .60 - b * b * .26) * .006); }
      var who = 0.; for (var i = 0; i < ${W}; i++) { if (uWho[i].z <= 0.) { continue; } let l = uWho[i].xy - p - wob; let s = dot(l, along); let h = s / max(length(go), .05) / uWho[i].z; let a = abs(dot(l, across)); let w = uWho[i].w * mix(1., .42, ss(.70, .84, h)) * mix(.8, 1., ss(0., .5, h)); who = max(who, ss(w, w * .55, a) * ss(1., .92, h) * ss(-.12, .02, h)); }
      mir = mix(mir, vec3f(.105, .098, .086), who * .8); let fe = p - uEye.xz; let sh = dot(fe, across) + .5 * sin(dot(fe, along) * .7) + (N(p * .9) - .5) * .5; col += (mix(vec3f(dot(mir, vec3f(.3, .6, .1))), mir, .6) * .16 + lit + vec3f(.010, .0098, .0092) * exp(-(sh + 1.4) * (sh + 1.4) * 1.5) * (.55 + .45 * N(p * .4 + 3.)) + vec3f(.0098, .0100, .0112)) * wet;
    }
    let edge = rim * (1. - dry); col = mix(col, vec3f(.010, .010, .012), rim * .55); if (edge > .01) { let ax = T(tArea, (p + vec2f(.16, 0.)) * uArea.xy).a - ar.a; let az = T(tArea, (p + vec2f(0., .16)) * uArea.xy).a - ar.a; let up_ = vec2f(-ax, az) * 2.6; gN = vec4f(mix(gN.xy, clamp(up_ * .5 + .5, vec2f(.1), vec2f(.9)), edge), gN.zw); let line = ss(.44, .575, w0) * (1. - ss(.575, .74, w0)) * (1. - dry); let g = -vec2f(ax, az) / max(length(vec2f(ax, az)), .004); col += vec3f(.070, .069, .066) * line * (.18 + .82 * max(0., dot(g, vec2f(-.86, .50)))) * (.4 + .6 * N(p * 3.1)); }
    gPud = full * (1. - dry * .75); gDamp = max(full, ss(.42, .60, w0) * .22) * (1. - dry * .5);
  } }`;
const AOW = ' sky *= 1. - .92 * gInk; ds *= 1. - .55 * gInk;';

/** What stands round a pool, as the ink sees it. */
class Glass {
  constructor(R, size) {
    this.R = R; this.t = size; this.rt = new THREE.WebGLRenderTarget(size * 2, size * 2, { depthBuffer: true }); this.rt.texture.generateMipmaps = false; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 60); this.skins = new Map(); this.m = new THREE.Matrix4(); this.first = true;
    if (GPU.on) { this.wiper = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), GPU.shade({ name: 'inkwipe', uniforms: {}, depthFunc: THREE.AlwaysDepth, vert: 'gl_Position = vec4f(position.xy, 1., 1.);', frag: 'gl_FragColor = vec4f(0., 0., 0., 1.);' })); this.wiper.frustumCulled = false; this.wiper.renderOrder = -1; }      // WebGPU empties a whole picture or none of it: one pool's quarter is emptied, colour and depth, by a sheet drawn first and behind everything
  }
  skin(h) { let m = this.skins.get(h.name); if (!m) { m = new THREE.MeshBasicMaterial({ map: h.mat.map, side: THREE.DoubleSide }); if (GPU.on) { const t = GPU.tsl, c = t.vec4(t.materialColor), vK = t.varying(t.wgslFn('fn inkK(g: vec3f, n0: vec3f) -> f32 { let n = normalize(n0); return (.34 + .66 * max(0., n.y * .35 + n.x * .45 + n.z * .55 + .2)) * mix(1., .30, clamp(g.y / 6., 0., 1.)); }')({ g: t.positionLocal, n0: t.normalLocal }), 'vK'); m.colorNode = t.vec4(c.rgb.mul(vK), c.a); }      /* the twin: three has set the copy out already when a varying is reckoned, so the place and the normal are the copy's */
    else m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ vec4 g = instanceMatrix * vec4(position, 1.); vec3 n = normalize(mat3(instanceMatrix) * normal); vK = (.34 + .66 * max(0., n.y * .35 + n.x * .45 + n.z * .55 + .2)) * mix(1., .30, clamp(g.y / 6., 0., 1.)); }'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <opaque_fragment>', 'outgoingLight *= vK;\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'inkglass'; this.skins.set(h.name, m); } return m; }
  take(slot, x, z, R, herds) {
    const S = new THREE.Scene(), made = [], reach = R + 4.5; for (const h of herds.values()) { if (h.deep || !h.mat.map) continue; const L = h.list.filter((p) => !p.gone && p.mat && !(p.cut < 9) && Math.abs(p.x - x) < reach + (h.ball ?? 2) && Math.abs(p.z - z) < reach + 2); if (!L.length) continue; const q = new THREE.InstancedMesh(h.geo, this.skin(h), L.length); L.forEach((p, i) => q.setMatrixAt(i, this.m.fromArray(p.mat))); q.frustumCulled = false; S.add(q); made.push(q); }
    const c = this.cam, cp = Math.cos(PITCH), sp = Math.sin(PITCH), r = [ALONG[0] * cp, sp, ALONG[1] * cp]; c.left = -R; c.right = R; c.top = R * sp; c.bottom = -R * sp; c.updateProjectionMatrix(); c.up.set(0, 1, 0); c.position.set(x - r[0] * 25, -r[1] * 25, z - r[2] * 25); c.lookAt(x, 0, z); c.updateMatrixWorld(); 
    const G = this.R, was = G.getRenderTarget(), auto = G.autoClear, col = G.getClearColor(new THREE.Color()), al = G.getClearAlpha(); const X = (slot % 2) * this.t, Y = GPU.on ? this.t - (slot >> 1) * this.t : (slot >> 1) * this.t; /* there the rows of a picture are counted from the top */ this.rt.viewport.set(X, Y, this.t, this.t); this.rt.scissor.set(X, Y, this.t, this.t); this.rt.scissorTest = true; G.setRenderTarget(this.rt); G.setClearColor(0, 1); G.autoClear = !this.wiper; if (this.wiper) S.add(this.wiper); G.render(S, c); G.setRenderTarget(was); G.autoClear = auto; G.setClearColor(col, al); for (const q of made) q.dispose(); return made.length;
  }
  dispose() { this.rt.dispose(); this.wiper?.geometry.dispose(); this.wiper?.material.dispose(); for (const m of this.skins.values()) m.dispose(); }
}
/** kit.ground: called while the area is built. */
export async function ground({ A, Q, stage, get }) {
  const [d] = await get('inkboard'), glass = new Glass(stage.R, Q.tex < 1024 ? 128 : 256), U = { tD: { value: d }, tMir: { value: glass.rt.texture }, uPool: vecs(N), uCan: vecs(C), uWho: vecs(W), uRoom: vecs(3), uDry: { value: new Array(N).fill(0) } }; if (GPU.on) eachW(U);
  A.rooms.filter((r) => r.planks).slice(0, 3).forEach((r, i) => U.uRoom.value[i].set(r.cx, r.cz, r.w * A.U / 2 - .5, r.h * A.U / 2 - .5)); const slots = new Array(N).fill(null), cans = A.lights.filter((l) => !l.fire && l.y < 3.4); let t = 0, turn = 0, near = []; const pools = A.rooms.flatMap((r) => r.ink || []);
  return {
    key: 'inked', uniforms: U, head: HEAD, mix: MIX, col: COL, ao: AO, gpu: { head: HEADW, mix: MIXW, col: COLW, ao: AOW }, dispose: () => glass.dispose(),
    /** Every frame (build.js): which four pools are near the one we look at, and what burns there. gone: how far one is used up (only.js). */
    update(dt, x, z, herds) {
      const h = { x, z }; near = pools.map((p) => [Math.hypot(p.x - h.x, p.z - h.z) - p.R, p]).filter((q) => q[0] < 19).sort((a, b) => a[0] - b[0]).slice(0, N).map((q) => q[1]);
      for (let i = 0; i < N; i++) if (slots[i] && !near.includes(slots[i].p)) { slots[i] = null; U.uPool.value[i].z = 0; } for (const p of near) if (!slots.some((s) => s?.p === p)) { const i = slots.indexOf(null); if (i < 0) break; slots[i] = { p, old: 9 }; U.uPool.value[i].set(p.x, p.z, p.R, 1); }
      t += dt; if (t > .2 && !stage.lost) { t = 0; for (let k = 0; k < N; k++) { const i = (turn + k) % N, s = slots[i]; if (!s || (s.old += .2 * N) < (s.shots > 2 ? 6 : 1)) continue; glass.take(i, s.p.x, s.p.z, s.p.R, herds); s.old = 0; s.shots = (s.shots || 0) + 1; turn = i + 1; break; } }
      for (let i = 0; i < N; i++) U.uDry.value[i] = slots[i]?.p.gone || 0; U.uDryV?.value.fromArray(U.uDry.value);
      const L = cans.map((l) => [Math.hypot(l.x - h.x, l.z - h.z), l]).filter((q) => q[0] < 15 && !q[1].gone).sort((a, b) => a[0] - b[0]); for (let i = 0; i < C; i++) { const l = L[i]?.[1]; l ? U.uCan.value[i].set(l.x, l.z, l.y, .55) : U.uCan.value[i].set(0, 0, 0, 0); }
    },
    /** Who stands by them: shapes, upside down (only.js). */
    folk(G) {
      const P = [G.hero, ...G.foes].filter((f) => !f.dead && !f.blot && f.body?.root?.visible !== false && near.some((p) => Math.hypot(p.x - f.x, p.z - f.z) < p.R + 1.6)).slice(0, W); for (let i = 0; i < W; i++) { const f = P[i]; f ? U.uWho.value[i].set(f.x, f.z, 1.85 * (f.scale || 1), .34 * (f.scale || 1)) : U.uWho.value[i].set(0, 0, 0, 0); }
    },
  };
}
