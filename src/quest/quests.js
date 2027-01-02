// The quests of the place one stands in: who waits where, what is asked and found, who is speaking just now, and what a hero does about all of it when nobody holds the reins.
// The words are in data/quests, the promises in save.tales (ledger.js), what a step looks like in steps.js, the glass in ui/questhud.js. Nothing else in the game needs this file: ?noquests leaves it out.
// One voice at a time: while Velscour speaks or a card of the Vigil stands, everybody here waits; while somebody here speaks, the Vigil asks nothing.
import { BOOK, fetchBooks } from './books.js';
import { came } from '../game/auto.js';
import { tales, offers, take, drop, now, all, count, advance, finish, passed, held, nameOf, speakerName, fill, meets, stepsOf, atOf, placeOf } from './ledger.js';
import { Actor, Thing } from './actors.js';
import { DO } from './steps.js';
import { FOES } from '../data/foes.js';
import { HOME, PLACES } from '../data/places.js';
import { CLASSES } from '../data/classes.js';
import { CREATURES } from '../anim/creatures.js';
import { makeItem } from '../data/items.js';
import { U } from '../world/gen.js';

const hyp = Math.hypot, rnd = (a, b) => a + (b - a) * Math.random(), list = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]), SP = {}, READ = (t) => 1.15 + t.length * .05;
/** ['who', 'text'], a text, or { who, say, act }, all as the last of these. */
const lineOf = (l, who) => (typeof l === 'string' ? { who, say: l } : Array.isArray(l) ? { who: l[0], say: l[1], act: l[2] } : { who, ...l });
const CALM = 12, EARS = 3.0, SLIPS = 8;
export class Quests {
  constructor(G) { this.G = G; this.at = G.place.id; this.people = new Map(); this.retries = new WeakMap(); this.things = []; this.live = []; this.asks = []; this.words = []; this.talk = null; this.late = []; this.visits = []; this.busyAt = -9; this.used = []; this.calm = true; this.t = 0; this.far = !!(G.place.train || G.place.siege || G.place.ship); this.no = new Set(); }
  get s() { return this.G.hero.save; }
  /** The books come while the hero already walks; then everybody is where they should be. */
  async begin() { await fetchBooks(); if (this.gone) return this; this.host(); return this; }
  host() {
    const s = this.s, t = tales(s), H0 = this.G.hero; this.guest = s; this.ready = true;
    // On a cold load the quest definitions only just arrived.
    came(s, this.G.place);
    if (this.G.town) H0.limp = 0;
    H0.load = 1 - (H0.limp || 0);
    if (!this.far) this.halt();
    for (const w of all(s)) this.open(w.q.id);
    if (this.returning) this.hubDue = true;
    else this.offer();
    for (const id in t.done) this.since9(BOOK.Q[id]);
    const post = t.post.splice(0, 2); if (post.length) this.G.after(this.G.town ? 3 : 5, () => { if (!this.gone) for (const id of post) this.mail(id); }); this.G.hud?.track?.();
  }
  clear() { if (this.talk) this.G.audio?.hushLine?.(this.talk); this.gone = true; this.ready = false; if (this.G.hero) this.G.hero.load = 1 - (this.G.hero.limp || 0); for (const b of this.moved || []) this.part(b); for (const v of this.visits) if (!v.off && v.id) tales(this.guest).post.push(v.id); /* who could not be told to their face is told by post */ this.visits = []; for (const H of this.live) H.clear?.(); for (const p of this.people.values()) p.clear?.(); for (const t of this.things) t.clear(); this.people.clear(); this.things.length = this.live.length = this.words.length = this.asks.length = 0; this.talk = null; this.G.hud?.speech?.(null); }
  save() { clearTimeout(this.saveT); this.saveT = setTimeout(() => this.G.hud?.app?.keep?.(), 200); this.G.hud?.track?.(); }

