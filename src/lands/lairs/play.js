// What every lair does, so that a lair's own file only says what is its own (docs/LAIRS.md has the words):
//   the way in      one walks, sees who lives here, and behind one it shuts
//   the word        whoever lives here stands up and says one line, four seconds at the most
//   the song        what he does comes in an order, and every deed is said before it is done, always with the same words: the voice is the clock
//   the two turns   at 70 and at 35 parts in a hundred everything stops, one breath, and the PLACE changes
//   the end         a picture of its own, then what he leaves, and a way back to where one was sent from
//
//   export class Mine extends Lair {
//     static SONG = [[['leap', 1.2], ['roll', 1.4]], [...], [...]];          // for each of the three stages: a deed and how long he is an ordinary enemy after it (seconds)
//     static SAYS = { leap: 'Look! I can jump!', turn1: '...', turn2: '...' };       // at most nine words, over his head; `up`: the one line at the beginning
//     *leap(f, h) { this.round(x, z, 3, .9); yield .9; this.hit(x, z, 3, 1.4, { knock: 9 }); }          // yield n: that many seconds; yield (dt) => done: every frame until it says so; yield* this.walk(...)
//     *turn1(f, h) { ... }  *turn2(f, h) { ... }                                        // what happens to the place. He cannot be hurt in it and nothing of his hurts
//     *ending(u) { ... }                                                                   // left out: he bursts like any guardian
//   }
// What a deed is made with: round, lane, ring, wedge (told on the floor, and auto-play knows of it), hit, hitLane, hitRing, act (a deed in words, lands/quick.js), clip, walk, jump, prop, lamp, light, close and open (the floor goes and comes),
// press (something a finger can touch), haven (where it is safe). Everything it has put there is taken away again when the stage or the lair ends.
import { T, M } from '../../render/fx.js';
import { STRIKES } from '../../game/strikes.js';
import { SPLAT } from '../../render/gore.js';
import { night } from '../../data/scale.js';
import { PLACES, HOME, fallen } from '../../data/places.js';
import { all } from '../../quest/ledger.js';
import { makeItem } from '../../data/items.js';
export const TAU = Math.PI * 2, hyp = Math.hypot, rnd = (a, b) => a + Math.random() * (b - a), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k], ease = (t) => t * t * (3 - 2 * t), pick = (l) => l[(Math.random() * l.length) | 0], turnOf = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const DARK = [.010, .009, .010], SP = {};

/** Something that goes on for a while, told in one go: a generator, and what it waits for. */
class Tale {
  constructor(g) { this.g = g; this.w = 0; }
  /** One frame of it. True as long as it goes on. */
  tick(dt) { if (this.done) return false; if (typeof this.w === 'function') { if (!this.w(dt)) return true; this.w = 0; } else if ((this.w -= dt) > 0) return true; for (let n = 0; n < 50; n++) { const r = this.g.next(); if (r.done) { this.done = true; return false; } const v = r.value; if (typeof v === 'function') { if (v(dt)) continue; this.w = v; return true; } if (v > 0) { this.w += v; if (this.w > 0) return true; } } return true; }
}

export class Lair {
  static NEEDS = null; static BLOW = .6; static AT = [.70, .35]; static DEEP = 5; static UP = 3.2; static EYE = [1.12, 1.12, 1.12]; static SEAT = [0, 3]; static EDGE = [2.6, .5, .2]; static SONG = [[], [], []]; static SAYS = {};
  constructor(G) {
    Object.assign(this, { G, A: G.A, L: G.A.lair, C: this.constructor, f: null, k: 0, mode: 'way', t: 0, t0: 0, deed: null, tales: [], rest: 1, n: 0, eye: 1, mine: new Set(), told: [], gone: [], presses: [], haven: null, log: {}, said: {}, falls: 0, spoken: [], sky: null, wants: [1, 1], legs: { t: 0 } });
    G.lair = this; G.wild = this; const s = G.hero.save, P = G.place; this.night(s, P); this.back = this.wayBack(s, P); G.vigil.doors = () => { G.chosen = { id: this.back }; }; const tap = G.vigil.tap; G.vigil.tap = (x, y) => this.tap(x, y) || tap.call(G.vigil, x, y); G.bossDies = (u) => this.fell(u);
    const no = G.laws.refuses; G.laws.refuses = (u) => { if (u === this.f && this.k < this.C.AT.length) { u.hp = Math.max(1, u.hpMax * this.C.AT[this.k] - 1); return true; } return no.call(G.laws, u); };                    // nobody skips a stage, however hard he hits
    if (this.C.NEEDS) G.wardrobe.fetch(this.C.NEEDS).catch((e) => console.warn('a lair waits for a model:', e.message));
    this.begin?.();
  }
  /** As strong as its land; if the hero is further, as strong as he is. Never a second Night of it: what it has to say it says every time. */
  night(s, P) { const G = this.G; if (G.trial) return; G.night = night(Math.max(P.level, s.lvl || 1), 1); G.lvl = G.night.lvl; }
  /** Where somebody sent him from; without anybody, the land it lies in. */
  wayBack(s, P) { try { const w = all(s).find((w) => w.e.do === 'lair' && w.e.lair === P.id && PLACES[w.at]); if (w) return w.at; } catch { /* the books are not here yet */ } return PLACES[P.land] ? P.land : HOME; }

