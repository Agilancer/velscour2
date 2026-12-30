// What a watcher can do for a hero in a fight: reap what rises from the dead, call for the last blow, turn a guardian's arm aside on the beat, and hold a stopped heart until it goes again.
// Left alone, the hero does a fair part of all this without help; a hand that joins in does it better.
import { painted } from '../ui/paint.js';
import * as THREE from 'three';
import { UP, UPGLSL } from '../render/lift.js';
import { EL } from '../data/elements.js';
import { makeItem } from '../data/items.js';
import { premul, T, M } from '../render/fx.js';
import { GPU } from '../render/gpu.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[(Math.random() * l.length) | 0];

// ------------------------------------------------------------------------------------------------ souls
/** What rises: a painted wisp pulled toward the hero, all of them at once. */
export class Souls {
  constructor(vig) {
    this.vig = vig; this.G = vig.G; this.all = []; this.chain = 0; this.chainT = 0; this.cap = 40; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 4), 4); this.c = new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 4), 4); for (const q of [this.a, this.c]) q.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', this.a); g.setAttribute('c', this.c); g.instanceCount = 0;
    const U = { ...UP, atlas: { value: this.G.fx.p.atlas } };
    // Cell 56. The foot of the wisp stays near the touch point as its tail rises.
    this.mat = GPU.on ? GPU.shade({ name: 'souls', uniforms: U, attrs: { a: 'vec4', c: 'vec4' }, ...premul,
      vert: `var v = viewMatrix * vec4f(a.x, a.y + UPAT(a.xz), a.z, 1.);
        v = vec4f(v.xy + (position.xy + vec2f(.2, .36)) * a.w, v.z + .5, v.w);
        gl_Position = projectionMatrix * v; v1 = vec4f((vec2f(.5, 7.5) + position.xy * vec2f(.5, -.5)) / 8., 0., 0.); v2 = c;`,
      frag: 'let m = T(atlas, v1.xy).r; gl_FragColor = vec4f(v2.rgb * (1.6 * m), .52 * m);' })
      : new THREE.ShaderMaterial({ uniforms: U, ...premul,
        vertexShader: UPGLSL + `attribute vec4 a, c; varying vec2 uvSoul; varying vec3 tint;
          void main(){ vec4 v = viewMatrix * vec4(a.x, a.y + upAt(a.xz), a.z, 1.);
            v.xy += (position.xy + vec2(.2, .36)) * a.w; v.z += .5;
            gl_Position = projectionMatrix * v; uvSoul = (vec2(.5, 7.5) + position.xy * vec2(.5, -.5)) / 8.; tint = c.rgb; }`,
        fragmentShader: `uniform sampler2D atlas; varying vec2 uvSoul; varying vec3 tint;
          void main(){ float m = texture2D(atlas, uvSoul).r; gl_FragColor = vec4(tint * (1.6 * m), .52 * m); }` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 21; this.mesh.visible = false; this.G.stage.S.add(this.mesh);
  }
  clear() { this.all.length = 0; this.mesh.visible = false; this.chain = 0; }
  /** Something died. */
  kill(u, H) { if (!u.F || u.F.boss || this.all.length >= this.cap - 2) return; const big = u.champion, R = Math.random(); if (!big && R > .34) return; const el = big ? 'fire' : R < .05 ? 'arcane' : 'cold'; for (let i = 0; i < (big ? 3 : 1); i++) this.all.push({ x: u.x + rnd(-.3, .3), y: .7, z: u.z + rnd(-.3, .3), t: -.2 - i * .18, s: big ? .46 : R < .05 ? .44 : .34, seed: Math.random(), el, worth: big ? 2 : R < .05 ? 3 : 1, vx: rnd(-.4, .4), vz: rnd(-.4, .4), life: rnd(4.6, 6) }); }
  update(dt, real) {
    const G = this.G, h = G.hero, A = this.a.array, C = this.c.array; if ((this.chainT -= real) < 0 && this.chain) { if (this.chain >= 5) this.vig.emit('chain', this.chain); this.chain = 0; } let n = 0;
    for (let i = this.all.length - 1; i >= 0; i--) { const o = this.all[i]; o.t += dt; if (o.t < 0) continue; const late = o.took || o.t > o.life; if (late) { const dx = h.x - o.x, dy = 1.2 - o.y, dz = h.z - o.z, d = Math.hypot(dx, dy, dz) || 1, v = (o.v = Math.min(18, (o.v || 1.5) + dt * (o.took ? 40 : 9))) * dt; if (d < Math.max(.35, v)) { this.all.splice(i, 1); this.give(o); continue; } o.x += dx / d * v; o.y += dy / d * v; o.z += dz / d * v; } else { o.x += (o.vx + Math.sin(G.t * 1.3 + o.seed * 20) * .35) * dt; o.z += (o.vz + Math.cos(G.t * 1.1 + o.seed * 30) * .35) * dt; o.y += (1.15 + Math.sin(G.t * 2 + o.seed * 9) * .3 - o.y) * Math.min(1, dt * 1.4); }
      const e = EL[o.el].c, q = Math.min(1, o.t * 3), j = n * 4, s = o.s * (o.took ? .8 : 1) * q; A[j] = o.x; A[j + 1] = o.y; A[j + 2] = o.z; A[j + 3] = s; const k = o.took ? 1.5 : .62; C[j] = (e[0] * .55 + .5) * k; C[j + 1] = (e[1] * .55 + .5) * k; C[j + 2] = (e[2] * .55 + .5) * k; C[j + 3] = o.seed; n++; }
    this.g.instanceCount = n; this.mesh.visible = n > 0; if (n) { this.a.needsUpdate = this.c.needsUpdate = true; }
  }
  /** Under a finger, or under the path of one. */
  touch(px, py, r = 40) { const G = this.G, P = {}; let got = 0; for (const o of this.all) { if (o.took || o.t < 0) continue; G.stage.screen(o.x, o.y, o.z, P); if (P.off || Math.hypot(P.x - px, P.y - py) > r) continue; o.took = true; o.v = 6; got++; this.chain++; this.chainT = 1.6; G.sound('chime', o.x, o.z, .28, .8 + Math.min(14, this.chain) * .06); G.fx.p.burst(o.x, o.y, o.z, { n: 7, v: [.6, 2], s: [.03, .08], c: EL[o.el].c, life: .5, t: T.mote }); if (this.chain === 5 || this.chain % 10 === 0) G.float(o.x, o.y + .5, o.z, `${this.chain} reaped`, '#cfe6ff', 17); this.vig.emit('soul', o); } return got; }
  give(o) { const G = this.G, h = G.hero; if (h.dead) return; const k = o.took ? 1.3 + Math.min(1, this.chain * .04) : 1; h.smite = Math.min(100, h.smite + .8 * o.worth * k * h.o.ult); if (o.took) G.mend(h, h.hpMax * .012 * o.worth, true); this.vig.madness.feed('soul', o.worth * k); G.fx.p.burst(h.x, 1.2, h.z, { n: 5, v: [.3, 1], s: [.04, .09], c: EL[o.el].c, life: .4, t: T.mote }); }
}