  // ------------------------------------------------------------------------------------------- where everything stands
  /** A free place to stand: where = gate way side far end ahead. o: clear (free all round), k of n (spread over the walk), by (beside the way in). It is off the line people walk on, can be reached, and is nobody else's. */
  spot(where = 'way', o = {}) {
    const G = this.G, A = G.A, N = G.nav, S = A.start, free = (x, z, r) => { if (!N.ok(x, z) || (A.reach && A.reach[N.i(x, z)] > 1e8)) return false; for (let a = 0; a < 8; a++) if (!N.ok(x + Math.cos(a * .785) * r, z + Math.sin(a * .785) * r)) return false; return true; }, mine = (x, z, d = 3.1) => this.used.every((q) => hyp(q.x - x, q.z - z) > d) && (!G.town || G.town.all.every((p) => hyp(p.x - x, p.z - z) > 1.9 && (!p.at || hyp(p.at[0] - x, p.at[1] - z) > 1.9))), keep = (p, room) => { const q = { x: p.x, z: p.z, room }; this.used.push(q); return q; };
    if (where === 'here') { const h = G.hero; for (let i = 0; i < 90; i++) { const a = rnd(0, 6.283), r = rnd(1.8, 3.4 + i / 20), x = h.x + Math.cos(a) * r, z = h.z + Math.sin(a) * r; if (free(x, z, (o.clear || .9) * (1 - i / 180)) && mine(x, z, 1.9) && N.clear(h.x, h.z, x, z)) return keep({ x, z }, h.room); } }       // beside whoever has just done the step before
    if (where === 'house' && G.town) { const H = this.house(); if (H) return H; }
    if (G.town || where === 'gate' || this.far) { const lo = G.town ? 4 : 3, hi = G.town ? 17 : 9; for (let i = 0; i < 160; i++) { const a = rnd(0, 6.283), r = rnd(lo, lo + (hi - lo) * Math.min(1, .35 + i / 70)), x = S.x + Math.cos(a) * r, z = S.z + Math.sin(a) * r; if (free(x, z, o.clear || .9) && mine(x, z) && N.clear(S.x, S.z, x, z)) return keep({ x, z }, A.path?.[0]); } return keep(N.free(S.x + 2, S.z + 2) || S, A.path?.[0]); }
    const main = A.path.filter((r) => r.role !== 'boss'), side = A.rooms.filter((r) => r.role === 'side'), way = main.slice(1), W = G.route.filter((r) => r.role !== 'boss'), at = Math.max(0, G.leg - 1), L = where === 'side' ? (side.length ? side : way) : where === 'far' ? main.slice(-2) : where === 'end' ? [A.path[A.path.length - 1]] : where === 'ahead' ? (G.over || at >= W.length - 2 ? A.rooms.slice().sort((a, b) => hyp(a.cx - G.hero.x, a.cz - G.hero.z) - hyp(b.cx - G.hero.x, b.cz - G.hero.z)).slice(0, 5) : W.slice(at)) : way.length ? way : main;
    const n = o.n || 1, i0 = o.n && o.n > 1 ? Math.min(L.length - 1, Math.floor((o.k + (where === 'ahead' ? .75 : rnd(.1, .9))) / n * L.length)) : (Math.random() * L.length) | 0;
    for (let q = 0; q < Math.min(4, L.length); q++) { const r = L[(i0 + q) % L.length], hx = r.w * U / 2 - 1.5, hz = r.h * U / 2 - 1.5, lo = o.clear > 1.5 ? .12 : .34; for (let i = 0; i < 70; i++) { const u = rnd(-1, 1), v = rnd(-1, 1); if (Math.max(Math.abs(u), Math.abs(v)) < lo * (1 - i / 90)) continue; const x = r.cx + u * hx, z = r.cz + v * hz; if (free(x, z, (o.clear || .9) * (1 - i / 160)) && mine(x, z)) return keep({ x, z }, r); } }
    const r = L[i0] || main[0]; return keep(N.free(r.cx, r.cz) || S, r);
  }
  /** The last house of the town: the cottage one walks furthest to, and where one stands before its door. Every time the same one. */
  house() {
    if (this.house9 !== undefined) return this.house9; const G = this.G, A = G.A, N = G.nav; let b = null, m = -1; for (const p of A.props || []) { if (!/^(house_cottage|v_bellm_cot|v_stilt_cot)/.test(p.m)) continue; const s = Math.sin(p.yaw), c = Math.cos(p.yaw), k = p.s || 1; for (let r = 1.2 * k; r < 4.6 * k; r += .3) { const x = p.x + s * r, z = p.z + c * r; if (!N.ok(x, z) || (A.reach && A.reach[N.i(x, z)] > 1e8)) continue; const d = A.reach ? A.reach[N.i(x, z)] : hyp(x - A.start.x, z - A.start.z); if (d > m) { m = d; b = { x: x + s * .35, z: z + c * .35, yaw: p.yaw }; } break; } } return (this.house9 = b);
  }
  /** Out of sight, in earshot. */
  aside(s, r) { const N = this.G.nav, S = this.G.A.start, a0 = Math.atan2(S.z - s.z, S.x - s.x); for (const k of [1, .8, .6]) for (const a of [0, .6, -.6, 1.2, -1.2, 2, -2, 3]) { const x = s.x + Math.cos(a0 + a) * r * k, z = s.z + Math.sin(a0 + a) * r * k; if (N.ok(x, z) && N.clear(x, z, s.x, s.z)) return { x, z }; } return N.free(s.x + 1.5, s.z + 1.5) || s; }
  /** Whoever goes by that name here, if they are here: at home in this town (under this name or the one they have there), or come for the day. */
  body(id) { const T = this.G.town, P = BOOK.PEOPLE[id]; return (T && (T.by[id] || (P?.is && T.by[P.is]))) || this.people.get(id) || null; }
  /** Somebody by name: whoever lives in this town is where they always are; everybody else is put where they are asked for. */
  person(id, at, o = {}) { const P = BOOK.PEOPLE[id]; let a = this.body(id); if (a) { const h = this.G.hero; if (o.put && a.follow && !a.with && hyp(at.x - a.x, at.z - a.z) > 12 && hyp(h.x - a.x, h.z - a.z) > 15) { a.x = at.x; a.z = at.z; a.room = at.room; a.front = null; a.goes = null; } return a; } a = new Actor(this, id, P || { name: nameOf(id, this.at), model: id }, { ...at, yaw: at.yaw ?? Math.atan2(this.G.A.start.x - at.x, this.G.A.start.z - at.z) }, o); a.room = at.room; this.people.set(id, a); a.dress().catch((e) => console.warn(id, e.message)); return a; }
  /** Two who are to be overheard stand together: one of them walks over, or has done so before anybody looked. */
  join(a, b) {
    const G = this.G, h = G.hero, can = (p) => !!p.follow || (!p.set && !p.sits && !p.smith && p.kid === undefined && p.k !== 'beast'); if (hyp(a.x - b.x, a.z - b.z) < 2.6) return; if (!can(b)) [a, b] = [b, a]; if (!can(b)) return; const q = G.nav.free(a.x + 1.2, a.z + .5, 3) || a, unseen = hyp(b.x - h.x, b.z - h.z) > 17 && hyp(q.x - h.x, q.z - h.z) > 17, yaw = Math.atan2(a.x - q.x, a.z - q.z);
    if (b.follow) { b.hy = yaw; if (unseen) { b.x = q.x; b.z = q.z; } else b.goes = { x: q.x, z: q.z }; return; } b.home9 ||= { walk: b.walk, leg: b.leg, free: b.free }; b.walk = [[q.x, q.z, 120, yaw * 180 / Math.PI, 'talk']]; b.leg = 0; b.rest = 0; b.free = null; if (unseen) { b.x = q.x; b.z = q.z; } (this.moved ||= new Set()).add(b);
  }
  /** Somebody walks over there and stays, townsman or guest; out of sight they are there at once (or come from where `from` says). */
  send(p, x, z, yaw, from) { if (!p) return; if (p.follow) { if (yaw !== undefined) p.hy = yaw; p.front = null; p.goes = { x, z }; return; } if (p.smith || p.k === 'beast' || (p.set && !p.sits)) return; const h = this.G.hero; p.home9 ||= { walk: p.walk, leg: p.leg, free: p.free, ...(p.sits ? { sits: true, set: p.set, act: p.act, x: p.x, z: p.z, yaw: p.yaw } : {}) }; if (p.sits) { p.sits = p.set = false; p.act = null; p.body?.rig?.stop(.4); } p.walk = [[x, z, 120, (yaw ?? Math.atan2(h.x - x, h.z - z)) * 180 / Math.PI, 'talk']]; p.leg = 0; p.rest = 0; p.free = null; if (from && hyp(p.x - x, p.z - z) > 9) { p.x = from.x; p.z = from.z; } (this.moved ||= new Set()).add(p); }
  /** What one leaves on somebody's hook. It is given back when the next guardian is dead, not sooner. */
  pawn(slot) { const s = this.s, h = this.G.hero, it = s.gear[slot], t = tales(s); if (!it || t.pawn) return; t.pawn = { slot, it }; delete s.gear[slot]; this.redress(it); this.save(); }
  redeem() { const s = this.s, h = this.G.hero, t = tales(s), p = t.pawn; if (!p) return; if (s.gear[p.slot]) h.take(p.it); else h.wear(p.it); delete t.pawn; }
  redress(it) { const h = this.G.hero; h.pow.read(); h.recalc(); if (it.suit) this.G.wardrobe.dress(h.skin || h.body, this.s.gear); }
  /** Everybody goes back to what they were doing. */
  /** What is said about it later. Where a thing asked, it is whoever the line belongs to, or whoever wrote down an hour. */
  since9(q) { const L = q?.after && this.heard(q.after); if (!L?.length) return; const k = typeof q.by === 'string' ? q.by : [L[0].who, q.who].find((w) => w && w !== 'it' && w !== 'hero'), p = k && this.body(k); if (!p) return; if (p.follow) p.say = L; else (this.since ||= new Map()).set(p, L); }
  part(b) { if (!b?.home9) return; const h = this.G.hero; if (b.home9.sits && !this.gone && this.moved && hyp(h.x - b.x, h.z - b.z) < 17) { this.G.after(4, () => this.part(b)); return; }       /* back on the bench when nobody looks */ Object.assign(b, b.home9); b.home9 = null; b.rest = 0; this.moved?.delete(b); }
  thing(model, at, o) { const t = new Thing(this, model, at, o); t.room = at.room; this.things.push(t); t.lay().catch((e) => console.warn(model, e.message)); return t; }
  /** Where one stands to speak with somebody. */
  before(p) { if (!p) return null; const G = this.G; if (p.front && hyp(p.front.px - p.x, p.front.pz - p.z) < 1) return p.front; const h = G.hero, d = hyp(h.x - p.x, h.z - p.z) || 1, q = (p.at && G.town ? G.town.spot(p) : null) || G.nav.free(p.x + (h.x - p.x) / d * 1.5, p.z + (h.z - p.z) / d * 1.5, 3) || p; return (p.front = { x: q.x, z: q.z, px: p.x, pz: p.z, r: .8, of: p, room: p.room }); }
  closest(L, h) { let b = null, m = 1e9; for (const g of L) { const d = hyp(g.x - h.x, g.z - h.z); if (d < m) { m = d; b = g; } } return b; }
  /** Bodies of those who do not live here, and what they throw. */
  async fetch(L) { const G = this.G, W = G.wardrobe; for (const k of new Set(L)) { if (!FOES[k] || W.has(k)) continue; try { if (/^uc_/.test(k)) await (await import('../live/company.js')).enlist(W, [k]); else if (/^ap_/.test(k)) await (await import('../live/pirates.js')).muster(W, [k]); /* they have no bodies of their own: the siege and the ship lend them some */ await W.fetch(G.needs?.(k) || []); await W.fetch([k]); if (!this.gone) for (const f of W.warm(k, 1, CREATURES[k])) G.chores.push(f); } catch (e) { console.warn(k, e.message); } } }
  /** Whoever sits at the gate, round a fire. */
  halt() {
    const L = (BOOK.HALTS[this.at] || []).filter((q) => (!q.when || meets(this.s, q.when)) && !this.G.town?.by[q.who]).slice(0, 3); if (!L.length) return; if (this.G.town) { for (const q of L) this.person(q.who, this.spot('gate'), { act: q.act }); return; }
    const c = this.spot('gate', { clear: 2.1 }), f = new Thing(this, 'v_campfire', c, { s: .8 }); f.quiet = true; this.things.push(f); f.lay(); f.lamp = this.G.stage.lights.add({ x: c.x, z: c.z, y: .9, c: [1, .56, .22], p: 26, r: 8.5, flick: .3, halo: .5 }); f.burn = 0; const a0 = rnd(0, 6.28); L.forEach((q, i) => { const a = a0 + i * 2.09, p = this.G.nav.free(c.x + Math.cos(a) * 1.55, c.z + Math.sin(a) * 1.55, 2) || c; this.person(q.who, { x: p.x, z: p.z, yaw: Math.atan2(c.x - p.x, c.z - p.z), room: c.room }, { act: q.act }); });
  }
  // Leave the first walk through the Hollow and single-quest previews alone.
  get returning() {
    const s = this.s;
    return !!this.G.town && !this.G.onlyQuest && (this.at !== HOME || s.hollow?.visits > 1 || s.hollow?.runs > 0 || s.kills > 0);
  }
  /** Write every new promise once, as soon as the visit is live. Walking over
      to hear the story must not be a condition of saving it (or of leaving
      by map). Quests already in the book resume in host(), without a replay. */
  collectHub() {
    this.hubDue = false;
    const s = this.s, L = offers(s, this.at).filter(q => !this.no.has(q.id));
    if (!L.length) return;
    for (const q of L) take(s, q);
    this.waitingForAuto = !!s.auto;
    this.save();
    this.G.sound('quest_new', this.G.hero.x, this.G.hero.z, .7);
    this.G.hud?.collected?.(L);
    for (const q of L) {
      const a = { q, long: q.long, taken: true };
      if (typeof q.by === 'string') a.p = this.body(q.by) || this.person(q.by, this.spot('gate'));
      else a.t = this.thing(q.by.thing, this.spot(q.by.where || 'side'), { as: 'read' });
      this.asks.push(a);
      // Auto hears the request before going to work. A player steering by
      // hand can go straight to the objective or stop to hear it first.
      if (!s.auto) this.open(q.id);
    }
  }
  abandon(id) {
    if (!drop(this.s, id)) return;
    if (this.returning) {
      this.no.add(id);
      for (const a of this.asks) if (a.q.id === id) a.off = true;
    }
    const H = this.live.find(H => H.id === id);
    if (H) { H.off = true; this.shut(H); }
  }
  /** Away from a return visit, show a small selection with accept/decline cards. On Auto whoever found no room comes forward as soon as somebody has been answered (more): nobody is left out, and a phone never has to draw nine of them at once. */
  offer() {
    const s = this.s, by = new Set(), T = this.G.town, L = this.G.onlyQuest ? [BOOK.Q[this.G.onlyQuest]].filter((q) => q && atOf(q) === this.at && !tales(s).open[q.id] && !tales(s).done[q.id]) : offers(s, this.at), most = T ? 6 : this.far && !s.auto ? 1 : 4, long = L.filter((q) => q.long), rest = L.filter((q) => !q.long).map((q) => [Math.random(), q]).sort((a, b) => a[0] - b[0]).map((e) => e[1]);
    const road = !T && !this.far && this.G.route?.length > 2, sat = road && L.some((q) => typeof q.by === 'string' && this.people.has(q.by)) ? 1 : 0;
    for (const q of [...long, ...rest]) { if (this.asks.length >= most) break; if (this.no.has(q.id)) continue; const k = typeof q.by === 'string' ? q.by : q.id; if (by.has(k)) continue; by.add(k); const a = { q, long: q.long }; if (typeof q.by === 'string') { const k = sat + this.asks.filter((b) => b.p && !b.sat).length; if (this.people.has(q.by)) { a.p = this.person(q.by); a.sat = true; } else a.p = this.person(q.by, k && road ? this.spot('ahead', { n: 3, k: Math.min(k, 2) }) : this.spot('gate')); /* on a road only one asks at the gate, and whoever sits at the fire there is that one: the others stand along the way, or a hero on their own would turn round for them */ } else { const b = q.by; a.t = this.thing(b.thing, this.spot(b.where || 'side', { open: true }), { as: 'read' }); } this.asks.push(a); }
  }