  // ------------------------------------------------------------------------------------------- the course of it
  update(dt) {
    const { G } = this, h = G.hero; this.t += dt; if (this.lit) this.shine(dt); this.idle?.(dt); this.sleep(dt); for (const T2 of this.tales.slice()) if (!T2.tick(dt)) this.tales.splice(this.tales.indexOf(T2), 1); this.pressing(dt); if (this.standing) this.stand(dt);
    if (this.mode === 'way') { if (h.dead || !G.live) return; if (this.L.inside(h.x, h.z) > this.C.DEEP && !this.onRoad(h) && G.wardrobe.has(G.place.guardian)) this.enter(); return; }
    if (this.mode === 'end') { const b = this.body; if (b) { Object.assign(b.st, { x: this.f.x, y: this.f.y || 0, z: this.f.z, yaw: this.f.yaw }); b.update(dt); } return; }
    const f = this.f; if (!f || f.dead) return; f.phase = 9; f.lookAt = h;
    if (this.mode === 'up') { if ((this.wait -= dt) > 0) return; this.mode = 'fight'; this.t0 = G.t; f.born = 0; f.busy = 0; this.rest = this.C.FIRST ?? .9; this.fight?.(); return; }
    if (h.dead) { if (!this.down) { this.down = true; this.falls++; this.stop(); } f.busy = .3; f.vx *= .8; f.vz *= .8; return; } if (this.down) { this.down = false; this.rest = 1.6; this.rose?.(); }
    if (this.mode === 'turn') { f.safe = .4; f.busy = .3; if (this.deed?.tick(dt)) return; this.deed = null; this.mode = 'fight'; this.rest = this.C.FIRST ?? .9; f.busy = 0; const s = h.save; if (s.flasks !== undefined && s.flasks < 3) { s.flasks++; G.hud?.dirty?.(); } return; }          // whoever has come this far gets a swallow
    const at = this.C.AT[this.k]; if (at !== undefined && f.hp < f.hpMax * at) { this.turn(); return; } if (f.stun > 0 || f.ice > 0) return;
    if (this.deed) { f.busy = Math.max(f.busy, .22); f.aim = false; if (this.deed.tick(dt)) return; this.deed = null; f.busy = 0; this.rest = this.after; return; }
    if ((this.rest -= dt) > 0 || f.busy > .15) return; if (G.hud?.lord?.now && (this.polite = (this.polite || 0) + dt) < 6) return; this.polite = 0; this.next();
  }
  onRoad(h) { const m = this.L.mouth; return Math.abs((h.x - m.x) * m.in[1] - (h.z - m.z) * m.in[0]) < m.wide / 2 && (h.x - m.x) * m.in[0] + (h.z - m.z) * m.in[1] < 1.5; }
  next() { const S = this.C.SONG[Math.min(this.k, this.C.SONG.length - 1)]; if (!S.length) { this.rest = 2; return; } let e = S[this.n++ % S.length]; if (!Array.isArray(e)) e = [e, 1.2]; this.play(e[0], e[1]); }
  /** A deed: said, counted, begun. */
  play(name, rest = 1.2) { const f = this.f; if (!this[name]) { console.error(`the lair knows no deed '${name}'`); this.rest = 1; return; } this.log[name] = (this.log[name] || 0) + 1; this.after = rest; f.act = null; f.push = null; f.vx = f.vz = 0; if (this.C.SAYS[name]) this.say(this.C.SAYS[name]); this.deed = new Tale(this[name](f, this.G.hero)); }
  /** One goes in, it shuts, and he is there. */
  enter() {
    const { G, C } = this; this.mode = 'up'; this.shut(true); G.bossUp(); const f = this.f = G.boss; if (!f) { this.mode = 'way'; return; } if (this.sleeper) { G.wardrobe.give(this.sleeper); this.sleeper = null; } const p = this.L.place(...C.SEAT); f.x = p.x; f.z = p.z; f.yaw = f.want = C.YAW ?? Math.PI / 4; f.phase = 9; this.wait = Math.max(C.UP, f.born || 0); f.born = this.wait; if (C.SAYS.up) G.after(C.SAID ?? 1.1, () => this.say(C.SAYS.up)); this.up?.(f);
  }
  /** The way in goes, and comes back when it is over. */
  shut(on) {
    const { G, L } = this, m = L.mouth, N = G.nav; if (!on) { for (const i of this.barred || []) N.g[i] = 1; this.barred = null; this.unbar?.(); return; } this.barred = []; const [a, b] = m.in; for (let s = -m.wide; s <= m.wide; s += .25) for (let d = -.8; d <= .4; d += .25) { const i = N.i(m.x + b * s + a * d, m.z + a * s + b * d); if (i >= 0 && N.g[i]) { N.g[i] = 0; this.barred.push(i); } } this.bar?.(m); G.sound('slam', m.x, m.z, .9, .8); G.stage.quake(.4, m.x, m.z);
  }
  /** Seven tenths, and a third: the place is another. */
  turn() {
    const { G, f } = this; this.stop(); f.hp = Math.min(f.hp, f.hpMax * this.C.AT[this.k]); this.k++; this.n = 0; this.mode = 'turn'; f.safe = 1; f.dots.length = 0; f.act = null; f.busy = .3; f.body.rig.layers.length = 0; G.dangers.length = 0; for (const p of this.presses.slice()) if (!p.keeps) this.unpress(p); G.slowmo(.35, .7); G.voice(f, 'roar'); if (this.C.SAYS['turn' + this.k]) this.say(this.C.SAYS['turn' + this.k]); this.log['turn' + this.k] = 1; const g = this['turn' + this.k]; this.deed = new Tale(g ? g.call(this, f, G.hero) : (function* () { yield 1.4; })());
  }
  /** Everything he was in the middle of. */
  stop() { this.deed = null; this.told.length = 0; this.tales.length = 0; for (const o of [...this.mine]) if (!o.stays) this.drop(o); this.haven = null; const f = this.f; if (f) { f.y = 0; f.spin = 0; f.body.root.visible = true; } this.halt?.(); }
  /** He has fallen. */
  fell(u) {
    const { G } = this, own = Object.getPrototypeOf(G).bossDies; this.stop(); this.mode = 'end'; this.took = G.t - this.t0; this.f = u; for (const p of this.presses.slice()) this.unpress(p); this.first = !fallen(G.hero.save)[G.place.id];
    if (!this.ending) { own.call(G, u); this.leave9(u); return; }
    // the same accounts as for any guardian, and then his own end
    const D = fallen(G.hero.save), b = this.body = u.body; D[G.place.id] = (D[G.place.id] || 0) + 1; G.vigil.emit('boss', { u, sec: G.t - (G.bossAt || 0) }); G.boss = null; G.over = true; G.quests?.fell(); G.slowmo(.3, 1); G.audio?.music('after'); G.hud?.boss(null); G.fx.m.clear(); G.dangers.length = 0; for (const f of G.foes.slice()) G.after(rnd(.2, 1), () => G.kill(f, { el: 'blood', big: true, m: {} }, rnd(-1, 1), rnd(-1, 1), 2)); b.rig.layers.length = 0; b.st.look = null; b.st.still = true; b.st.vx = b.st.vz = 0; this.f.vx = this.f.vz = 0; this.tales.push(new Tale(this.ending(u))); this.leave9(u);
  }
  /** What ends a story, too: the step of whoever sent him here, and the way in opens. */
  leave9() { const { G } = this, P = G.place; G.after(.4, () => { this.shut(false); this.light(1, 1, 2); try { for (const w of all(G.hero.save)) if (w.e.do === 'lair' && w.e.lair === P.id) G.quests?.done({ w, id: w.q.id }); } catch (e) { console.warn('the quest', e.message); } }); }
  /** At the end of an ending: blood, what he leaves, the line of the place, the way out. */
  leave(x = this.f.x, z = this.f.z, wait = 1.4) { const { G, f } = this; G.loot.from(Object.assign(Object.create(f), { x, z })); this.gift(x, z); const s = G.hero.save; s.best = Math.max(s.best || 0, G.depth + 1 || 1); G.banner(G.place.still || 'It is quiet', '#ffd98a', 1.6); const p = this.C.OUT ? this.L.place(...this.C.OUT) : { x, z }; G.after(wait, () => G.openPortal(p.x, p.z)); G.onClear?.(); }
  /** The one named thing (GIFT: { slot, name, tale }): surely the first time, one time in three later. */
  gift(x = this.f.x, z = this.f.z) { const g = this.C.GIFT, { G } = this; if (!g || this.gave || (!this.first && Math.random() > .34)) return; this.gave = true; G.after(.9, () => { const it = makeItem(G.rnd, { cls: G.hero.save.cls, lvl: this.f.lvl, slot: g.slot, min: this.first ? 5 : 4 }); it.name = g.name; it.tale = g.tale; G.loot.drop(x, z, it); }); }