// ------------------------------------------------------------------------------------------------ the last blow
/** A champion on its last legs goes down on them. Whoever calls it gets a clean head and a better thing out of it. */
export class Brink {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.u = null; this.t = 0; }
  clear() { this.u = null; }
  low(u) { if (this.u || u.brink || u.dead || !u.body.rig) return; u.brink = true; this.u = u; this.t = this.T = 2.3; this.at = null; u.stun = Math.max(u.stun, 2.4); u.safe = 2.3; const G = this.G; G.wince(u, u.x - G.hero.x, u.z - G.hero.z, .4); G.sound('heart', u.x, u.z, .7); G.fx.m.add({ type: M.select, x: u.x, z: u.z, r: u.r + .6, c: [3, .4, .2], a: .9, life: 2.3 }); this.vig.hint('brink', 'Tap the kneeling one to finish it'); }
  update(dt) { const u = this.u; if (!u) return; if (u.dead) { this.u = null; return; } if (this.busy) return; u.lookAt = null; if ((this.t -= dt) > 0) return; if (Math.random() < .4 && this.G.hero.dist(u) < 7) this.end(false); else { u.safe = 0; this.u = null; } }
  tap(px, py) { const u = this.u, G = this.G; if (!u || this.busy) return false; const P = {}; G.stage.screen(u.x, u.body.height * u.scale * .55, u.z, P); if (P.off || Math.hypot(P.x - px, P.y - py) > 58) return false; this.end(true); return true; }
  end(called) {
    const u = this.u, G = this.G, h = G.hero; if (h.dead) { u.safe = 0; this.u = null; return; } this.busy = true; const x0 = h.x, z0 = h.z, a = Math.atan2(u.x - x0, u.z - z0), d = Math.max(0, h.dist(u) - u.r - .8), p = G.nav.free(x0 + Math.sin(a) * d, z0 + Math.cos(a) * d, 2) || h; h.busy = .9; h.safe = 1.2; h.face(u.x, u.z); const R = h.body.rig, n = R.one?.('swing3') || 'swing3'; G.slowmo(.42, .75); G.sound('whoosh', x0, z0, .8);
    G.during(.16, (dt, t) => { const k = t / .16; h.x = x0 + (p.x - x0) * k; h.z = z0 + (p.z - z0) * k; G.fx.p.one({ x: h.x, y: rnd(.4, 1.6), z: h.z, s: .22, s1: .02, c: EL[h.C.el].c, a: .5, life: .3, t: T.glow, weak: true }); }, () => { R.play(n, { fade: .03, speed: 1.35 }); G.after(.2, () => {
      this.busy = false; this.u = null; if (u.dead) return; u.safe = 0; const dx = u.x - h.x, dz = u.z - h.z, l = Math.hypot(dx, dz) || 1; G.vfx.slash(h.x, h.z, h.yaw, 2.2 + u.r, 'blood', 1, 1.6, .5, 1.3); G.gibs.jet(u.body, 'neck', 1.6, 1.3, 1.6); G.hitstop(.09); G.stage.quake(.5, u.x, u.z); if (called) { u.owes = (u.owes || 0) + 1; h.smite = Math.min(100, h.smite + 8); G.float(u.x, u.body.height * u.scale + .5, u.z, pick(['Amen', 'And stay there', 'Next', 'Kneel longer']), '#ffd98a', 17); this.vig.emit('execute', u); } G.kill(u, { c: h, el: h.C.el === 'phys' ? 'blood' : h.C.el, big: true, m: {} }, dx / l, dz / l, 1.4); }); });
  }
  draw(x, st, w) { const u = this.u; if (!u || this.busy) return; const P = {}; st.screen(u.x, u.body.height * u.scale * .6, u.z, P); if (P.off) return; const k = this.t / this.T, r = 26 + 34 * k, b = 1 + Math.sin(this.G.t * 14) * .06; x.save(); x.translate(P.x, P.y); x.lineWidth = 3; x.strokeStyle = 'rgba(255,70,40,.95)'; x.beginPath(); x.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); x.stroke(); x.scale(b, b); painted(x, 'skull', 0, 0, 38); x.restore(); }
}