  // ------------------------------------------------------------------------------------------- the course of it
  /** The step a promise is at begins here, if here is where it is done. */
  open(id) {
    const G = this.G, w = now(this.s, id); G.hud?.track?.(); if (!w || this.gone || this.live.some((H) => H.id === id)) return; const e = w.e; if (e.do === 'wait' || w.at !== this.at) return; if (e.where === 'end' && !G.over) { this.late.push(id); return; }
    const H = DO[e.do]?.(this, w); if (!H) return; H.w = w; H.id = id; this.live.push(H); if (e.on && !w.o.on) { w.o.on = 1; this.say(e.on, { dflt: this.giver(w.q) }); } try { Promise.resolve(H.begin?.()).catch((x) => console.warn(id, x)); } catch (x) { console.warn(id, x); }
  }
  line(l, who) { return lineOf(l, who); }
  giver(q) { return typeof q.by === 'string' ? q.by : 'it'; }
  /** One more of whatever it counts; true: that was the last. */
  count(H) { const w = H.w, last = count(this.s, H.id); this.save(); if (!last && w.o.n) this.G.hud?.tally?.(w); return last; }
  /** A step is behind one. It counts from now on; what there is to say about it is said afterwards. */
  done(H, o = {}) {
    if (H.off) return;
    const w = H.w, id = w.q.id, r = advance(this.s, id, o.pick); if (!r) return;
    for (const a of this.asks) if (a.taken && a.q.id === id) a.off = true;
    H.off = true; if (o.proud) w.o.proud = 1; const L = [...list(o.lines).map((l) => lineOf(l, o.dflt || 'it')), ...list(r.e.then).map((l) => lineOf(l, this.giver(w.q)))]; this.save();
    if (this.returning) this.hubDue = true;
    if (r.end) return this.end(w, L, o, H); this.tell(L, { hold: o.hold, eaves: o.eaves, slow: o.slow, done: () => { this.shut(H); this.open(id); } });
  }
  /** Said where whoever says it is: up to the first word of somebody who stands elsewhere in this place, the hero stays where they are; for the rest they walk over. */
  tell(L, o) {
    L = this.heard(L); const h = this.G.hero, i = L.findIndex((l) => { const p = l.who !== 'hero' && l.who !== 'it' && this.body(l.who); return p && p !== o.eaves?.a && p !== o.eaves?.b && !p.with && hyp(p.x - h.x, p.z - h.z) > 6; }); if (i < 0) return this.say(L, o);
    const p = this.body(L[i].who), v = { p, id: o.id, long: false, go: () => { v.off = true; this.say(L.slice(i), { ...o, hold: true }); } }; this.say(L.slice(0, i), { hold: o.hold, eaves: o.eaves, done: () => { this.visits.push(v); } });
  }
  shut(H) { const i = this.live.indexOf(H); if (i >= 0) this.live.splice(i, 1); H.clear?.(); if (H.p?.held && H.p.clear) { H.p.clear(); const k = this.things.indexOf(H.p); if (k >= 0) this.things.splice(k, 1); } }
  /** All of it is behind one: paid at once, whatever comes between; the last words from whoever is here to say them, and by the Carrier from everybody else. */
  end(w, L, o, H) {
    const G = this.G, h = G.hero, s = this.s, q = w.q, F = finish(s, q.id, w.o.proud || 0); if (!F) return; h.gain(F.xp); let it = null; if (F.thing) { it = makeItem(G.rnd, { cls: s.cls, lvl: s.lvl, slot: F.thing.slot, min: q.long ? 4 : 3 }); it.name = F.thing.name; it.tale = F.thing.text; it.kept = true; const on = h.take(it); G.hud?.got?.(it, on); }
    const E = F.end.map((l) => lineOf(l, this.giver(q))), here = F.home || E.every((l) => l.who === 'it' || l.who === 'hero' || this.stands(l.who)); if (here) L.push(...E); else if (E.length) tales(s).post.push(q.id); this.save(); 
    this.tell(L, { hold: o.hold || F.home, eaves: o.eaves, id: q.id, done: () => { if (H) this.shut(H); if (this.gone) return; this.paidAt = G.t; G.sound('level', h.x, h.z, .5, 1.25); G.hud?.paid?.(F, it); G.hud?.dirty?.(); this.since9(q); if (!this.far && (q.long || G.town)) { this.asks = this.asks.filter((a) => !a.off); this.more(); } } });
  }
  /** What has become possible by it: the next chapter, at once and here if it begins here. On Auto everything that can be had here, four at a time and one from each. */
  more() { if (this.returning) { this.hubDue = true; return; } const auto = this.s.auto, up = this.asks.filter((a) => !a.off), by = new Set(), L = offers(this.s, this.at).filter((q) => !this.no.has(q.id) && !up.some((a) => a.q.id === q.id || (auto && typeof q.by === 'string' && a.q.by === q.by)) && (auto || q.long || typeof q.by === 'string' && this.lastBy === q.by) && !(auto && typeof q.by === 'string' && (by.has(q.by) || !by.add(q.by)))); for (const q of L.slice(0, auto ? Math.max(0, 4 - up.length) : 1)) this.asks.push(typeof q.by === 'string' ? { q, long: q.long, p: this.person(q.by, this.spot(this.G.town || this.far ? 'gate' : 'ahead')) } : { q, long: q.long, t: this.thing(q.by.thing, this.spot(q.by.where || 'side'), { as: 'read' }) }); }
  stands(id) { const p = this.body(id), h = this.G.hero; return !!p && hyp(p.x - h.x, p.z - h.z) < 14; }
  /** By return of post. */
  mail(id) { const q = BOOK.Q[id], d = tales(this.s).done[id]; if (!q || !d) return; let e = q.end; const L = stepsOf({ ...q, home: false }, null); let k = 0; for (const c of L) if (c.do === 'choose') { const o = c.opts[d.p?.[k++]]; if (o?.end) e = o.end; } this.say(list(e).map((l) => lineOf(l, this.giver(q))), { mail: true }); }
  /** A guardian is dead: whatever waits comes nearer, whoever wanted exactly that has it, and what is to be done afterwards can begin. */
  fell() {
    if (!this.ready) return; const s = this.s; this.redeem(); for (const id of passed(s)) { const w = now(s, id); if (w) this.done({ w, id }); } for (const w of all(s)) if (w.e.do === 'lair' && w.e.lair === this.at) this.done({ w, id: w.q.id }); for (const H of this.live.slice()) if (H.w.e.do === 'guardian') this.done(H); this.save(); this.G.after(3.4, () => { if (this.gone) return; for (const id of this.late.splice(0)) this.open(id); });
  }
  kill(u, H) { if (!this.ready) return; for (const q of this.live.slice()) if (!q.off) q.kill?.(u, H); }
  /** The hero was hit for so much of his life. */
  struck(k) { for (const q of this.live) if (!q.off) q.struck?.(k); }

