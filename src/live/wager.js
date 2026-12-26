// The Bookmaker. Turns up before the bad ones with his tray, takes a bet on how it will go, and is gone when the first blow falls. He pays. He would like that known.
import { FOLK } from '../anim/heroes.js';
import { need, setsOf } from '../anim/motion.js';
import { makeItem } from '../data/items.js';
import { goldOf, short } from '../data/scale.js';

const rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[(Math.random() * l.length) | 0], hyp = Math.hypot, ME = 'npc_gamble';
const HELLO = ['Somebody dies in there. Care to be exact?', 'I have the dead at two to one. They have you at the same', 'No offence, but I brought a sack', 'It is not personal. It is arithmetic', 'They have asked me not to talk to you', 'You look well. That shortens the odds'];
const WON = ['He pays, and counts it twice', 'He pays. His eye does something', 'He pays, and writes your name down', 'He pays, and asks how your mother is'], LOST = ['He takes it, and is sorry for your loss', 'He takes it. He was already holding the bag', 'He takes it, and leaves you a button', 'He takes it. The house has a new roof'];
/** What may be bet on: tag and name, what it says, what it pays, when it is offered (F: the fight), and how it is judged: true won, false lost, undefined not yet; `end` when all is over. */
const BETS = {
  quick: { name: (F) => `All dead in ${F.sec} seconds`, card: 'All dead in time', does: (F) => `All of them dead in ${F.sec} seconds`, x: 2, tick: (F) => (F.t > F.sec ? false : undefined), end: () => true },
  clean: { tag: 'Above half', name: () => 'Never below half your life', does: () => 'Never fall below half your life', x: 2, tick: (F, G) => (G.hero.dead || G.hero.hp < G.hero.hpMax * .5 ? false : undefined), end: () => true },
  dry: { tag: 'No flask', name: () => 'You will not need a flask', does: () => 'Drink nothing until they are dead', x: 1.6, on: { flask: () => false }, end: () => true },
  thirst: { tag: 'A flask', name: () => 'You will need a flask', does: () => 'Drink a flask before they are dead', x: 2.6, on: { flask: () => true }, end: () => false },
  grave: { tag: 'You die', name: () => 'You will die in there', does: () => 'Die before they do', x: 6, tick: (F, G) => (G.hero.dead ? true : undefined), end: () => false },
  three: { tag: 'Three at once', name: () => 'Three with one breath', does: () => 'Kill 3 at once', x: 2.4, when: (F) => F.n > 3 && !F.boss, on: { burst: (n) => (n >= 3 ? true : undefined) }, end: () => false },
  last: { tag: 'Marked one last', name: () => 'The marked one falls last', does: () => 'The marked one dies last', x: 3, when: (F) => F.n > 3 && F.lead === 1, on: { kill: (o, F) => (o.u.champion ? !F.left() : undefined) }, end: () => false },
  first: { tag: 'Marked one first', name: () => 'The marked one falls first', does: () => 'The marked one dies first', x: 4, when: (F) => F.n > 3 && F.lead === 1, on: { kill: (o, F) => (F.all.includes(o.u) ? !!o.u.champion : undefined) }, end: () => false },
  hand: { tag: 'By the Hand', name: () => 'One dies of the Unseen Hand', does: () => 'Kill one with the Unseen Hand', x: 2.2, when: (F, G) => !F.boss && G.vigil.hand.n >= 1, on: { kill: (o) => (o.H?.hand ? true : undefined) }, end: () => false },
  turn: { tag: 'Two blows turned', name: () => 'You turn two of its blows', does: () => 'Turn 2 of its blows aside', x: 3, when: (F) => F.boss, on: { parry: (o, F) => ((F.turned = (F.turned || 0) + 1) > 1 ? true : undefined) }, end: () => false },
};

