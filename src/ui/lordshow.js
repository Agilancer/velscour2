// The Grateful in the book of enemies (src/ui/bestiary.js): the great lords have no recorded moves. Whatever they do is a script (src/quest/great/*.js) that leads a puppet as large as a house. Here the very same scripts lead the very same puppets on an empty floor:
// no hero is hurt, no mark is drawn, no coin rolls, only the body moves. The dice are loaded, so that a moment that has been seen once looks the same when one goes back to it.
import { Puppet, REST } from '../quest/great/puppet.js';
import { LORDS } from '../data/grateful.js';
import { FIGHTS } from '../quest/great/fights.js';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), FACE = Math.PI / 4;          // they look into the picture as in the game: the scripts of the twins count on it
/** Whatever is asked of it answers, and nothing comes of it. */
const NOTHING = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'then' || k === Symbol.iterator ? undefined : NOTHING), set: () => true, apply: () => NOTHING, construct: () => NOTHING }), or = (o) => new Proxy(o, { get: (t, k) => (k in t ? t[k] : NOTHING) });
/** group, name, script, and in which third of the fight it does that. arg: what the script wants besides */
const ALL = { stand: ['walk', 'Kneel and give thanks'], turn: ['walk', 'Turn on the knees'], step: ['walk', 'Come nearer on the knees'] };
const DEEDS = {
  stairs: { wait: 'Keep somebody waiting', light: 'Hold up the candle', road: 'Clear the road', rail: 'Bring the banister down', down: 'Bow down', tread: ['Pull the steps out', 1], sit: ['hurt', 'The knee breaks', 0, 'L'], change: ['hurt', 'The candle goes out', 2, 2], arrive: ['other', 'Reach the stairs'] },
  margravine: { hold: 'Close her arms', flowers: 'Scatter flowers', kiss: 'Bow for a kiss', stay: 'Sweep both sleeves', sleeve: ['Lay her sleeves down', 1] },
  earl: { ill: 'Share his illness', cough: 'Cough', basin: 'Empty the basin', doctors: 'Call the doctors', down: 'Bow down', bath: ['Take a hot bath', 2], back: ['hurt', 'It comes back up'], change: ['other', 'Change at a third', 2, 2] },
  sultan: { send: 'Send three men', send2: ['Send two champions', 1], pay: 'Pay with the open hand', coins: ['Roll the coins', 2], slap: ['Slap', 2], all: ['Throw up both hands', 2], hand: ['Hold out a hand', 2], down: ['Bow down', 2], change: ['other', 'Get up himself', 2, 2] },
  twins: { point: 'Point at his brother', line: 'Draw the line', slap: 'Slap', both: 'Both together', after: 'After you', cross: ['Change places', 1], change: ['other', 'Neither of them has it', 2, 2] },
  countess: { fan: 'The fan', letter: 'The letter', tea: 'The cup of tea', bell: 'The bell', bow: 'Bow, and cannot think why', change: ['other', 'Forget everything', 1, 1] },
};
/** The movement of a script that is asked for by another name than its own. */
const OWN = {
  countess: Object.fromEntries([...['fan', 'letter', 'tea', 'bell'].map((k) => [k, function* (L, S, H) { L.told = []; S.begin(L, k); yield .9; S.meant(L, k, { k: 'round', ...H.spot, r: 3, yaw: L.P.yaw }); yield 1.5; }]), ['bow', function* (L, S) { L.o.i = 3; yield* S.round(L); }]]),
  sultan: { send2: (L, S, H) => S.send(L, H) }, twins: Object.fromEntries(['point', 'line', 'slap', 'after'].map((k) => [k, (L, S) => (k === 'point' ? S.point(L, L.bodies[0], L.bodies[1], 0) : S[k](L, L.bodies[0], 0))])), earl: { back: function* (L, S) { S.back(L); yield 6; } },
};
const rowOf = (v) => (typeof v === 'string' ? ['fight', v, 0] : v.length > 1 && typeof v[1] === 'string' ? [v[0], v[1], v[2] || 0, v[3]] : ['fight', v[0], v[1] || 0]);