  /** Somebody who must not die here: the one who has asked for it with a blade in her hand, or the hero before her (steps.js: duel). True: it is over, and nobody has fallen. */
  spares(u) { return !!this.duel?.spares(u) || !!u.quest?.spares?.(u); }
  /** Whoever came without wanting to fight goes again: they fade, and nothing is left of them. */
  vanish(f, wait = 0) { const G = this.G; if (f.dead || f.leaving) return; f.leaving = true; G.after(wait, () => G.during(.9, (dt, t) => { if (f.dead) return; f.body.u.uGone.value = Math.min(1, (t ?? 0) / .8); }, () => { if (f.dead) return; f.dead = true; const i = G.foes.indexOf(f); if (i >= 0) G.foes.splice(i, 1); if (f.lamp) G.stage.lights.remove(f.lamp); f.body.u.uGone.value = 0; G.wardrobe.give(f.body); })); }

  // ------------------------------------------------------------------------------------------- words
  /** What only somebody can hear who has done something for it ({ if: flag }) is left out for everybody else. */
  heard(L) { const { flag: F, done: D } = tales(this.s); return list(L).filter((l) => (!l?.if || F[l.if] || D[l.if]) && !(l?.ifnot && (F[l.ifnot] || D[l.ifnot]))); }
  /** Lines, one after another. o: dflt (who says what has no name to it), hold (the hero stays), eaves (nobody turns to him), title and opts and pick (two or three cards at the end), letter, slow (seconds a line), mail, done. */
  say(L, o = {}) {
    const s = this.s, C = CLASSES[s.cls].name, W = { cls: C.toLowerCase(), boss: FOES[this.G.place.guardian]?.name || '', place: this.G.place.name.replace(/^The /, 'the '), name: s.name || C }, T = { ...o, i: -1, t: 0, cast: new Set(), L: this.heard(L).map((l) => lineOf(l, o.dflt || 'it')).filter((l) => l.say).map((l) => ({ ...l, say: fill(l.say, W).replace(/^./, (c) => c.toUpperCase()) })) }; for (const l of T.L) T.cast.add(l.who); if (o.total) T.pace = Math.max(1, o.total / T.L.reduce((a, l) => a + READ(l.say), 0));
    if (!T.L.length && !T.opts && !T.letter) { o.done?.(); return; } this.words.push(T); if (!this.talk) this.turn();
  }
  get talking() { return !!this.talk; }
  turn() { const T = this.talk = this.words.shift() || null; if (!T) { this.G.hud?.speech?.(null); return; } if (T.opts || T.hold) this.G.input.to = null; if (T.opts || T.hold || this.G.town) this.G.hud?.hushOver?.(); this.G.town?.quiet?.(); this.next(); }
  who(id) { return id === 'hero' ? this.G.hero : this.body(id); }
  next() {
    const T = this.talk, G = this.G; if (!T) return; T.i++; const l = T.L[T.i], hud = G.hud; for (const p of T.was || []) if (p.held9) { p.held9 = false; p.turnTo?.(p.act?.[0] || 'stand'); } T.was = [];
    if (l) { T.t = READ(l.say) * (T.pace || (this.s.auto ? .85 : 1)); const p = T.speaker = this.who(l.who); if (G.town && T.hold && !T.eaves && !this.view) for (const id of T.cast) { const q = this.who(id); if (q && q !== G.hero && q.body && q.wait !== undefined && !q.turnTo) q.shopping = T.t + .5; } /* whoever is part of it stays turned to the hero while the hero answers */ if (p && p !== G.hero && p.body) { if (G.town && p.wait !== undefined && !p.turnTo) { if (!T.eaves && !this.view) p.shopping = T.t; } else if (p.turnTo && !p.with) { p.turnTo(l.act || 'talk'); p.held9 = true; T.was.push(p); } } if (!T.mail && !T.departed) G.audio?.speak?.(T, l.who, p || BOOK.PEOPLE[l.who], l.say, this.s.cls); G.audio?.tune?.duck(T.t); hud?.speech?.(T, l, speakerName(l.who, this.at)); return; }
    G.audio?.hushLine?.(T);
    if (T.letter?.quill && !T.read) { T.read = true; T.t = this.s.auto ? 8 : 14; hud?.quill?.(T.letter, (path) => { tales(this.s).stroke = path; this.save(); T.t = 1.6; T.drawn = true; }); return; }
    if (T.letter && !T.read) { T.read = true; T.t = 3 + ['text', 'own', 'coal', 'back', 'more'].reduce((a, k) => a + (T.letter[k]?.length || 0), 0) * .048; hud?.scroll?.(T.letter, T.t); G.sound('step', G.hero.x, G.hero.z, .4); return; }
    if (T.opts && !T.asked) { T.asked = true; T.t = T.all = Math.min(T.sec || 12, this.s.auto ? 10 : 99); T.shown = 0; hud?.choose?.(T); if (!hud) this.pick(Math.max(0, T.opts.findIndex((o) => o.usual))); return; }
    this.talk = null; T.done?.(); if (!this.talk) this.turn();
  }
  pick(i, hand) { const T = this.talk; if (!T?.asked || T.picked) return; T.picked = true; this.G.hud?.chose?.(i, hand); this.talk = null; T.pick?.(i); T.done?.(); if (!this.talk) this.turn(); }
  /** A finger on the strip: the next line. Held: all of it is heard. */
  tapped(whole) { const T = this.talk; if (!T || T.asked || (T.letter?.quill && T.read && !T.drawn)) return; if (whole) T.i = T.L.length - 1; this.next(); }
  /** A line in passing, over the head of whoever says it: a text, [who, text] or { who, say }. */
  over(p, l) { if (Array.isArray(l)) l = { who: l[0], say: l[1] }; if (l && typeof l === 'object') { p = this.who(l.who) || p; l = l.say; } if (l) {
      this.G.hud?.above?.(p, l);
      if (p?.id && p !== this.G.hero && typeof l === 'string') this.G.audio?.field?.passing(this.G, p.id, p, l);
    } }

