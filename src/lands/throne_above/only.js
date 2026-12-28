// What happens on the roof and nowhere else. One fight in four forms, and then the people. The course of a form (what is said before it is done, the two turns, what a finger can touch, how one looks) is that of every lair
// (lands/lairs/play.js); here is what there is only once: four forms after one another, whoever falls gets up again at the beginning of the form he fell in, the door behind the chair, the light through its keyhole, the sky.
//   lord.js · demon.js · alpha.js · omega.js   the four; each says what its idea is
//   after.js                                    the people come up the chains
//   G.throne                                    { form, said(line id), onEnd(fn), skip() ... }: how others hook in (docs/THRONE.md)
import * as THREE from 'three';
import { Lair, M, rnd, hyp, clamp, ease } from '../lairs/play.js';
import { Heavens, SKIES } from '../../world/heavens.js';
import { all } from '../../quest/ledger.js';
import { HOME, fallen } from '../../data/places.js';
import { at, back, R, WALK, CHAIR, DOOR, HINGE, FACE, TABLE, SEAT2, CHAINS } from './plan.js';
import { FLOOR, lit } from './ground.js';
import { LORD } from './lord.js';
import { DEMON } from './demon.js';
import { ALPHA } from './alpha.js';
import { OMEGA } from './omega.js';
import { MORE } from './finales.js';
import { cast, chainsGo, Holder } from './crew.js';
import { AFTER, NEEDS as GUESTS } from './after.js';
export const FORMS = [LORD, DEMON, ALPHA, OMEGA];
SKIES.throne = { crest: [.22, .15, .24], trough: [.020, .021, .032], under: [.62, .07, .12], hor: [.20, .075, .15], zen: [.010, .013, .024], sun: [0, 0, 0], at: [-.70, .10, -.70], size: 0, stars: .8, bolt: 0 };
const BONE = [1.75, 1.62, 1.30], QUIET = .45, SCENE = .02;          // what is coming is drawn in bone on black: nothing else up here is, and red belongs to his blood alone
const BASE = { LASTS: 78, AT: [.66, .33], DEEP: 12, UP: 3, EYE: [1.3, 1.3, 1.3], SEAT: [0, CHAIR], HIGH: 0, EDGE: BONE, SONG: [[], [], []], SAYS: {}, FIRST: .8 }, step = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

