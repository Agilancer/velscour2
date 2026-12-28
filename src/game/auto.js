// What a hero has in mind whom nobody steers. How they fight is in hero.js, where they walk in game.js and live/folk.js, what they trade in trade.js; here is what holds it together:
// which place comes next, what is worn of what lies in the bag, what the page says they are about, and the hand on the collar when they stand about for no reason.
import { PLACES, HOME, onward, open, fallen } from '../data/places.js';
import { all, tales } from '../quest/ledger.js';
import { leaving, hollow } from './trade.js';
import { SLOTS } from '../data/items.js';

const hyp = Math.hypot;
// ------------------------------------------------------------------------------------------- where to
/** What each place is worth walking to: the road onwards by itself; a promise that can be moved on there, more the longer it waits and less each time it was tried in vain; the captain's money.
    from: where one stands. Gives back the best (to), all of them (by) and the best that is neither the next one nor home (else), each { id, v, q (the promise it is for), n (how many of them) }. */
export function bound(s, from = s.at) {
  const H = hollow(s), t = tales(s), town = PLACES[from]?.town, next = town ? leaving({ ...s, hollow: { ...H, deed: null } }) : PLACES[from] && !PLACES[from].lair ? onward(from) : leaving(s), V = {}, at = (id) => (V[id] ||= { id, v: 0, q: null, n: 0, top: 0 });
  at(next).v = 1.6 + .8 * (H.astray || 0);                                                          // who has gone back twice for somebody goes on once
  for (const w of all(s)) { if (!w.at || !PLACES[w.at] || PLACES[w.at].lair || !open(s, w.at) || (town && w.at === from)) continue; const k = ((w.q.long ? 3 : 1) + Math.min(1.5, (t.n - (w.o.at || 0)) * .25)) / (1 + .8 * (w.o.went || 0)) * (w.at === from ? .6 : 1), P = at(w.at); P.v += k; P.n++; if (k > P.top) { P.top = k; P.q = w.q; } }
  const d = H.deed; if (d && !d.done && PLACES[d.id] && open(s, d.id) && (fallen(s)[d.id] || 0) <= d.n) at(d.id).v += 2;
  const L = Object.values(V).sort((a, b) => b.v - a.v); return { to: L[0], by: V, else: L.find((o) => o.q && o.id !== next && o.id !== from && o.id !== HOME) || null };
}
/** Told of every place that is entered (game.js, load): the promises that brought the hero here have been tried once more, and a road back is counted against the road on. */
export function came(s, place) { for (const w of all(s)) if (w.at === place.id) w.o.went = (w.o.went || 0) + 1; if (!place.town && !place.lair) { const H = hollow(s); H.astray = fallen(s)[place.id] ? (H.astray || 0) + 1 : 0; } }