  // ------------------------------------------------------------------------------------------- who asks, and what is answered
  /** The hero stands before whoever wants something. */
  hear(a) {
    if (a.off || a.on) return; a.on = true; const q = a.q, s = this.s, at0 = placeOf(q, q.steps, 0), far = at0 !== this.at ? at0 : null, P = PLACES[far]; if (a.t) a.t.touch(); this.lastBy = typeof q.by === 'string' ? q.by : null;
    const lines = [...(a.t && q.by.line ? [['it', q.by.line]] : []), ...q.offer];
    const scene = { dflt: a.t ? 'it' : q.by, hold: true, title: q.name, long: q.long, partner: a.p };
    if (a.taken) {
      a.off = true;
      this.say(lines, { ...scene, done: () => this.open(q.id) });
      return;
    }
    this.say(lines, { ...scene, sec: s.auto ? 7 : 11, opts: [{ name: (q.yes || 'I will see to it').replace(/\.$/, ''), place: P ? far : undefined, line: q.steps[0].do === 'wait' ? 'Finish other areas first' : (P || this.G.place).name, usual: true }, { name: (q.no || 'Not today').replace(/\.$/, ''), line: 'Decide later' }], pick: (i) => { a.off = true; if (i) { this.no.add(q.id); return; } if (tales(s).open[q.id] || (!this.G.onlyQuest && !offers(s, this.at).includes(q))) return; take(s, q); this.save(); this.G.sound('chime', this.G.hero.x, this.G.hero.z, .6, .8); this.G.hud?.sworn?.(q); this.open(q.id); } });
  }
  /** Everything a hand could be laid on just now. */
  *goals() { for (const v of this.visits) if (!v.off) yield { v, g: this.before(v.p), p: v.p }; for (const a of this.asks) if (!a.off && !a.on) yield { a, g: a.p ? this.before(a.p) : a.t, long: a.long, p: a.p }; for (const H of this.live) { if (H.off) continue; const L = H.goals?.() || [H.goal?.(this.G.hero)]; for (const g of L) if (g) yield { H, g, long: H.w.q.long, p: g.of }; } }
  touch(c) { if (c.v) c.v.go(); else if (c.a) this.hear(c.a); else if (!c.H.off) c.H.reach?.(c.g); }