// ------------------------------------------------------------------------------------------------ the arm of a god
/** A guardian's great blows can be turned aside: a ring closes on it, and whoever taps as it shuts has the hero catch the blow. Each one caught, and all the harm done, brings it nearer to breaking. */
export class Parry {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.w = null; }
  clear() { this.w = null; }
  windup(u, lead, A) { if (!u.F.boss || lead < .42 || this.w || !(A.slam || A.leap || A.breath || A.lash || A.hit || A.strike) || u.broken > 0) return; const need = A.hit && !A.slam && !A.leap && !A.strike; if (need && Math.random() < .5) return; this.w = { u, t: 0, lead, A, done: 0 }; this.G.sound('guard_warn', u.x, u.z, .8); this.vig.hint('parry', 'Tap the guardian as the ring closes to turn its blow'); }
  update(dt) { const w = this.w; if (w) { w.t += dt; if (w.u.dead || w.u.stun > 0) this.w = null; else if (w.t > w.lead + .14) { this.w = null; } else if (!w.done && w.t > w.lead - .04 && !w.auto) { w.auto = true; if (!this.vig.active && Math.random() < .22 && this.G.hero.dist(w.u) < 6 + w.u.r) this.turn(w, false); } } const b = this.G.boss; if (b && !b.dead) { b.stag = Math.max(0, (b.stag || 0) - dt * .006); if (b.broken > 0) { b.broken -= dt; if (Math.random() < dt * 9) { const p = b.body.at('head', this.G.va); this.G.fx.p.one({ x: p.x + rnd(-.8, .8), y: p.y + .5, z: p.z + rnd(-.8, .8), vy: .3, s: .14, c: [3, 2.2, .7], life: .8, t: T.flare }); } if (b.broken <= 0) { b.amp = 0; this.G.voice(b, 'roar'); } } } }
  tap(px, py) { const w = this.w, G = this.G; if (!w || w.done) return false; const P = {}; G.stage.screen(w.u.x, w.u.body.height * w.u.scale * .5, w.u.z, P); if (P.off || Math.hypot(P.x - px, P.y - py) > 120) return false; const off = w.t - w.lead; w.done = 1; this.vig.act(); if (off > -.17 && off < .13) this.turn(w, true, Math.abs(off) < .06); else { G.float(w.u.x, w.u.body.height * w.u.scale * .7, w.u.z, off < 0 ? 'Too soon' : 'Too late', '#b8a58c', 16); G.sound('whoosh', G.hero.x, G.hero.z, .3); } return true; }
  turn(w, called, clean) { const G = this.G, u = w.u, h = G.hero; w.done = 2; this.w = null; if (h.dead) return; h.safe = Math.max(h.safe, 1); h.face(u.x, u.z); if (h.body.rig.clips.guard) h.body.rig.play('guard', { fade: .03, speed: 1.2 }); const p = u.body.at('chest', G.va), x = (h.x * 2 + p.x) / 3, z = (h.z * 2 + p.z) / 3; u.stun = Math.max(u.stun, called ? 1 : .5); u.busy = 0; u.act = null; G.hitstop(clean ? .14 : .09); G.slowmo(.35, clean ? .5 : .3); G.stage.quake(.6, x, z); G.stage.post.wave(x, 1.3, z, .8, .5, .8); if (clean) G.sound('parry_perfect', x, z, 1); else G.sound('block', x, z, 1, .8); G.sound('bell', x, z, .5, 1.6); G.fx.p.burst(x, 1.3, z, { n: clean ? 60 : 34, v: [3, 11], s: [.03, .08], c: [4, 2.6, 1], life: [.3, .8], t: T.spark, st: .05, g: 9 }); G.vfx.light(x, 1.4, z, 'holy', 50, 8, .3); G.float(x, 2.3, z, clean ? 'Perfect' : called ? 'Turned aside' : 'Parried', clean ? '#fff2c0' : '#ffd98a', clean ? 24 : 18); this.stagger(u, clean ? .24 : called ? .17 : .08); if (called) { h.smite = Math.min(100, h.smite + (clean ? 10 : 6)); this.vig.madness.feed('parry', clean ? 1.6 : 1); this.vig.emit('parry', { u, clean }); } }
  /** Harm done to it, as a share of its life. */
  harm(u, share) { this.stagger(u, share * 1.1); }
  stagger(u, k) { if (u.broken > 0 || u.dead) return; u.stag = (u.stag || 0) + k / (1 + (u.breaks || 0) * .3); if (u.stag < 1) return; const G = this.G; u.stag = 0; u.breaks = (u.breaks || 0) + 1; u.broken = 4.5; u.stun = 4.5; u.busy = 0; const R = u.body.rig, C = R?.clips?.stagger; if (C) R.play('stagger', { fade: .08, speed: 4 * C.dur / 4.5 });     // the stunned move at a quarter of their pace
    u.amp = Math.max(u.amp || 0, 40); this.w = null; G.slowmo(.3, .8); G.stage.quake(1, u.x, u.z); G.hitstop(.12); G.sound('shield_break', u.x, u.z, 1); G.sound('slam', u.x, u.z, 1); G.voice(u, 'wail'); G.vfx.nova(u.x, u.z, 5, 'holy', 1); const p = u.body.at('chest', G.va); G.fx.p.burst(p.x, p.y, p.z, { n: 50, v: [2, 8], s: [.05, .16], c: [.5, .42, .3], life: 1.3, t: T.splinter, add: 0, g: 11, land: 3, spin: 9, lit: 1 }); G.banner(u.F?.gives || 'Broken', '#ffd98a', 1.5); this.vig.emit('break', u); }
  draw(x, st) { const w = this.w; if (!w || w.done) return; const P = {}, u = w.u; st.screen(u.x, u.body.height * u.scale * .52, u.z, P); if (P.off) return; const k = Math.max(0, 1 - w.t / w.lead), r = 34, near = Math.abs(w.t - w.lead) < .17; x.save(); x.translate(P.x, P.y); x.lineWidth = near ? 6 : 3; x.strokeStyle = near ? '#fff2c0' : 'rgba(255,217,138,.75)'; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); x.lineWidth = 4; x.strokeStyle = near ? '#ffffff' : 'rgba(255,90,40,.95)'; x.beginPath(); x.arc(0, 0, r + 74 * k, 0, TAU); x.stroke(); painted(x, 'shield', 0, 0, near ? 36 : 29); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + TAU / 8, q = r + 74 * k; x.beginPath(); x.moveTo(Math.cos(a) * (q + 3), Math.sin(a) * (q + 3)); x.lineTo(Math.cos(a) * (q + 13), Math.sin(a) * (q + 13)); x.stroke(); } x.restore(); }
}