  // ------------------------------------------------------------------------------------------- who lives here, before one has woken him (static SLEEPS: a clip)
  sleep(dt) { const { G, C } = this, W = G.wardrobe, n = G.place.guardian; if (!C.SLEEPS || this.mode !== 'way' || !W.has(n)) return; let b = this.sleeper; if (!b) { b = this.sleeper = W.take(n, undefined, { lod: 0 }); b.rig.layers.length = 0; b.u.uGone.value = 0; const c = b.rig.clips[C.SLEEPS]; if (c) b.rig.play(C.SLEEPS, { fade: .001, hold: true, speed: C.SLEEPS === 'rise' ? .0001 : 1 }); const p = this.L.place(...C.SEAT), F = this.row(n); Object.assign(b.st, { x: p.x, y: 0, z: p.z, yaw: C.YAW ?? Math.PI / 4, scale: F.tall || 1, vx: 0, vz: 0, look: null, still: true }); } b.update(dt); }
  row(n) { return this.G.boss?.kind === n ? this.G.boss.F : this.C.ROW || {}; }

  // ------------------------------------------------------------------------------------------- words, told, done
  /** Over his head. Kept short: whoever reads it is about to step aside. */
  say(text, p = this.f) { if (!text || !p) return; this.spoken.push([+(this.G.t - this.t0).toFixed(1), text]); this.G.hud?.above?.(p, text); if (p === this.f && this.mode !== 'end') this.G.voice(p, 'attack'); }
  /** For auto-play alone: nothing is drawn. o: r and left, and line {l, w} with yaw, or hole. */
  know(o) { const y = o.yaw || 0; this.hear({ x: o.x, z: o.z, yaw: y, ...(o.line ? { l: o.line.l, w: o.line.w } : { r: o.r, hole: o.hole }) }, o.left); this.G.dangers.push({ s: Math.sin(y), c: Math.cos(y), line: null, cone: null, ...o, r: o.r + .2 }); }
  /** What has been told is remembered in its true shape until it has landed: whoever plays by himself is led out of it however large it is (the game's own dodging looks no further than four metres). */
  hear(o, life) { this.told.push({ ...o, till: this.G.t + life + .08 }); }
  hotAt(x, z, pad = .5) { let b = null; for (const o of this.told) { const dx = x - o.x, dz = z - o.z; let on; if (o.l) { const s = Math.sin(o.yaw), c = Math.cos(o.yaw); on = Math.abs(dx * c - dz * s) < o.w + pad && Math.abs(dx * s + dz * c) < o.l + pad; } else { const d = hyp(dx, dz); on = d < o.r + pad && !(o.hole && d < o.hole - pad); if (on && o.wide && d > pad * 2) on = Math.abs(turnOf(Math.atan2(dx, dz) - o.yaw)) < o.wide + pad / d; } if (on && (!b || o.till < b.till)) b = o; } return b; }
  /** The nearest floor on which nothing has been told. He goes when it is time to, and not before: until then he strikes. */
  out(h) {
    const T0 = this.told, now = this.G.t; for (let i = T0.length; i--;) if (T0[i].till < now) T0.splice(i, 1); const o = T0.length ? this.hotAt(h.x, h.z) : null; if (!o) return (this.gate9 = null); const g = this.gate9; if (g && g.o === o && !this.hotAt(g.x, g.z, .3)) return g.go || (g.go = o.till - now < g.d / (h.speed || 5) + .5) ? g : null; let b = null;
    for (let d = .8; d < 13 && !b; d += .7) for (let i = 0, a0 = Math.random() * TAU; i < 20; i++) { const a = a0 + i / 20 * TAU, x = h.x + Math.sin(a) * d, z = h.z + Math.cos(a) * d; if (this.G.nav.ok(x, z) && !this.hotAt(x, z, .6)) { b = { o, x, z, d, go: o.till - now < d / (h.speed || 5) + .5 }; break; } } this.gate9 = b; return b?.go ? b : null;
  }
  under(x, z, w, l, yaw, life, type) { this.G.fx.m.add({ type, x, z, yaw, w, l, y: .055, c: DARK, a: type === M.line ? 1.5 : .9, p: type === M.line ? 1 : undefined, life: life + .06, fin: .12, fout: .12, add: 0 }); }
  /** A round that closes in `life` seconds. hole: within that it is safe. */
  round(x, z, r, life, o = {}) { const { G, C } = this, c = o.c || C.EDGE; this.hear({ x, z, r, hole: o.hole }, life); this.under(x, z, r * 1.16, r * 1.16, 0, life, M.pit); G.warn({ type: M.warn, x, z, r, y: .07, c, a: .75, life, fout: .05, ...o }); if (o.hole) { G.fx.m.add({ type: M.blob, x, z, r: o.hole * 1.1, y: .075, c: [.10, .24, .26], a: .9, add: .8, life, fin: .1, fout: .1 }); G.fx.m.add({ type: M.select, x, z, r: o.hole * 1.14, y: .08, c: [.6, 1.5, 1.6], a: .8, life, fout: .1 }); } return life; }
  /** A lane from one point to another, w to both sides. */
  lane(x0, z0, x1, z1, w, life, o = {}) { const { G, C } = this, c = o.c || C.EDGE, l = hyp(x1 - x0, z1 - z0) / 2, yaw = Math.atan2(x1 - x0, z1 - z0), x = (x0 + x1) / 2, z = (z0 + z1) / 2; this.hear({ x, z, yaw, l, w }, life); this.under(x, z, w * 1.12, l, yaw, life, M.line); G.warn({ type: M.line, x, z, yaw, w, l, y: .07, c, a: .85, p: 0, life, fout: .05 }); G.fx.m.add({ type: M.line, x, z, yaw, w: w * .16, l, y: .08, c, a: .6, life, fout: .05 }); return life; }
  wedge(x, z, yaw, r, life, o = {}) { const { G, C } = this, s = Math.sin(yaw), c = Math.cos(yaw); this.hear({ x, z, yaw, r, wide: .66 }, life); this.under(x + s * r * .55, z + c * r * .55, r * .66, r * .62, yaw, life, M.pit); G.warn({ type: M.cone, x, z, yaw, r, y: .07, c: o.c || C.EDGE, a: .75, life, fout: .05 }); return life; }
  H(k = 1, o = {}) { const d = this.f.dmg * this.C.BLOW * k; return { c: this.f, el: 'phys', d: [d * .85, d * 1.15], crit: 5, critD: 50, m: {}, ...o }; }
  /** Everybody in a round. k: times his blow. */
  hit(x, z, r, k = 1, o = {}) { let n = 0; this.G.circle(this.f, x, z, r, (u) => { if (o.once) { if (o.once.has(u)) return; o.once.add(u); } if (o.hole && hyp(u.x - x, u.z - z) < o.hole) return; n++; this.G.hurt(u, this.H(k, o), u.x - x, u.z - z); if (o.stun) this.G.afflict(u, 'stun', 100, o.stun); if (o.slow) this.G.afflict(u, 'slow', o.slow, 1.5); }); return n; }
  hitLane(x0, z0, x1, z1, w, k = 1, o = {}) { let n = 0; this.G.line(this.f, x0, z0, x1, z1, w, (u) => { if (o.once) { if (o.once.has(u)) return; o.once.add(u); } n++; const dx = x1 - x0, dz = z1 - z0; this.G.hurt(u, this.H(k, o), o.out ? u.x - (x0 + x1) / 2 : dx, o.out ? u.z - (z0 + z1) / 2 : dz); if (o.stun) this.G.afflict(u, 'stun', 100, o.stun); }); return n; }
  /** Everybody in the wedge that wedge() has told: .62 to both sides, r far. */
  hitWedge(x, z, yaw, r, k = 1, o = {}) { let n = 0; this.G.circle(this.f, x, z, r, (u) => { if (Math.abs(turnOf(Math.atan2(u.x - x, u.z - z) - yaw)) > .62) return; if (o.once) { if (o.once.has(u)) return; o.once.add(u); } n++; this.G.hurt(u, this.H(k, o), Math.sin(yaw), Math.cos(yaw)); if (o.stun) this.G.afflict(u, 'stun', 100, o.stun); }); return n; }
  /** A deed in words out of the lair's own `deeds` (acts): told and done, with this clip. Gives how long until it lands. */
  act(name, clip, { speed = 1, k = 1, at = this.G.hero } = {}) { const { G, f } = this, D = STRIKES[name], R = f.body.rig, c = clip && R.clips[clip]; if (!D) { console.error(`no deed '${name}'`); return 0; } if (c) R.play(clip, { fade: .12, speed }); const e = c?.ev?.find((q) => /hit|cast|boom|scream|jump/.test(q[1])), lead = Math.max(.6, (e ? e[0] : .7) / speed), S = {}; if (at === G.hero) f.face(at.x, at.z); D.warn(f, S, lead, at); G.after(lead, () => { if (!f.dead && this.mode === 'fight') D.go(f, S, (q = 1, w = {}) => this.H(q * k, w), at); }); return lead; }

