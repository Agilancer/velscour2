// The Grateful, as they walk the world: which lord stands where, how he comes into a place, how one meets him or leaves him alone, and what he leaves behind. The paper: docs/GRATEFUL.md.
//   the map      lords(save) is where everybody is; walk(save) moves them, one place for every place that was finished (never by the clock); lordAt(save, place), coming(save, place)
//   the place    fieldOf(save, place) names the kit with a field in it (great/field.js); new Grateful(G).begin() puts him there. He crosses by himself. Who walks into his field has a fight; who does not has seen him go by
//   the fight    great/lord.js (what can be struck, what is told), great/puppet.js (how he moves), great/fights.js (what each of the six does)
// In save.tales.lords: { n: how far the count has been walked, all: { id: { at: which place of his way (below nought: so many places off), hp: what is left of him, fell, met } } }
import { tales } from './ledger.js';
import { LORDS, ORDER, SO } from '../data/grateful.js';
import { PLACES } from '../data/places.js';
import { xpUnit } from '../data/scale.js';
import { makeItem } from '../data/items.js';
import { U } from '../world/gen.js';
import { fieldKit, xz } from './great/field.js';
import { Puppet, REST } from './great/puppet.js';
import { Lord, M, T, SPLAT, rnd, hyp, clamp } from './great/lord.js';
import { FIGHTS } from './great/fights.js';

// ------------------------------------------------------------------------------------------------ the map
/** Out of sight for so many places between two crossings. */
const AWAY = 3, SOON = 2;
const walked = (id) => { const P = PLACES[id]; return !!P && !P.town && !P.train && !P.siege && !P.ship; };
/** The places he crosses today, in his order. */
export function wayOf(id) { const L = LORDS[id], own = L.way.filter(walked); return own.length > 1 || !L.lent ? own : L.lent.filter(walked); }
/** Nobody hears of a lord who could not be met yet. */
export const heard = (s, id) => (s.lvl || 1) >= LORDS[id].lvl - 2;
export function lords(s) { const t = tales(s), B = (t.lords ||= {}); B.n ??= t.n; B.all ||= {}; for (const id of ORDER) B.all[id] ||= { at: null, hp: 1, fell: 0, met: 0 }; return B; }
const spot = (B, id) => wayOf(id)[B.all[id].at] || null;
/** So many places have been finished since: everybody takes as many steps. Where one stands another does not; he waits. */
export function walk(s) {
  const t = tales(s), B = lords(s); let k = Math.min(20, Math.max(0, t.n - B.n)); B.n = t.n; for (const id of ORDER) if (heard(s, id)) B.all[id].at ??= -LORDS[id].first;
  while (k-- > 0) for (const id of ORDER) { const o = B.all[id], W = wayOf(id); if (o.at === null || !W.length) continue; const next = W[o.at + 1]; if (next && ORDER.some((q) => q !== id && B.all[q].at !== null && spot(B, q) === next)) continue; o.at++; if (o.at >= W.length) { o.at = -AWAY; o.hp = Math.min(1, o.hp + .34); } }
  return B;
}
const ASK = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('lord');
/** Who stands there now. ?lord=<id> puts one wherever one goes, for the tests; ?lord=none nobody. */
export function lordAt(s, place) { if (ASK) return LORDS[ASK] ? ASK : null; const B = walk(s); return ORDER.find((id) => heard(s, id) && spot(B, id) === place) || null; }
/** Who comes there next, and in how many places' time: { id, n } or nothing. */
export function coming(s, place) { const B = walk(s); let b = null; for (const id of ORDER) { if (!heard(s, id)) continue; const o = B.all[id], i = wayOf(id).indexOf(place), n = i - o.at; if (i >= 0 && n > 0 && (!b || n < b.n)) b = { id, n }; } return b; }
/** The name of the kit with a field in it, if somebody is expected there. */
export function fieldOf(s, place) { const id = lordAt(s, place.id); return id && !place.town ? fieldKit(place.kit) : undefined; }
const times = (n) => (n === 1 ? 'one more place' : `${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] || n} more places`);
/** What stands on the card of a place in the world map. */
export function told(s, place) { const id = lordAt(s, place), c = id ? null : coming(s, place), L = LORDS[id || c?.id]; if (!L || (c && c.n > 4)) return null; const o = lords(s).all[id || c.id], W = wayOf(id || c.id), next = id && W[o.at + 1]; return id ? { id, here: true, name: L.name, text: `${L.short} is crossing here. ${o.hp < .98 ? 'You have hurt him before. ' : ''}${next ? `After one more place he is in ${PLACES[next].name.replace(/^The /, 'the ')}.` : 'After one more place he is gone.'}`.replace(/\b(him|he)\b/g, (w) => SHE.has(id) ? { him: 'her', he: 'she' }[w] : PAIR.has(id) ? { him: 'them', he: 'they' }[w] : w).replace(/they is/g, 'they are').replace(/Margraves is/, 'Margraves are') } : { id: c.id, here: false, n: c.n, name: L.name, text: `${L.short} ${PAIR.has(c.id) ? 'are' : 'is'} on the way here: ${times(c.n)}.` }; }
const SHE = new Set(['margravine', 'countess']), PAIR = new Set(['twins']);

