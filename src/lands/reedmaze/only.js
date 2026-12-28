// Only here: the furrow. Whoever goes through the reed is not seen, but the reed opens before him: a line runs towards you, and one can strike into it before he is out of it, or step off it at the last moment. Then he comes out where he did not want to.
// And a reed man who is cut through is two thin ones.
import * as THREE from 'three';
import { GPU } from '../../render/gpu.js';
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { WORLD } from '../../render/surface.js'; import { UP, UPGLSL } from '../../render/lift.js';
/** The fog stands round him and not on him: as far as he can strike it is clear, and from there it closes. Two sheets, one at the knee and one over the head, so that who comes out of it comes out by degrees. */
const fog = (R) => {
  const g = new THREE.PlaneGeometry(64, 64, 32, 32).rotateX(-Math.PI / 2); R.fog = [.7, 2.1].map((y, i) => {
    const uniforms = { ...UP, tNoise: WORLD.tNoise, uTime: WORLD.uTime, uHero: WORLD.uHero, uY: { value: y } }, is = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation };
    const m = GPU.on ? GPU.shade({ name: `reedfog${i}`, uniforms, ...is, vert: 'let w = modelMatrix * vec4f(position, 1.); v1 = vec4f(w.xyz, 0.); gl_Position = projectionMatrix * viewMatrix * vec4f(w.x, uY + UPAT(w.xz), w.z, 1.);',
      frag: `let p = v1.xz; let n = N(p * .031 + vec2f(uTime * .008, uTime * .005) + ${(i * .37).toFixed(2)}) * .65 + N(p * .083 - vec2f(uTime * .012, 0.)) * .35; let d = length(p - uHero.xz) + (n - .5) * 5.; let a = min(ss(5.5, 15., d) * ${i ? '.50' : '.42'} * (.55 + .9 * n), .72); gl_FragColor = vec4f(vec3f(.40, .445, .44) * a, a);` }) : new THREE.ShaderMaterial({ uniforms, vertexShader: UPGLSL + 'varying vec3 vP; uniform float uY; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; w.y = uY + upAt(w.xz); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `precision highp float; varying vec3 vP; uniform sampler2D tNoise; uniform float uTime; uniform vec3 uHero; void main(){ float n = texture2D(tNoise, vP.xz * .031 + vec2(uTime * .008, uTime * .005) + ${(i * .37).toFixed(2)}).r * .65 + texture2D(tNoise, vP.xz * .083 - vec2(uTime * .012, 0.)).r * .35, d = length(vP.xz - uHero.xz) + (n - .5) * 5.; float a = smoothstep(5.5, 15., d) * ${i ? '.50' : '.42'} * (.55 + .9 * n); a = min(a, .72); gl_FragColor = vec4(vec3(.40, .445, .44) * a, a); }`, ...is });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 6 + i; R.G.stage.S.add(o); return o; });
};
const CALM = '#d8e4c8', hyp = Math.hypot, TAU = Math.PI * 2, OUT = ['v_punt_reedman', 'v_punt_crawler', 'v_punt_trap'];
const furrow = (Part, Clock) => class extends Clock {
  get D() { return { tell: 6, last: .3 }; }
  shelter() { const { G } = this, h = G.hero; if (h.dead || (G.boss && !G.boss.dead) || G.foes.length > 16 || !OUT.some((k) => G.wardrobe.has(k))) return false; this.from = this.open(h); return this.from ? undefined : false; }
  /** Somewhere out there from which nothing stands between him and the hero. */
  open(h) { const N = this.G.nav; for (let i = 0; i < 24; i++) { const a = Math.random() * TAU, d = 8 + Math.random() * 2.5, x = h.x + Math.sin(a) * d, z = h.z + Math.cos(a) * d; if (N.ok(x, z) && N.clear(x, z, h.x, h.z)) return { x, z }; } return null; }
  told() { const p = this.p = this.from; this.gone = 0; this.cut = this.missed = this.done = false; this.mk = this.mark({ type: M.ring, x: p.x, z: p.z, r: .7, c: [1.1, .95, .5], a: .7 }); this.vo = 0; }
  coming(dt) {
    const { G, p } = this, h = G.hero; if (this.done) return; let dx = h.x - p.x, dz = h.z - p.z; const d = hyp(dx, dz) || 1; if (d < 2.7 && !this.way) this.way = [dx / d, dz / d, 3.6]; if (this.way) { dx = this.way[0]; dz = this.way[1]; } else { dx /= d; dz /= d; }
    const v = (this.way ? 5.2 : 3.0) * dt; if (!G.nav.ok(p.x + dx * v, p.z + dz * v)) { this.end(false, true); return; } p.x += dx * v; p.z += dz * v; this.gone += v; if (this.way) this.way[2] -= v; if (this.mk) { this.mk.x = p.x; this.mk.z = p.z; }
    if (this.gone > .34) { this.gone = 0; for (const s of [-1, 1]) { const x = p.x - dz * s * .38, z = p.z + dx * s * .38; this.solid({ body: 'tuft', x, z, y: -.05, s: .62 + Math.random() * .22, yaw: Math.atan2(-dz * s, dx * s), tilt: .7, life: 2.6, in: .12, out: 1.2, how: 'pop', bye: 'sink' }); } G.vfx.p.burst(p.x, .1, p.z, { n: 3, v: 1.4, up: 1.6, spread: .5, c: [.80, .84, .80], c1: [.5, .55, .52], a: .6, size: [.02, .05], life: [.2, .5], drag: 2, add: 0, g: 6 }); if (this.vo++ % 3 === 0) this.play('step', p.x, p.z, .6); }
    G.dangers.push({ x: p.x + dx * .7, z: p.z + dz * .7, r: this.way ? 1.25 : .7, left: .3, s: dx, c: dz, line: null, cone: null });
    if (h.busy > 0 && d < 2.9 && Math.sin(h.yaw) * (p.x - h.x) + Math.cos(h.yaw) * (p.z - h.z) > d * .55) return this.end(true); if (d < .95) return this.end(false); if (this.way && this.way[2] <= 0) this.end(false, true);
  }
  /** He is out. cut: somebody struck before he was; missed: there was nobody where he came out. */
  end(cut, missed) {
    const { G, p } = this, h = G.hero, dx = h.x - p.x, dz = h.z - p.z, d = hyp(dx, dz) || 1, L = OUT.filter((k) => G.wardrobe.has(k)), q = G.nav.free(p.x, p.z, 1.5); this.done = true; this.wait = 0; this.way = null; this.drop(this.mk); G.vfx.gore?.(p.x, .5, p.z, 0, .01, cut ? 1.2 : .2); this.play('hit', p.x, p.z); if (!q) return;
    const u = G.spawn(L[Math.random() * L.length | 0], q.x, q.z, this.R.lvl, { asleep: false, thin: true }); u.again = true; u.yaw = Math.atan2(dx, dz); u.busy = .5;
    if (cut || missed) { u.hp = u.hpMax * (cut ? .4 : .6); G.afflict(u, 'stun', 0, cut ? 2.6 : 1.6); if (this.said < 5) G.banner(cut ? 'Struck before he was out' : 'He came out where you were', CALM, 1.1); if (cut) h.bless('rule_' + this.name, 'dmg', 20, 7); } else this.bite(h, .6, dx / d, dz / d, { knock: 9 });
  }
  start() { if (!this.done) this.end(false, true); }
  stop() { this.drop(this.mk); this.way = null; }
  /** Auto-play waits until it is close, then takes one step off the line. */
  want(h) { if (this.state !== 1 || !this.way || this.done) return null; const [x, z] = this.way, s = (h.x - this.p.x) * -z + (h.z - this.p.z) * x >= 0 ? 1 : -1; for (const k of [s, -s]) { const q = this.G.nav.free(h.x - z * k * 1.6, h.z + x * k * 1.6, 1); if (q && hyp(q.x - h.x, q.z - h.z) > .6) return q; } return null; }
};
const split = (Part) => class extends Part {
  begin() { this.live = new Set(); }
  tick() {
    const { G } = this; for (const f of G.foes) if (f.kind === 'v_punt_reedman' && !f.again && !f.sum) this.live.add(f);
    for (const f of this.live) { if (!f.dead) { if (!G.foes.includes(f)) this.live.delete(f); continue; } this.live.delete(f); if (f.hp > 0 || G.foes.length > 18 || Math.random() > .4) continue; this.say(0, '#e6dcae', 1.1); this.said++; const { x, z, yaw } = f; G.after(.85, () => { if (G.over || !G.live) return; for (const s of [-1, 1]) { const p = G.nav.free(x + Math.cos(yaw) * s * .6, z - Math.sin(yaw) * s * .6, 1.5); if (!p) continue; const u = G.spawn(f.kind, p.x, p.z, f.lvl, { asleep: false, pack: f.pack, thin: true, scale: .66 }); u.again = true; u.hp = u.hpMax *= .28; u.speed *= 1.35; u.dmg *= .55; u.yaw = yaw + s; } this.play('hit', x, z, .7, 1.4); }); }
  }
};
export const Furrows = rule({ furrow: { kind: 'furrow', of: 'leaves', c: [.62, .54, .29], d: [.20, .165, .08], every: 25, first: .7, says: ['The reed is opening. Strike into it'] }, thin: { kind: 'split', of: 'leaves', c: [.62, .54, .29], says: ['Cut through, he is two'] } }, { own: { furrow, split }, begin: fog,
  more(R) { const h = R.G.hero; for (const o of R.fog || []) o.position.set(Math.round(h.x / 2) * 2, 0, Math.round(h.z / 2) * 2); },
  end(R) { for (const o of R.fog || []) { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); } R.fog = null; },
  says: ['It spits up what it ate', 'It has plaited itself into one'] });