  // ------------------------------------------------------------------------------------------- moving him
  clip(name, o = {}) { const R = this.f.body.rig; if (!R.clips[name]) return 0; R.play(name, { fade: .14, ...o }); return R.clips[name].dur / (o.speed || 1); }
  /** He goes there at v metres a second. each(dt): every frame on the way. */
  *walk(x, z, v = 3, { near = .3, most = 6, each, face = true } = {}) { const f = this.f, G = this.G; let t = 0; yield (dt) => { const dx = x - f.x, dz = z - f.z, d = hyp(dx, dz); t += dt; if (d < near || t > most) { f.vx = f.vz = 0; return true; } const s = Math.min(1, d / .8 + .3), a = dx / d, b = dz / d, x0 = f.x, z0 = f.z; G.nav.move(f, a * v * s * dt, b * v * s * dt); if (hyp(f.x - x0, f.z - z0) < v * s * dt * .2) { f.vx = f.vz = 0; return t > .2; } f.vx = a * v * s / .8; f.vz = b * v * s / .8; if (face) f.turn(Math.atan2(dx, dz), dt * 9); each?.(dt); return false; }; }
  /** Through the air: down again after `sec`, `high` metres up at the top. */
  *jump(x, z, sec = .7, high = 3, each) { const f = this.f, x0 = f.x, z0 = f.z; let t = 0; f.face(x, z); yield (dt) => { t += dt; const u = Math.min(1, t / sec); f.x = x0 + (x - x0) * u; f.z = z0 + (z - z0) * u; f.y = 4 * high * u * (1 - u); f.vx = f.vz = 0; each?.(dt, u); if (u < 1) return false; f.y = 0; return true; }; }
  *turnTo(x, z, sec = .4) { const f = this.f; let t = 0; yield (dt) => { t += dt; f.turn(Math.atan2(x - f.x, z - f.z), dt * 5 / sec); return t >= sec; }; }
  /** Beside what he is doing. */
  also(g) { this.tales.push(new Tale(g)); }
  /** A free place this far from the edge. */
  inside(x, z, d = 1.5) { const L = this.L; for (let k = 0; k < 40 && L.inside(x, z) < d; k++) { x += (L.x - x) * .08; z += (L.z - z) * .08; } return this.G.nav.free(x, z, 4) || { x: L.x, z: L.z }; }

