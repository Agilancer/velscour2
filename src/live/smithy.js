// Homunculus's day in his yard: the iron out of the fire, on to the anvil, under the hammer, into the tub; a blade filed and ground; and the great axe on its rack, which he polishes and wishes good morning.
// What stands where, and how his hands hold it, is data/smithy.js; how he moves is anim/smithrig.js. Here is what he does next, where every tool is at each moment (in his hand, or where it lies), and what glows, flies, steams and rings.
// Whoever comes to trade is waited on: he puts the iron back in the fire or the hammer down, comes to the front of the yard, and talks. Then he goes back to it.
import * as THREE from 'three';
import { moodOf } from '../anim/manners.js';
import { load } from '../game/body.js';
import { instance } from '../core/glb.js';
import { modelMaterial } from '../render/surface.js';
import { T } from '../render/fx.js';
import { AXE as TALK, WORK } from '../data/hollow.js';
import { AXE, CLIPS as C, FIRE, FORGE, HOME, K, RACK, RAG_BELT, REST, STATIONS as AT, TONGS, TUB, WHEEL, machines, place, placed, pumpAt, qmul, qrot } from '../data/smithy.js';
import { BUSY } from '../anim/smithrig.js';

const rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0], many = (a, b) => a + ((Math.random() * (b - a + 1)) | 0), clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), hyp = Math.hypot, V = THREE.Vector3;
const V1 = new V(), RIGHT = ['hammer', 'blade', 'file', 'rag'], GAIT = 1.02;
/** Iron by how hot it is: black, blood, cherry, orange, straw. */
const HEAT = [[0, .020, .019, .021], [.30, .055, .018, .015], [.45, .55, .05, .012], [.65, 2.0, .34, .04], [.85, 3.6, 1.15, .16], [1, 4.6, 2.1, .50]];
const glow = (h, o, i) => { let a = HEAT[0], b = HEAT[1]; for (let k = 1; k < HEAT.length; k++) if (h <= HEAT[k][0] || k === HEAT.length - 1) { a = HEAT[k - 1]; b = HEAT[k]; break; } const u = clamp((h - a[0]) / (b[0] - a[0])); for (let c = 0; c < 3; c++) o[i + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * u; };

/** What his hands do when he talks (assets/smith/clips.bin): he is big, and he means it. */
const HIS = { hail: ['wave', 'both'], tell: ['both', 'weighs', 'agree', 'lays'], ask: ['agree', 'weighs'], no: ['press', 'fold'], sad: ['face', 'look_around'], glad: ['clap', 'roar', 'agree'], hear: ['fold_arms_ual', 'fold', 'look_around'], deal: ['lays', 'agree', 'both', 'fold'], idle: ['wave', 'agree', 'clap', 'both'] };

export class Smithy {
  constructor(town, p) {
    this.town = town; this.G = town.G; this.p = p; p.smith = this; this.k = this.nothing(); this.t = 0; this.face = null; this.spin = this.turn = this.pump = this.steam = this.push = 0; this.fire = .55; this.heat = .8; this.glow = .35; this.dt = 0; this.first = true; this.day = this.life(); this.axeman = { id: 'axe', name: 'The axe', ...(([x, y, z]) => ({ x, y: y - 1.7, z }))(place(AT.axe, [0, RACK.hook + .02, RACK.off])) }; const s = AT.anvil; p.x = s.x; p.z = s.z; p.yaw = s.yaw; this.k.tongs = true;
    // On opening night he is expecting the new arrival. Walk up from
    // the anvil instead of starting a full forging and quenching cycle.
    if (town.list?.some(e => e.blessing) && this.G.hero.save.auto) {
      this.first = false; this.k.tongs = false;
      this.day = this.welcome();
    }
  }
  *welcome() {
    yield* this.to('front', { brisk: true });
    this.sign('wave'); for (let t = 0; t < 2.6 && !this.called(); t += this.dt) yield;          // he has seen who is coming up from the gate
    yield* this.rest(['fold_arms_ual'], 12);
    yield* this.life();
  }
  nothing() { return { tool: null, tongs: false, pump: 0, inFire: false, grind: false, quench: false, polish: false }; }
  async load() {
    const g = await load('h_smith_kit'); if (this.town.gone) return; const S = this.G.stage, m = this.mat = modelMaterial(g, { glow: 1 }), o = this.kit = instance(g, m), L = g.extras.lods?.[S.Q.name === 'high' ? 0 : 1]; if (L) g.geo.setDrawRange(L[0], L[1]); o.mesh.castShadow = o.mesh.receiveShadow = true; o.root.visible = false; S.S.add(o.root); this.bar(); this.put();
    const [x, y, z] = place(AT.fire, FIRE.coals), a = place(AT.axe, [0, RACK.hook - AXE.head, RACK.off - .5]); this.lamp = S.lights.add({ x, y: y + .35, z, c: [1, .40, .10], p: 0, r: 7.5, flick: .3 }); this.cold = S.lights.add({ x: a[0], y: a[1], z: a[2], c: [.24, 1, .55], p: 0, r: 3.8, flick: .08 });
  }
  /** The iron in the tongs: four sides drawn down to a point, its colour by its heat, corner by corner. */
  bar() {
    const ys = [.50, .54, .58, .62, .66, .695, TONGS.tip], ks = [1.02, 1.03, 1.03, 1.0, .92, .74, .34], b = TONGS.bar * K, P = [], N = [], I = []; for (let s = 0; s < 4; s++) { const a = s * Math.PI / 2, c = Math.cos(a), n = Math.sin(a); ys.forEach((y, i) => { for (const e of [-1, 1]) { const u = b * ks[i], x = u, z = e * u; P.push(x * c - z * n, y * K, x * n + z * c); N.push(c, 0, n); } }); const o = s * ys.length * 2; for (let i = 0; i < ys.length - 1; i++) { const q = o + i * 2; I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } } const o = P.length / 3; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x * b * .34, TONGS.tip * K, z * b * .34); N.push(0, 1, 0); } I.push(o, o + 2, o + 1, o, o + 3, o + 2);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', this.hue = new THREE.Float32BufferAttribute(new Float32Array(P.length), 3)); g.setIndex(I); this.iron = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); this.iron.frustumCulled = false; this.kit.byName.tongs.add(this.iron); this.long = P.filter((_, i) => i % 3 === 1).map((y) => clamp((y / K - .47) / .14));
  }
  clear() { this.kit?.root.removeFromParent(); this.mat?.dispose(); this.iron?.geometry.dispose(); this.iron?.material.dispose(); for (const l of [this.lamp, this.cold]) if (l) this.G.stage.lights.remove(l); this.p.smith = null; }

  // ------------------------------------------------------------------------------------------- his day, as a story that is told a step at a time
  get R() { return this.p.body.rig; }
  /** Somebody wants him: they have tapped him, or an errand brings them, and they are nearly here. */
  called() { const p = this.p, T_ = this.town, h = this.G.hero; return !!p.shopping || T_.goTo === p || (T_.stop?.p === p && hyp(h.x - p.x, h.z - p.z) < 14); }
  *clip(name, o = {}) {
    const R = this.R, c = R.clips[name], back = o.back, q = this.called() ? 1.5 : 1, at = o.when === undefined ? -1 : back ? c.dur - o.when : o.when; R.play(name, { fade: o.fade ?? .25, speed: back ? -q : q, hold: true }); let done = at < 0;
    for (let u = 0; u < c.dur - .04; u += this.dt * q) { if (!done && u >= at) { done = true; o.then(); } o.each?.(back ? c.dur - u : u); yield; } if (!done) o.then();
  }
  /** A round played n times over, whole rounds, so that no hammer stops in the air. */
  *round(name, n, o = {}) { const c = this.R.clips[name]; this.R.play(name, { fade: o.fade ?? .25, at: 0 }); for (let u = 0, k = 1; u < c.dur * n - .05; u += this.dt) { o.each?.(u % c.dur); if (u >= c.dur * k) { k++; if (this.called()) break; } yield; } }
  *rest(names, secs) { const n = pick(names); if (n === 'stand') this.R.stop(.35); else this.R.play(n, { fade: .5 }); for (let t = 0; t < secs && !this.called(); t += this.dt) yield; }
  /** To a station: on his feet as far as he can walk, the last half pace as exactly as the work wants it. */
  *to(name, o = {}) {
    const p = this.p, s = AT[name], T_ = this.town, w = this.way ||= { x: 0, z: 0 }, free = s.free ||= this.G.nav.free(s.x, s.z, 3) || s; this.R.stop(.3); let t = 0; while (hyp(free.x - p.x, free.z - p.z) > .55 && hyp(s.x - p.x, s.z - p.z) > .75 && (t += this.dt) < 14) { T_.way(p, free.x, free.z, w); this.go = [w.x, w.z, GAIT * (o.brisk || this.called() ? 1.35 : 1)]; yield; }
    this.go = null; for (t = 0; t < 3; t += this.dt) { const dx = s.x - p.x, dz = s.z - p.z, d = hyp(dx, dz), a = wrap(s.yaw - p.yaw), v = Math.min(d, Math.min(GAIT * .8, .16 + d * 2.4) * this.dt), y = Math.sign(a) * Math.min(Math.abs(a), (.5 + Math.abs(a) * 5) * this.dt); if (d < .002 && Math.abs(a) < .004) break; if (d > 0) { p.x += dx / d * v; p.z += dz / d * v; } p.vx = d > .05 ? dx / d * v / (this.dt || 1) : 0; p.vz = d > .05 ? dz / d * v / (this.dt || 1) : 0; p.yaw += y; this.near = true; yield; } p.x = s.x; p.z = s.z; p.yaw = s.yaw; p.vx = p.vz = 0; this.near = false;
  }
  take(name, what) { return this.clip(name, { when: C.takeAt, then: () => { this.k.tool = what; if (what !== 'rag') this.ring('tool', .22); } }); }
  lay(name) { return this.clip(name, { back: true, when: C.takeAt, then: () => { if (this.k.tool !== 'rag') this.ring('tool', .3); this.k.tool = null; } }); }
  /** A word over the work, now and then, if anybody is near enough to be meant. */
  word(list, odds = .3) { const h = this.G.hero, p = this.p, d = hyp(h.x - p.x, h.z - p.z); if (d < 11 && Math.random() < odds && !p.shopping && !this.town.chat && this.town.words.length < 2) this.town.say(p, pick(list)); }
  *life() {
    const k = this.k, ok = () => !this.called(); if (this.first) { this.first = false; yield* this.blows(); yield* this.quench(); }
    for (let n = 0; ; n++) {
      yield; if (this.called()) { yield* this.trade(); continue; }
      if (n === 0 || (n % 5 === 0 && Math.random() < .8)) { yield* this.axe(n === 0); continue; }
      yield* this.smelt(); if (!ok()) continue; const r = Math.random(); if (r < .5) yield* this.bench(); else if (r < .7) yield* this.axe(false); else { yield* this.to('front'); yield* this.rest(['fold_arms_ual', 'look_around', 'stand'], rnd(4, 8)); if (ok() && Math.random() < .6) { this.sign(pick(HIS.idle)); for (let t = 0; t < 4 && !this.called() && this.R.playing(); t += this.dt) yield; } }
    }
  }
  /** At the anvil with the iron in the tongs: laid on the face, the hammer taken up, and a run of blows. */
  *blows() {
    const k = this.k, ok = () => !this.called(); yield* this.clip(C.set); yield* this.take(C.take, 'hammer'); yield* this.round(C.blow, many(6, 10), { fade: .2 }); if (ok() && Math.random() < .6) { this.word(WORK.hold); yield* this.rest([C.hold], rnd(2, 4)); if (ok()) yield* this.round(C.blow, many(4, 7)); } yield* this.lay(C.take); yield* this.clip(C.set, { back: true });
  }
  *smelt() {
    const k = this.k, ok = () => !this.called(); yield* this.to('fire'); if (!ok()) return; yield* this.clip(C.tongs, { when: C.tongsAt, then: () => { k.tongs = k.inFire = true; this.ring('tool', .2); } }); const heats = many(2, 3);
    for (let h = 0; h < heats && ok(); h++) {
      k.inFire = true; if (!h) this.word(WORK.fire); const R = this.R; yield* this.round(C.pump, many(4, 6), { fade: .3, each: (u) => { k.pump = R.playing(C.pump) ? pumpAt(u) : 0; } }); k.pump = 0; if (!ok()) break; yield* this.clip(C.draw, { fade: .15, when: .4, then: () => { k.inFire = false; } }); yield* this.to('anvil'); if (ok()) yield* this.blows();
      if (h + 1 < heats && ok()) { yield* this.to('fire'); yield* this.clip(C.draw, { back: true, when: .4, then: () => { k.inFire = true; } }); }
    }
    if (!k.inFire && ok()) yield* this.quench(); else yield* this.leave();
  }
  *quench() { const k = this.k; yield* this.to('tub'); yield* this.clip(C.quench, { each: (t) => { const was = k.quench; k.quench = t >= C.quenchAt && t < C.quenchAt + 1.35; if (k.quench && !was) { this.ring('quench', .15 + this.heat * .5); this.word(WORK.tub, .5); } } }); k.quench = false; yield* this.leave(); }
  /** The tongs back across the hearth, the iron in the coals, wherever he has got to with them. */
  *leave() { const k = this.k; if (!k.tongs) return; yield* this.to('fire'); if (!k.inFire) yield* this.clip(C.draw, { back: true, when: .4, then: () => { k.inFire = true; } }); yield* this.clip(C.tongs, { back: true, when: C.tongsAt, then: () => { k.tongs = false; this.ring('tool', .25); } }); k.inFire = false; }
  *bench() {
    const k = this.k, ok = () => !this.called(); yield* this.to('bench'); if (!ok()) return; yield* this.take(C.fileTake, 'file'); yield* this.round(C.file, many(4, 8), { fade: .3 }); yield* this.lay(C.fileTake); if (!ok() || Math.random() < .35) return;
    yield* this.take(C.bladeTake, 'blade'); yield* this.to('wheel'); k.grind = true; this.word(WORK.stone); yield* this.round(C.grind, many(4, 7), { fade: .4 }); k.grind = false; if (ok()) yield* this.rest(['stand'], rnd(1.4, 2.6)); yield* this.to('bench'); yield* this.lay(C.bladeTake);
  }
  *axe(morning) {
    const k = this.k, ok = () => !this.called(); yield* this.to('axe'); if (!ok()) return; this.with(morning ? 'morning' : 'day'); if (morning) yield* this.clip('bow', { fade: .4 }); if (!ok()) return; yield* this.take(C.ragTake, 'rag'); k.polish = true; yield* this.round(C.polish, many(3, 5), { fade: .4 }); k.polish = false; yield* this.lay(C.ragTake); if (ok()) { this.with('after'); yield* this.rest(['fold_arms_ual', 'stand'], rnd(3, 6)); }
  }
  /** A word to the axe, and what it says back: only if somebody is there to hear it, and nobody else is talking. */
  with(kind) { const h = this.G.hero, T_ = this.town, p = this.p; if (hyp(h.x - p.x, h.z - p.z) > 11 || T_.chat || this.town.words.length > 1) return; const [his, its] = pick(TALK[kind]); T_.say(p, his); T_.hush = Math.max(T_.hush, 6); if (its) this.answer = { t: 2.2 + his.length * .045, text: its }; }
  /** Whoever wants him has him: hands empty, at the front, face to face. */
  /** One of his own gestures for a mood, the next of the list. */
  hand(mood) { const L = HIS[mood] || HIS.tell, I = this.turns ||= {}; return L[(I[mood] = (I[mood] ?? -1) + 1) % L.length]; }
  /** One after another without a jerk: half a second, and longer when something is broken off in the middle. */
  sign(name) { this.R.play(name, { fade: this.R.playing() ? .75 : .5 }); }
  *trade() {
    const p = this.p, h = this.G.hero; yield* this.to('front', { brisk: true }); this.ready = true; let said = 0, still = 0, first = true, last, purse, next, since = 0;
    for (let t = 0; this.called() || t < .9; t += this.called() ? 0 : this.dt) { this.face = Math.atan2(h.x - p.x, h.z - p.z);
      const talk = this.G.quests?.talk, line = talk?.L[talk.i];
      if (talk?.partner === p && !talk.departed && line) {
        // his hands go with what he says: what the line prescribes, or what it sounds like; when that is over and the line is not, another after a breath
        const mine = talk.speaker === p; if (last !== line) { this.sign(line.bless ? 'agree' : mine && this.R.clips[line.act] ? line.act : mine ? this.hand(moodOf(line.say, talk.i === 0)) : this.hand('hear')); last = line; first = false; still = 0; said = 1.2; next = mine && line.then; since = 0; }
        else if (next && (since += this.dt) > next[1]) { this.sign(next[0]); next = null; still = 0; }          // in the middle of a line something occurs to him
        else if (!this.R.playing() && (still += this.dt) > (mine ? .5 : 1.8) && talk.t > 1.4) { this.sign(this.hand(mine ? 'tell' : 'hear')); still = 0; }
      } else { const g = h.save.gold; if (purse !== undefined && g !== purse && !first) { this.sign(this.hand('glad')); said = 1.4; } purse = g; if (!this.R.playing() && (said -= this.dt) <= 0) { if (first && (!p.shopping || this.town.stop?.blessing)) said = .2; /* he has waved already, and has more to say than that */ else { this.sign(this.hand(first ? 'hail' : 'deal')); said = first ? .9 : rnd(1.4, 2.6); first = false; } } } yield; } this.face = null; this.ready = false; this.R.stop(.6);
  }
  /** The shop is open and he is not where he should be, or has his hands full: everything is where it lies, and he is at the front. */
  drop() { const p = this.p, s = AT.front; if (this.ready) return; if (this.k.tongs || this.k.tool) this.heat = Math.min(this.heat, .8); this.k = this.nothing(); p.x = s.x; p.z = s.z; p.vx = p.vz = 0; this.go = null; this.near = false; this.R.reset(); this.R.bear(null); this.day = this.again(); this.ready = true; p.now = null; this.put(); }
  *again() { yield* this.trade(); yield* this.life(); }

  // ------------------------------------------------------------------------------------------- one step of it
  step(dt) {
    const G = this.G, h = G.hero, p = this.p, b = p.body, s = b.st, T_ = this.town; p.greet -= dt; p.held -= dt; this.dt = dt; this.t += dt; if (p.shopping && p.shopping !== true && (p.shopping -= dt) <= 0) p.shopping = 0; this.day.next(); const k = this.k;
    // ---- room for whoever is in a hurry, and his own way
    const dx = p.x - h.x, dz = p.z - h.z, d = hyp(dx, dz) || .01; if (d < 1.0) { const f = 1.0 - d; G.nav.move(h, -dx / d * f * dt * 5, -dz / d * f * dt * 5); }
    if (this.go) { const [x, z, v] = this.go, e = 1 - Math.exp(-7 * dt); p.vx += (x * v - p.vx) * e; p.vz += (z * v - p.vz) * e; if (!G.nav.move(p, p.vx * dt, p.vz * dt) && !G.nav.ok(p.x, p.z)) { p.x += p.vx * dt; p.z += p.vz * dt; } if (hyp(p.vx, p.vz) > .2) p.yaw += wrap(Math.atan2(p.vx, p.vz) - p.yaw) * (1 - Math.exp(-7 * dt)); } else if (!this.near) { p.vx = p.vz = 0; if (this.face !== null) p.yaw += wrap(this.face - p.yaw) * (1 - Math.exp(-5 * dt)); }
    const L = this.R.layers.at(-1), top = L && L.out === undefined ? L.name : null; this.R.bear((k.tongs || k.tool) && !BUSY.has(top) && top !== C.hold ? (k.tongs ? 'carry' : 'fist') : null);
    s.look = this.k.polish || top === 'bow' ? null : d < 5.2 && !h.dead ? Math.atan2(h.x - p.x, h.z - p.z) : null; s.x = p.x; s.z = p.z; s.y = 0; s.yaw = p.yaw; s.vx = p.vx; s.vz = p.vz; b.update(dt);
    const R = this.R; for (const e of R.events) this.moment(e, d); R.events.length = 0; if (this.kit) { const on = hyp(h.x - 51.6, h.z - 40.4) < 27; this.kit.root.visible = on; this.warm(dt); if (on) { this.put(); this.show(dt); } }
    const a = this.answer; if (a && (a.t -= dt) <= 0) { this.answer = null; T_.say(this.axeman, a.text, 3.4); } if ((this.lone = (this.lone ?? rnd(20, 50)) - dt) < 0) { this.lone = rnd(50, 110); if (hyp(this.axeman.x - h.x, this.axeman.z - h.z) < 6 && hyp(this.axeman.x - p.x, this.axeman.z - p.z) > 2.5 && !T_.words.length && !p.shopping) T_.say(this.axeman, pick(TALK.alone), 3.2); }
  }
  ring(what, v, st) { const p = this.p; this.G.sound('smith_' + what, st ? st.x : p.x, st ? st.z : p.z, v); }
  /** What happens at the moments his clips are marked with. */
  moment(e) {
    const G = this.G, P = G.fx.p; if (e === 'hit') { const [x, y, z] = place(AT.anvil, FORGE.strike), n = 3 + Math.round(this.heat * 13); this.ring('blow', .34); this.heat = Math.max(.35, this.heat - .022); for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(.6, 2.9); P.one({ x, y: y + .03, z, vx: Math.cos(a) * v, vy: rnd(.5, 2.8), vz: Math.sin(a) * v, s: rnd(.022, .055), s1: .008, c: [4.4, 1.9 * this.heat + .3, .5], a: 1, life: rnd(.22, .6), t: T.ember, g: 9 }); } G.vfx.light(x, y + .2, z, 'fire', 5 + 11 * this.heat, 3.4, .15); }
    else if (e === 'pull') this.ring('bellows', .30); else if (e === 'file') this.ring('rasp', .16); else if (e === 'grind') this.ring('stone', .16);
  }
  /** Fire, iron, stone and runes, a moment on. */
  warm(dt) {
    const k = this.k, ease = (v, to, r) => v + (to - v) * (1 - Math.exp(-r * dt)); this.pump = ease(this.pump, k.pump, 30); this.fire = Math.min(1, ease(this.fire, .42, .10) + (k.pump > .25 ? k.pump * .5 * dt : 0)); const inFire = k.inFire || !k.tongs;
    if (k.quench) { this.steam = Math.max(this.steam, .25 + this.heat); this.heat = ease(this.heat, 0, 4); } else { this.heat = inFire ? ease(this.heat, Math.min(1, this.fire * 1.2), this.fire * 1.2 > this.heat ? .5 : .06) : ease(this.heat, 0, .025); this.steam = Math.max(0, this.steam - dt / 1.8); }
    this.spin = ease(this.spin, k.grind ? 10 : 0, k.grind ? 2.2 : .5); this.turn = (this.turn + this.spin * dt) % 6.28318; this.glow = ease(this.glow, k.polish ? 1 : .34 + .10 * Math.sin(this.t * .7) + .05 * Math.sin(this.t * 2.3), k.polish ? .8 : .3); this.push = ease(this.push, k.polish ? 1 : 0, 2);
  }
  set(name, f) { const b = this.kit.byName[name]; b.position.set(f.t[0], f.t[1], f.t[2]); b.quaternion.set(f.q[0], f.q[1], f.q[2], f.q[3]); }
  /** Every thing to its place: in his hand if he has it, and else where it lies. */
  put() {
    if (!this.kit) return; const k = this.k, R = this.p.body.rig, B = this.kit.byName, held = (n, side) => { R.grip(side, B[n].quaternion, B[n].position); }; this.set('yard', placed(AT.fire, { q: [0, 0, 0, 1], t: [0, 0, 0] }));
    for (const n of RIGHT) if (k.tool === n) held(n, 'R'); else if (n !== 'rag') this.set(n, placed(AT[REST[n][0]], REST[n][1])); if (k.tool !== 'rag') { R.at('hips', V1); const y = this.p.body.st.yaw, q = [0, Math.sin(y / 2), 0, Math.cos(y / 2)], o = qrot(q, RAG_BELT.t); this.set('rag', { q: qmul(q, RAG_BELT.q), t: [V1.x + o[0] * K, V1.y + o[1] * K, V1.z + o[2] * K] }); }
    if (k.tongs) held('tongs', 'L'); else this.set('tongs', placed(AT.fire, REST.tongs[1])); const t = this.t, w = this.push, M = machines(this.pump, this.turn, [.012 * Math.sin(t * .9) + w * .02 * Math.sin(t * 2.6), .03 * Math.sin(t * .37) + w * .05 * Math.sin(t * 1.7)]); for (const n in M) this.set(n, placed(AT[HOME[n]], M[n]));
    const h = this.hue; for (let i = 0; i < this.long.length; i++) glow(this.heat * this.long[i], h.array, i * 3); h.needsUpdate = true; this.mat.emissiveIntensity = .25 + 2.6 * this.glow * this.glow; if (this.lamp) { this.lamp.p = Math.max(0, this.fire - .3) * 46; this.cold.p = 1 + 9 * this.glow * this.glow; }
  }
  /** What is in the air over all this. */
  show(dt) {
    const G = this.G, P = G.fx.p, k = this.k, some = (n) => Math.random() < n * dt;
    if (some(2 + (k.pump > .3 ? 34 * k.pump : 0))) { const [x, y, z] = place(AT.fire, [FIRE.coals[0] + rnd(-.3, .3), FIRE.coals[1] + .04, FIRE.coals[2] + rnd(-.16, .2)]); P.one({ x, y, z, vx: rnd(-.2, .4), vy: rnd(.5, 1.7), vz: rnd(-.25, .25), s: rnd(.018, .04), s1: .006, c: [4.2, 1.5, .3], a: 1, life: rnd(.4, 1.1), t: T.ember, g: -.4, d: .8 }); }
    if (this.steam > .05 && some(46 * this.steam)) { const a = rnd(0, 6.28), r = rnd(0, .24), [x, y, z] = place(AT.tub, [Math.cos(a) * r, TUB.water + .04, TUB.off + Math.sin(a) * r]); P.one({ x, y, z, vx: rnd(-.15, .25), vy: rnd(.7, 1.5), vz: rnd(-.2, .1), s: rnd(.14, .26), s1: rnd(.7, 1.15), c: [.42, .44, .48], a: .30, life: rnd(.8, 1.7), t: [1, 2, 3], add: 0, d: .7 }); }
    if (k.grind && this.spin > 5) for (let i = 0; i < 3; i++) if (some(26)) { const [x, y, z] = place(AT.wheel, [rnd(-.05, .05), WHEEL.axle + WHEEL.r + .008, WHEEL.off + .03]), a = AT.wheel.yaw + rnd(-.20, .20), v = rnd(1.4, 3.4); P.one({ x, y, z, vx: Math.sin(a) * v, vy: rnd(-.2, 1.1), vz: Math.cos(a) * v, s: rnd(.016, .034), s1: .006, c: [4.4, 2.4, .9], a: 1, life: rnd(.16, .42), t: T.ember, g: 9 }); }
    if (this.heat > .55 && k.tongs && !k.inFire && some(5)) { V1.set(0, TONGS.tip * K, 0).applyQuaternion(this.kit.byName.tongs.quaternion).add(this.kit.byName.tongs.position); P.one({ x: V1.x, y: V1.y, z: V1.z, vx: rnd(-.2, .2), vy: rnd(.1, .7), vz: rnd(-.2, .2), s: rnd(.012, .026), s1: .004, c: [4, 1.6, .4], a: 1, life: rnd(.3, .7), t: T.ember, g: 2 }); }
    if (some(1.6 + this.glow * 3)) { const [x, y, z] = place(AT.axe, [rnd(-.42, .42), RACK.hook - AXE.head + rnd(-.3, .3), RACK.off + rnd(-.05, .05)]); P.one({ x, y, z, vx: rnd(-.05, .05), vy: rnd(-.35, -.12), vz: rnd(-.05, .05), s: rnd(.05, .10), s1: rnd(.18, .3), c: [.20, .34, .32], a: .22, life: rnd(1.2, 2.2), t: [1, 2, 3], add: 0, d: .3 }); }
  }
}