// ------------------------------------------------------------------------------------------------ the place
const HUGE = 1;
export class Grateful {
  constructor(G) { this.G = G; this.F = G.A.lordfield || null; const s = G.hero.save; this.id = this.F ? lordAt(s, G.place.id) : null; this.D = LORDS[this.id]; this.on = !!this.D && !!FIGHTS[this.id]; this.stats = {}; this.mode = 'off'; this.bodies = []; this.stuff = []; this.t = 0; this.tries = 0; this.pace = 3; if (this.on) this.note = lords(s).all[this.id]; }
  async begin() {
    if (!this.on) return this; const { G, D, F } = this, S = this.S = FIGHTS[this.id], got = await Promise.all([Puppet.fetch(D.model, undefined, G.stage.Q?.name === 'low' ? 512 : 1024), ...(S.needs || []).map((n) => G.wardrobe.fetch([n]).catch(() => {}))]).catch((e) => { console.warn('the lord', e.message); return null; }); if (!got || this.gone) return this; const [model] = got;
    const two = D.other ? await Puppet.fetch(D.other, undefined, G.stage.Q?.name === 'low' ? 512 : 1024).catch(() => null) : null; if (this.gone) return this; for (let i = 0; i < (D.pair ? 2 : 1); i++) { const P = new Puppet((i && two) || model, { scale: D.tall, floor: D.floor, hands: D.hands ?? 1.6, tint: i ? D.tint2 : D.tint, rest: S.rest }); this.bodies.push(P); G.stage.S.add(P.root); P.on.knee = (s, x, z) => this.kneel(P, x, z); }
    this.P = this.bodies[0]; this.lamp = G.stage.lights.add({ x: F.x, y: 9, z: F.z, c: D.glow, p: 45, r: 26, soft: .8, halo: 0, flick: .06 }); this.glow = G.stage.lights.add({ x: F.x, y: 11, z: F.z, c: [.95, .84, .74], p: G.place.id === 'moonlit_necropolis' ? 330 : 170, r: 42, soft: 1, halo: 0 }); this.low = G.stage.lights.add({ x: F.x, y: 5, z: F.z, c: [.9, .74, .56], p: 0, r: 20, soft: 1, halo: 0 }); S.stand(this); for (const P of this.bodies) P.to({ ...REST, ...S.rest }, .01); this.mode = 'walk'; this.watchers(); this.update(0); return this;
  }
  get lvl() { return Math.max(this.D.lvl, this.G.lvl + 1); }
  /** Whether a hero left to himself dares it. */
  get brave() { const h = this.G.hero; if (this.brave9) return this.tries < 2; return h.save.lvl >= this.lvl - 2 && this.tries < 2; }
  clear() { this.gone = true; this.G.grand = false; if (this.air9) this.air(0); this.hush(false); if (this.L) { if (this.G.boss === this.L) this.G.boss = null; this.keep(); this.L.clear(); this.L = null; } for (const P of this.bodies) P.dispose(); this.bodies = []; for (const l of [this.lamp, this.glow, this.low]) l && this.G.stage.lights.remove(l); for (const [n, m] of this.stuff) this.G.unprop(n, m); this.stuff = []; for (const p of this.crowd || []) p.clear(); this.crowd = []; this.mode = 'off'; }
  /** What the land itself does besides (lands/<id>/only.js) holds its breath while a lord is fought: it would take him for its own guardian, and there are never two deadly things at once. */
  hush(on) { const w = this.wild9 || this.G.wild; if (on && w && !this.wild9) { this.wild9 = w; for (const p of w.list || []) if (p.state === 1 || p.state === 2) { p.stop?.(); p.clear?.(); } w.update = () => {}; w.fetch = () => null; } else if (!on && this.wild9) { delete w.update; delete w.fetch; this.wild9 = null; } }
  /** The eye is half as far off again as anywhere else: the haze begins that much later, and the mist on the floor lies thin, or he would be a grey shape behind milk. */
  air(k) { const F = this.G.stage.post?.mFog?.uniforms.uF?.value; if (!F) return; const a = this.air9 ||= { y: F.y, w: F.w, k: 0 }; if (k === a.k) return; a.k = k; F.y = a.y * (1 - .7 * k); F.w = a.w * (1 + .85 * k); if (!k) this.air9 = null; }
  /** What is left of him goes into the book. */
  keep() { if (!this.L || this.mode === 'fallen') return; this.note.hp = clamp(this.L.hp / this.L.hpMax, .05, 1); this.G.hud?.app?.keep?.(); }
  /** A thing of this fight: a real model, standing there until the area is left. */
  prop(name, x, z, o = {}) { const m = this.G.prop(name); if (!m) return null; m.visible = true; m.position.set(x, o.y || 0, z); m.rotation.set(o.rx || 0, o.yaw ?? rnd(0, 6), o.rz || 0); m.scale.setScalar(o.s || 1); m.receiveShadow = true; this.stuff.push([name, m]); return m; }
  unprop(m) { const i = this.stuff.findIndex((q) => q[1] === m); if (i >= 0) { this.G.unprop(...this.stuff[i]); this.stuff.splice(i, 1); } }

