// The Vigil: what there is to do for somebody who only watches. The hero needs no help; this is for the hands. Everything here can be left alone and nothing is lost by it;
// whoever joins in gets a little more (docs/RESEARCH.md: a small thing every ten or twenty seconds, a choice every minute, something odd now and then, never on the clock).
//   vermin.js  critters that run across the picture    fight.js  souls, the last blow, the parry, the stopped heart, the one that got away
//   madness.js  Madness, let out only by a hand         arrivals.js  ambushes                          rites.js  black candles, the cursed chest
//   happenings.js  the Treasure Imp, Velscour's dare
//   deeds.js  three small goals to a place              hand.js  the hand on the glass                 wreck.js  whatever stands about and breaks (asked last)
// The game calls: begin (a place is ready), clear (it is left), update, emit (something happened), tap and drag (a finger), draw (over the picture, on the HUD's canvas).
import { PLACES, HOME, onward, fallen, baseOf } from '../data/places.js';
import { homeward } from '../game/trade.js';
import { bound } from '../game/auto.js';
import { night } from '../data/scale.js';
import { Vermin } from './vermin.js';
import { Souls, Brink, Parry, Beat, Nemesis } from './fight.js';
import { Madness } from './madness.js';
import { Arrivals } from './arrivals.js';
import { Candles, Curse } from './rites.js';
import { Deeds } from './deeds.js';
import { Imp, Dare } from './happenings.js';
import { Hand } from './hand.js';
import { SPECIES, stepOf } from './species.js';
import { sayStat } from '../data/power.js';

/** What can be taught at any time, and therefore not while a guardian lives. */
const LESSONS = new Set(['candle', 'hand', 'smash', 'critter', 'gilded']), IDLE = new Set(['smash', 'hand', 'candle', 'critter']);