export class LordShow {
  static async fetch(id) { const D = LORDS[id], names = [D.model, ...(D.other ? [D.other] : [])]; return Promise.all(names.map((n) => Puppet.fetch(n))); }
  constructor(id, models) {
    const D = this.D = LORDS[id]; this.id = id; this.S = FIGHTS[id]; this.models = models; this.face = FACE; this.F = { name: D.name, boss: true }; this.bodies = models.map((m, i) => new Puppet(m, { scale: D.tall, floor: D.floor, hands: D.hands ?? 1.6, tint: i ? D.tint2 : D.tint, rest: this.S.rest })); for (const P of this.bodies) { P.u.uFade && (P.u.uHole.value = 0); P.home = structuredClone(P.c); }
    this.moves = {}; for (const k in ALL) this.moves[k] = { id: k, group: ALL[k][0], name: ALL[k][1] }; for (const k in DEEDS[id]) { const [group, name, phase, arg] = rowOf(DEEDS[id][k]); this.moves[k] = { id: k, group, name, phase, arg }; } this.moves.fall = { id: 'fall', group: 'fall', name: this.bodies.length > 1 ? 'One falls, then the other' : 'Fall' }; this.begin('stand');
  }
  get roots() { return this.bodies.map((P) => P.root); }
  /** The empty world the scripts are told in. */
  world(phase) {
    const S = this.S, bodies = this.bodies, P = bodies[0], two = bodies.length > 1, F = { x: 0, z: 0, half: 24, yaw: FACE, len: 46, from: { x: 0, z: 0 } }, k = P.scale * .82 + 1, spot = this.spot = { x: Math.sin(FACE) * k * .97 + Math.cos(FACE) * 1.2, z: Math.cos(FACE) * k * .97 - Math.sin(FACE) * 1.2 }, J = this.jobs = [];
    const G = or({ hero: { ...spot, vx: 0, vz: 0, r: .4, hp: 1, hpMax: 1, dead: false, tgt: null }, friends: [], foes: [], packs: [], dangers: [], t: 0, va: P.at('head').clone(), vb: P.at('head').clone(), wardrobe: { has: () => false, ready: {} }, nav: or({ free: (x, z) => ({ x, z }), move: () => false, clear: () => true }),
      during: (sec, fn, end) => { J.push({ sec, fn, end, t: 0 }); }, after: (sec, fn) => { J.push({ sec, end: fn, t: 0 }); }, every: (sec, gap, fn) => { let e = gap; J.push({ sec, t: 0, fn: (dt) => { if ((e += dt) >= gap) { e -= gap; fn(); } } }); } });
    const H = or({ G, F, S, P, bodies, D: this.D, stats: {}, gone: false, spot, home: 12, goal9: { x: Math.sin(FACE) * 39, z: Math.cos(FACE) * 39 }, prop: () => null, unprop: () => {}, *fighting() {}, *leaves() {} });
    const L = this.L = { G, H, S, D: this.D, P, bodies, F: { voice: '' }, h: G.hero, phase, t: 0, hp: 1, hpMax: 1, lvl: 1, dmg: 1, took: 0, closed: false, over: 0, floorAt: [.7, .35], told: [], press: [], lights: [], seen: {}, wants: false, parts: or({}), o: { i: 0 },
      run: (g) => { this.co = g; this.wait = 0; }, after: (sec, fn) => G.after(sec, fn), part: () => NOTHING, offer: () => NOTHING, light: () => NOTHING, mark: () => NOTHING, drawn: () => NOTHING, end: (f) => f, lifeOf: () => 1, inside: (x, z, m = 2.5) => ({ x: clamp(x, m - F.half, F.half - m), z: clamp(z, m - F.half, F.half - m) }), ahead: () => ({ ...spot }),
      yawTo: (p = spot, B = P) => Math.atan2(p.x - B.x, p.z - B.z), aside: (p = spot, B = P) => { const y = Math.atan2(p.x - B.x, p.z - B.z) - B.yaw, a = Math.atan2(Math.sin(y), Math.cos(y)); return { a, deg: a * 180 / Math.PI, side: a > 0 ? 'L' : 'R' }; } };
    for (const n of ['say', 'round', 'lane', 'band', 'wedge', 'dark', 'bite', 'hitRound', 'hitLane', 'hitWedge', 'thud', 'bloody', 'look', 'hot', 'retract', 'lose', 'drop', 'struck', 'clear', 'pressing']) L[n] = () => L;
    for (const B of bodies) { B.tw = {}; B.fix = {}; B.going = null; B.c = structuredClone(B.home); B.y = 0; B.t = 0; B.side = undefined; B.alive = 1; B.drag = 0; B.yaw9 = undefined; B.open = 0; B.trim = undefined; B.none = undefined; B.knee.L.y = B.knee.R.y = 0; if (B.u.uSafe) B.u.uSafe.value = 0; }
    S.stand(H); S.parts(L); if (two) { const d = 7.2 * Math.SQRT1_2; bodies[0].put(-d, d, FACE); bodies[1].put(d, -d, FACE); L.o.placed = true; } else P.put(0, 0, FACE); return H;
  }
  *script(m, H) {
    const { S, L } = this, own = OWN[this.id]?.[m.id]; if (m.id === 'stand') { yield 1e9; return; } if (m.id === 'turn') { for (const a of [.7, -.7, 0]) { for (const P of this.bodies) P.face(FACE + a, 1.3); yield 1.6; } return; } if (m.id === 'step') { for (let i = 0; i < 4; i++) { for (const P of this.bodies) P.step(2.6, 2.2, i % 2 ? 'R' : 'L'); yield 2.3; } return; }
    if (own) yield* own(L, S, H) || []; else yield* (m.arg === undefined ? S[m.id](L, H) : S[m.id](L, m.arg, H)); if (m.id === 'fall' || m.id === 'arrive') { yield 1.2; return; } for (const P of this.bodies) { for (const s of ['L', 'R', 'A', 'B']) P.let(s, .7); P.to({ ...REST, ...S.rest }, .9); } yield 1;
  }
  /** Dice that fall the same way every time. */
  fair(fn) { const was = Math.random; Math.random = () => { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }; try { return fn(); } finally { Math.random = was; } }
  begin(id) { const m = this.now = this.moves[id] || this.moves.stand; this.seed = 7919; this.fair(() => { const H = this.world(m.phase || 0); this.co = this.script(m, H); this.wait = 0; this.at = 0; this.over = false; for (const P of this.bodies) P.update(1e-4); }); }
  fresh(id) { this.begin(id); }
  tick(dt) {
    this.at += dt; this.fair(() => {
      this.L.t += dt; let n = 0; if (this.co && (this.wait -= dt) <= 0 && n++ < 9) { const r = this.co.next(); if (r.done) { this.co = null; this.over = true; } else this.wait = r.value > 0 ? r.value : 1e-6; }
      for (const j of this.jobs.slice()) { j.t += dt; if (j.fn) j.fn(dt, j.t); if (j.t >= j.sec) { this.jobs.splice(this.jobs.indexOf(j), 1); j.end?.(); } } for (const P of this.bodies) P.update(dt);
    });
  }
  /** How long a deed takes: it is told once without anybody watching. */
  long(id) { const m = this.moves[id]; if (id === 'stand') return 0; if (m.dur) return m.dur; this.begin(id); while (!this.over && this.at < 40) this.tick(1 / 30); m.dur = this.at; return m.dur; }
  /** The middle of them, for the eye to go with. */
  get middle() { const B = this.bodies; return { x: B.reduce((s, P) => s + P.x, 0) / B.length, y: 0, z: B.reduce((s, P) => s + P.z, 0) / B.length }; }
  has(bone) { return !!this.bodies[0].b[bone]; }
  where(bone, out) { return this.bodies[0].at(bone, out); }
  get lies() { return null; }
  dispose() { for (const P of this.bodies) { P.dispose(); P.in.mesh.skeleton?.dispose(); } }
}