// ------------------------------------------------------------------------------------------- the one who watches
const ROAD = 'Clearing the way', FELL = 'Picking up what fell', STANDS = 3, AT_ONCE = new Set(['', 'Listening', 'You lead', 'Fighting the guardian', 'Getting up again', 'Choosing a door']);          // every line stands three seconds, except where somebody would be told something untrue about what matters
const STILL = 6, IDLE = 75, SCENE = 45;                                                                          // so long may a hero stand about; so long may nothing at all come of what they do; so long may they stand and watch what goes on by the road
export class Mind {
  constructor(G) { this.G = G; this.line = ''; this.moves = 0; this.begin(); }
  /** A new place, or another hero. */
  begin() { Object.assign(this, { still: 0, slow: 0, wait: 0, was: 0, ax: 1e9, az: 1e9, sum: '', key: null, heap: [], lookT: 0, next: '', nextT: 0 }); }
  /** Auto has been pressed: whatever the hand had begun is let go, and the hero sets about it now, not in five seconds. */
  wake() {
    const G = this.G, h = G.hero, I = G.input; Object.assign(I, { to: null, foe: null, fire: false }); h.manual = h.grip = 0; h.pauseT = 0; if (G.town) { G.town.idle = 0; G.town.goTo = null; } this.begin(); if (h.save.autoSkills && h.save.pts > 0) { h.spend(); h.loadout(); h.refresh(); }
  }
  /** What was too small a gain yesterday may be the better thing since the hero has risen or wears something else beside it: then the whole bag is weighed again, one thing to a picture. */
  judge(h, s) {
    const key = s.lvl + ' ' + SLOTS.map((k) => s.gear[k]?.id).join(); if (key !== this.key) { this.key = key; this.heap = s.bag.slice(); } const it = this.heap.pop(); if (!it || h.form || h.changed || !s.bag.includes(it) || !(h.better(it) > .012)) return; const old = s.gear[it.slot]; h.wear(it); if (old && old.id > 9) s.bag.push(old); this.G.hud?.got?.(it, true);
  }
  /** Is somebody striking, speaking or asking just now? Then standing still is no idleness. */
  busy() { const G = this.G, h = G.hero, T = G.town; return h.dead || !!G.pose || !!G.vigil.now || !!G.quests?.talk || !!T?.stop?.here || (!!h.tgt && !h.tgt.dead) || h.busy > 0 || (h.breath > 0 && h.breath < 7) || h.pauseT > 0 || (!!G.wayside?.cur && this.slow < SCENE) || G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - h.x, f.z - h.z) < 9); }
  update(dt) {
    const G = this.G, h = G.hero, s = h?.save; if (!s || !G.live) return; this.say(dt); if (!s.auto || h.manual > 0 || h.grip > 0) { this.still = this.slow = 0; return; }
    if (s.autoGear && !G.boss && !(h.tgt && !h.tgt.dead)) this.judge(h, s);
    if ((this.lookT -= dt) > 0) return; const d = .5 - this.lookT; this.lookT = .5; const own = !G.over && (G.train || G.siege || G.ship || G.lair);          // a train, a wall, a ship and a lair have a clock of their own until they are won
    if (hyp(h.x - this.ax, h.z - this.az) > 1.5 || this.busy()) { this.ax = h.x; this.az = h.z; this.still = 0; } else this.still += d;
    const sum = [s.kills, G.leg, Math.round(s.gold), s.xp, s.bag.length, G.town?.list.length, G.portal ? 1 : 0, G.boss ? Math.round(G.boss.hp) : 0, h.tgt ? Math.round(h.tgt.hp) : 0, ...Object.values(s.tales?.open || {}).map((o) => o.i + '.' + o.n)].join(); if (sum !== this.sum || G.quests?.talk || G.vigil.now || h.dead) { this.sum = sum; this.slow = 0; } else this.slow += d;
    if (own || (G.over && !G.portal && !G.town && (this.wait += d) < 30)) { this.still = this.slow = 0; return; }          // between the guardian's last breath and the portal there is nothing to do but to look
    if (this.still > STILL || this.slow > IDLE) this.shove(this.still > STILL ? 'stood still' : 'came to nothing');
  }
  /** First everything is thought over again; if that does not help, the hero is set down where the way goes on. */
  shove(why) {
    const G = this.G, h = G.hero, twice = this.was && G.t - this.was < 25; this.was = G.t; this.still = this.slow = 0; G.goal = null; h.ff = null; h.shun = h.tgt ? { u: h.tgt, t: G.t + 9 } : h.shun; h.tgt = null; const q = G.quests?.aimed; if (q) { q.gave = G.t + 60; G.quests.g = null; } const w = G.wayside?.cur; if (w) w.roam = true; /* what goes on by the road goes on without him */ if (G.town) G.town.stop = null; console.info('auto:', why, G.place.id, h.x.toFixed(1), h.z.toFixed(1), `"${this.line}"`); if (!twice) return; this.moves++;
    if (G.over && !G.portal && !G.town) { G.openPortal(h.x + 2, h.z); console.info('auto: and there was no portal'); return; } const r = G.route?.[G.leg], to = G.portal || (r && { x: r.cx, z: r.cz }) || G.A.end, p = to && G.nav.free(to.x + 1.2, to.z + 1.2, 8); if (!p) return; console.info('auto: carried to', p.x | 0, p.z | 0); G.vfx.here?.(h.x, h.z, .8); h.x = p.x; h.z = p.z; h.vx = h.vz = 0; this.was = 0;
  }
  // ----------------------------------------------------------------------------------------- what it says
  /** What the hero is about, for the line under the name (ui/hud.js). It is said once it has been true for a moment, so that nobody has to read it twice a second. */
  say(dt) {
    const now = this.about(); if (now !== this.next) { this.next = now; this.nextT = 0; } else this.nextT += dt; this.lineT = (this.lineT || 0) + dt; if (now === this.line) return;
    const at = AT_ONCE.has(now) || !this.line; if (this.nextT > (at ? .05 : .7) && (at || this.lineT > STANDS)) { this.line = now; this.lineT = 0; }
  }
  /** The purpose, not the target. Common foes, a jar and the gold at one's feet do not change it: a sentence in the corner of the eye that changes every two seconds is looked at every two seconds, and says less for it. */
  about() {
    const G = this.G, h = G.hero, s = h.save, T = G.town, S = T?.stop, q = h.tgt && !h.tgt.dead && !T ? h.tgt : null, W = !T && G.wayside?.cur;
    if (!s.auto) return ''; if (h.dead) return 'Getting up again'; if (h.manual > 0 || h.grip > 0) return 'You lead'; if (G.quests?.talk?.hold) return 'Listening'; if (G.choosing) return 'Choosing a door';
    if (S?.here && hyp(S.x - h.x, S.z - h.z) < 2) return S.now || 'Trading'; if (q && q === G.boss) return 'Fighting the guardian';
    if (q?.champion) { const n = q.name || `the ${(q.F?.name || '').replace(/^the /i, '')}`; return n.length < 19 && n !== 'the ' ? `Fighting ${n}` : 'Fighting a champion'; }
    const K = G.quests?.talk; if (K && !K.eaves && K.cast?.has('it') && !W) return 'Keeping a promise'; /* what is read there belongs to it */
    if (W) { const w = W.data.fam === 'ask' || W.data.big ? Object.values(W.data.who || {})[0]?.name : ''; return w && W.far() < W.R + 2 ? `Standing by ${w}` : 'Seeing what it is'; }          // one line from the first word to the last
    if (h.breath > 0 && h.breath < 7) return 'Catching breath'; return q && (!G.aim || G.aim === FELL) ? ROAD : G.aim || '';
  }
}
