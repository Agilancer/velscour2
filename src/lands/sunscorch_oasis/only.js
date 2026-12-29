// What happens only in Sunscorch Oasis: the third well. Every now and then its wheel turns by itself and a bucket comes up, empty and washed. Whoever stands by puts in something he does not need (the plainest thing in his bag; a coin, if he has nothing plain), and down it goes. The next time he is in town there is something else in the bucket, and it is better than what he gave. Nobody asks.
// While the wheel turns the whole market looks the other way and finds something to do. On his own the hero walks past it like everybody else; whoever plays may walk up to it or touch the bucket.
// Kept in the save: s.well = { q, lvl, name, at } what lies down there, and since which visit.
import { spin } from '../../world/drop.js';
import { makeItem, RARITY, worth, score } from '../../data/items.js';
import { hollow } from '../../game/trade.js';
const rnd = (a, b) => a + Math.random() * (b - a), hyp = Math.hypot, TURN = .36, UP = 3.2, STAY = 9;
const GIVEN = ['Come back next visit. It usually sends a little something up.', 'What\'d you put in there? On second thought, don\'t tell me.', 'Best keep your fingers clear when that bucket drops.', 'Never once had to wash a plate in this town.'], GOT = ['That\'s for last time. Always pays its debts.', 'Wipe that off on the sand. That isn\'t water.', 'My uncle sent down his ring. We got a better uncle.', 'Still warm, is it? Put it away before it cools.'], SEEN = ['Eyes off the well, love.', 'What a lovely sky. Let\'s all admire it.', 'Help me count the melons. Eyes over here.'];
export class Third {
  constructor(G) { this.G = G; this.wait = rnd(7, 11); this.a = 0; this.n = 0; this.turn = spin('v_awn_turn'); this.turn.value = 0; this.no = (e) => this.tapped(e); addEventListener('pointerdown', this.no); const p = this.well = G.A.town.middle; this.up = p ? G.A.heights.at(p.x, p.z) : 0; }
  clear() { removeEventListener('pointerdown', this.no); this.free(); this.turn.value = 0; }
  free() { for (const q of this.held || []) { q.busy = false; q.held = 0; } this.held = null; }
  get bucket() { return this.B ||= this.G.A.props.find((p) => p.m === 'v_awn_wheel')?.parts?.find((p) => p.m === 'v_awn_bucket'); }
  tapped(e) { const k = this.k, p = this.well, st = this.G.stage; if (!k || k.on !== 'stay' || !p) return; const q = st.screen(p.x, 1.4 + this.up, p.z, {}), s = innerWidth / st.w; if (hyp(q.x * s - e.clientX, q.y * s - e.clientY) < 90 && hyp(this.G.hero.x - p.x, this.G.hero.z - p.z) < 9) this.deal(); }
  begin() { const G = this.G, p = this.well; this.k = { on: 'up', t: 0, tooth: 0 }; this.held = []; for (const q of G.town.all) if (q.body?.rig && !q.sits && q.k !== 'beast' && !q.shopping && hyp(q.x - p.x, q.z - p.z) < 19) { q.busy = true; q.vx = q.vz = 0; q.held = 12; q.yaw = Math.atan2(q.x - p.x, q.z - p.z) + rnd(-.3, .3); this.held.push(q); } const near = this.held.filter((q) => hyp(q.x - G.hero.x, q.z - G.hero.z) < 11)[0]; if (near) G.town.say(near, SEEN[this.n % SEEN.length]); }
  /** What the hero can best do without: the plainest thing he carries, and never one that is worth having. */
  spare() { const s = this.G.hero.save; return s.bag.filter((it) => it.q <= 2 && !it.power && !it.kept && it !== this.fresh).sort((a, b) => a.q - b.q || score(a) - score(b))[0] || null; }
  deal() {
    const G = this.G, h = G.hero, s = h.save, H = hollow(s), p = this.well, k = this.k, y = 2.1; k.on = 'down'; k.t = 0; const old = s.well; let said = GIVEN;
    if (old && old.at !== H.visits) { const it = makeItem(G.rnd || Math.random, { cls: s.cls, lvl: s.lvl, find: 50, min: Math.min(4, (old.q || 0) + 1) }), on = h.take(it); this.fresh = it; G.hud?.got(it, on); G.float(p.x, y + .7, p.z, it.name, RARITY[it.q].css, 17); G.sound('coin', p.x, p.z, .7); s.well = null; said = GOT; h.refresh?.(); }
    if (!s.well) { const it = this.spare(), n = Math.max(1, Math.round(worth({ lvl: s.lvl, q: 0 }) * .5)); if (it) { s.bag.splice(s.bag.indexOf(it), 1); s.well = { q: it.q, lvl: it.lvl, name: it.name, at: H.visits }; G.after?.(.7, () => G.float(p.x, y, p.z, `Into the well: ${it.name}`, '#b9c4ee', 14)); } else if (s.gold >= n) { s.gold -= n; s.well = { q: 0, lvl: s.lvl, name: 'a coin', at: H.visits }; G.after?.(.7, () => G.float(p.x, y, p.z, `Into the well: ${n} gold`, '#b9c4ee', 14)); } }
    G.sound('awntake', p.x, p.z, 1); this.saying = said[this.n % said.length]; this.gave = (this.gave || 0) + 1; this.done = true;
  }
  drops(y, n) { const p = this.well, G = this.G; for (let i = 0; i < n; i++) G.fx.p.one({ x: p.x + rnd(-.2, .2), y: this.up + y + rnd(-.05, .05), z: p.z + rnd(-.2, .2), vx: rnd(-.2, .2), vz: rnd(-.2, .2), vy: rnd(-.6, 0), s: rnd(.02, .045), c: [.35, .55, 1.1], a: .8, life: rnd(.3, .7), add: 0, g: 9 }); }
  update(dt) {
    const G = this.G, W = G.town, h = G.hero, p = this.well; if (!W || !p) return; const b = this.bucket, k = this.k, far = hyp(h.x - p.x, h.z - p.z); if (b && b.gone === undefined) b.gone = true;
    if (!k) { if (this.done && this.n > 0) return; if ((this.wait -= dt) < 0 && !W.shopping && far < 13 && !h.dead) this.begin(); return; }
    k.t += dt; const roll = (v) => { this.a += dt * v; this.turn.value = this.a; if (Math.floor(this.a / (Math.PI / 9)) !== k.tooth) { k.tooth = Math.floor(this.a / (Math.PI / 9)); G.sound('awntooth', p.x, p.z, .55, rnd(.94, 1.06)); } }, place = (y) => { if (!b) return; b.gone = false; if (b.mat) b.mat[13] = y; if (this.at !== (y * 20 | 0)) { this.at = y * 20 | 0; G.build?.refresh?.(); } };
    if (k.on === 'up') { const u = Math.min(1, k.t / UP); roll(TURN * 2.2 * Math.sin(Math.PI * Math.min(1, u + .04))); place(-1.6 + 2.65 * u); if (Math.random() < dt * 14) this.drops(-1.2 + 2.6 * u, 1); if (u >= 1) { k.on = 'stay'; k.t = 0; G.sound('awnbucket', p.x, p.z, 1); this.drops(1.1, 12); } return; }
    if (k.on === 'stay') { if (far < 4.6 && k.t > .5) return this.deal(); if (k.t > STAY) { k.on = 'down'; k.t = 0; } return; }
    const u = Math.min(1, Math.max(0, k.t - .5) / 2.4); roll(-TURN * 2.6 * Math.sin(Math.PI * u)); place(1.05 - 2.65 * u); if (u >= 1) { if (b) b.gone = true; const near = (this.held || []).filter((q) => hyp(q.x - h.x, q.z - h.z) < 12).sort((x, y) => hyp(x.x - h.x, x.z - h.z) - hyp(y.x - h.x, y.z - h.z))[0]; this.free(); if (near && this.saying) W.say(near, this.saying); this.saying = null; this.k = null; this.n++; this.wait = rnd(26, 40); }
  }
}