  // ------------------------------------------------------------------------------------------- nobody holds the reins
  /** Is it this one's turn: in this room, in one that has been walked through, or worth going back for? */
  due(g, h) { const G = this.G, A = G.A; if (g.now || G.over || G.town) return true; const d = hyp(g.x - h.x, g.z - h.z); if (d > 60) return false; const at = (x, z) => A.at(Math.floor(x / U), Math.floor(z / U)), r = at(g.x, g.z), m = at(h.x, h.z); if (d < 13 && (r === m || G.nav.clear(h.x, h.z, g.x, g.z))) return true; if (r === A.path[0]?.id) return true; for (let i = 0; i < G.leg; i++) if (G.route[i]?.id === r) return true; return r >= 1000 && d < 13; }
  /** Allow one retry per target on a visit. A long walk to the exit must not
      restart the same failed trip every time a cooldown expires. */
  defer(g, delay = 40) {
    this.retries.set(g, this.retries.has(g) ? Infinity : this.G.t + delay);
    this.g = this.aimed = null;
  }
  blocked(g) {
    const until = this.retries.get(g);
    return until != null && (until > this.G.t || this.G.portal?.ask === false);
  }
  /** The same decision at the portal and on the road (the owner's word): whoever has something to give is
      heard, side quests are worked through in the order they were taken, and the main story waits until
      none is left. A visit can be the only way to open the next step of an accepted quest. */
  destination(h) {
    const G = this.G, row = Object.keys(tales(h.save).open);
    let best = null, rank = Infinity, distance = Infinity, waits;
    for (const c of this.goals()) {
      const { g, H, a } = c;
      if (this.blocked(g) || (g !== this.g && !this.due(g, h))) continue;
      if (a && !a.taken && G.portal?.ask === false) continue; // the guardian's doors have already been offered
      if ((H?.w.e.do === 'order' || H?.w.e.do === 'rota') && g !== H.goal()) continue;
      // Finish a vigil in place, whoever's it is. Do not step into a lair while another local task is within reach.
      const on = H?.stay && H.on, turn = Math.max(0, row.indexOf(H?.id ?? a?.q.id)) / 1e3;
      if (H && c.long && !on && !G.onlyQuest && (waits ??= held(h.save))) continue;
      const priority = on ? 0 : c.v ? 1 : a ? (a.taken ? 4 + turn + (c.long ? .5 : 0) : 5) : (H.w.e.do === 'lair' ? 3 : 2) + (c.long ? 4 : 0) + turn;
      const d = hyp(g.x - h.x, g.z - h.z) - (g === this.g ? 3 : 0) + (g.now ? 25 : 0);
      if (priority < rank || (priority === rank && d < distance)) { best = c; rank = priority; distance = d; }
    }
    return best;
  }
  /** The watchdog samples this alongside kills and pickups. Waiting here is the objective. */
  get timer() {
    for (const H of this.live) {
      if (H.off) continue;
      if (H.stay && H.on) return H.t;
      if (H.w.e.do === 'listen' && !H.near && H.age < 22 && this.aimed === H.at) return H.age;
    }
  }
  /** What to do when nobody is left to fight. A direction, null (stand), or undefined (nothing here for me). */
  errand(h, dt) {
    if (!this.ready || h.dead) return undefined; const G = this.G, T = this.talk; if (T?.hold && !T.departed && !T.eaves && !G.boss) { const l = T.L[Math.min(T.i, T.L.length - 1)], p = l && this.who(l.who), q = p && p !== h ? p : [...T.cast].map((k) => this.who(k)).find((v) => v && v !== h); if (!this.view && q && hyp(q.x - h.x, q.z - h.z) < 8) h.face(q.x, q.z); this.busyAt = G.t; return null; } if (T?.eaves && !T.departed) { this.busyAt = G.t; return null; }
    const b = this.destination(h); this.aimed = b?.g; if (!b) { this.g = null; return undefined; } this.busyAt = G.t; if (b.p) G.town?.hurry(b.p); G.aim = b.p?.name ? `To ${b.p.name.replace(/,? (the|of) .*/, '')}` : 'Keeping a promise'; const g = b.g, d = hyp(g.x - h.x, g.z - h.z);
    // Being within arm's reach on the other side of a wall is not an interaction.
    const close = d < (g.r || 1.15) && G.nav.clear(h.x, h.z, g.x, g.z);
    const beside = b.p && hyp(b.p.x - h.x, b.p.z - h.z) < 1.7 && G.nav.clear(h.x, h.z, b.p.x, b.p.z);
    if (close || beside) { const p = b.p || (b.H?.p && b.H.at === g ? b.H.p : g); if (hyp(p.x - h.x, p.z - h.z) > .2 && !g.now) h.face(p.x, p.z); if (this.talk && (b.a || b.v || b.p)) return null; if (b.p && !b.p.body && (G.town?.all.includes(b.p) || [...this.people.values()].includes(b.p)) && (b.p.look9 = (b.p.look9 || 0) + dt) < 3) return null; /* nobody listens to an empty place */ this.g = null; this.touch(b); return null; }
    if (this.g !== g || hyp(this.gx - g.x, this.gz - g.z) > 1.2) {
      this.g = g; this.gx = g.x; this.gz = g.z; this.gf = G.nav.field(g.x, g.z, this.gf); this.gm = Infinity; this.gs = 0;
    }
    // A detour round a wall can lead away from the objective for a long time.
    // Measure the path still to walk. Never interact through that wall.
    const left = this.gf[G.nav.i(h.x, h.z)];
    if (left < this.gm - .3) {
      // Selecting a new goal is not progress. Only credit a shorter walk on the same field.
      if (this.gm < 1e8) this.walkedAt = G.t;
      this.gm = left; this.gs = 0;
    }
    else if ((this.gs += dt) > 14) {
      this.g = null;
      if (d < 4 && G.nav.clear(h.x, h.z, g.x, g.z)) this.touch(b);
      else this.defer(g);
      return null;
    }
    const o = this.vo ||= { x: 0, z: 0 }; if (d < 9 && G.nav.clear(h.x, h.z, g.x, g.z)) { o.x = (g.x - h.x) / d; o.z = (g.z - h.z) / d; } else { G.nav.down(this.gf, h.x, h.z, o); if (!o.x && !o.z) { this.defer(g); return undefined; } } if (G.town) { o.x *= .85; o.z *= .85; } return o;
  }
  get busy() { const G = this.G; return !!this.talk || G.t - (this.paidAt ?? -99) < 4.5 || (G.over && G.t - this.busyAt < .6); }
  /** The hero can cross the portal while chasing loot, fighting or walking to a person.
      Count only things Auto can actually do here, never a kill quota or a future wait. */
  get pending() {
    const G = this.G, h = G.hero;
    if (!h.save.auto || h.manual > 0 || h.grip > 0) return false;
    if (!this.ready || this.hubDue) return !!G.town && !this.gone;
    if (G.over && this.late.length) return true;
    // A lamp circle sometimes has no unlit target while its timer is still running.
    if (this.live.some((H) => !H.off && (H.won || H.drops || (H === this.duel && H.out) || (H.on && H.w.e.do === 'rota')))) return true;
    const c = this.destination(h);
    // An offer holds the portal too: whoever asks here is heard before the hero leaves. One that cannot
    // be reached is let go after two tries (defer), and none is made once the doors stand open.
    return !!c;
  }