// ------------------------------------------------------------------------------------------------ the last beat
/** The blow that would have killed stops the world instead. Four beats: catch three and the hero stands up again. Nobody there to catch them? Then it is as the heart decides. */
export class Beat {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.on = null; this.wait = 0; }
  clear() { this.on = null; }
  /** true: not yet. */
  save(h) { if (this.on) { h.hp = 1; return true; } if (this.wait > 0) return false; this.wait = 150; this.on = { t: 0, beats: [.75, 1.4, 2.05, 2.7], hit: [0, 0, 0, 0], touched: false }; h.hp = 1; h.safe = 9; h.dots.length = 0; h.busy = 9; h.vx = h.vz = 0; const G = this.G; G.stage.quake(.8, h.x, h.z); G.sound('heart', h.x, h.z, 1); this.vig.hint('beat', 'Tap on each heartbeat', true); return true; }
  update(dt, real) { this.wait -= dt; const o = this.on, G = this.G; if (!o) return; const h = G.hero; o.t += real; G.slo = .1; G.sloK = .035; h.hp = Math.max(1, h.hp); o.beats.forEach((b, i) => { if (!o['s' + i] && o.t > b - .02) { o['s' + i] = true; G.audio?.play('heart', 1); } }); if (o.t > 3.05) this.end(); }
  tap() { const o = this.on; if (!o) return false; o.touched = true; let b = -1, m = .24; o.beats.forEach((q, i) => { const d = Math.abs(o.t - q); if (!o.hit[i] && d < m) { m = d; b = i; } }); if (b >= 0) { o.hit[b] = 1; o.flash = 1; this.G.audio?.play('chime', .5); if (o.hit.filter((v) => v > 0).length >= 3) this.end(); } else { const i = o.hit.findIndex((v) => !v); if (i >= 0) o.hit[i] = -1; this.G.audio?.play('block', .3); } return true; }
  end() { const o = this.on, G = this.G, h = G.hero; this.on = null; G.slo = 0; h.busy = 0; const n = o.hit.filter((v) => v > 0).length, up = o.touched ? n >= 3 : Math.random() < .5; h.safe = 0; if (!up) { this.vig.emit('fell', o); h.hp = 0; G.kill(h, this.last || { el: 'blood', m: {} }, 0, 1, 1); return; } h.hp = h.hpMax * (o.touched ? .6 : .35); h.safe = 2.2; G.stage.punch = 1.3; G.slowmo(.4, .5); G.vfx.pillar(h.x, h.z, 2.2, 'blood', 1.1); G.vfx.nova(h.x, h.z, 6, 'blood', 1.4); G.stage.quake(1, h.x, h.z); G.sound('gib', h.x, h.z, .8); G.banner(o.touched ? 'Not yet' : 'It goes on by itself', '#ff8a7a', 1.4); const [a, b] = h.hit(h.basicK()); G.circle(h, h.x, h.z, 6, (u) => G.hurt(u, { c: h, el: 'blood', d: [a * 3, b * 3], crit: h.crit, critD: h.critD, m: { stun: true }, knock: 10 }, u.x - h.x, u.z - h.z)); this.vig.emit('stood', o); }
  draw(x, st, W, H) { const o = this.on; if (!o) return; const h = this.G.hero, P = {}; st.screen(h.x, 1, h.z, P); const near = Math.min(...o.beats.map((b) => Math.abs(o.t - b))), pulse = Math.max(0, 1 - near * 5), g = x.createRadialGradient(P.x, P.y, 60 + pulse * 26, P.x, P.y, Math.max(W, H) * .62); g.addColorStop(0, 'rgba(30,0,0,0)'); g.addColorStop(.5, 'rgba(24,0,0,.72)'); g.addColorStop(1, 'rgba(6,0,0,.95)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.translate(P.x, P.y); x.lineWidth = 3 + pulse * 4; x.strokeStyle = `rgba(255,${60 + 150 * pulse | 0},${50 + 130 * pulse | 0},.95)`; x.beginPath(); x.arc(0, 0, 62, 0, TAU); x.stroke(); const nx = o.beats.find((b) => b > o.t - .1); if (nx !== undefined) { const k = Math.max(0, nx - o.t); x.lineWidth = 3; x.strokeStyle = 'rgba(255,230,190,.9)'; x.beginPath(); x.arc(0, 0, 62 + k * 210, 0, TAU); x.stroke(); }
    o.beats.forEach((b, i) => {
      const v = o.hit[i];
      x.save(); x.translate((i - 1.5) * 35, 104);
      this.G.hud.app.hands.disc(x, 16);
      x.globalAlpha = v ? 1 : .8;
      painted(x, v > 0 ? 'heart' : v < 0 ? 'skull' : 'quest', 0, 0, v > 0 ? 29 : 24);
      x.restore();
    });
    x.restore();
  }
}