  // ------------------------------------------------------------------------------------------- he goes by
  /** A knee comes down: one feels it before one sees it. */
  kneel(P, x, z) {
    const field = this.G.audio?.field, r = field?.foe({ soundKind: 'great:' + this.id });
    if (r) field.step({ x, z }, r, this.foot ||= { i: 0 });
    const G = this.G, h = G.hero, d = hyp(x - h.x, z - h.z), k = clamp(1.35 - d / 62); if (this.L && !this.L.over) { this.L.onKnee?.(P, x, z); return; } if (k <= 0) return; G.stage.quake(.75 * k, h.x, h.z); if (!r) G.sound('slam', x, z, .35 + .5 * k, .5); if (d < 40) { G.fx.p.burst(x, .2, z, { n: 26, flat: true, r: [1, 3], v: [.5, 2], vy: [.5, 1.6], s: [.6, 1.4], s1: 2.2, c: [.15, .12, .09], a: .5, life: [.8, 1.8], t: [1, 2, 3], add: 0, d: 2, lit: 1 }); }
    G.fx.p.burst(x + rnd(-3, 3), 6, z + rnd(-3, 3), { n: 9, flat: true, r: [1, 5], vx: rnd(-3, 3), v: [2, 5], vy: [2.5, 5], s: [.22, .34], c: [.03, .03, .035], a: 1, life: [2.2, 3.6], t: T.crow, add: 0, rot: 0 });
    // glasses ring, dust falls: whatever stands near the hero feels it
    if (d < 58) G.fx.p.burst(h.x, 5, h.z, { n: 14, flat: true, r: [1, 7], v: .2, vy: [-1.4, -.5], s: [.03, .08], c: [.4, .34, .26], a: .6, life: [1.4, 2.4], t: T.mote, add: 0, lit: 1 }); if (!this.said && d < 52) { this.said = true; this.note.met++; G.after(.9, () => { if (!this.gone && this.mode === 'walk') G.banner(this.note.met > 1 ? `${this.D.short} again` : 'Something kneels its way across the land', '#ffd9a8', .9); }); }
  }
  /** People stand by the road where it opens on the field, and all of them look the same way. */
  async watchers() {
    const G = this.G, Q = G.quests, F = this.F; if (!Q) return; let n = 0; while (!Q.ready && n++ < 60 && !this.gone) await new Promise((r) => setTimeout(r, 250)); if (this.gone || !Q.ready || G.quests !== Q) return; const { Actor } = await import('./actors.js'); if (this.gone) return; const B = F.by, dx = F.x - B.cx, dz = F.z - B.cz, l = hyp(dx, dz) || 1, ux = dx / l, uz = dz / l; this.crowd = [];
    for (const [i, m] of ['folk_dain', 'folk_isolde', 'folk_cael'].entries()) { const p = G.nav.free(B.cx + ux * 5 + uz * (i - 1) * 1.7, B.cz + uz * 5 - ux * (i - 1) * 1.7, 4); if (!p) continue; try { const a = new Actor(Q, 'watcher' + i, { name: '', model: MODELS[i], act: 'stand' }, { ...p, yaw: Math.atan2(F.x - p.x, F.z - p.z) }, {}); a.watch = true; this.crowd.push(a); a.dress().catch(() => {}); } catch (e) { console.warn('watcher', e.message); } void m; }
  }
  // ------------------------------------------------------------------------------------------- every frame
  within(h, m = 0) { const F = this.F; return Math.abs(h.x - F.x) < F.half - m && Math.abs(h.z - F.z) < F.half - m; }
  update(dt) {
    if (this.mode === 'off' || !this.bodies.length) return; const G = this.G, h = G.hero, F = this.F; this.t += dt; { const a = this.air9?.k || 0, to = this.L || (this.mode === 'dead' && this.within(h, -4)) ? 1 : 0; if (a !== to) this.air(Math.min(1, Math.max(0, a + Math.sign(to - a) * dt / 1.5))); } const P = this.P, d = hyp(P.x - h.x, P.z - h.z); for (const p of this.crowd || []) p.update(dt);
    if (this.mode === 'walk') {
      if (d < 75 && (this.pace -= dt) <= 0 && !P.going) { const gone = hyp(P.x - F.from.x, P.z - F.from.z) / F.len, i = G.route.indexOf(F.by), past = i >= 0 && G.leg > i + 2 && !this.within(h, -4); if (gone < .16 || past || gone > 1) { this.stride(rnd(2.8, 3.2)); this.pace = 7.5; } else { this.pace = 3.5; FIGHTS[this.id].idle?.(this); } if (gone > 1.42) { this.passed(); return; } }
      if (!h.dead && this.within(h, 6) && G.live && !G.boss && !(h.save.auto && !this.brave && !(h.manual > 0))) this.meet();
    } else if (this.mode === 'fight') { const L = this.L; L.tick(dt); if (this.mode === 'fight' && h.save.auto && !h.dead && !(h.manual > 0)) { const w = this.once(L, h); if (w && (!G.input.to || this.to9 !== w)) { this.to9 = w; G.input.to = { x: w.x, z: w.z, t: 0 }; } } if (this.mode === 'fight' && !this.within(h, -9) && !h.dead) { if ((this.out = (this.out || 0) + dt) > 3) this.part(); } else this.out = 0; }
    else if (this.L) this.L.tick(dt);
    for (const B of this.bodies) if (!B.gone) B.update(dt); const p = P.at('head', G.va), l = this.lamp; if (l) { const f = Math.sin(P.yaw), c = Math.cos(P.yaw), k = P.scale; l.x = P.x + f * k * .8 + 2; l.z = P.z + c * k * .8 + 2; l.y = Math.max(3.5, p.y * .6); this.glow.x = P.x + 7; this.glow.z = P.z + 9; this.glow.y = 13; this.low.p += ((this.L ? 55 : 0) - this.low.p) * Math.min(1, dt * 2); const H = this.L?.parts.head, face = this.L && !this.L.over && (this.L.t < 7 || (H?.till && !H.shut)) ? 1 : 0; this.face9 = (this.face9 || 0) + (face - (this.face9 || 0)) * Math.min(1, dt * 4); const F9 = this.face9, a = P.yaw; this.low.p += F9 * 60 * Math.min(1, dt * 2); this.low.x = ((h.x + P.x) / 2 + 5) * (1 - F9) + (p.x + Math.sin(a) * 3.4 + 1) * F9; this.low.z = ((h.z + P.z) / 2 + 5) * (1 - F9) + (p.z + Math.cos(a) * 3.4 + 1) * F9; this.low.y = 5 - F9 * 1.6; }      /* his face has a light of its own when he looks at whoever has come, and whenever it lies on the floor */
  }
  stride(len) { for (const P of this.bodies) if (!P.gone && !P.sits) P.step(len, 2.6, (P.side = P.side === 'L' ? 'R' : 'L')); }
  /** He is through, and nobody has stopped him. */
  passed() { this.mode = 'off'; for (const P of this.bodies) { P.gone = true; P.root.visible = false; } for (const l of [this.lamp, this.glow]) this.G.stage.lights.remove(l); this.lamp = null; }
  // ------------------------------------------------------------------------------------------- the meeting
  meet() {
    const G = this.G, L = this.L = new Lord(this, this.D, this.bodies, this.lvl); L.hp = L.hpMax * clamp(this.note.hp, .05, 1); L.phase = this.note.hp < .36 ? 2 : this.note.hp < .71 ? 1 : 0; this.mode = 'fight'; G.grand = true; this.hush(true); this.t0 = this.t; G.boss = L; G.bossAt = G.t; L.closed = true; this.S = FIGHTS[this.id]; this.S.parts(L, this); this.bar(L); G.audio?.music?.('lord'); G.vigil.hushed?.();
    L.run(this.opening(L));
  }
  /** He looks down at whoever has come, and says what all of them say. Three seconds; nobody can be hurt in them. */
  *opening(L) { const G = this.G, a = L.aside(); this.bodies.forEach((P) => P.to({ bend: 52, twist: clamp(a.deg, -70, 70) * .7, nod: 2, rise: -.05, turn: clamp(a.deg, -70, 70) * .3 }, 1.5)); G.stage.quake(.6, L.P.x, L.P.z); yield 1; G.hud?.above?.(L.mouth, SO); G.voice({ soundKind: L.soundKind, F: L.F, x: G.hero.x, z: G.hero.z, scale: 2.6 }, 'wake'); yield 1.5; if (this.S.start) yield* this.S.start(L, this); if (this.D.hint && this.note.fell < 1) G.banner(this.D.hint, '#ffe2b8', 1); L.closed = false; yield* this.fighting(L); }
  *fighting(L) { for (;;) { if (L.wants && L.phase < 2) yield* this.turned(L); yield* this.S.round(L, this); } }
  /** At seven tenths, and at a third: a breath of quiet, and then the place is another one. */
  *turned(L) { const G = this.G; L.wants = false; L.phase++; L.closed = true; for (const k in L.parts) L.parts[k].got = 0; L.P.to({ ...REST, ...this.S.rest }, .9); yield 1.1; L.say(L.phase === 1 ? 'two' : 'three'); G.voice({ soundKind: L.soundKind, F: L.F, x: G.hero.x, z: G.hero.z, scale: 2.8 }, 'phase' + (L.phase + 1)); G.stage.quake(1, G.hero.x, G.hero.z); yield* this.S.change(L, L.phase, this); L.closed = false; }
  /** The hero has gone away: the lord goes on, with what he has had. */
  part() { const G = this.G, L = this.L; G.grand = false; this.hush(false); this.keep(); this.mode = 'walk'; this.tries++; this.pace = 4; G.boss = null; this.bar(null); G.audio?.music?.('land'); L.clear(); this.L = null; for (const P of this.bodies) P.to({ ...REST, ...this.S.rest }, 1.5); }
  /** He has done what he came for, and is gone. */
  *leaves(L) { const G = this.G; G.grand = false; this.hush(false); this.keep(); this.note.hp = Math.min(1, this.note.hp + .1); L.over = 1; L.drop(); yield 1.2; G.boss = null; this.bar(null); G.audio?.music?.('land'); this.tries = 9; this.mode = 'left'; for (const w of L.press.slice()) L.retract(w); }
  // ------------------------------------------------------------------------------------------- the end
  *falling(L) {
    const G = this.G, D = this.D; G.slowmo(.35, .9); G.stage.quake(1.2, L.P.x, L.P.z); G.voice({ soundKind: L.soundKind, F: L.F, x: G.hero.x, z: G.hero.z, scale: 3 }, 'die'); this.mode = 'fallen'; for (const P of this.bodies) { P.tw = {}; P.going = null; P.fix = {}; P.alive = .2; } yield .3; yield* this.S.fall(L, this); this.bar(null); this.G.boss = null; G.grand = false; this.hush(false); G.audio?.music?.('land'); this.pay(L); yield 6; L.clear(); this.L = null; this.mode = 'dead'; void D;
  }
  /** The first time: a thing with a name, and the envelope. After that a good chest, and no more. */
  pay(L) {
    const G = this.G, D = this.D, h = G.hero, s = h.save, first = !this.note.fell, p = L.spot || L.inside(L.P.x + 3, L.P.z + 3), c = G.nav.free(p.x, p.z, 5) || p; this.note.fell++; this.note.hp = 1; this.note.at = -4; h.gain?.(xpUnit(this.lvl) * (first ? 60 : 26)); G.loot.chest(c.x, c.z, this.lvl + (first ? 2 : 0)); if (!first) G.after(.8, () => G.loot.chest(c.x + 1.4, c.z - 1, this.lvl + 1));
    if (first) { const it = makeItem(G.rnd, { cls: s.cls, lvl: Math.min(this.lvl, s.lvl + 2), slot: D.gift.slot, min: 4 }); it.name = D.gift.name; it.tale = D.gift.text; it.kept = true; it.power = 'lord_' + this.id; const on = h.take(it); G.hud?.got?.(it, on); this.letter(c); } G.hud?.app?.keep?.(); G.hud?.dirty?.();
  }
  /** An envelope as large as a door comes down, and what was in it can be read. */
  letter(p) { const G = this.G, D = this.D, t = tales(G.hero.save), text = D.second ? [D.letter, D.second] : [D.letter]; for (const w of text) if (!t.letters.some((l) => l.q === 'lord_' + this.id && l.text === w && text.length < 2)) t.letters.push({ from: D.from, text: w, hand: D.hand || 'neat', q: 'lord_' + this.id }); const m = this.prop('great_envelope', p.x - 2.6, p.z + 1.2, { y: 11, yaw: .6 }); if (m) G.during(1.9, (dt, t) => { const u = Math.min(1, t / 1.9); m.position.y = 11 * (1 - u * u); m.rotation.z = Math.sin(t * 5) * .5 * (1 - u); m.rotation.x = Math.cos(t * 4) * .4 * (1 - u); }, () => { m.position.y = .02; m.rotation.x = m.rotation.z = 0; G.sound('brk_paper', p.x, p.z, .8, .6); }); G.after(3.2, () => { if (this.gone || !G.quests?.say) return; G.quests.say([['it', text[0]]], { dflt: 'it', letter: { text: text.join('\n\n'), hand: D.hand || 'neat', from: D.from } }); }); }

