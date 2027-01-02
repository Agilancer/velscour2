// The stage: renderer, camera, moon, sky light, and everything that is drawn whatever the area. The game talks to `stage.fx`, `.lights`, `.gore`, `.post`.
import * as THREE from 'three';
import { bitmap, lean, feed, relit, PICTURES } from '../core/glb.js';
import { WORLD, surface } from './surface.js';
import { Lights } from './lights.js';
import { BONES, earlyBones } from './bones.js';
import { Gore, SPLAT } from './gore.js';
import { Post, GRADE, POP, POP_LEVEL, POP_PALE } from './post.js';
import { Sight } from './sight.js';
import { Particles, Marks, Beams, Trails, T, M, B } from './fx.js';
import { Forms, Arcs, Sigils, Strands } from './forms.js';
import { clamp, lerp, wob } from '../core/math.js';
import { GPU } from './gpu.js';
import { LIFT, UP } from './lift.js';
import { Pools } from './pools.js';

// how much a device can take. lazy: the moon's shadows are drawn for every second picture. `auto` picks one and moves down a step if the frame rate sinks.
export const QUALITY = {
  low: { name: 'low', lazy: true, px: .8, max: 1.0, msaa: 0, bloom: 4, fog: 4, shadow: 1024, grid: 1, parts: 900, amount: .45, tex: 512, gore: 1024, lod: 1, foes: 26 },
  mid: { name: 'mid', lazy: true, px: 1, max: 1.35, msaa: 2, bloom: 5, fog: 4, shadow: 1024, grid: 1, parts: 1600, amount: .7, tex: 512, gore: 1024, lod: 1, foes: 38 },
  high: { name: 'high', px: 1, max: 1.6, msaa: 4, bloom: 6, fog: 3, shadow: 2048, grid: 2, parts: 3200, amount: 1, tex: 1024, gore: 2048, lod: 0, foes: 52 },
};
/** What a phone takes instead: no extra samples, more pixels (px: how many at most, max: of the screen's own), and at high the smaller maps, since its screen is small. `tools/tests/cost.js` counts what a picture fills. */
export const PHONE = {
  low: { msaa: 0, px: 1, max: 1.15, pixels: 500000 },
  mid: { msaa: 0, max: 1.5, pixels: 850000 },
  high: { msaa: 0, max: 1.75, pixels: 1200000, lazy: true, tex: 512, shadow: 1536, gore: 1024 },      // lazy: on the owner's iPhone 17 Pro Max high fell from 57 to 44 pictures a second in a fight; the moon's shadows every second picture halve what is drawn twice
};
/** Phones begin with the fine picture; main.js lowers its size while it is too slow, and `slow` remembers a phone for which even that was too much. */
export const mobile = () => matchMedia('(pointer: coarse)').matches || /Mobi|Android|iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
/** rung: what a phone has earned (render/gpu.js, RUNGS); a phone that says it is weak, or was once too slow even at its smallest picture, stays low. */
export function guessQuality(slow, rung = 'mid') { const phone = mobile(), weak = (navigator.hardwareConcurrency || 4) < 3 || (navigator.deviceMemory || 4) < 3; return phone ? (slow || weak ? 'low' : rung) : slow ? 'mid' : 'high'; }