  // ------------------------------------------------------------------------------------------- every frame
  update(dt, real) {
    const G = this.G, h = G.hero; if (!this.ready || !G.live) return; if (this.guest !== h.save) { this.reset(); return; }
    if (this.hubDue) this.collectHub();
    // A change to manual control must not leave a local objective waiting
    // for a visit that Auto was going to make. Keep its conversation available.
    if (this.waitingForAuto && !h.save.auto) {
      this.waitingForAuto = false;
      for (const a of this.asks) if (a.taken && !a.off) this.open(a.q.id);
    }
    this.t += dt; if (this.s.auto && !G.onlyQuest && G.portal?.ask !== false && (this.moreT = (this.moreT ?? 2) - dt) < 0) { this.moreT = 2; if (this.returning) this.collectHub(); else this.more(); } /* a level, a word given or a guardian fallen may have brought somebody new: on Auto they are seen as they appear */ if ((this.look9 = (this.look9 || 0) - dt) < 0) { this.look9 = .2; if (G.town && !this.called9) { this.called9 = true; for (const c of this.goals()) if (c.p) G.town.hurry(c.p); } const N = G.foes.filter((f) => !f.asleep && !f.dead && hyp(f.x - h.x, f.z - h.z) < CALM); this.hid = N.some((f) => hyp(f.x - h.x, f.z - h.z) < 2.5 || G.nav.clear(f.x, f.z, h.x, h.z)) ? 0 : (this.hid ?? 9) + .2; this.calm = !(G.boss && !G.boss.dead) && (!N.length || this.hid > 4); }       // whoever is awake behind a wall and does not come in four seconds is not coming
    for (const p of this.people.values()) p.update(dt); for (const t of this.things) t.update(dt); for (const H of this.live.slice()) if (!H.off) H.update?.(dt); if (G.town && this.talk) G.town.hush = Math.max(G.town.hush || 0, 2.5);
    this.rough = this.calm ? 0 : (this.rough || 0) + real;
    const T = this.talk, V = G.vigil, still = !!V.now || !!G.hud?.lord?.on || h.dead || (!!T?.hold && this.rough > .7 && this.rough < 25); if (still !== this.still) { if (still && T) G.audio?.hushLine?.(T); this.still = still; G.hud?.hold9?.(still); } if (T && !still && !this.held) {
      // A foe that never comes closer must not freeze an unanswered card indefinitely.
      const unattended = this.s.auto && !(h.manual > 0 || h.grip > 0) && this.rough >= 25;
      if (!T.asked || ((this.calm || unattended) && !V.held)) T.t -= real; if (T.asked) G.hud?.clock?.(T.t / T.all, T.t); if (T.t <= 0) { if (T.asked) this.pick(Math.max(0, T.opts.findIndex((o) => o.usual))); else this.next(); } }
    if (this.far && !T && !still && this.calm && this.t > 2.6 && this.asks.length) { const a = this.asks.find((a) => !a.off && !a.on); if (a && (G.over || !G.boss)) this.hear(a); }          // nobody has time to walk over here: one is called to from where they stand
    if (G.town && this.at === 'herrington_hollow') this.slip(dt); if (this.since) for (const [p, L] of this.since) this.anew(p, L);
    // by hand: whatever one walks into, and whoever one stops in front of
    if ((h.manual > 0 || !this.s.auto) && this.calm && !h.dead && !(G.town?.stop?.blessing && !G.town.stop.done) /* the smith says welcome before he asks for anything */) for (const c of this.goals()) { const p = c.p, d = p ? hyp(p.x - h.x, p.z - h.z) : hyp(c.g.x - h.x, c.g.z - h.z); if (p ? d < 2.3 && (h.stopped || this.want === p) && !this.talk : d < (c.g.r || 1.3)) { this.want = null; this.touch(c); break; } }
    if (this.calm && !T && !still && (this.gab = (this.gab ?? 6) - dt) < 0) { this.gab = 1.2; for (const [id, p] of this.people) if (p.greet <= 0 && p.say?.length && hyp(p.x - h.x, p.z - h.z) < EARS + 1.6 && !this.asks.some((a) => a.p === p && !a.off)) { p.greet = 40; this.gab = 7; const l = (Math.random() < .6 && G.audio?.field?.remark(id)) || p.say[(p.told = ((p.told ?? -1) + 1) % p.say.length)]; if (l) this.over(p, l); break; } }
  }
  /** What the Hollow lets slip about a Tuesday: each of them one thing, once, about themselves; two on a visit at most. Whoever has heard eight has worked it out (chapter 11 knows it). */
  slip(dt) {
    if (this.talk || !this.calm || (this.slipT = (this.slipT ?? 9) - dt) > 0) return; this.slipT = 1.1; const s = this.s, t = tales(s), S = (t.slips ||= {}), h = this.G.hero; if ((this.slipped || 0) >= 2 || t.done.l_tuesday) return;
    for (const q of BOOK.TUESDAY) { if (S[q.who] || (q.after && !t.done[q.after])) continue; const p = this.body(q.who); if (!p || hyp(p.x - h.x, p.z - h.z) > 7 || this.asks.some((a) => a.p === p && !a.off) || this.live.some((H) => H.p === p)) continue; S[q.who] = 1; this.slipped = (this.slipped || 0) + 1; this.slipT = 26; if (Object.keys(S).length >= SLIPS) t.flag.you_knew = 1; this.say([[q.who, q.text]]); this.save(); return; }
  }
  /** Whoever lives here has something new to say since one did something for them. */
  anew(p, L) { const h = this.G.hero, d = hyp(p.x - h.x, p.z - h.z); if (d > 4.2) { p.near9 = false; return; } if (p.near9 || this.talk || !this.calm || this.G.t - (this.paidAt ?? -99) < 7 || p.shopping || (p.greet9 || 0) > this.t || this.asks.some((a) => a.p === p && !a.off)) return; p.near9 = true; p.greet9 = this.t + 45; const l = L[(p.told = ((p.told ?? -1) + 1) % L.length)]; if (l) this.G.town.say(p, typeof l === 'string' ? l : Array.isArray(l) ? l[1] : l.say, undefined, true); p.greet = 20; }
  /** Another hero has been chosen in the hall while this place stood. */
  reset() { this.waitingForAuto = this.hubDue = false; this.called9 = false; this.g = this.aimed = null; this.walkedAt = undefined; this.retries = new WeakMap(); this.t = 0; this.paidAt = null; this.busyAt = -9; const G = this.G, was = this.people; this.clear(); this.gone = false; void was; this.used = []; this.asks = []; this.late = []; this.visits = []; this.slipped = 0; this.since = null; this.duel = null; this.no.clear(); this.talk = null; this.words = []; this.live = []; if (BOOK.ready) this.host(); void G; }
  get eye() { if (this.view) return this.G.stage.w > this.G.stage.h ? .8 : 1.02; const T = this.talk; return T?.hold && !T.departed && !T.eaves && this.calm ? .74 : T?.eaves && !T.departed ? .88 : 1; }
  /** The picture leans towards whoever is speaking. */
  look(st) { if (this.view) { const v = this.view, y = st.yaw, k = st.w > st.h ? 1.7 : .8; st.aim.x += (v.x + Math.sin(y) * k - st.aim.x) * .9; st.aim.z += (v.z + Math.cos(y) * k - st.aim.z) * .9; return; } const T = this.talk; if (!T?.hold || T.departed || !this.calm) return; const h = this.G.hero, p = [...T.cast].map((k) => this.who(k)).find((v) => v && v !== h); if (p && hyp(p.x - h.x, p.z - h.z) < 11) { const d = hyp(p.x - h.x, p.z - h.z) || 1, k = Math.min(T.eaves ? .6 : .45, (st.w < st.h ? 1.25 : 3.4) / d); /* on a tall screen there are three metres to either side: whoever leans further loses both */ st.aim.x += (h.x + (p.x - h.x) * k - st.aim.x) * .9; st.aim.z += (h.z + (p.z - h.z) * k - st.aim.z) * .9; } }
  /** A step that waits for a finger, wherever it comes down. */
  beat() { for (const H of this.live) if (H.tap?.()) return true; return false; }
  /** A finger on somebody, or on something that lies there: the hero goes. */
  tap(px, py) { if (this.beat()) return true;
    if (!this.ready || !this.G.live) return false; const G = this.G, st = G.stage, k = innerWidth / st.w; let b = null, m = 60; for (const c of this.goals()) { const q = c.p || c.g; for (const y of [.4, 1.4]) { st.screen(q.x, y, q.z, SP); const d = hyp(SP.x * k - px, SP.y * k - py); if (!SP.off && d < m) { m = d; b = c; } } } if (!b) return false; const g = b.g; this.want = b.p || null; G.sound('ui', g.x, g.z, .4); if (hyp(g.x - G.hero.x, g.z - G.hero.z) < (g.r || 1.3) + .4) { this.touch(b); return true; } G.input.to = { x: g.x, z: g.z, t: 0, who: b.p }; return true;
  }
  /** What hangs over heads and lies on the small map: { x, y, z, long, ask }. */
  marks() { const L = this.L9 ||= []; L.length = 0; for (const v of this.visits) if (!v.off) L.push({ x: v.p.x, z: v.p.z, y: 2.15, long: v.long }); for (const a of this.asks) if (!a.off) { const p = a.p || a.t; L.push({ x: p.x, z: p.z, y: a.p ? 2.15 * (p.who?.size || 1) : .95, long: a.long, ask: true }); } for (const H of this.live) { if (H.off) continue; const M = H.marks ? H.marks() : [H.goal?.(this.G.hero)]; for (const p of M) if (p) L.push({ x: p.x, z: p.z, y: p.act ? 2.15 : 1.05, long: H.w.q.long }); if (H.live) for (const f of H.live) if (!f.dead && !f.asleep) L.push({ x: f.x, z: f.z, y: 2.3 * f.scale, long: H.w.q.long, foe: true }); } return L; }
}