export class Throne extends Lair {
  static DEEP = 12; static WAY = 1.02; static NEEDS = LORD.NEEDS;
  // ------------------------------------------------------------------------------------------- how it begins
  begin() {
    const { G } = this, st = G.stage; G.throne = this; this.form = 0; this.key = { to: .55, w: 0, v: 1, swing: 0, t: 0, a: Math.PI, d: 9.4 }; this.gate = { open: 0, to: 0, jolt: 0 }; this.fire = 0; this.dim = { k: 1, to: 1, v: 2 }; this.crew(); this.use(0);
    const no = G.laws.refuses; G.laws.refuses = (u) => { if (u === this.f && this.k >= this.C.AT.length && this.form < FORMS.length - 1) { if (this.mode !== 'pass') this.over(); u.hp = 1; u.safe = 9; return true; } return no.call(G.laws, u); };
    // How long a form lasts is the story's affair, not the sword's: whoever is far ahead of it cuts into a thousand years of coat, whoever is behind it finds the seams. LASTS: seconds of fighting; each chain that has been taken over takes three in a hundred off it, what one presses moves the clock on (helped), and whoever is really strong takes off a third of it (lasts)
    const hurt = G.hurt; G.hurt = (u, H, ...r) => { if (u === this.f && H?.d && this.mode === 'turn') return hurt.call(G, u, { ...H, d: [H.d[0] * .05, H.d[1] * .05] }, ...r); if (u !== this.f || !H?.d || this.mode !== 'fight') return hurt.call(G, u, H, ...r); this.raw += (H.d[0] + H.d[1]) / 2 / u.hpMax; const a = 1 - u.hp / u.hpMax - this.fought / this.lasts, k = Math.exp(-7 * a - Math.sign(a) * (11 * a) ** 2), top = u.hpMax * .04, m = Math.min(k, top / Math.max(1e-6, H.d[1])); return hurt.call(G, u, { ...H, d: [H.d[0] * m, H.d[1] * m] }, ...r); }; this.unhurt = () => { G.hurt = hurt; }; this.hush9(true);
    const nav = G.A.nav, clear = nav.clear; nav.clear = (x, z, a, b, ...r) => { const f = this.f; return f && (this.C.seated || this.C.high) && hyp(a - f.x, b - f.z) < .7 ? true : clear.call(nav, x, z, a, b, ...r); };          // the chair is in nobody's way: whoever sits in it can be seen and hit
    st.C.far = 400; st.C.updateProjectionMatrix(); this.heaven = new Heavens(st, 'throne', G.A.seed); const F = st.post.mFog.uniforms; this.air = F.uAir.value; F.uAir.value = .12; this.lamps9 = (G.build?.lights || []).map((l) => [l, l.p]);
    const d = at(HINGE, DOOR + .1); this.leaf = this.prop('throne_leaf', d.x, d.z, { yaw: FACE, stays: 1 }); const b = at(0, DOOR + .9); this.behind = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 12.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(7, .7, 1.1), side: THREE.DoubleSide, fog: false })); this.behind.position.set(b.x, 6, b.z); this.behind.rotation.y = FACE; this.behind.visible = false; st.S.add(this.behind);
    const q = at(0, DOOR - 1.6); this.spill = st.lights.add({ x: q.x, z: q.z, y: 6.2, c: [1, .22, .20], p: 14, r: 9, soft: .7, flick: .06, halo: 0 }); { const c = at(-9.5, CHAIR - 9); this.cool9 = st.lights.add({ x: c.x, z: c.z, y: 7.5, c: [.50, .66, 1], p: 120, r: 19, soft: .8, flick: 0, halo: 0 }); } { const c = at(-1.6, CHAIR - 4.4); this.face9 = st.lights.add({ x: c.x, z: c.z, y: 5.2, c: [1, .62, .44], p: 58, r: 11, soft: .5, flick: .10, halo: 0 }); } { const N = G.nav, was = N.clear; N.clear = (x, z, X, Z, ...q) => { const f = this.f; return (this.C.pinned && f && !f.dead && Math.abs(X - f.x) + Math.abs(Z - f.z) < .01) || was.call(N, x, z, X, Z, ...q); }; }      // he stands in the pit behind the chair: whoever is on the roof sees him
    { const H = G.hud; if (H) H.banner = (...a) => { if ((this.mode === 'up' || this.mode === 'pass') && !this.own9) return; Object.getPrototypeOf(H).banner.apply(H, a); }; }          // nobody calls anything out over his first line
    this.laid(); G.wardrobe.fetch(DEMON.NEEDS).catch(() => {});
  }
  /** The table, as he has laid it. */
  laid() { const p = at(TABLE.u, TABLE.v); if (this.table) this.drop(this.table); this.table = this.prop('throne_table', p.x, p.z, { yaw: FACE, stays: 1 }); this.over9 = false; }
  /** From here on it is this form that fights. */
  use(n) { this.form = n; const F = FORMS[n]; this.C = Object.assign(Object.create(Throne), BASE, F); this.fight = null; Object.assign(this, F.play); this.fight = F.fight; for (const k of ['up', 'reset', 'idle9', 'halt']) if (F[k]) this[k] = F[k]; else delete this[k]; this.k = 0; this.n = 0; this.fought = 0; this.raw = 0; }
  /** Something that was pressed moves the clock on by so many seconds: what one does counts, not only how hard one hits. */
  helped(sec) { this.fought = (this.fought || 0) + sec; this.log.helped = +((this.log.helped || 0) + sec).toFixed(1); }
  /** How long this form lasts for this hero: as long as it is written, and down to two thirds of it for whoever could do it alone in no time. */
  get lasts() { const L = (this.C.LASTS || 78) * (1 - .03 * this.held.length), alone = this.fought / Math.max(.02, this.raw); return L * clamp(Math.sqrt(alone / L), .65, 1); }
  /** Omega's door never shuts past this again: every form of him that is over has cost him a finger's breadth of it. */
  get ajar() { return [.02, .06, .12][Math.min(2, this.k)]; }
  wayBack() { return HOME; }
  /** He does not begin while somebody is speaking, nor before what is to be said in front of the chair has been said. */
  enter() { const Q = this.G.quests; if (this.shy) { this.shy = false; this.came = true; Q.ready = true; return; } if (Q?.busy) { if (!this.eyeOn && this.G.hero && this.mode === 'way') this.shot({ v: CHAIR - 2.4, y: 1.6, pitch: .56, zoom: 1, tall: 1.2, sec: 1e9, in: 1.6, out: .1, sits: 1 }); return; } if (this.eyeOn?.sits) { this.eyeOn.sec = this.eyeOn.t + .8; this.eyeOn.out = .8; this.eyeOn.sits = 0; this.C.SAYS = { ...this.C.SAYS, up: 'No? It is a very good chair.' }; } try { if (Q && all(this.G.hero.save).some((w) => w.at === 'throne_above' && w.e.do !== 'lair' && w.e.do !== 'boss' && w.e.do !== 'guardian' && !w.e.after)) return; } catch { /* no book */ } { const N = this.G.nav, S = this.G.solid; if (S) S.fill(0); void N; } { const c = this.G.hud?.root?.querySelector?.('.call'); if (c) c.innerHTML = ''; } super.enter(); }                     // nothing up here stops a shot: what stands round the chair is his, and he can be hit in it
  /** What is said before it is said in front of the chair, not on his bedroom carpet. */
  waits() { const Q = this.G.quests; if (Q?.ready && !this.came && !this.shy && this.mode === 'way') { this.shy = true; Q.ready = false; } }
  /** He sits there before one has seen him. */
  sleep(dt) {
    const { G } = this, W = G.wardrobe, n = LORD.kind; if (this.mode !== 'way' || !W.has(n)) return; let b = this.sleeper; if (!b) { b = this.sleeper = W.take(n, undefined, { lod: 0 }); b.u.uGone.value = 0; this.seat(b.rig); this.goblet(b); } const p = at(...LORD.SEAT); Object.assign(b.st, { x: p.x, y: LORD.HIGH, z: p.z, yaw: FACE, scale: 2.5, vx: 0, vz: 0, look: null, still: false }); b.root.visible = true; b.update(dt); this.cupAt(b, dt);
  }
  /** Sitting lies under everything else he does: no deed ends in standing up. */
  seat(R) { R.layers.length = 0; delete R.stop; const L = R.play('sit', { fade: .001, hold: true }); if (!L) return; L.w = 1; const stop = R.stop; R.stop = function (s) { const all = this.layers; this.layers = all.filter((x) => x !== L); stop.call(this, s); this.layers = all; }; this.sitting = R; }
  unseat(f) { delete f.body.rig.stop; this.sitting = null; this.goblet(null); }
  /** His cup: in the left hand as long as he has it. */
  goblet(b) { if (this.cup) { this.drop(this.cup); this.cup = null; } if (b) this.cup = this.prop('throne_goblet', 0, 0, { s: .62, stays: 1 }); }
  cupAt(b, dt) { const c = this.cup; if (!c) return; const h = b.at('handL', this.G.va), L = b.rig.playing('pour'), k = L ? clamp((L.t - .82) / .2) * (1 - clamp((L.t - 1.7) / .3)) : 0; this.tip = step(this.tip || 0, k, 14, dt); const y = b.st.yaw; c.x = h.x + Math.sin(y) * .16; c.y = h.y - .28 + .1 * this.tip; c.z = h.z + Math.cos(y) * .16; c.yaw = y; c.rx = this.tip * 1.9; c.set(); }
  up(f) { this.stood(f); }
  /** Where he is and how, at the beginning of a form. */
  stood(f) { const p = at(...this.C.SEAT); f.x = p.x; f.z = p.z; f.y = this.C.HIGH; f.yaw = f.want = FACE; if (this.C.R9) f.r = this.C.R9; if (this.C.seated) { this.seat(f.body.rig); if (!this.cup) this.goblet(f.body); } if (this.C.CHAIN) f.F.rooted = 1; }
  // ------------------------------------------------------------------------------------------- they take his chains over
  /** Who is going to come, and at which of the eleven moments (two turns and the end of each form; the very last belongs to all of them). Four always; one more for every ten names on the cloth. */
  crew() { const s = this.G.hero.save; this.people = cast(s); this.go = chainsGo(s); const ORDER = [2, 5, 8, 10, 0, 3, 6, 9, 1, 4, 7], W = this.when = Array(11).fill(0); for (let i = 0; i < this.go; i++) W[ORDER[i % 11]]++; this.held = []; this.hold9 = this.people.map((p, i) => null); this.ready(0); }
  /** The bodies of the next ones, fetched before they are wanted. */
  ready(n) { for (let i = 0; i < Math.min(12, n + 2); i++) if (!this.hold9[i] && this.people[i]) this.hold9[i] = new Holder(this, this.people[i], i); }
  get moment() { return this.form * 3 + (this.mode === 'pass' ? 2 : this.k - 1); }
  /** Somebody comes up a chain and takes hold of it, and he is a chain lighter. It is told in two seconds; he has to look, too. */
  *taken(n = this.when[this.moment] || 0) {
    const { G } = this; if (n > 1 && fallen(G.hero.save).throne_above) { yield* this.allCome(n); return; } for (let i = 0; i < n; i++) { const k = this.held.length; if (k > 11) return; this.ready(k); const H = this.hold9[k], c = H.c; if (!H.b) { let t = 0; yield (dt) => H.b || (t += dt) > 1.5; }
      this.held.push(H); this.quiet = 2.6; const q9 = c.b.v < -4 ? 1.02 : .82; this.shot({ u: c.b.u * q9, v: c.b.v * q9, y: 1, pitch: .60, zoom: .62, tall: 1.25, sec: 2.7, in: .5, out: .6 }); yield .35; H.come(); G.sound('throne_haul', c.B.x, c.B.z, 1, 1 + k * .03); yield .95; G.stage.quake(.25, c.B.x, c.B.z); this.dust(H.x, H.z, .8, 8, [.10, .08, .09], 1); FLOOR.uHum.value.set(H.chain, 1.4, 0, 0); this.ons ||= []; this.ons.push(H.chain); const w = H.shout || H.hour; if (w) { this.spoken.push([+(G.t - this.t0).toFixed(1), `${H.name}: ${w}`]); G.hud?.above?.(H, w); G.audio?.murmur?.(.9 + (k % 4) * .12, 3, 0, 0); } this.log['chains taken over'] = this.held.length; this.lighter(); yield 1.35; }
  }
  /** Whoever has seen it once sees them all come in one look. */
  *allCome(n) { const { G } = this, L = []; for (let i = 0; i < n && this.held.length < 12; i++) { const k = this.held.length; this.ready(k); this.held.push(this.hold9[k]); L.push(this.hold9[k]); } let t = 0; yield (dt) => L.every((H) => H.b) || (t += dt) > 1.5; this.quiet = 3.1; this.shot({ v: 1, y: 1, pitch: .74, zoom: 1.62, tall: 1.1, sec: 3.1, in: .5, out: .6 }); yield .3; for (const [i, H] of L.entries()) { const c = H.c; H.come(); G.sound('throne_haul', c.B.x, c.B.z, .8, 1 + i * .05); FLOOR.uHum.value.set(H.chain, 1.4, 0, 0); (this.ons ||= []).push(H.chain); const w = H.shout || H.hour; if (w && !i) { this.spoken.push([+(G.t - this.t0).toFixed(1), `${H.name}: ${w}`]); G.hud?.above?.(H, w); } yield .25; } this.log['chains taken over'] = this.held.length; this.lighter(); G.stage.quake(.3, L[0].x, L[0].z); yield Math.max(.4, 2.6 - n * .25); }
  /** What that is worth: he hits less hard, takes longer over it, and feels it more. */
  lighter() { const f = this.f, n = this.held.length; if (f) f.F.armor9 = n; this.easy = 1.32 - .046 * n; }
  H(k, o) { return super.H(k * (this.easy ?? 1.32), o); }
  play(name, rest = 1.2) { const S = this.C.SAYS, w = S[name], n = this.log[name] || 0; if (n > 1 && n % 4) S[name] = ''; super.play(name, rest * (1 + .03 * (this.held?.length || 0))); S[name] = w; }      // a joke is told twice; after that only now and then
  // ------------------------------------------------------------------------------------------- how it goes on
  update(dt) {
    const { G } = this, f = this.f; G.grand = this.mode !== 'way' && this.mode !== 'end'; if (f) f.huge = true; this.waits(); if (this.skipTo && this.mode === 'fight' && this.here9(this.skipTo === 'end' ? FORMS.length - 1 : this.skipTo - 1)) this.jump9(this.skipTo); this.around(dt); if (this.mode === 'fight' && !G.hero.dead) this.fought = (this.fought || 0) + dt; this.tame9(dt); if (f?.body && this.sitting === f.body.rig) { const p = at(...this.C.SEAT); f.x = p.x; f.z = p.z; f.push = null; f.y = this.C.HIGH; f.yaw = f.want = FACE; this.cupAt(f.body, dt); } if (f?.body && this.C.pinned && this.mode !== 'end') { const p = at(...this.C.SEAT); f.x = p.x; f.z = p.z; f.push = null; f.y = this.C.HIGH; f.yaw = f.want = FACE; } if (this.mode === 'pass' || this.scene) this.quiet = .3; if (this.quiet > 0) { this.quiet -= dt; const h = G.hero; h.busy = Math.max(h.busy, .12); h.vx *= .8; h.vz *= .8; h.safe = Math.max(h.safe || 0, .3); } if (this.mode === 'pass') { this.own9 = true; this.t += dt; for (const T of this.tales.slice()) if (!T.tick(dt)) this.tales.splice(this.tales.indexOf(T), 1); if (f) { f.busy = .5; f.safe = 9; f.vx = f.vz = 0; } if (!this.deed?.tick(dt)) { this.deed = null; if (this.here9(this.form + 1)) this.next9(); } this.own9 = false; return; } this.own9 = true; try { super.update(dt); } finally { this.own9 = false; }
  }
  stop() { super.stop(); const f = this.f; if (f && !f.dead) f.y = this.C.HIGH; this.walls = null; for (const L of this.gone.slice()) this.open(L); }
  turn() { super.turn(); if (this.C.seated) this.seat(this.f.body.rig); }
  /** A clip of his, over whatever he sits or stands on. */
  act1(clip, speed = 1) { const R = this.f.body.rig; if (R.clips[clip]) R.play(clip, { fade: .12, speed }); else console.warn('the throne: no clip', clip); }
  /** This form has had enough. */
  over() { const { G, f } = this; this.stop(); this.mode = 'pass'; for (const p of this.presses.slice()) this.unpress(p); f.dots.length = 0; f.hexes = {}; f.amp = 0; f.stun = f.ice = f.slow = 0; f.act = null; f.push = null; G.dangers.length = 0; this.times9 ||= []; this.times9.push(Math.round(G.t - this.t0)); G.slowmo(.3, .9); G.voice(f, 'roar'); if (this.C.seated) this.seat(f.body.rig); this.log['form ' + (this.form + 1)] = this.times9.at(-1); this.deed = this.tale(this.pass(f, G.hero)); }
  tale(g) { this.also(g); return this.tales.pop(); }
  /** And the next one is there. */
  next9() {
    const { G } = this, o = this.f, h = G.hero; this.use(this.form + 1); G.wardrobe.fetch([...this.C.NEEDS, ...(FORMS[this.form + 1]?.NEEDS || [])]).catch(() => {}); if (this.form >= FORMS.length - 2) this.gather(); G.foes.splice(G.foes.indexOf(o), 1); if (o.lamp) G.stage.lights.remove(o.lamp); G.wardrobe.give(o.body); const p = at(...this.C.SEAT), f = this.f = G.boss = G.spawn(this.C.kind, p.x, p.z, G.lvl + 2, { asleep: false }); f.phase = 9; G.hud?.boss(f); h.hp = Math.max(h.hp, h.hpMax * .75); const s = h.save; if (s.flasks !== undefined && s.flasks < 3) s.flasks++; G.hud?.dirty?.();
    this.mode = 'up'; this.wait = this.C.UP; f.born = this.wait; this.stood(f); this.up?.(f); if (this.C.SAYS.up) G.after(this.C.SAID ?? 1, () => this.say(this.C.SAYS.up)); G.banner(f.F.title, '#ff9aa6', 1);
  }
  /** Is his next body here? It is asked for in time; on a slow line it stays dark for a moment longer. */
  here9(n) { const W = this.G.wardrobe, k = FORMS[n]?.kind; if (!k || W.has(k)) return true; if (!this.asked9?.has(k)) { (this.asked9 ||= new Set()).add(k); W.fetch(FORMS[n].NEEDS).catch(() => this.asked9.delete(k)); } return false; }
  /** For a look (tools/tests/throne.js): the forms before n are over; n = 'end': all of them. */
  jump9(n) { if (this.mode === 'way' || this.mode === 'up') { this.skipTo = n; return; } const { G } = this, last = FORMS.length; this.skipTo = 0; if (n === 'end') { this.gather(); this.k = this.C.AT.length; if (this.form < last - 1) { this.use(last - 2); this.next9(); } this.mode = 'fight'; this.f.safe = 99; this.gather().then(() => { this.f.safe = 0; this.k = this.C.AT.length; G.kill(this.f, { el: 'blood', m: {} }, 0, 1, 1); }); return; } const f = Math.min(last, n) - 1; if (f < 1) return; for (let i = 0; i < f * 3; i++) for (let j = 0; j < (this.when[i] || 0) && this.held.length < 12; j++) { this.ready(this.held.length); const H = this.hold9[this.held.length]; H.come(true); this.held.push(H); (this.ons ||= []).push(H.chain); } this.lampsTo(0, .3); this.stop(); this.use(f - 1); this.next9(); this.lighter(); }
  /** Whoever has fallen gets up where the form began, and so does he. */
  rose() { const { G, f } = this, h = G.hero, p = G.nav.free(at(0, -6).x, at(0, -6).z) || h; this.raw = 0; h.x = p.x; h.z = p.z; h.yaw = FACE + Math.PI; this.stop(); f.hp = f.hpMax; this.fought = 0; f.dots.length = 0; this.k = 0; this.n = 0; for (const q of this.presses.slice()) this.unpress(q); this.key.to = .55; this.key.swing = 0; this.key.v = 1; this.fire = 0; this.dim.to = 1; this.laid(); this.stood(f); this.reset?.(); this.t0 = G.t; this.rest = 2.6; if (this.C.SAYS.again) this.say(this.C.SAYS.again); this.fight?.(); }
  // ------------------------------------------------------------------------------------------- what is round it all the time
  around(dt) {
    const { G, key: K, gate: D } = this, st = G.stage, h = G.hero; this.heaven.update(dt, (this.run = (this.run || 0) + dt * .5)); FLOOR.uHum.value.y *= Math.exp(-1.4 * dt); for (const H of this.hold9) H?.update(dt); this.guestsStep(dt); for (const i of this.ons || []) FLOOR.uOn.value[i] = step(FLOOR.uOn.value[i], 1, 1.5, dt); if (this.mode === 'fight' && this.held.length && (this.leanT = (this.leanT || 0) - dt) < 0) { this.leanT = .4; G.afflict(this.f, 'amp', 3 * this.held.length + (lit(back(h.x, h.z).u, back(h.x, h.z).v) && K.swing ? 100 : 0), .5); }
    // the light through the keyhole
    K.w = step(K.w, K.to, 1.6, dt); if (K.swing) K.t += dt * K.v; K.a = Math.PI + 1.12 * Math.sin(K.t * .42); K.d = 9.6 + 1.6 * Math.cos(K.t * .27); FLOOR.uKey.value.set(K.d, 1.12, K.a, K.w); if (this.mode === 'fight' && K.swing && (this.keyT = (this.keyT || 0) - dt) < 0) { this.keyT = .2; const p = back(h.x, h.z), on = lit(p.u, p.v) && !h.dead; if (on) { G.afflict(h, 'amp', 100, .3); G.afflict(this.f, 'amp', 100, .3); this.helped(.12); this.log['in the light'] = +((this.log['in the light'] || 0) + .2).toFixed(1); } } { const u = Math.sin(K.a) * (K.d + 1), v = CHAIR + Math.cos(K.a) * (K.d + 1), p = at(u, v); this.pool ||= st.lights.add({ x: p.x, z: p.z, y: 2.2, c: [1, .94, .78], p: 0, r: 8, soft: .9, flick: 0, halo: 0 }); this.pool.x = p.x; this.pool.z = p.z; this.pool.p = 12 * K.w; if (K.w > .3 && Math.random() < dt * 14) G.fx.p.one({ x: p.x + rnd(-2, 2), y: rnd(.2, 3.4), z: p.z + rnd(-2, 2), vx: rnd(-.12, .12), vy: rnd(-.05, .16), vz: rnd(-.12, .12), s: rnd(.012, .030), c: [1.5, 1.4, 1.1], a: .7 * K.w, life: rnd(1.4, 3), t: 0, add: 1 }); }
    // two lamps that nobody sees: a warm one for his face, and a cool one from the left, so that he stands off the red behind him. The last of him is three times as high
    { const big = this.form === 3 && this.mode !== 'end', w = this.face9, c = this.cool9; w.p = step(w.p, big ? 230 : 58, 1.5, dt); w.y = step(w.y, big ? 9.5 : 5.2, 1.5, dt); w.r = step(w.r, big ? 19 : 11, 1.5, dt); c.p = step(c.p, big ? 170 : 120, 1.5, dt); c.r = step(c.r, big ? 27 : 19, 1.5, dt); c.y = step(c.y, big ? 11 : 7.5, 1.5, dt); }
    // the door, and what is behind it
    D.open = step(D.open, D.to, 2.4, dt); D.jolt *= Math.exp(-9 * dt); const L = this.leaf; L.yaw = FACE + D.open * 1.35 + D.jolt * .05 * Math.sin(this.t * 60); L.set(); this.behind.visible = D.open > .004; this.spill.p = (13 + 120 * D.open) * (.4 + .6 * this.dim.k);
    // the lamps
    const Z = this.dim; if (Math.abs(Z.k - Z.to) > .002) { Z.k = Z.v > 90 ? Z.to : Z.k + Math.sign(Z.to - Z.k) * Math.min(Math.abs(Z.to - Z.k), dt * Z.v); for (const [l, p] of this.lamps9) l.p = p * Z.k; }
    if (this.fire && this.f?.body && !this.f.dead) { const b = this.f.body; for (let i = 0; i < 3; i++) { const p = b.at(['chest', 'armR', 'foreR', 'thighL', 'thighR', 'head'][Math.random() * 6 | 0], G.va); G.fx.p.one({ x: p.x + rnd(-.5, .5), y: p.y + rnd(-.2, .5), z: p.z + rnd(-.5, .5), vy: rnd(1.2, 3), vx: rnd(-.3, .3), vz: rnd(-.3, .3), s: rnd(.25, .6), s1: .06, c: Math.random() < .25 ? [2.6, .5, .5] : [2.4, .8, .2], a: .8, life: rnd(.35, .8), t: 21 + (Math.random() * 4 | 0), add: 1 }); } }
  }
  // ------------------------------------------------------------------------------------------- so that one sees him, and what he is about to do
  /** One struck by a hundred blows a second would be a white lump: at most four flashes a second, none brighter than a sixth, and no more than that of ice. */
  tame9(dt) { const b = this.f?.body, q = b?.u; if (!q) return; if (this.tame !== b) { if (this.tame) delete this.tame.flash; this.tame = b; b.flash = (c = [1.6, 1.3, 1.1], a = .7) => { if (this.G.t - (this.flash9 || 0) < .25) return; this.flash9 = this.G.t; q.uFlash.value.set(c[0], c[1], c[2], Math.min(.16, a * .3)); }; } q.uFlash.value.w = Math.min(.16, q.uFlash.value.w); q.uIce.value = Math.min(.16, q.uIce.value); void dt; }
  /** The hero's own circles on the floor burn at less than half as long as this lasts, nothing bends the picture over him, and what he tells lies above all of it. */
  hush9(on) {
    const { fx, post } = this.G.stage; if (!on) { for (const k of ['s', 'm', 'f']) { delete fx[k].update; delete fx[k].add; } delete post.wave; fx.m.mesh.renderOrder = 10; return; } fx.m.mesh.renderOrder = 19.5;
    const S = fx.s, M9 = fx.m, F = fx.f, us = S.update, um = M9.update, am = M9.add, af = F.add, wave = post.wave; S.update = (dt) => { us.call(S, dt); if (!this.G.grand && !this.scene) return; const A = S.q.buf.array, w = S.q.n, QUIET = this.scene ? SCENE : .45; for (let i = 0, n = S.q.g.instanceCount; i < n; i++) { A[i * w + 15] *= QUIET; A[i * w + 19] *= QUIET; } };
    M9.add = (o) => { const k = am.call(M9, o); k.own9 = this.own9; return k; }; M9.update = (dt) => { um.call(M9, dt); if ((!this.G.grand && !this.scene) || M9.broad.visible) return; const A = M9.q.buf.array, w = M9.q.n, QUIET = this.scene ? SCENE : .45; M9.all.forEach((k, i) => { if (!k.own9 && (!k.life || k.life > .5)) A[i * w + 12] *= QUIET; }); };
    F.add = (o) => { const s = o.s, r = Array.isArray(s) ? Math.max(...s) : s || 1; return af.call(F, (this.G.grand || this.scene) && !this.own9 && r > 2 ? { ...o, a: (o.a ?? 1) * QUIET } : o); }; post.wave = (x, y, z, ...r) => { const f = this.f; if (this.G.grand && f && hyp(x - f.x, z - f.z) < 9) return; wave.call(post, x, y, z, ...r); };
  }
  /** Bone, with a black edge on both sides of it. */
  under(x, z, w, l, yaw, life, type) { super.under(x, z, w * 1.06, l * 1.02, yaw, life, type); if (type !== M.line) this.G.fx.m.add({ type: M.ring, x, z, yaw, w: w / 1.08, l: l / 1.08, y: .06, c: [.012, .011, .014], a: 1.6, p: .5, life: life + .05, fin: .1, fout: .1, add: 0 }); }
  lampsTo(k, sec = 1) { this.dim.to = k; this.dim.v = Math.abs(this.dim.k - k) / Math.max(.02, sec); }
  /** Somebody knocks. How near: 0 (far down) to 3 (with the flat of the hand). */
  knock(near = 1, n = 1) { const { G } = this, p = at(0, DOOR); for (let i = 0; i < n; i++) G.after(i * .55, () => { G.sound('throne_knock', p.x, p.z, .6 + near * .16, 1.15 - near * .12); this.gate.jolt = .4 + near * .5; G.stage.quake(.16 + near * .16, p.x, p.z); const Z = this.dim; for (const [l, q] of this.lamps9) l.p = q * Z.k * .45; Z.k *= .999; G.after(.12, () => { for (const [l, q] of this.lamps9) l.p = q * Z.k; }); this.dust(p.x, p.z, 3, 8 + near * 6, [.10, .08, .09], .8); }); this.log.knocks = (this.log.knocks || 0) + n; }
  /** Behind something that stands: letters and plates end there. */
  blocked(x, z) { const w = this.walls; if (!w?.length) return false; const q = back(x, z); return w.some((s) => Math.abs(q.v - s.v0) < .5 && Math.abs(q.u - s.u0) < s.w); }
  /** One letter in the air. */
  sheet(x, y, z) { return this.prop('throne_sheet', x, z, { y, s: 1.25 }); }
  /** What helps, and if there is nothing: nearer. He does not come down. */
  fetch(h) { const p = super.fetch(h); if (p) return p; const f = this.f; if (this.mode !== 'fight' || !f || f.dead) return null; const gap = hyp(f.x - h.x, f.z - h.z) - f.r - h.r; if (gap < (h.near ? 3 : 7.5)) return null; const B = this.C.at?.call(this, h) || at(0, CHAIR - 4.6); return hyp(B.x - h.x, B.z - h.z) > 1 ? B : null; }
  // ------------------------------------------------------------------------------------------- where one looks
  /** The eye goes to a place of its own for some seconds: { u, v, y, pitch, zoom, sec, in, out }. */
  shot(o) { const from = this.eyeOn && this.seen9; this.eyeOn = { from, u: 0, v: CHAIR - 3, y: 1.5, pitch: .62, zoom: 1.2, sec: 4, in: .9, out: .9, t: 0, ...o }; }
  look(st) {
    super.look(st); const S = this.eyeOn, h = this.G.hero, f = this.f, tall = st.C.aspect < 1, dt = Math.min(.05, this.G.t - (this.lookT ?? this.G.t)); this.lookT = this.G.t; this.low = step(this.low ?? .90, this.mode === 'way' ? .82 : this.C.PITCH ?? .74, 1.4, dt); let pitch = this.low;
    if (f && this.mode !== 'way') {          // both of them in the free part of the picture: he above the middle, whoever has come to see him below it
      const d = hyp(f.x - h.x, f.z - h.z) || 1,  k = this.C.MID?.[+!tall] ?? Math.min(.5, 7.5 / d), far = Math.max(0, (this.C.TALL ?? 4) - 2) * .05, e = clamp((tall ? 1.18 : .98) + far + d * (tall ? .030 : .026), 1, 1.7) + (this.C.OUT?.[+!tall] || 0), low = tall ? 1.3 : -.9; this.eyeW = step(this.eyeW ?? this.eye, e, 1.6, dt); this.eye = this.eyeW; st.aim.x = h.x + (f.x - h.x) * k + low * .707; st.aim.z = h.z + (f.z - h.z) * k + low * .707; st.aim.y = this.C.AIM?.[+!tall] ?? (tall ? .5 : 1.5) * Math.min(1, ((this.C.TALL ?? 4) + this.C.HIGH) / 5); } else st.aim.y = 0;
    if (S) { S.t += dt; if (S.from) { const F = S.from, a = 1 - ease(clamp(S.t / S.in)); if (a > 0) { st.aim.x += (F[0] - st.aim.x) * a; st.aim.y += (F[1] - st.aim.y) * a; st.aim.z += (F[2] - st.aim.z) * a; pitch += (F[3] - pitch) * a; this.eye += (F[4] - this.eye) * a; } else S.from = null; } const w = ease(clamp(S.t / S.in)) * (1 - ease(clamp((S.t - S.sec + S.out) / S.out))); const p = at(S.u1 === undefined ? S.u : S.u + (S.u1 - S.u) * ease(clamp(S.t / S.pan)), S.v), z = S.zoom * (tall ? S.tall ?? 1.14 : 1); st.aim.x += (p.x - st.aim.x) * w; st.aim.z += (p.z - st.aim.z) * w; st.aim.y += (S.y - st.aim.y) * w; pitch += (S.pitch - pitch) * w; this.eye += (z - this.eye) * w; this.seen9 = [st.aim.x, st.aim.y, st.aim.z, pitch, this.eye]; if (S.t >= S.sec) this.eyeOn = null; } st.pitch = pitch;
  }
  clear() { const { G } = this, st = G.stage; G.grand = false; if (G.hud) delete G.hud.banner; this.hush9(false); if (this.tame) delete this.tame.flash; delete G.nav.clear; if (this.f?.body?.rig) delete this.f.body.rig.stop; if (this.sleeper) delete this.sleeper.rig.stop; if (this.on9?.lord) delete this.on9.lord.rig.stop; for (const H of this.hold9) H?.clear(); this.unhurt?.(); this.scatter(); super.clear(); this.heaven?.dispose(); this.behind.removeFromParent(); this.behind.geometry.dispose(); this.behind.material.dispose(); st.lights.remove(this.spill); st.lights.remove(this.face9); st.lights.remove(this.cool9); if (this.pool) st.lights.remove(this.pool); st.C.far = 90; st.C.updateProjectionMatrix(); st.pitch = .90; st.post.mFog.uniforms.uAir.value = this.air; if (G.throne === this) G.throne = null; this.gone9 = true; }
}
Object.assign(Throne.prototype, AFTER, MORE);
export { SEAT2, CHAINS, R, WALK, M, GUESTS };