const image = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(url)); i.src = url; });
export async function texture(url, { srgb = false, aniso = 4, repeat = true, max = 0 } = {}) {
  const blob = await (await fetch(url)).blob(), b = await bitmap(blob, max), t = new THREE.Texture(b); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = aniso; t.needsUpdate = true; return lean(t, () => bitmap(blob, max));      // lean: under WebGL2 the unpacked picture is let go once it lies on the card (core/glb.js, PICTURES)
}
function noiseTexture(n = 256) {
  let s = 12345; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, d = new Uint8Array(n * n * 4), lay = (p) => { const g = Float32Array.from({ length: p * p }, r); return (x, y) => { x *= p / n; y *= p / n; const a = x | 0, b = y | 0, u = x - a, v = y - b, e = u * u * (3 - 2 * u), f = v * v * (3 - 2 * v), q = (i, j) => g[(j % p) * p + (i % p)]; return lerp(lerp(q(a, b), q(a + 1, b), e), lerp(q(a, b + 1), q(a + 1, b + 1), e), f); }; };
  for (let c = 0; c < 3; c++) { const L = [8, 16, 32, 64].map(lay); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = (L[0](x, y) * .5 + L[1](x, y) * .27 + L[2](x, y) * .15 + L[3](x, y) * .08 - .22) / .56; d[(y * n + x) * 4 + c] = clamp(v) * 255; } } for (let i = 3; i < d.length; i += 4) d[i] = 255;
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

// The shadow faces and lighting grid have distinct inputs. Finish both before
// Three starts reading them. No encoder is allocated on an unchanged frame.
export class LampBatch {
  commands() {
    return this.encoder ||= this.device.createCommandEncoder({ label: 'Local shadows and light grid' });
  }
  run(cast, cluster, dt) {
    this.device = cluster.dev;
    try {
      cast?.run(dt, this);
      cluster.run(this);
      if (this.encoder) this.device.queue.submit([this.encoder.finish()]);
    } catch (error) {
      // The shared encoder never reached the queue. Both producers may
      // have committed their CPU caches before it failed.
      cluster.fresh = true;
      if (cast) for (const slot of cast.slots) slot.fresh = true;
      throw error;
    } finally {
      this.encoder = this.device = null;
    }
  }
}