export class Wager {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.wait = 25; this.bet = null; }
  get s() { return (this.vig.s.bets ||= { won: 0, lost: 0, net: 0 }); }
  async begin() { this.wait = rnd(14, 40); this.boss = false; this.ready = false; const id = this.G.seed; await Promise.all([this.G.wardrobe.fetch([ME]), need(setsOf(FOLK))]).catch(() => {}); if (id === this.G.seed) this.ready = true; }
  clear() { if (this.man) this.gone(true); this.bet = null; this.G.hud?.bet?.(null); }
  update(dt) {
    const G = this.G, h = G.hero; if (this.man) this.act(dt); if (this.bet) return this.judge(dt); if ((this.wait -= dt) > 0 || !this.ready || this.man || this.vig.now || G.over || h.dead || this.vig.mood.ask < 2) return; this.wait = .4;
    const B = G.A.boss, db = hyp(B.cx - h.x, B.cz - h.z); if (!this.boss && !G.boss && db < 19 && db > 8.5 && !G.foes.some((u) => !u.dead && !u.asleep && h.dist(u) < 12)) { this.boss = true; if (Math.random() < .7) return this.come({ boss: true, x: B.cx, z: B.cz, n: 1, lead: 0 }); }
    const p = G.packs.find((q) => q.up && q.live && q.elite && !q.rise && !q.bet && q.live.every((f) => !f.dead && f.asleep) && hyp(q.x - h.x, q.z - h.z) < 18 && hyp(q.x - h.x, q.z - h.z) > 8); if (p) { p.bet = true; if (Math.random() < .75) this.come({ x: p.x, z: p.z, all: p.live.slice(), n: p.live.length, lead: p.live.filter((f) => f.champion).length }); }
  }
  /** There he is, between you and them, a little to one side. */
  come(F) {
    const G = this.G, h = G.hero, a = Math.atan2(F.x - h.x, F.z - h.z); let q = null; for (const [d, o] of [[3.2, .7], [3.2, -.7], [2.4, 1.2], [2.4, -1.2], [2, 0]]) { const x = h.x + Math.sin(a + o) * d, z = h.z + Math.cos(a + o) * d; if (G.nav.ok(x, z) && G.nav.clear(h.x, h.z, x, z)) { q = { x, z }; break; } } if (!q) { this.wait = 6; return; }
    F.left = () => (F.boss ? (G.boss && !G.boss.dead) || !F.met : F.all.some((f) => !f.dead)); F.sec = F.boss ? 100 : Math.round(11 + 9 * F.lead + 1.3 * F.n); F.t = 0; const L = Object.entries(BETS).filter(([, b]) => !b.when || b.when(F, G)).map(([id, b]) => ({ id, ...b })), two = []; while (two.length < 2 && L.length) two.push(L.splice((Math.random() * L.length) | 0, 1)[0]);
    const b = G.wardrobe.take(ME, FOLK, { lod: 1 }), s = b.st; Object.assign(s, { x: q.x, z: q.z, y: 0, yaw: Math.atan2(h.x - q.x, h.z - q.z), scale: 1, vx: 0, vz: 0, still: false, look: null }); b.u.uRimK.value = 3.4; b.u.uEdge.value.setRGB(2.6, 1.6, .3); b.u.uGone.value = .98; this.man = { b, ...q, t: 0, lamp: G.stage.lights.add({ x: q.x, z: q.z, y: 1.5, c: [1, .66, .26], p: 46, r: 6, flick: .15, halo: .5 }) }; this.puff(q); G.sound('coin', q.x, q.z, .7);
    const sv = h.save, unit = goldOf(h.lvl) * 14, stake = Math.min(sv.gold | 0, Math.max(unit, Math.round((sv.gold || 0) * .12))), lent = stake < unit * .5, put = lent ? Math.round(unit * .6) : Math.round(stake); this.vig.hint('bet', 'The Bookmaker takes bets on the next fight. Gold for nerve'); h.breath = 0; h.pauseT = 3.2;
    this.vig.ask({ id: 'bet', title: 'A bet on this fight', say: `${lent ? 'Nothing down' : `${short(put)} gold down`}. ${pick(HELLO)}`, css: '#ffcf6a', sec: 7, usual: 2, options: [...two.map((t) => ({ name: t.card || t.tag, sign: t.id, line: t.does(F), pay: `Pays ${short(put * t.x)} gold`, css: t.x >= 3 ? '#ff9a5a' : '#ffd98a', go: () => this.take(t, F, put, lent) })), { name: 'No bet', sign: 'keep', line: 'Keep your gold', css: '#a89878', go: () => { this.wait = rnd(50, 90); if (this.man) this.man.done = true; } }] });
  }
  take(t, F, put, lent) { const G = this.G, s = G.hero.save; if (!lent) s.gold -= Math.min(s.gold, put); this.bet = { t, F, put: lent ? 0 : put, pay: Math.round(put * t.x) }; if (this.man) this.man.done = true; G.sound('coin', G.hero.x, G.hero.z, .9); G.hud?.bet?.(this.bet); this.vig.emit('bet', t.id); }
  /** What happens elsewhere, as far as a bet hangs on it. */
  on(ev, o) { const b = this.bet; if (!b || !b.met) return; const f = b.t.on?.[ev]; if (f) { const v = f(o, b.F, this.G); if (v !== undefined) this.pay(v); } }
  judge(dt) {
    const b = this.bet, F = b.F, G = this.G; if (F.boss) { F.met ||= !!G.boss; b.met = F.met; } else b.met ||= F.all.some((f) => !f.asleep || f.dead); if (!b.met) { if ((b.idle = (b.idle || 0) + 1) > 2400) this.pay(null); return; } F.t += dt; const v = b.t.tick?.(F, G); if (v !== undefined) return this.pay(v); if (!F.left()) this.pay(b.t.end(F, G));
  }
  pay(won) {
    const b = this.bet, G = this.G, h = G.hero, s = this.s; if (!b) return; this.bet = null; this.wait = rnd(45, 100); G.hud?.bet?.(null, won); if (won === null) { h.save.gold += b.put; return; }
    if (won) { s.won++; s.net += b.pay - b.put; G.banner('The Bookmaker pays', '#ffd98a', 1); for (let i = 0; i < 6; i++) G.after(.15 + i * .11, () => G.loot.drop(h.x + rnd(-1.6, 1.6), h.z + rnd(-1.6, 1.6), { gold: Math.ceil(b.pay / 6) })); if (s.won % 5 === 0) G.after(1, () => { G.loot.drop(h.x, h.z, makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl + 1, find: G.loot.find, min: 4 })); this.vig.note('Five bets won', 'He leaves something of his own on the table', 'debt'); }); } else { s.lost++; s.net -= b.put; }
    this.vig.note(won ? `Won: ${b.t.name(b.F)}` : `Lost: ${b.t.name(b.F)}`, pick(won ? WON : LOST), 'debt'); G.sound(won ? 'legend_drop' : 'bell', h.x, h.z, .6, won ? 1 : .6); this.vig.emit(won ? 'betwon' : 'betlost', b);
  }
  /** He stands, he bows, he is a handful of coins. */
  act(dt) { const G = this.G, m = this.man, b = m.b, h = G.hero; m.t += dt; if (m.done || m.t > 9 || G.foes.some((u) => !u.dead && !u.asleep && hyp(u.x - m.x, u.z - m.z) < 3)) m.out = (m.out || 0) + dt; b.u.uGone.value = m.out ? Math.min(.99, Math.max(0, m.out - .35) / .5) : Math.max(0, .98 - m.t / .5); b.st.yaw = Math.atan2(h.x - m.x, h.z - m.z); b.st.look = b.st.yaw; if (m.out && !m.bow) { m.bow = true; const C = b.rig?.clips; const c = C && ['bow', 'nod', 'talk'].find((k) => C[k]); if (c) b.rig.play(c, { fade: .1 }); G.after(.35, () => this.puff(m)); } b.update(dt); if (m.out > .9) this.gone(); }
  puff(q) { const G = this.G; G.fx.p.burst(q.x, .9, q.z, { n: 26, v: [.6, 3], r: .4, s: [.03, .06], c: [3.2, 1.9, .5], life: [.5, 1], t: 0, g: 9, land: 2 }); G.fx.p.burst(q.x, .9, q.z, { n: 12, v: [.3, 1.4], r: .4, s: [.3, .5], s1: .9, c: [.05, .035, .02], a: .7, life: .7, t: [1, 2, 3], add: 0, d: 2 }); }
  gone() { const m = this.man; this.man = null; this.G.stage.lights.remove(m.lamp); m.b.u.uGone.value = 0; this.G.wardrobe.give(m.b); }
}