  // ------------------------------------------------------------------------------------------- the hero, left to himself
  /** To the field, when the way has come past it and he dares. undefined: nothing here for him. */
  errand(h) {
    if (this.mode === 'fallen' && !h.dead) { const q = this.L?.spot; if (!q || hyp(q.x - h.x, q.z - h.z) < 3) return null; return h.toward(q); }
    if (this.mode === 'fight' && this.L && !h.dead && h.save.auto) { const L = this.L, P = L.eyeOn || L.P, G = this.G; if (this.S.lead) { const q = this.S.lead(L, h); if (q !== undefined) return q; } const o = this.vo ||= { x: 0, z: 0 }, a = Math.atan2(h.x - P.x, h.z - P.z), b = P.yaw + clamp(Math.atan2(Math.sin(a - P.yaw), Math.cos(a - P.yaw)), -1.3, 1.3), t = L.inside(P.x + Math.sin(b) * 6, P.z + Math.cos(b) * 6), s = this.spot9 ||= { x: 0, z: 0 }; if (hyp(s.x - t.x, s.z - t.z) > 1.5) { const f = G.nav.free(t.x, t.z, 3) || t; s.x = f.x; s.z = f.z; } if (hyp(h.x - s.x, h.z - s.z) < 1) { o.x = o.z = 0; return o; } return h.toward(s); }
    if (this.mode !== 'walk' || !this.brave || h.dead || this.G.over || this.G.boss) return undefined; const G = this.G, F = this.F, i = G.route.indexOf(F.by); if (i >= 0 && G.leg <= i) return undefined;
    // a breath first, seven seconds of it at most: wounds do not close by standing; then he goes his own way, and comes back when he is whole
    if (h.hp < h.hpMax * .7) { if (this.rest9 === undefined) this.rest9 = this.t; if (this.t - this.rest9 < 7) { h.stopped = true; return null; } return undefined; } if (h.hp > h.hpMax * .95) this.rest9 = undefined;
    const g = this.goal ||= G.nav.free(F.x + 3, F.z + 3, 6) || F; this.gf ||= G.nav.field(g.x, g.z); const o = this.vo ||= { x: 0, z: 0 }; G.nav.down(this.gf, h.x, h.z, o); if (!o.x && !o.z) { if ((this.lost = (this.lost || 0) + 1) > 90) this.tries = 9; return undefined; } return o;
  }
  /** Left to himself he presses one thing in each fight, and late: whoever only watches ought to see once that it can be done. Never while something is told where it lies. */
  once(L, h) { const S = this.stats; if (S.once || L.closed || L.phase < 1 || !L.press.length || h.hp < h.hpMax * .4) return null; if (this.at9 !== L.phase) { this.at9 = L.phase; this.on9 = L.t; } if (L.t - this.on9 < 5) return null; const G = this.G, safe = (w) => !G.dangers.some((d) => d.left > 0 && hyp(d.x - w.x, d.z - w.z) < d.r + 1); let w = this.w9; if (!w || w.done) { if (w?.done) { S.once = true; return null; } w = this.w9 = L.press.filter(safe).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0]; this.for9 = L.t; } if (!w || L.t - this.for9 > 9) { if (w) { this.w9 = null; this.on9 = L.t + 4; } return null; } return safe(w) ? w : null; }
  /** Further off, so that there is room for a hand and a knee; and the picture leans towards him. */
  get eye() { if (!this.L || this.mode === 'dead') return 1; const S = this.G.stage; return (S.w < S.h ? 1.64 : 1.7) * (this.S?.eye || 1) * (this.L.wide || 1) * HUGE; }
  /** His name over his life; lying down it is written smaller, for none of the six has a short one. */
  bar(L) { this.G.hud?.boss?.(L); document.querySelector('.bossbar')?.classList.toggle('gl-name', !!L); }
  look(st) { const L = this.L; if (!L || this.mode === 'left') return; const g = L.gaze, u9 = g ? (L.t - g.t) / g.sec : 1, k9 = u9 < 1 ? clamp(Math.min(u9, 1 - u9) / .28) : 0; if (g && u9 >= 1) L.gaze = null; if (k9 && !g.keep) { const q = k9 * k9 * (3 - 2 * k9); st.aim.x += (g.x - st.aim.x) * q; st.aim.z += (g.z - st.aim.z) * q; if (q > .02) return; } if (k9 && g.keep) { st.aim.x += (g.x - st.aim.x) * .5 * k9; st.aim.z += (g.z - st.aim.z) * .5 * k9; } const h = this.G.hero, P = L.eyeOn || L.P, S = this.G.stage, tall = S.w < S.h, dx = P.x - h.x, dz = P.z - h.z, d = hyp(dx, dz) || 1, k = Math.min(tall ? 5.6 : 4.6, d * .4), up = tall ? 2.2 : 1.2; st.aim.x += dx / d * k - up; st.aim.z += dz / d * k - up; const m = 2 * (st.dist || 30) * (st.zoom || 1) * .2401 / .783, e = (h.x - st.aim.x + h.z - st.aim.z) * Math.SQRT1_2, q = (clamp(e, -.03 * m, .042 * m) - e) * Math.SQRT1_2; st.aim.x -= q; st.aim.z -= q; const w = m * .783 * S.w / S.h, a = (h.x - st.aim.x - h.z + st.aim.z) * Math.SQRT1_2, b = (clamp(a, -.3 * w, (tall ? .22 : .3) * w) - a) * Math.SQRT1_2; st.aim.x -= b; st.aim.z += b; }      /* whatever he looks at: the hero stands between y 400 and 470 of 844, where no bar and no thumb is */
  tap(px, py) { const L = this.L, G = this.G; if (!L || !L.press.length) return false; const st = G.stage, k = innerWidth / st.w, q = {}; for (const w of L.press) for (const y of [.4, 1.6]) { st.screen(w.x, y, w.z, q); if (!q.off && hyp(q.x * k - px, q.y * k - py) < 62) { const p = G.nav.free(w.x + .6, w.z + .6, 3) || w; G.input.to = { x: p.x, z: p.z, t: 0 }; G.sound('ui', w.x, w.z, .4); return true; } } return false; }
}
const MODELS = ['folk_dain', 'folk_isolde', 'folk_cael'];
export { M, T, SPLAT, xz, U };