export class Vigil {
  constructor(G) { this.G = G; this.idle = 99; this.asks = []; this.now = null; this.mood = { ask: 2, vermin: 2 }; this.stats = {}; this.vermin = new Vermin(this); this.souls = new Souls(this); this.brink = new Brink(this); this.parry = new Parry(this); this.beatOf = new Beat(this); this.nemesis = new Nemesis(this); this.madness = new Madness(this); this.arrivals = new Arrivals(this); this.candles = new Candles(this); this.curse = new Curse(this); this.deeds = new Deeds(this); this.imp = new Imp(this); this.dare = new Dare(this); this.hand = new Hand(this); this.parts = [this.hand, this.vermin, this.souls, this.brink, this.parry, this.beatOf, this.nemesis, this.madness, this.arrivals, this.candles, this.curse, this.deeds, this.imp, this.dare]; }
  /** What is remembered, in the hero's own save. */
  get s() { const v = this.G.hero.save; const s = (v.vigil ||= {}); s.book ||= {}; s.told ||= {}; return s; }
  /** A time that is never twice the same: ±40%. */
  beat(sec) { return sec * (.6 + Math.random() * .8) * [1e6, 2, 1][this.mood.vermin]; }
  /** Whether there is a hand at all just now. */
  get active() { return this.idle < 18; }
  act() { this.idle = 0; }
  begin() { this.madness.bind(this.G.hero); this.weigh(); if (this.G.place.town) return;                  /* nothing to hunt at home */ for (const p of this.parts) p.begin?.(); this.ready = true; }
  clear() { this.ready = false; for (const p of this.parts) p.clear?.(); this.asks.length = 0; this.now = null; this.G.hud?.ask?.(null); }
  // ------------------------------------------------------------------------------------------- what the book is worth
  weigh() { const S = this.stats = {}, b = this.s.book; for (const q of SPECIES) { const n = Math.max(0, stepOf(b[q.id] || 0) - 1); if (n) S[q.keep[0]] = (S[q.keep[0]] || 0) + q.keep[1] * n; } this.G.hero.recalc?.(); }
  keepOf(S, k = 1) { return sayStat(S.keep[0], S.keep[1] * k); }
  // ------------------------------------------------------------------------------------------- what happens
  emit(ev, o) { this.deeds.on(ev, o); }
  kill(u, H, way) { if (!this.ready) return; const G = this.G; this.souls.kill(u, H); this.hand.kill(u); this.madness.kill(u, H); this.nemesis.kill(u); this.imp.kill(u); this.dare.kill(u); this.lately = (this.lately || []).filter((t) => G.t - t < .6); this.lately.push(G.t); this.emit('burst', this.lately.length); this.emit('kill', { u, H, way }); if (u.owes) for (let i = 0; i < u.owes; i++) G.after(.3 + i * .15, () => G.loot.extra(u, i)); }
  // ------------------------------------------------------------------------------------------- questions
  /** { id, title, css, sec, usual, options: [{ name, line, css, go }] }: put to the player for some seconds; unanswered, the usual one is taken. */
  ask(q) { const h = this.G.hero, m = this.mood.ask; if (m === 0 || (m === 1 && !q.must)) { q.options[q.usual || 0].go(); return; } this.asks.push(q); this.G.audio?.play('vigil', .5); if (!this.now) this.put(); return h; }
  put() { if (this.hush) return; const q = this.now = this.asks.shift() || null; if (q) { q.left = q.sec; q.at = 0; } this.G.hud?.ask?.(q); }
  /** No question while a guardian rises, in the first twelve seconds of his fight, or while a great call stands on the screen. */
  get hush() { const G = this.G; return !!(G.boss && !G.boss.dead && G.t - (G.bossAt || 0) < 12) || G.t - (G.calledAt ?? -9) < 2.4 || !!G.hud?.lord?.on || !!G.quests?.busy; }
  /** He comes, and whatever was being asked is over: the usual answer. Whose Madness is full is told that this would be the time. */
  hushed() { const L = this.G.boss; if (L) this.vermin.stampede(L.x, L.z); this.G.hud?.hint?.(''); const q = this.now; if (q) this.answer(q.usual || 0, false); if (this.G.hero.madness >= 100) this.G.after(3.4, () => this.hint('mad9', 'Your Madness is ready. This would be the time', true)); }
  answer(i, byHand = true) { const q = this.now; if (!q) return; if (byHand) this.act(); const o = q.options[i]; this.now = null; this.G.hud?.asked?.(q, i, byHand); if (this.asks.length) this.G.after(.4, () => !this.now && this.put()); o.go(); }
  /** What the guardian leaves is a portal, and the portal asks where to: on, here again, to whoever was promised something, or home. */
  doors() {
    const G = this.G, s = G.hero.save, at = G.place.id, D = fallen(s), next = onward(at), B = bound(s, at), opt = (id, o) => { const n = (D[id] || 0) + 1, q = B.by[id]?.q, ask = !q && B.by[id]?.ask, go = () => { G.chosen = { id }; }; return PLACES[id].town ? { place: id, line: 'No enemies', say: q ? `You promised: ${q.name}` : ask ? 'Somebody there wants something' : 'The road goes through it. So does everybody', go, ...o } : { place: id, line: `Level ${night(baseOf(s, id), n).lvl}${n > 1 ? `, Night ${n}` : ''}`, say: q ? `You promised: ${q.name}` : ask ? 'Somebody there wants something' : n > 1 ? 'Harder than last time, and it pays more' : 'You have not been there', go, ...o }; };
    const L = [opt(next, { name: PLACES[next].name, css: '#ffd98a' }), opt(at, { name: 'Here again', css: '#ff7a5a' })], vow = B.else; if (vow) L.push(opt(vow.id, { name: PLACES[vow.id].name, css: '#fff0cc' }));
    const w = homeward(s), home = L.length; L.push({ name: 'Home, to the Hollow', css: '#ffc46a', place: HOME, line: 'No enemies', say: w || (B.by[HOME]?.q ? `You promised: ${B.by[HOME].q.name}` : '') || 'Smiths, trade, and somebody to complain to', go: () => { G.chosen = { id: HOME }; } });
    this.ask({ id: 'doors', must: true, title: 'Where to?', css: '#ffb48a', sec: 15, usual: w && !PLACES[next].town || B.to.id === HOME ? home : vow && B.to.id === vow.id ? 2 : B.to.id === at ? 1 : 0, options: L });
  }
  // ------------------------------------------------------------------------------------------- words
  note(title, line, kind, id) { this.G.hud?.note?.(title, line, kind, id); }
  /** Said once, the first time it could be of use, and once more if nothing came of it. */
  get busy9() { const h = this.G.hero; return h.save.auto && h.tgt && !h.tgt.dead; }
  hint(id, text, now) { const T = this.s.told, B = this.G.boss; if ((B && !B.dead && LESSONS.has(id)) || this.G.hud?.lord?.on || this.G.grand) return; /* nobody reads two things at once, and a hint is told only twice; once to somebody who only looks on, and never in a fight that is not about it */ if ((this.now && !now) || (T[id] || 0) >= (this.G.hero.save.auto ? 1 : 2) || (this.busy9 && IDLE.has(id)) || (!now && this.G.t - (this.hintT ?? -99) < 7)) return; if (this.lastHint === id && this.G.t - this.hintT < 40) return; this.hintT = this.G.t; this.lastHint = id; T[id] = (T[id] || 0) + 1; this.G.hud?.hint?.(text, id); }
  fresh() { this.G.hud?.pips?.(); }
  // ------------------------------------------------------------------------------------------- every frame
  update(dt, real) { { const G = this.G; if (G.place.lair && !G.throne) G.grand = !!(G.boss && !G.boss.dead); } /* a great fight: finds, notes and names wait until it is over */ if (!this.ready || !this.G.live) return; this.idle += real; if (this.lastHint && IDLE.has(this.lastHint) && this.busy9 && this.G.t - this.hintT < 6) { this.lastHint = null; this.G.hud?.hint?.(''); } /* who looks on looks at the fight */ this.beatOf.update(dt, real); this.vermin.update(dt); this.souls.update(dt, real); this.brink.update(dt); this.parry.update(dt); this.madness.update(dt); this.arrivals.update(dt); this.candles.update(dt); this.curse.update(dt); this.imp.update(dt); this.dare.update(dt); this.nemesis.update(); this.hand.update(dt, real); const q = this.now; if (!q && this.asks.length && !this.hush) this.put(); if (q && !this.beatOf.on && !this.G.hero.dead && !this.held) { q.at += real; q.left -= real; if (q.left <= 0) this.answer(q.usual || 0, false); } }
  outlines(o) { this.vermin.outlines(o); }
  // ------------------------------------------------------------------------------------------- a finger
  /** true: it meant something here, and the hero is not to walk there. */
  tap(px, py, only) { if (this.G.wreck.lesson.rings(px, py) && this.G.wreck.tap(px, py)) { this.act(); this.drags = true; return true; } /* a sweep that is just being shown begins with the jar, whatever creeps about under the finger */ if (!this.ready || !this.G.live) return !!this.G.town && this.G.wreck.tap(px, py); if ((!only && (this.G.siege || this.G.ship)?.tap(px, py)) || this.beatOf.tap() || this.parry.tap(px, py) || this.brink.tap(px, py) || this.vermin.tap(px, py, only) || this.hand.tap(px, py) || this.souls.touch(px, py) || this.candles.tap(px, py) || this.G.wreck.tap(px, py)) { this.act(); this.drags = true; return true; } return false; }
  /** The same for a hand that has no finger on the picture (the strike of a stick or a controller): what waits near the hero for exactly this. A guardian's arm only while its ring is closing, so that nobody who strikes on and on strikes too soon. */
  press() {
    const G = this.G, h = G.hero, P = {}, at = (o, y, f) => { G.stage.screen(o.x, y, o.z, P); return !P.off && f(P.x, P.y); }, near = (o, r) => Math.hypot(o.x - h.x, o.z - h.z) < r; if (!G.live || h.dead) return false; const did = () => { this.act(); return true; };
    if (this.ready) {
      const w = this.parry.w, u = this.brink.u; if (this.beatOf.tap()) return did(); if (w && !w.done && w.lead - w.t < .34 && at(w.u, w.u.body.height * w.u.scale * .5, (x, y) => this.parry.tap(x, y))) return did(); if (u && near(u, 9) && at(u, u.body.height * u.scale * .55, (x, y) => this.brink.tap(x, y))) return did();
      if (at(h, 1.1, (x, y) => this.souls.touch(x, y, 150))) this.act(); if (G.foes.some((f) => !f.dead && !f.asleep && near(f, 5))) return false; const c = this.vermin.all.find((v) => near(v, 3.4)); if (c) { this.vermin.hit(c, false); return did(); } const k = this.candles.all.find((q) => !q.on && near(q, 2.4)); if (k) { this.candles.light(k); return did(); }
    }
    return at(h, .5, (x, y) => this.G.wreck.tap(x, y, 70)) ? (this.G.wreck.drop(), did()) : false;
  }
  drag(px, py) { const W = this.G.wreck.drag(px, py); if (!this.ready) return W; if (W) this.act(); if (this.hand.drag(px, py)) { this.act(); return true; } if (this.lx !== undefined) { const n = Math.min(8, Math.ceil(Math.hypot(px - this.lx, py - this.ly) / 26)); for (let i = 1; i <= n; i++) if (this.souls.touch(this.lx + (px - this.lx) * i / n, this.ly + (py - this.ly) * i / n, 44)) this.act(); } this.lx = px; this.ly = py; return !!this.drags; }
  drop() { this.G.wreck.drop(); this.hand.drop(); this.drags = false; this.lx = undefined; }
  /** Over the picture, in CSS pixels. */
  draw(x, st, w, h) { if (this.G.live) this.G.wreck.lesson.draw(x); if (!this.ready) return; (this.G.siege || this.G.ship)?.draw(x, st, w, h); this.hand.draw(x, st); this.brink.draw(x, st); this.parry.draw(x, st); this.beatOf.draw(x, st, w, h); }
}