  // ------------------------------------------------------------------------------------------- things
  /** A model that stands there until it is dropped: { m, x, y, z, yaw, s ... }, and after changing them set(). stays: over a change of stage. */
  prop(name, x, z, o = {}) { const { G } = this; const p = { name, m: G.prop(name), x, z, y: 0, yaw: 0, s: 1, rx: 0, rz: 0, kind: 'prop', ...o, set: () => { const m = p.m; if (!m) return p; m.position.set(p.x, p.y, p.z); m.rotation.set(p.rx, p.yaw, p.rz, 'YXZ'); m.scale.setScalar(p.s); return p; } }; if (!p.m) G.wardrobe.fetch([name]).then(() => { if (this.mine.has(p) && !p.m) { p.m = G.prop(name); p.set(); } }).catch((e) => console.warn('no', name, e.message)); this.mine.add(p); return p.set(); }
  lamp(o) { const l = this.G.stage.lights.add({ y: 1.2, c: [1, .6, .3], p: 14, r: 6, flick: .2, halo: .3, ...o }); this.mine.add(l); l.kind = 'lamp'; return l; }
  mark(o) { const m = this.G.fx.m.add({ y: .065, life: 0, ...o }); this.mine.add(m); m.kind = 'mark'; return m; }
  drop(o) { if (!o || !this.mine.delete(o)) return; if (o.kind === 'prop') { if (o.m) { o.m.scale.setScalar(1); this.G.unprop(o.name, o.m); o.m = null; } } else if (o.kind === 'lamp') this.G.stage.lights.remove(o); else if (o.kind === 'mark') this.G.fx.m.remove(o); else o.end?.(); }
  /** The floor is gone where fn(x, z) says so; whoever stood there is put beside it. Gives back what open() wants. */
  close(fn) { const { G, L } = this, N = G.nav, out = [], R = Math.max(L.across, L.deep) * .75 + 2; for (let z = L.z - R; z < L.z + R; z += .5) for (let x = L.x - R; x < L.x + R; x += .5) { const i = N.i(x, z); if (i < 0 || !N.g[i]) continue; const X = (i % N.w + .5) * .5, Z = (Math.floor(i / N.w) + .5) * .5; if (fn(X, Z)) { N.g[i] = 0; out.push(i); } } this.gone.push(out); for (const u of [G.hero, this.f, ...G.allies]) if (u && !u.dead && !N.ok(u.x, u.z)) { const p = N.free(u.x, u.z, 16); if (p) { u.x = p.x; u.z = p.z; } } G.fieldT = 0; return out; }
  open(L) { const k = this.gone.indexOf(L); if (k < 0) return; this.gone.splice(k, 1); for (const i of L) this.G.nav.g[i] = 1; this.G.fieldT = 0; }
  /** How bright it is: times the moon, times the sky, in so many seconds. */
  light(moon, sky, sec = 1.5) { const st = this.G.stage; this.sky ||= [st.moon.intensity, st.hemi.intensity]; this.lit = { a: this.wants.slice(), b: [moon, sky], t: 0, sec }; }
  shine(dt) { const l = this.lit, st = this.G.stage; l.t += dt; const u = ease(Math.min(1, l.t / l.sec)); for (let i = 0; i < 2; i++) this.wants[i] = l.a[i] + (l.b[i] - l.a[i]) * u; st.moon.intensity = this.sky[0] * this.wants[0]; st.hemi.intensity = this.sky[1] * this.wants[1]; if (u >= 1) this.lit = null; }
  /** Dust, sand, snow thrown up from a place. */
  dust(x, z, r = 1, n = 14, c = [.30, .24, .16], v = 1) { this.G.fx.p.burst(x, .15, z, { n, flat: true, r: [0, r * .7], v: [.6 * v, 2.6 * v], vy: [.3, 1.6 * v], s: [.25, .55], s1: 1.2, c, a: .55, life: [.6, 1.3], t: [1, 2, 3], add: 0, d: 2 }); }
  splat(x, z, r = 1.5) { this.G.stage.gore.splat(x, z, r, r, rnd(0, TAU), SPLAT.pool + (Math.random() * 3 | 0), .9); }