// ------------------------------------------------------------------------------------------------ the one that got away with it
/** Whatever kills the hero remembers it, takes something out of the bag, and turns up again further on, larger. */
export class Nemesis {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.f = null; }
  clear() { this.f = null; }
  begin() { this.done = false; }
  get n() { return this.vig.s.foe; }
  slain(c) { const G = this.G, V = this.vig, s = V.s; if (!c?.F || c.F.boss || /^(uc|ap)_/.test(c.kind)) return; const h = G.hero; if (c === this.f && s.foe) { s.foe.wins = Math.min(5, s.foe.wins + 1); this.f = null; this.bow(c, s.foe.name); return; } else if (!s.foe) { const bag = h.save.bag, i = bag.reduce((a, it, j) => (!it.kept && it.q > (bag[a]?.q ?? -1) ? j : a), -1), it = i >= 0 ? bag.splice(i, 1)[0] : null; s.foe = { kind: c.kind, name: c.name?.split(' ')[0] || pick(['Orrin', 'Maudlin', 'Hask', 'Brother Wen', 'Sallow', 'Ditch Mary', 'Old Tam', 'Pell']), wins: 1, it }; } else return; G.after(2, () => V.note(s.foe.name, s.foe.it ? `took ${s.foe.it.name} from your bag, and will be back` : 'will remember this, and be back', 'nemesis')); }
  /** Twice is enough for one day: it takes its bow and goes, and will be waiting somewhere further on. Nobody is killed by the same grudge over and over on one spot. */
  bow(f, name) { const G = this.G; G.after(1.5, () => { const i = G.foes.indexOf(f); if (i < 0 || f.dead) return; f.dead = true; G.foes.splice(i, 1); if (f.lamp) G.stage.lights.remove(f.lamp); for (const t of f.trails || []) t.t.open = false; G.voice(f, 'roar'); G.banner(`${name} takes a bow, and goes`, '#ff7a5a', 1); const b = f.body; b.u.uEdge.value.setRGB(1, .1, .04); G.during(1.1, (dt, t) => { b.u.uGone.value = Math.min(1, t / 1); }, () => G.wardrobe.give(b)); }); }
  /** Two thirds of the way through a place, there it stands. Not on a castle's wall and not in the sky: those who fight there have borrowed their bodies, and have a timetable. */
  update() { const G = this.G, n = this.n; if (!n || this.done || G.siege || G.ship || G.boss || G.over || G.leg < G.route.length * .45 || G.hero.dead) return; if (!G.wardrobe.has(n.kind)) { if (!this.asked) { this.asked = true; G.wardrobe.fetch([n.kind]).catch(() => {}).then(() => { this.asked = false; }); } return; } const h = G.hero, a = rnd(0, TAU), p = G.nav.free(h.x + Math.cos(a) * 7, h.z + Math.sin(a) * 7, 4); if (!p || !G.nav.clear(p.x, p.z, h.x, h.z)) return; this.done = true; const f = this.f = G.spawn(n.kind, p.x, p.z, Math.min(G.lvl + 1 + n.wins, Math.max(G.lvl, h.save.lvl + 2)), { champion: true, mark: pick(['burning', 'frozen', 'storm', 'vampiric']) }); f.name = `${n.name}, ${n.wins > 1 ? `who has killed you ${n.wins === 2 ? 'twice' : n.wins + ' times'}` : 'who killed you'}`; f.scale *= 1.12 + .08 * n.wins; f.hp = f.hpMax = f.hpMax * (1.25 + .15 * n.wins); f.asleep = false; f.owes = 1; G.vfx.nova(p.x, p.z, 4, 'blood', 1); G.stage.quake(.7, p.x, p.z); G.voice(f, 'roar'); G.slowmo(.4, .6); G.banner(`${n.name} remembers you`, '#ff7a5a', 1.2); }
  kill(u) { if (u !== this.f) return; const G = this.G, n = this.n; this.f = null; this.vig.s.foe = null; if (!n) return; G.banner(`${n.name} is even with you now`, '#ffd98a', 1); if (n.it) { const it = n.it, lvl = Math.max(it.lvl, G.lvl); G.after(.5, () => { G.loot.drop(u.x, u.z, it); G.loot.drop(u.x, u.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: lvl + n.wins, find: G.loot.find + 60, min: Math.min(4, Math.max(2, it.q)), slot: it.slot })); }); } else G.after(.5, () => G.loot.drop(u.x, u.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: G.lvl + 1, find: G.loot.find + 60, min: 3 }))); this.vig.emit('revenge', n); }
}