export class Stage {
  constructor(canvas, quality) {
    this.phone = mobile();
    this.Q = QUALITY[quality] || QUALITY.high;
    // A phone's card shades a tile at a time: extra samples in the picture must all be kept and read back by the mist, the lines and the grade, which costs it more than the
    // pixels themselves. So a phone draws one sample a pixel, the grade smooths the edges (post.js, AA), and what is saved goes into a larger picture: PHONE below.
    if (this.phone) this.Q = { ...this.Q, ...PHONE[this.Q.name] };
    const Q = this.Q, R = this.R = GPU.on && GPU.R.domElement === canvas ? GPU.R : new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); this.gpu = !!R.isWebGPURenderer; PICTURES.on = !this.gpu; R.setPixelRatio(1); R.toneMapping = THREE.NoToneMapping; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.info.autoReset = false; earlyBones(R); BONES.late = /[?&]bones=late/.test(globalThis.location?.search || '');      /* bones.js: no skeleton is written in the middle of the scene */
    surface.gridTex = Q.grid; this.S = new THREE.Scene(); this.C = new THREE.PerspectiveCamera(27, 1, 3, 90); this.yaw = Math.PI / 4; this.pitch = .90; this.zoom = 1; this.at = new THREE.Vector3(); this.shake = 0; this.kick = new THREE.Vector3(); this.t = 0; this.hurt = 0; this.slow = 1; this.aim = new THREE.Vector3(); this.punch = 0;
    this.sight = new Sight(); WORLD.tNoise.value = noiseTexture(); this.lights = new Lights(Q.grid); if (GPU.has('cast') && GPU.has('cluster') && !(this.phone && Q.name === 'low')) this.cast = new GPU.Cast(this);      /* a phone at low: three depth passes, each loaded back into the tiles, for one lamp's shadow are not worth it there */ this.post = new Post(R, Q); this.post.stage = this;
    const moon = this.moon = new THREE.DirectionalLight('#9db8ff', 1.5); moon.castShadow = true; moon.shadow.mapSize.set(Q.shadow, Q.shadow); const c = moon.shadow.camera; c.near = 1; c.far = 60; c.left = c.bottom = -17; c.right = c.top = 17; moon.shadow.bias = -.0006; moon.shadow.normalBias = .03; moon.shadow.radius = 2.4; moon.shadow.getFrustum().flat = true; this.rise = 0; this.was = new THREE.Vector3(1e9, 0, 0); this.S.add(moon, moon.target); this.moonDir = new THREE.Vector3(-.45, .8, -.28).normalize();
    this.hemi = new THREE.HemisphereLight('#37456a', '#1a1210', .55); this.S.add(this.hemi); this.S.matrixWorldAutoUpdate = true;
    // A phone that is turned sends several sizes one after the other, and each one built every picture of the chain anew while the old ones had not yet left the card. So a phone waits until the size has
    // stood still for a moment and builds once; until then the picture it has is stretched over the new shape (the turn hides that). A window on a desk follows at once, as before.
    addEventListener('resize', this.fit = () => {
      if (this.phone) { const c = this.R.domElement; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; clearTimeout(this.settling); this.settling = setTimeout(() => { this.settling = 0; this.size(); }, 160); return; }
      if (!this.resizing) this.resizing = requestAnimationFrame(() => { this.resizing = 0; this.size(); });
    });
    this.size();
  }
  async load(base = '') {
    const [fx, splat] = await Promise.all([texture(base + 'assets/tex/fx.webp', { repeat: false }), texture(base + 'assets/tex/splat.webp', { repeat: false })]); Particles.amount = this.Q.amount; const add = (o) => { this.S.add(o.mesh); return o; };
    this.gore = new Gore(this.R, splat, this.Q.gore);  this.fx = { p: add(new Particles(fx, this.Q.parts)), m: add(new Marks()), b: add(new Beams()), t: add(new Trails()), f: new Forms(this.S), a: add(new Arcs()), s: add(new Sigils(fx)), r: add(new Strands()), T, M, B }; if (GPU.has('swarm')) { this.fx.p.swarm = new GPU.Swarm(this.R, this.Q.name, this.gore.flow, this.post.main.depthTexture); this.S.add(this.fx.p.swarm.mesh); } if (this.gpu) { this.fx.f.set('orb', 0); this.fx.f.set('orb', 1); }      /* one of either kind stands ready, so that its shader is there before the first spell */ this.fx.p.onLand = (x, z, vx, vz, s) => { const v = Math.hypot(vx, vz), a = Math.atan2(vx, vz); this.gore.splat(x, z, s * 3.4, s * (3.4 + v * 1.1), -a, SPLAT.drop + (Math.random() * 4 | 0), .55 + Math.random() * .35); }; return this;
  }
  size(w = innerWidth, h = innerHeight) {
    if (!(w > 0 && h > 0) || this.lost) return;
    const Q = this.Q, canvas = this.R.domElement;
    const limit = this.phone ? Q.pixels : Infinity;
    // Scale the actual starting image. On a large tablet the pixel cap can already
    // be well below the DPR limit, swallowing several steps of Auto otherwise.
    const base = Math.min(Math.min(devicePixelRatio || 1, Q.max) * Q.px, Math.sqrt(limit / (w * h)));
    const dpr = Math.min(Q.max, base * (this.scale || 1));
    const width = Math.max(2, Math.round(w * dpr)), height = Math.max(2, Math.round(h * dpr));
    if (this.w === w && this.h === h && this.post.w === width && this.post.h === height) return;
    this.w = w; this.h = h;
    if (canvas.width !== width || canvas.height !== height) this.R.setSize(width, height, false);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    this.post.size(width, height);
    const a = w / h; this.C.aspect = a; this.C.updateProjectionMatrix();
    this.dist = a >= 1 ? lerp(24, 21.5, clamp((a - 1) / .8)) : lerp(24, 32, clamp((1 - a) / .52));                          // upright phones stand further back, or there is no room left and right
  }
  /** The mood of an area: colours are css, numbers linear. */
  mood(m) { this.mooded = this.full(m); if (this.lost) return; this.wornMood = this.mooded; this.wear(this.mooded); this.sky(this.mooded); }
  /** Another mood for a while, over the one of the land; nothing: back to that. What metal mirrors is kept for both, so that going in and out costs nothing. */
  aside(m) { this.asideMood = m; if (this.lost) return; this.wornAside = m; if (m) { this.side ||= new Map(); const M = this.full(m), was = this.land = { rt: this.envRT, bg: this.S.background }; this.wear(M); const k = JSON.stringify(M); if (!this.side.has(k)) { this.envRT = null; this.sky(M); this.side.set(k, this.envRT); } this.envRT = was.rt; this.S.environment = this.side.get(k).texture; this.S.environmentIntensity = M.env; } else if (this.land) { this.wear(this.mooded); this.S.environment = this.land.rt.texture; this.S.environmentIntensity = this.mooded.env; this.land = null; } }
  full(m) {
    return { moon: '#9db8ff', moonK: 1.5, dir: [-.45, .8, -.28], sky: '#37456a', ground: '#1a1210', hemi: .55, env: .5, fog: [.016, .02, .034], low: [.05, .012, .01], mist: 1.6, thick: .16, deep: .12, far: 26, exp: 1, tint: [1.04, 1, .94], shade: [.92, .97, 1.08], sat: 1.12, con: 1.06, back: '#05060a', rim: [.10, .14, .26], wet: .35, heat: 0, blood: [.225, .007, .005], bloodK: 1, fill: 1, lift: [0, 0, 0], pop: 1, ...m };
  }
  wear(M) {
    this.moon.color.set(M.moon); this.moon.intensity = M.moonK; this.moonDir.set(...M.dir).normalize(); this.hemi.color.set(M.sky); this.hemi.groundColor.set(M.ground); this.hemi.intensity = M.hemi; this.S.background = new THREE.Color(M.back); const F = this.post.mFog.uniforms, O = this.post.mOut.uniforms; F.uFogC.value.setRGB(...M.fog); F.uLow.value.setRGB(...M.low); F.uF.value.set(M.mist, M.thick, M.deep, M.far); O.uExp.value = M.exp; O.uTint.value.setRGB(...M.tint); O.uShade.value.setRGB(...M.shade); O.uSat.value = M.sat; O.uCon.value = M.con; O.uHeat.value.x = M.heat; WORLD.uRim.value.setRGB(...M.rim); WORLD.uWet.value = M.wet; WORLD.uBloodCol.value.setRGB(...M.blood); WORLD.uBloodK.value = M.bloodK; WORLD.uLift.value.setRGB(...M.lift.map((v, i) => v + GRADE.lift[i])); WORLD.uFill.value = M.fill;
    { const k = M.pop, W = this.popped = M.pale ? POP_PALE : M.level ? POP_LEVEL : POP, c = WORLD.uPopC.value.set(M.moon), t = Math.max(c.r, c.g, c.b, .01); c.multiplyScalar(1 / t).lerp(new THREE.Color(1, 1, 1), .25); WORLD.uPopD.value.copy(this.moonDir); WORLD.uPopL.value.set(M.moon).lerp(new THREE.Color(1, 1, 1), .55).multiplyScalar(W.key * k / (M.exp * GRADE.exp)); WORLD.uPop.value.set(lerp(1, W.place, k), lerp(1, W.grey, k), lerp(1, W.figure, k), W.edge * k); }
  }
  /** What metal mirrors: a night sky with a moon, warm fires low down, dark ground. */
  sky(M) {
    const s = new THREE.Scene(), ball = (c, k, x, y, z, r) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) })); m.position.set(x, y, z); s.add(m); }; s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), this.gpu ? GPU.sky(M) : new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(M.sky) }, b: { value: new THREE.Color(M.ground) } }, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform vec3 a, b; varying vec3 p; void main(){ float y = normalize(p).y; gl_FragColor = vec4(mix(b * .5, a * 1.5, smoothstep(-.15, .6, y)) , 1.); }' })));
    const d = this.moonDir; ball(M.moon, 14, d.x * 12, d.y * 12, d.z * 12, 1.7); ball('#ff9040', 7, 11, 1.5, 7, 1.3); ball('#ff7a30', 5, -8, 1, 11, 1.2); ball(M.sky, 5, 6, 8, -9, 3); this.pm ||= this.gpu ? new GPU.T.PMREMGenerator(this.R) : new THREE.PMREMGenerator(this.R); const old = this.envRT; this.envRT = this.pm.fromScene(s, .03, .1, 40); this.S.environment = this.envRT.texture; this.S.environmentIntensity = M.env; old?.dispose(); s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  }
  // Three rebuilds its internal state. Rendered textures (reflections, blood and
  // shadows) need their contents rebuilt too. Drop the old GL objects before restore.
  lostContext() {
    this.lost = true;
    const post = this.post;
    for (const t of [post.main, post.fog, post.lines.mask, post.shafts?.raw, post.deep?.raw, post.deep?.out, ...post.chain, ...post.up, this.gore?.rt, this.moon.shadow.map, this.envRT, ...(this.side?.values() || []), ...(this.book?.rt || [])]) t?.dispose();
    // WebGPU's surviving ShadowNode reuses this target and recreates its storage. Shafts need that same depth texture.
    this.side?.clear(); this.envRT = this.land = null; if (!this.gpu) this.moon.shadow.map = null;
    this.pm?.dispose(); this.pm = null;
  }
  /** WebGL2, when the context has come back and before anything is drawn: every picture that was let go once it lay on the old card is read from its file again and laid on the new one (core/glb.js, PICTURES). False: the context went once more meanwhile. */
  /** A few pictures that nobody has seen yet go to the card (core/glb.js, feed): in every picture drawn, and by main.js while nothing is drawn (behind the title). */
  feed(n = 2) { return this.gpu || this.lost ? 0 : feed(this.R, n); }
  /** Nothing may be drawn or laid on the card: it is lost (`dark`), or a phone's page is hidden and leaves it alone (`shut`). Whoever wants the card asks this first. */
  get lost() { return !!(this.dark || this.shut); }
  set lost(v) { this.dark = v; }
  /** The page is hidden and the game goes on (away.js). A phone's card is not touched until `reopen`: hidden pages may be forbidden to use it. WebGL2 only; elsewhere the card stays open and there is just no picture. */
  close() { if (!this.phone || this.gpu) return; this.shut = PICTURES.shut = BONES.shut = true; if (this.gore) this.gore.asleep = true; }
  /** Is there more to lay on the card than one picture's worth? */
  get owes() { return PICTURES.owed.size > 0 || this.wornMood !== this.mooded; }
  /** Somebody looks again: what came meanwhile goes to the card. False: the card itself was lost, or the page is hidden once more. */
  async reopen() {
    this.shut = PICTURES.shut = BONES.shut = false; if (this.gore) this.gore.asleep = false; if (this.dark) return false; const gl = this.R.getContext(), alive = () => !this.lost && !gl.isContextLost();
    await relit((t) => this.R.initTexture(t), alive, PICTURES.owed); if (!alive()) return false;
    if (this.mooded && (this.wornMood !== this.mooded || this.wornAside !== this.asideMood)) { for (const rt of this.side?.values() || []) rt.dispose(); this.side?.clear(); this.land = null; const aside = this.asideMood; this.mood(this.mooded); if (aside) this.aside(aside); else this.wornAside = aside; }
    if (this.book && !this.book.painted) await this.book.restore(); if (!alive()) return false;
    this.R.shadowMap.needsUpdate = this.moon.shadow.needsUpdate = true; this.size(); return true;
  }
  async relight() { if (this.gpu) return true; const gl = this.R.getContext(), alive = () => !gl.isContextLost(); await relit((t) => this.R.initTexture(t), alive); return alive(); }
  restoreContext() {
    this.lost = false;
    this.R.setRenderTarget(null);
    this.post.bloom?.prepare(this.R.backend.device);
    this.gore?.clearAll(); this.R.shadowMap.needsUpdate = this.moon.shadow.needsUpdate = true;
    if (this.mooded) { this.mood(this.mooded); if (this.asideMood) this.aside(this.asideMood); }
    this.size();
  }
  /** Build the programs a new thing needs without stopping the game; resolves when they are there. */
  ready(o = this.S) { if (this.lost) return Promise.resolve(); if (this.gpu) return GPU.ahead(this.R, o, this.C, this.S, this.post.main, o === this.S && [...(this.gore?.flow?.kernels || []), ...(this.fx?.p.swarm?.kernels || [])]).catch(() => {}); const R = this.R, was = R.getRenderTarget(); R.setRenderTarget(this.post.main); let p; try { p = R.compileAsync(o, this.C, this.S); } catch { p = Promise.resolve(); } R.setRenderTarget(was); return p.catch(() => {}); }
  /** Shake the ground (0..1), at a place: far away is felt less. */
  quake(k, x, z) { if (x !== undefined) k *= clamp(1.25 - Math.hypot(x - this.at.x, z - this.at.z) / 16); this.felt = Math.max(this.felt || 0, k); /* what a controller passes on to the hands, also where the picture is to stand still */ k *= this.shaky ?? 1; this.shake = Math.min(1, Math.max(this.shake, k)); }
  /** Where a point of the screen (css pixels) meets the floor, in the flat world. Where there are stairs: the first ground the ray comes to. */
  ground(px, py, y = 0, out = new THREE.Vector3()) { const C = this.C.position; out.set(px / this.w * 2 - 1, 1 - py / this.h * 2, .5).unproject(this.C).sub(C); if (!LIFT.on) { const k = (y - C.y) / out.y; return out.multiplyScalar(k).add(C); } const [lo, hi] = LIFT.near(this.at.x, this.at.z), a = (hi + y - C.y) / out.y, b = (lo + y - C.y) / out.y; let k = b; for (let i = 0; i <= 60; i++) { const t = a + (b - a) * i / 60; if (C.y + out.y * t <= LIFT.at(C.x + out.x * t, C.z + out.z * t) + y) { k = t; break; } } out.multiplyScalar(k).add(C); out.y = y; return out; }
  screen(x, y, z, out = {}) { const v = this._v ||= new THREE.Vector3(); v.set(x, y + LIFT.at(x, z), z).project(this.C); out.x = (v.x + 1) / 2 * this.w; out.y = (1 - v.y) / 2 * this.h; out.off = v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.15; return out; }
  look(dt) {
    const C = this.C, t = this.t, k = this.shake * this.shake, f = this.aim; this.at.lerp(f, 1 - Math.exp(-7 * dt)); this.shake = Math.max(0, this.shake - dt * 1.7); this.punch *= Math.exp(-6 * dt); this.post.mOut.uniforms.uDesat.value = (this.breath || 0) * .25; const d = this.dist * this.zoom * (1 - this.punch * .06 - (this.breath || 0) * .10), cp = Math.cos(this.pitch), sx = wob(t * 31) * k * .55, sy = wob(t * 37 + 9) * k * .55, a = this.at;
    if (LIFT.on || this.rise) { const up = LIFT.at(a.x, a.z); this.rise = this.was.distanceToSquared(a) > 60 || !LIFT.on ? up : lerp(this.rise, up, 1 - Math.exp(-9 * dt)); } this.was.copy(a); const h = this.rise; UP.uUp.value.w = h;      // the eye goes up the stairs with whoever it follows
    const yaw = this.yaw + (this.orbit || 0);
    C.position.set(a.x + Math.sin(yaw) * cp * d + sx, a.y + h + Math.sin(this.pitch) * d + sy, a.z + Math.cos(yaw) * cp * d + sx * .5); C.lookAt(a.x + sx * .6, a.y + h + .9 + sy * .6, a.z); const J = this.rock; if (J) { C.position.x += J.x; C.position.y += J.y; C.rotateZ(J.r); } C.updateMatrixWorld(); WORLD.uEye.value.copy(C.position); WORLD.uEye.value.y -= h;
    this.sight.look(C, this.moonDir); this.sight.fit(this.moon, C, this.moonDir, a, h, LIFT.on ? LIFT.near(a.x, a.z) : null);
  }
  /** Move every light, stain and spark on by dt, without drawing. */
  age(dt) {
    this.t += dt; if (this.gpu) GPU.rush = (this.aged = (this.aged || 0) + 1) > 3; WORLD.uTime.value = this.t % 1000; this.look(dt); this.lights.update(dt, this.at.x, this.at.z); if (!this.lost) this.gore.update(dt, (this.yard || this.at).x, (this.yard || this.at).z); const F = this.fx; F.p.update(dt); if (!this.hushed) { F.m.update(dt); F.b.update(dt); F.t.update(dt); F.f.update(dt); F.a.update(dt); F.s.update(dt); F.r.update(dt); } this.hurt *= Math.exp(-3.4 * dt);
  }
  /** The deeds of the land stand still and out of the picture (the bag): a blessing follows the hero, and no flake of it may hang before what they wear. Dust and sparks go on. */
  hush(on) { if (!on === !this.hushed) return; this.hushed = on; const F = this.fx; for (const k of 'mbtasr') F[k].mesh.visible = !on; for (const s of F.f.sets.values()) s.m.visible = !on && s.n > 0; }
  /** Where the hero is: walls open before them, fire thins before them (surface.js, fx.js), and the mist knows how near the eye is. */
  watch(x, y, z) {
    WORLD.uHero.value.set(x, y, z); const v = this._s ||= new THREE.Vector3(), e = this.R.domElement; const h = LIFT.at(x, z), w = v.set(x, y + h + 1, z).applyMatrix4(this.C.matrixWorldInverse).z * -1; v.set(x, y + h + 1, z).project(this.C); WORLD.uSeen.value.set((v.x * .5 + .5) * e.width, (v.y * .5 + .5) * e.height, 1.2 * this.C.projectionMatrix.elements[5] / w * e.height / 2, w);
  }
  render(dt) {
    if (this.lost) return; if (this.gpu) { this.aged = 0; this.R.updateFrame(); this.R.soft = !!this.live; }      // live: the game runs by itself (main.js), and no picture waits for a shader (gpu/smooth.js)
    const auto = this.S.matrixWorldAutoUpdate; BONES.pass = ++BONES.n;
    try {
      this.feed(); this.age(dt); const subject = this.subject || this.hero; if (subject) this.watch(subject.x, subject.y || 0, subject.z); const O = this.post.mOut.uniforms; O.uHurt.value.setRGB(Math.min(.6, this.hurt + (this.low || 0)), 0, 0); this.R.info.reset(); const S = this.gpu ? this.moon.shadow : this.R.shadowMap; S.autoUpdate = !this.Q.lazy; if (this.Q.lazy && (this.tick = !this.tick)) S.needsUpdate = true; this.marker?.(this.post.lines); if (this.figures) { this.pools ||= new Pools(this.S); this.pools.begin(this.yaw, this.land ? 0 : (this.mooded?.pop ?? 1) * (this.popped?.pool ?? 1)); this.figures(this.pools); this.pools.end(); }
      if (this.cast) { this.S.updateMatrixWorld(); this.S.matrixWorldAutoUpdate = false; }      /* the lamps' shadows want everybody where they are now; three need not do it again */
      if (this.lights.cluster) (this.lampBatch ||= new LampBatch()).run(this.cast, this.lights.cluster, dt);
      else this.cast?.run(dt);
      this.post.render(this.S, this.C, this.lights, dt); this.fx.p.swarm?.saw(this.C);
    } finally { BONES.pass = 0; this.S.matrixWorldAutoUpdate = auto; if (this.gpu) this.R.soft = false; }
  }
}