  // ------------------------------------------------------------------------------------------- what a finger can touch, and where it is safe
  /** { x, z, r, name (a model), on(h), want(h) => true (auto-play goes there now), rest (seconds, 0: once), c, y } Whoever stands there has touched it; a finger on it sends the hero. */
  press(o) { const p = { r: 1.5, rest: 0, cool: 0, c: [1.7, 1.25, .5], y: 1, ...o }; p.ring = this.G.fx.m.add({ type: M.select, x: p.x, z: p.z, r: p.r * 1.05, y: .075, c: p.c, a: .8, life: 0, fin: .3 }); p.glow = this.G.stage.lights.add({ x: p.x, z: p.z, y: p.y, c: mul(p.c, .5), p: 12, r: 4.5, flick: .15, halo: .5 }); this.presses.push(p); return p; }
  unpress(p) { const k = this.presses.indexOf(p); if (k < 0) return; this.presses.splice(k, 1); this.G.fx.m.remove(p.ring); this.G.stage.lights.remove(p.glow); p.end?.(); }
  pressing(dt) { const { G } = this, h = G.hero; for (const p of this.presses.slice()) { p.cool -= dt; const on = p.cool <= 0 && (this.mode === 'fight' || p.any); p.ring.a = on ? .65 + .3 * Math.sin(this.t * 5) : .12; p.glow.p = on ? 12 + 4 * Math.sin(this.t * 5) : 1.5; p.ring.x = p.glow.x = p.x; p.ring.z = p.glow.z = p.z; if (!on || h.dead || hyp(h.x - p.x, h.z - p.z) > p.r) continue; this.log['touched ' + (p.id || p.name || 'it')] = (this.log['touched ' + (p.id || p.name || 'it')] || 0) + 1; G.sound('ui', p.x, p.z, .5); p.cool = p.rest || 1e9; if (!p.rest) this.unpress(p); p.on(h); } }
  tap(px, py) { const { G } = this, st = G.stage, k = innerWidth / st.w; let b = null, m = 48; for (const p of this.presses) { if (p.cool > 0) continue; for (const y of [.2, p.y, p.y * 2]) { st.screen(p.x, y, p.z, SP); const d = hyp(SP.x * k - px, SP.y * k - py); if (!SP.off && d < m) { m = d; b = p; } } } if (!b) return false; G.sound('ui', b.x, b.z, .4); G.input.to = { x: b.x, z: b.z, t: 0 }; return true; }
  /** Where the mind that plays should go now, before it fights: a shelter first, then something to touch. It gives up after a second and a half without getting nearer. */
  fetch(h) {
    const { G } = this, L = this.legs; if (this.mode !== 'fight' || G.t < (L.no || 0)) return null; let to = null, hold = false; const s = this.haven; if (s) { const d = hyp(h.x - s.x, h.z - s.z); if (d > (s.r || 1.5) * .7) to = s; else if (s.stay) hold = true; } if (!to && !hold) to = this.out(h); if (!to && !hold) { let b = 1e9; for (const p of this.presses) { if (p.cool > 0 || !p.want?.(h)) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; to = p; } } }
    if (hold) { const q = this.here ||= {}; q.x = h.x; q.z = h.z; return q; } if (!to) { L.to = null; return null; } const d = hyp(to.x - h.x, to.z - h.z); if (L.to !== to) { L.to = to; L.d = d; L.t = G.t; } else if (d < L.d - .25) { L.d = d; L.t = G.t; } else if (G.t - L.t > 1.6) { L.no = G.t + 2.5; L.to = null; return null; } return to;
  }

  // ------------------------------------------------------------------------------------------- where one looks
  /** The picture stands further off the further apart the two are, and leans towards him. EYE: how far for each stage (a phone held upright gets a tenth more). Never beyond 1.7. */
  look(st) {
    const { G, C } = this, h = G.hero, f = this.f, tall = st.C.aspect < 1; let e = C.EYE[Math.min(this.k, C.EYE.length - 1)] * (tall ? 1.10 : 1); if (this.mode === 'way') { this.eye = C.WAY ?? 1.05; const p = this.L.place(...C.SEAT), d = hyp(p.x - h.x, p.z - h.z); if (d < 30) { st.aim.x += (p.x - h.x) * .16; st.aim.z += (p.z - h.z) * .16; } return; }
    if (!f) return; const dx = f.x - h.x, dz = f.z - h.z, d = hyp(dx, dz) || 1, k = this.mode === 'up' ? .5 : this.mode === 'end' ? .45 : C.LEAN ?? .34, most = tall ? 4.2 : 6, l = Math.min(most * e, d * k); e += clamp((d - 7) * .03, 0, .3); this.eye = Math.min(1.7, e); st.aim.x += (h.x + dx / d * l - st.aim.x) * .8; st.aim.z += (h.z + dz / d * l - st.aim.z) * .8; this.gaze?.(st);
  }
  clear() {
    const { G } = this; this.stop(); for (const o of [...this.mine]) this.drop(o); for (const p of this.presses.slice()) this.unpress(p); if (this.sleeper) { G.wardrobe.give(this.sleeper); this.sleeper = null; } if (this.sky) { G.stage.moon.intensity = this.sky[0]; G.stage.hemi.intensity = this.sky[1]; } delete G.vigil.doors; delete G.vigil.tap; delete G.bossDies; if (this.aside) G.stage.aside(null); if (G.wild === this) G.wild = null; if (G.lair === this) G.lair = null; this.bye?.();
  }
}
export { T, M };
