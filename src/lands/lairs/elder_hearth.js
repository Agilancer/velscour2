// Kaldurra, the Hearth of the World. She lay down round an egg a thousand years ago and has not got up since, because one does not. A cook has sent somebody to fetch it. It would feed forty.
// The idea in five words: she will not burn it.
// What shelters: the egg. She is the walls, the door and the ceiling, and everything she has comes down on whoever is in here; but nothing of it comes down on the egg, and so there is always one place that is safe, and it is always behind it.
// The clock: her heart. One hears it, one sees it run across the floor from her to the egg, and every one of her blows falls on a beat.
// What a finger can touch: the egg itself. It has to be turned every day. Whoever does it for her gives her four seconds with her eyes shut, the first for a thousand years. Later it is broken, and one can put the lid back on.
// What becomes of the place: she takes both of them under her wing, and it is dark but for her blood; then she is quick, and careless, and it is her own hand that breaks it.
// What is true, and what she learns last: there was never anybody in it. It is an egg like any other. No young of hers is here, and none is hurt.
import { M, T, TAU, rnd, clamp, ease } from './play.js';
import { huge, Seated, K, S, C, falls } from './huge.js';
import { ground } from '../../world/lair.js';
import { modelMaterial } from '../../render/surface.js';
import { kit, mood } from '../quickkit.js';
import { foes, voices } from '../quick.js';
import * as THREE from 'three';
const hyp = Math.hypot, D = Math.PI / 180, KALD = 'lair_kald', FLANK = 'lair_kald_flank', CLAW = 'lair_kald_claw', LEG = 'lair_kald_haunch', WING = 'lair_kald_wing', EGG = 'lair_kald_egg', SHELL = 'lair_kald_shell', NEST = 'lair_kald_nest';
const TALL = 1.32, ROOM = 13.6, SMALL = 11.6, PITCH = 3.0, EGGS = .90, NESTS = .94, KEEP = 3.05, FIRE = [2.6, .85, .16], EMBER = [2.6, .52, .09], ASH = [.16, .13, .11], BEAT = [1.15, 1.0, .86], SLOW = .0108;
const between = (a, b) => Math.atan2(S(a - b), C(a - b)), line = (T9, x) => { for (let i = 1; i < T9.length; i++) if (x <= T9[i][0]) { const [a, p] = T9[i - 1], [b, q] = T9[i]; return p + (q - p) * clamp((x - a) / (b - a)); } return T9.at(-1)[1]; };
/** How thick she is on her way round: from where the leg is, behind the nest, along the right, and across the front as a tail one looks over. Degrees from the back, the way a clock goes. */
const THICK = [[-98, 1.22], [-40, 1.16], [40, 1.06], [90, .84], [135, .56], [180, .38], [246, .17]], TAIL0 = -98, TAIL1 = 246, LASH = 112, SPLIT = 4;

// ------------------------------------------------------------------------------------------------ how her head moves; where it is, is the lair's business
const lids = (d) => ({ lidL: [d, 0, 0], lidR: [d, 0, 0] }), frill = (d) => ({ friL: [0, d, 0], friR: [0, -d, 0] });
const CLIPS = {
  sleeps: K([[0, { head: [3, 0, 5], ...lids(62), ...frill(-10) }], [2.6, { head: [1, 0, 5], ...lids(62), ...frill(-6), nosL: [6, 0, 0], nosR: [6, 0, 0] }], [5.2, { head: [3, 0, 5], ...lids(62), ...frill(-10) }]], { full: true, loop: true }),
  wakes: K([[0, { head: [3, 0, 5], ...lids(62), ...frill(-10) }], [.9, { head: [3, 0, 5], ...lids(62), ...frill(-10) }], [1.3, { head: [2, 0, 4], ...lids(20) }, 'o'], [1.5, { head: [2, 0, 4], ...lids(40) }], [1.8, { head: [0, 0, 2], ...lids(-6), ...frill(8) }, 'o'], [2.5, { root: [0, 1.1, 0], head: [-10, 0, 0], jaw: 5, ...frill(26) }], [3.2, { root: [0, 1.3, .2], head: [-6, 0, 0], jaw: 34, ...frill(34) }, 'o'], [3.9, { root: [0, .6, 0], head: [2, 0, 0], jaw: 4, ...frill(10) }], [4.4, {}]], { full: true }),
  atk: K([[0, {}], [.42, { root: [0, .5, -.7], head: [-8, -16, 4], jaw: 16, ...frill(20) }, 'o'], [.56, { root: [0, .1, .7], head: [4, 14, -4], jaw: 2 }, 'i'], [1.1, {}]], { ev: [[.5, 'whoosh'], [.56, 'hit']] }),
  bites: K([[0, {}], [.55, { root: [0, 1.5, -1.6], head: [-6, 0, 0], jaw: 20, ...frill(30) }, 'o'], [.84, { root: [0, 1.6, -1.8], head: [-4, 0, 3], jaw: 40, ...frill(36) }], [.98, { root: [0, .05, .5], head: [6, 0, 0], jaw: 0, ...frill(-8) }, 'i'], [1.5, { root: [0, .05, .4], head: [5, 0, 5], jaw: 2 }], [2.1, {}]], { ev: [[.9, 'whoosh'], [.98, 'hit']] }),
  draws: K([[0, {}], [.8, { root: [0, 1.3, -.8], head: [-14, 0, 0], jaw: 6, ...frill(18) }, 'o'], [2.4, { root: [0, 2.1, -1.2], head: [-20, 0, 0], jaw: 10, ...frill(44) }], [2.7, { root: [0, 1.0, .2], head: [2, 0, 0], jaw: 36, ...frill(30) }, 'i'], [3.0, { root: [0, 1.0, .3], head: [3, 0, 0], jaw: 40, ...frill(30) }]], { hold: true }),
  breathes: K([[0, { root: [0, 1.0, .3], head: [3, 0, 0], jaw: 40, ...frill(30) }], [.5, { root: [0, 1.06, .24], head: [4, 3, 1], jaw: 38, ...frill(34) }], [1.0, { root: [0, 1.0, .3], head: [3, 0, 0], jaw: 40, ...frill(30) }]], { loop: true }),
  shuts: K([[0, { root: [0, 1.0, .3], jaw: 34, ...frill(24) }], [.35, { root: [0, .5, 0], head: [6, 0, 0], jaw: 0 }, 'i'], [.9, {}]]),
  calls: K([[0, {}], [.5, { root: [0, .9, -.4], head: [-16, 0, 0], jaw: 8, ...frill(40) }, 'o'], [1.5, { root: [0, 1.0, -.4], head: [-18, 0, 4], jaw: 14, ...frill(46) }], [2.2, {}]]),
  rests: K([[0, {}], [.7, { root: [0, -.02, .2], head: [4, 0, 4], jaw: 0, ...lids(30), ...frill(-12) }], [1.3, { root: [0, -.04, .2], head: [5, 0, 6], ...lids(62), ...frill(-14) }], [3.7, { root: [0, -.02, .2], head: [4, 0, 6], ...lids(62), ...frill(-10) }], [4.0, { head: [2, 0, 3], ...lids(-6) }, 'o'], [4.4, {}]]),
  nudges: K([[0, {}], [.6, { root: [0, .5, -.8], head: [-4, 0, 0] }, 'o'], [1.1, { root: [0, .35, .3], head: [-8, 0, 8] }, 'i'], [1.8, { root: [0, .6, .5], head: [-10, 0, -8] }], [2.5, {}]]),
  cries: K([[0, {}], [.3, { root: [0, .8, -1], head: [-20, 0, 0], jaw: 20, ...lids(-10) }, 'o'], [.9, { root: [0, 2.6, -1.6], head: [-46, 0, 0], jaw: 44, ...frill(60), ...lids(-14) }, 'o'], [1.2, { root: [0, 2.6, -1.6], head: [-46, 14, 6], jaw: 46, ...frill(62) }], [1.5, { root: [0, 2.6, -1.6], head: [-46, -14, -6], jaw: 46, ...frill(62) }], [1.9, { root: [0, 2.5, -1.5], head: [-44, 6, 4], jaw: 42, ...frill(56) }], [2.7, { root: [0, .4, 0], head: [6, 0, 0], jaw: 6, ...frill(4) }], [3.2, {}]]),
  hurt: K([[0, {}], [.08, { head: [-4, 5, 4], jaw: 5 }], [.34, {}]], { add: true }),
  peers: K([[0, {}], [1.0, { root: [0, 1.4, -.4], head: [6, 0, 12], ...lids(-8) }, 'o'], [3.2, { root: [0, 1.5, -.2], head: [10, 0, 14], ...lids(-8) }], [4.4, { root: [0, .9, 0], head: [4, 0, 6], ...lids(14) }], [6.0, { root: [0, -.02, .1], head: [5, 0, 6], ...lids(26), ...frill(-14) }, 'o'], [8.0, { root: [0, -.06, .1], head: [6, 0, 8], ...lids(62), ...frill(-20) }]], { hold: true }),
  ...falls({ root: [0, -.06, .1], head: [6, 0, 8], jaw: 12, ...lids(62), ...frill(-20) }),
};
const live = (b, dt, st, w) => {
  const a = b.air, k = 1 - Math.exp(-5 * dt); for (const c of ['hy', 'gape', 'shut']) b['_' + c] = (b['_' + c] || 0) + ((b[c] || 0) - (b['_' + c] || 0)) * k; b.add('root', .10 * S(a * .5) * w, b._hy + .10 * S(a) * w, .12 * S(a * .7) * w); b.add('head', 1.4 * S(a - .8) * w - (b.nod || 0), b.look * .5, 2.2 * S(a * .43) * w); b.add('jaw', (2 + 1.6 * S(a - .3)) * w + b._gape, 0, 0); b.add('tong', 3 * S(a * 1.3) * w, 5 * S(a * .8) * w, 0);
  b.wink = (b.wink ?? 3) - dt; if (b.wink < -.3) b.wink = rnd(2.5, 6); const s = Math.max(b._shut, b.wink < 0 ? S(-b.wink / .3 * Math.PI) : 0) * 62 * w; b.add('lidL', s, 0, 0); b.add('lidR', s, 0, 0); for (const [q, d] of [['L', 1], ['R', -1]]) { b.add('fri' + q, 0, d * 3 * S(a + d * .4) * w, 0); b.add('nos' + q, 5 * S(a) * w, 0, 0); }
};
const NECK = ['nec0', 'nec1', 'nec2', 'nec3', 'nec4', 'nec5'];
const MOVES = huge(KALD, { breath: 1.1, clips: CLIPS, live, later: [] });
export const FOES = foes({ [KALD]: { name: 'Kaldurra', title: 'The Hearth of the World', role: 'guardian', acts: [], tall: TALL, r: 1.9, pace: 0, life: 1, stands: 17, blood: 1, rooted: true, voice: KALD, hits: [{ clip: 'atk', range: [-4, 2.4], cd: 4.6, hit: { arc: 120, r: 3.0, knock: 7 } }] } });

// ------------------------------------------------------------------------------------------------ what is drawn here and not built
/** Her blood, seen through the floor: it comes in from her and runs to the egg. */
let VEINS; const veins = () => {
  if (VEINS) return VEINS; const n = 1024, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); let s = 7; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647); g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.lineCap = 'round';
  const run = (x, y, a, w, l, d) => { for (let i = 0; i < l; i++) { const to = Math.atan2(n / 2 - y, n / 2 - x); a += (R() - .5) * .62 + between(to, a) * .07; const X = x + C(a) * 11, Y = y + S(a) * 11, r = hyp(X - n / 2, Y - n / 2) / n; if (r < .095) return; for (const [q, v] of [[4.2, .10], [2, .22], [.8, .85]]) { g.strokeStyle = `rgba(255,255,255,${v})`; g.lineWidth = Math.max(.7, w * q); g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); } x = X; y = Y; w *= .985; if (d < 4 && R() < .13) run(x, y, a + (R() < .5 ? -1 : 1) * (.5 + R() * .6), w * .62, l * .55, d + 1); } };
  for (let i = 0; i < 15; i++) { const a = (i + R() * .5) / 15 * TAU; run(n / 2 + C(a) * n * .49, n / 2 + S(a) * n * .49, a + Math.PI, 4.6 + R() * 3, 44, 0); } VEINS = new THREE.CanvasTexture(c); VEINS.anisotropy = 4; return VEINS;
};
/** What one sees in an egg when there is a fire behind it: that is what a fire behind it is for. */
let CANDLE; const candle = () => {
  if (CANDLE) return CANDLE; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#b8480c'; g.fillRect(0, 0, 512, 256); for (const x of [0, 256, 512]) { const q = g.createRadialGradient(x, 130, 10, x, 130, 118); q.addColorStop(0, '#1c0500'); q.addColorStop(.45, '#3a0c02'); q.addColorStop(.62, '#d8701c'); q.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = q; g.fillRect(x - 128, 0, 256, 256); } let s = 3; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647); g.strokeStyle = 'rgba(120,20,4,.55)'; for (let i = 0; i < 26; i++) { let x = R() * 512, y = 20 + R() * 40, a = 1.6; g.lineWidth = 1 + R() * 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 14; k++) { a += (R() - .5) * .9; x += C(a) * 8; y += S(a) * 8; g.lineTo(x, y); } g.stroke(); } CANDLE = new THREE.CanvasTexture(c); CANDLE.colorSpace = THREE.SRGBColorSpace; CANDLE.wrapS = THREE.RepeatWrapping; return CANDLE;
};
const glowing = (g, map, o = {}) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, ...o })); m.frustumCulled = false; m.renderOrder = 2; return m; };

// ------------------------------------------------------------------------------------------------ what she does
export class Kaldurra extends Seated {
  static NEEDS = [FLANK, CLAW, LEG, WING, EGG, SHELL, NEST]; static SEAT = [-4.8, 5.3]; static DEEP = 3.4; static YAW = Math.PI / 4; static ROW = { tall: TALL }; static SLEEPS = 'sleeps'; static UP = 4.6; static SAID = 2.7; static WAY = 1.32; static EYE = [1.36, 1.36, 1.34]; static LEAN = .44; static TILT = .74; static EDGE = [2.7, .72, .12]; static DUST = ASH; static LIP = [.7, 5.4]; static OUT = [2.5, -6.5]; static AT = [.70, .35]; static BLOW = .9;
  static SONG = [
    [['bite', 1.2], ['claw', 1.0], ['fire', 1.3], ['pulse', 1.2], ['tail', 1.0], ['bite', .9], ['turns', 1.2]],
    [['claw', .9], ['sweep', 1.3], ['bite', .8], ['tail', .8], ['pulse', 1.0], ['turns', 1.1], ['fire', 1.0]],
    [['claws', .9], ['fire', 1.0], ['tail', .6], ['bite', .6], ['pulse', .8], ['sweep', 1.1], ['claw', .6]],
  ];
  static SAYS = { up: 'You smell of onions.', bite: 'Just one mouthful.', claw: 'Get your hands off!', claws: 'Don\'t even look at it!', fire: 'I\'ll keep you warm, little one.', sweep: 'A little heat on this side.', turns: 'Help me turn the egg.', turned: 'Gently. That\'s it.', lidded: 'Is the shell still whole?', tail: 'Mind my tail.', pulse: 'Can you hear that heartbeat?', turn1: 'Under my wing. Both of you.', turn2: 'Oh, what have I done?' };
  static GIFT = { slot: 'chest', name: 'The Warm Side', tale: 'One scale, from where the egg lay. She kept the draught off it for a thousand years.' };

  begin() {
    super.begin(); const L = this.L, o = L.place(0, 0), u = L.place(1, 0), v = L.place(0, 1); this.U = [u.x - o.x, u.z - o.z]; this.V = [v.x - o.x, v.z - o.z]; Object.assign(this, { floor: ROOM, bear: -42 * D, hr: ROOM - 6.8, own9: false, gap: 1, beat: 0, glow: 0, lash: 0, lashed: null, warm: 0, warmth: 0, spin: 0, grey: 0, night9: 0, lastTurn: -99, wings: 0 });
    const G = this.G, no = G.laws.refuses; G.laws.refuses = (u) => { if (u === this.f && this.mode === 'fight' && this.seen9 > u.hpMax * .062) { u.hp = 1; return true; } return no.call(G.laws, u); };
    this.nest = this.prop(NEST, L.x, L.z, { yaw: Math.PI / 4, s: NESTS, stays: 1 }); this.egg = this.prop(EGG, L.x, L.z, { yaw: Math.PI / 4 + .3, y: .30, s: EGGS, stays: 1 }); this.leg = this.prop(LEG, L.x, L.z, { yaw: this.yawOf(-99 * D) + Math.PI + .22, s: 1.16, stays: 1 }); this.legs9();
    this.close((x, z) => hyp(x - L.x, z - L.z) < KEEP - .05); this.hot = this.lamp({ x: L.x, z: L.z, y: 1.6, c: [1, .42, .14], p: 26, r: 11, flick: .05, halo: .2, stays: 1 }); this.breath9 = this.lamp({ x: L.x, z: L.z, y: 2, c: [1, .50, .16], p: 0, r: 13, flick: .2, halo: .4, stays: 1 });
  }
  // ---- where things are: an angle from the back of the room, the way a clock goes, and how far from the egg
  at(a, r) { return this.L.place(S(a) * r, C(a) * r); }
  yawOf(a) { return Math.atan2(S(a) * this.U[0] + C(a) * this.V[0], S(a) * this.U[1] + C(a) * this.V[1]); }
  ang(x, z) { const [u, v] = this.L.uv(x, z); return Math.atan2(u, v); }
  thick(a) { return line(THICK, a / D); }
  /** Seconds to the first beat of her heart that is at least so far away: everything of hers lands on one. */
  onBeat(least) { const p = BEAT[Math.min(this.k, 2)]; let t = (1 - this.beat) * p; while (t < least) t += p; return t; }
  fight() { this.presses.length || this.egged(); }
  /** What a finger is for. */
  egged() { const q = this.at(168 * D, KEEP + .75); if (this.k < 2) this.press({ x: q.x, z: q.z, y: 2.2, r: 1.25, id: 'the egg', rest: 27, keeps: 1, cool: this.k ? 5 : 11, want: () => !this.haven && !this.busy9 && this.k < 2, on: () => this.helped('turned') }); else { const p = this.at(132 * D, KEEP + .85); this.press({ x: p.x, z: p.z, y: 1, r: 1.3, id: 'the lid', rest: 26, keeps: 1, cool: 8, want: () => !this.haven && !this.busy9, on: () => this.helped('lidded') }); } }
  helped(n) { const { G } = this; if (this.mode !== 'fight') return; this.lastTurn = G.t; this.stop(); G.dangers.length = 0; this.play(n, .8); }
  halt() { super.halt(); this.own9 = false; this.busy9 = false; this.lash = 0; this.warm = 0; this.blow = null; this.mouth(0); const R = this.rig; if (R) { R.hy = 0; R.gape = 0; R.shut = 0; } }
  rose() { this.hr = this.floor - 6.8; }

  /** What is done to somebody so large takes a while to reach her: nothing of it is lost, but it arrives at so much a second. Otherwise two great blows would be a stage. */
  reaches(dt) { const f = this.f; if (!f || this.mode !== 'fight' || f.dead) { this.seen9 = null; return; } const B = this.blood9 ||= { left: .06, owed: 0 }, m = f.hpMax; if (this.seen9 === null || this.seen9 === undefined) { this.seen9 = f.hp; B.owed = 0; B.left = .06; } B.left = Math.min(.06, B.left + SLOW * dt); const was = this.seen9 - Math.max(0, f.hp); if (was < 0) B.owed = Math.max(0, B.owed + was); else B.owed += was; const pay = Math.min(B.owed, B.left * m); if (was >= 0) f.hp = this.seen9 - pay; B.owed -= pay; B.left -= pay / m; this.seen9 = f.hp; }

  // ---- the rest of her: one length of flank, sixty times, along a line that is the wall of this place
  body9() {
    const g = this.G.wardrobe.ready[FLANK]; if (!g) return null; const st = this.G.stage, list = []; let a = TAIL0 * D; while (a < TAIL1 * D) { const s = this.thick(a); list.push([a, s, 0]); a += PITCH * s * .93 / (ROOM + 2.75 * s); } const m = list.length; for (let b = -94 * D; b < 66 * D; b += PITCH * 1.52 * .93 / (ROOM + 12)) list.push([b, 1.52, 1]);
    const geo = g.geo.clone(), l = g.extras?.lods?.[Math.min(2, st.Q.lod)]; if (l) geo.setDrawRange(l[0], l[1]); const sets = [], white = new THREE.Color(1, 1, 1); for (let k = 0; k <= SPLIT; k++) { const n = list.length, o = new THREE.InstancedMesh(geo, modelMaterial(g, {}), n); o.count = 0; o.frustumCulled = false; o.castShadow = false; o.receiveShadow = true; for (let i = 0; i < n; i++) o.setColorAt(i, white); st.S.add(o); sets.push(o); }
    const it = { kind: 'coil', stays: 1, list, m, sets, P: list.map(() => [0, 0, 0]), end: () => { for (const o of sets) { o.removeFromParent(); o.material.dispose(); o.dispose(); } geo.dispose(); } }; this.mine.add(it); return it;
  }
  coils(dt) {
    const Z = (this.Z9 ||= this.body9()); if (!Z) return; const { list, m, P, sets } = Z, q = this.tmp9 ||= { m: new THREE.Matrix4(), e: new THREE.Euler(0, 0, 0, 'YXZ'), q: new THREE.Quaternion(), p: new THREE.Vector3(), s: new THREE.Vector3(), c: new THREE.Color() }, L = this.L; this.gap += ((this.mode === 'way' || (this.mode === 'end' && this.free9) ? 1 : 0) - this.gap) * (1 - Math.exp(-3.4 * dt)); const T9 = this.lashed, w = this.lash; let i0 = -1, run = 0;
    for (let i = 0; i < list.length; i++) { const [a0, s, out] = list[i], a = out ? a0 : TAIL0 * D + (a0 - TAIL0 * D) * (1 - .075 * this.gap), r = this.floor + (out ? 12.0 : .25 + 2.75 * s), p = P[i], o = this.at(a, r); p[0] = o.x; p[2] = o.z; p[1] = out ? -.3 - 9 * clamp(Math.abs(a0 + 13 * D) / D / 26 - 2.1) : -.42 * s; if (!out && T9 && w > .001 && a0 > LASH * D) { if (i0 < 0) { i0 = i; run = 0; } else run += PITCH * s * .93; const e = ease(clamp(w)), u = run / T9.len; p[0] += (T9.x + T9.a * run - p[0]) * e; p[2] += (T9.z + T9.b * run - p[2]) * e; p[1] += (T9.y || 0) * u * (1.6 - .6 * u); } }
    const n = [0, 0, 0, 0, 0], beat = this.beat; for (let i = 0; i < list.length; i++) {
      const [a, s, out] = list[i], first = out ? m : 0, last = out ? list.length - 1 : m - 1, p = P[i], A = P[Math.max(first, i - 1)], B = P[Math.min(last, i + 1)], dx = A[0] - B[0], dy = A[1] - B[1], dz = A[2] - B[2], l = hyp(dx, dz) || 1, br = 1 + .022 * S(this.t * 1.1 - i * .16) + .02 * Math.exp(-beat * 5) * (1 - this.grey);
      q.e.set(-Math.atan2(dy, l), Math.atan2(dx, dz), 0); q.q.setFromEuler(q.e); q.p.set(p[0], p[1], p[2]); q.s.set(s * br, s * br, s * 1.10); const k = out ? SPLIT : Math.min(SPLIT - 1, Math.floor(i / m * SPLIT)), o = sets[k]; o.setMatrixAt(n[k], q.m.compose(q.p, q.q, q.s)); const die = clamp(this.grey * 1.6 - (1 - i / m) * .6 * (out ? 0 : 1)); q.c.setRGB(1 - .62 * die, 1 - .62 * die, 1 - .58 * die); o.setColorAt(n[k]++, q.c);
    }
    for (let k = 0; k <= SPLIT; k++) { const o = sets[k]; o.count = n[k]; o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true; const late = k === SPLIT ? .0 : .05 + .07 * k, f = beat - late, puls = Math.exp(-Math.max(0, f < 0 ? f + 1 : f) * 4.5), die = clamp(this.grey * 1.6 - (1 - k / 3) * .6); o.material.emissiveIntensity = (.35 + 2.6 * puls * (1 + this.night9 * .5)) * (1 - die) * (this.mode === 'way' ? .6 : 1); }
  }
  /** The floor, and what one sees when there is fire behind the egg. */
  floor9(dt) {
    let F = this.F9; const L = this.L, st = this.G.stage; if (!F) {
      const g = new THREE.RingGeometry(KEEP - .4, ROOM + 1.6, 60, 14).rotateX(-Math.PI / 2), n = g.attributes.position.count, c = new Float32Array(n * 3), r = new Float32Array(n), P = g.attributes.position; for (let i = 0; i < n; i++) r[i] = hyp(P.getX(i), P.getZ(i)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const m = glowing(g, veins(), { vertexColors: true }); m.position.set(L.x, .05, L.z); st.S.add(m); F = this.F9 = { kind: 'floor', stays: 1, m, c, r, a: g.attributes.color, end: () => { m.removeFromParent(); g.dispose(); m.material.dispose(); } }; this.mine.add(F);
      const e = new THREE.SphereGeometry(1, 40, 24), Q = e.attributes.position; for (let i = 0; i < Q.count; i++) { const y = (Q.getY(i) + 1) / 2, f = 1.72 * (1.10 - .26 * y) * 1.02; Q.setXYZ(i, Q.getX(i) * f, y * 4.7 * 1.008 - .01, Q.getZ(i) * f); } const E = glowing(e, candle(), { opacity: 0 }); st.S.add(E); this.E9 = { kind: 'candle', stays: 1, m: E, end: () => { E.removeFromParent(); e.dispose(); E.material.dispose(); } }; this.mine.add(this.E9);
    }
    const p = BEAT[Math.min(this.k, 2)], R0 = this.floor + 1, w = R0 * (1 - Math.min(1, this.beat / .52)), dead = 1 - clamp(this.grey * 1.2), base = (.055 + .08 * this.night9) * dead * (this.mode === 'way' ? .6 : 1), top = (.95 + .15 * this.night9) * dead * (1 - .8 * clamp((this.beat - .45) / .3)); for (let i = 0; i < F.r.length; i++) { const r = F.r[i], d = (r - w) / (r > w ? 2.6 : 1.1), v = r > R0 ? 0 : base + top * Math.exp(-d * d); F.c[i * 3] = EMBER[0] * v; F.c[i * 3 + 1] = EMBER[1] * v * (.7 + .42 * v); F.c[i * 3 + 2] = EMBER[2] * v; } F.a.needsUpdate = true; void p;
    this.warmth += (this.warm - this.warmth) * (1 - Math.exp(-6 * dt)); const E = this.E9.m, e = this.egg; E.visible = this.k < 2 && this.warmth > .01 && !!e?.m; if (E.visible) { E.position.set(e.x, e.y, e.z); E.rotation.set(0, -Math.PI / 4, 0); E.scale.setScalar(e.s); const c = this.warmth * (1.7 + .3 * S(this.t * 17)); E.material.color.setRGB(c, c, c); E.material.opacity = 1; }
  }
  pump(dt) {
    const p = this.slow9 || BEAT[Math.min(this.k, 2)] * (this.mode === 'way' ? 1.8 : 1), b0 = this.beat; if (this.still9) { this.beat = Math.min(.99, this.beat + dt / p); } else { this.beat += dt / p; if (this.beat >= 1) { this.beat -= 1; const h = this.G.hero; this.G.sound('heart', h.x, h.z, this.mode === 'way' ? .35 : .5 + .3 * this.night9, .8); } } void b0; const k = Math.exp(-this.beat * 4) * (1 - clamp(this.grey)); this.hot.p = (this.k < 2 ? 18 : 46) + 46 * k; this.hot.y = this.k < 2 ? 1.5 : 3.2; { const q = this.at(Math.PI, this.k < 2 ? .01 : 2.6); this.hot.x = q.x; this.hot.z = q.z; }
  }

  // ---- her head, every frame: it hangs over her own side, and the neck goes back between two of her
  live(dt, R) {
    const { G, L } = this, f = this.mode === 'way' ? null : this.f, st = f || this.sleeper?.st; if (!st) return; const h = G.hero; for (const u of [h, ...G.allies]) { const d = hyp(u.x - L.x, u.z - L.z); if (d < KEEP + .15 && !(this.mode === 'end' && this.near9)) this.keepOff(L.x, L.z, KEEP + .15); }
    if (f) { f.lookAt = this.mode === 'end' || this.own9 ? null : h; if (!this.own9 && this.mode === 'fight' && !this.deed && !h.dead) { const a = this.ang(h.x, h.z), to = clamp(Math.abs(a) > 2.4 ? Math.sign(this.bear) * 1.3 : a, -78 * D, 88 * D), go = clamp(to - this.bear, -.42 * dt, .42 * dt); if (Math.abs(to - this.bear) > .12) this.bear += go; } }
    if (!this.own9) { const p = this.at(this.bear, this.hr), k = f ? 1 - Math.exp(-8 * dt) : 1; st.x += (p.x - st.x) * k; st.z += (p.z - st.z) * k; const y0 = this.yawOf(this.bear) + Math.PI, w = f && this.mode === 'fight' && !this.deed ? clamp(between(Math.atan2(h.x - st.x, h.z - st.z), y0), -.7, .7) : 0, y = st.yaw + between(y0 + w, st.yaw) * (f ? 1 - Math.exp(-3 * dt) : 1); st.yaw = y; if (f) f.want = y; }
    this.neck(R, st); const b = this.breath9, on = this.fires > 1, m = R.there('head', on ? [0, -.4, 3.2] : [1.6, 2.6, 2.4]); b.x = m[0]; b.y = Math.max(.8, m[1]); b.z = m[2]; b.p += ((this.fires || (this.mode === 'way' ? 0 : 44 * (1 - this.grey))) - b.p) * (1 - Math.exp(-9 * dt));
  }
  neck(R, st) {
    const s = st.scale || TALL, n = R.there('head', [0, -.02, -.55]), y = st.yaw, bx = -S(y), bz = -C(y), a = this.nape ?? this.bear, t = this.thick(a), A = this.at(a, this.floor + .25 + 5.5 * t + 1.6), B = this.at(a, this.floor + .25 + 3.6 * t), top = 5.4 * t + 2.0, far = hyp(B.x - n[0], B.z - n[2]), P0 = n, P1 = [n[0] + bx * far * .52, n[1] + .4 + far * .05, n[2] + bz * far * .52], P2 = [B.x + (n[0] - B.x) * .10, top + 1.6, B.z + (n[2] - B.z) * .10], P3 = [A.x, 3.2, A.z], out = [], q = [], N = 24; void s;
    for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, c = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]; q.push([0, 1, 2].map((k) => c[0] * P0[k] + c[1] * P1[k] + c[2] * P2[k] + c[3] * P3[k])); } const len = [0]; for (let i = 1; i <= N; i++) len.push(len[i - 1] + hyp(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1], q[i][2] - q[i - 1][2])); const X = [0, 1.95, 3.95, 6.05, 8.25, 10.55, 13.05]; for (const x of X) { const d = x / 13.05 * len[N]; let i = 1; while (i < N && len[i] < d) i++; const u = (d - len[i - 1]) / (len[i] - len[i - 1] || 1); out.push([0, 1, 2].map((k) => q[i - 1][k] + (q[i][k] - q[i - 1][k]) * u)); } R.strings.neck = { B: this.B9 ||= NECK.map((b) => R.id[b]), P: out, w: 1 };
  }
  /** Called once a picture: she is too large to light up all over because somebody has hit her on the nose. */
  gaze(st) { const fl = this.f?.body.u?.uFlash?.value; if (fl) fl.w = Math.min(fl.w, .16); if (this.f && this.mode !== 'way' && this.mode !== 'end' && st.C.aspect > 1) { this.eye = Math.min(1.66, this.eye + .12); st.aim.x += this.V[0] * 1.1; st.aim.z += this.V[1] * 1.1; } if (this.mode !== 'end' || !this.near9) return; const p = this.at(this.bear, 2.9); this.eye = 1.5; st.aim.x += (p.x - st.aim.x) * .75; st.aim.z += (p.z - st.aim.z) * .75; }
  mouth(p) { this.fires = p; }
  sleep(dt) { super.sleep(dt); if (this.sleeper) this.live(dt, this.sleeper.rig); }
  idle(dt) { super.idle(dt); this.reaches(dt); this.pump(dt); this.coils(dt); this.floor9(dt); this.blow?.(dt); for (const w of this.fans || []) { w.t += dt; const e = this.wings, s = w.s; const q = this.at(w.a, this.floor + 5.8 - 9.5 * this.over9); w.p.x = q.x; w.p.z = q.z; w.p.y = -10 + 17 * ease(clamp(e * 1.4)); w.p.rx = -.3 + 1.42 * ease(clamp(e)) + .22 * this.over9 + .03 * S(w.t * .9 + s); w.p.set(); } this.over9 = (this.over9 || 0) + ((this.cover ? 1 : 0) - (this.over9 || 0)) * (1 - Math.exp(-2.6 * dt)); }
  aimed(h, t = .4) { return { x: h.x + (h.vx || 0) * t, z: h.z + (h.vz || 0) * t }; }
  /** Out of the shell of the egg: a place of the floor and nothing nearer than that. */
  off(x, z, r = KEEP + 1) { const L = this.L, d = hyp(x - L.x, z - L.z) || .01; return d < r ? { x: L.x + (x - L.x) / d * r, z: L.z + (z - L.z) / d * r } : { x, z }; }

  up(f) { const { G } = this; f.body.rig.play('wakes', { fade: .001 }); f.yaw = f.want = this.yawOf(this.bear) + Math.PI; G.after(2.5, () => { if (this.f !== f) return; G.stage.quake(.7); G.sound('slam', f.x, f.z, 1, .5); G.sound('gust', f.x, f.z, 1, .5); for (let i = 0; i < 14; i++) { const p = this.at(rnd(-1.7, 2.2), this.floor - .6); this.dust(p.x, p.z, 1.8, 6, ASH, 1.2); } }); }
  bar() { const { G } = this; G.sound('rattle', G.hero.x, G.hero.z, .8, .6); }

  // ---- one mouthful
  *bite(f, h) {
    const { G, L } = this, t = this.onBeat(1.0), p = this.aimed(h, .3), dx = p.x - f.x, dz = p.z - f.z, l = hyp(dx, dz) || 1, a = dx / l, b = dz / l, yaw = Math.atan2(a, b), x0 = f.x, z0 = f.z; this.own9 = true; let e = clamp(l + 1.8, 5, 15); for (let d = 1; d < e; d += .25) { const x = x0 + a * d, z = z0 + b * d; if (hyp(x - L.x, z - L.z) < KEEP - .1 || (d > 5 && L.inside(x, z) < .4)) { e = d; break; } } const x1 = x0 + a * e, z1 = z0 + b * e, go = Math.max(0, e - 3.1), W = 1.65;
    this.lane(x0 + a * .6, z0 + b * .6, x1, z1, W, t); this.clip('bites', { speed: .98 / t }); G.sound('gust', f.x, f.z, .5, 1.2); let q = 0; yield (dt) => { q += dt; f.yaw = f.want = f.yaw + between(yaw, f.yaw) * (1 - Math.exp(-7 * dt)); return q >= t - .15; }; q = 0; yield (dt) => { q += dt; const u = Math.min(1, q / .15); f.x = x0 + a * go * u * u; f.z = z0 + b * go * u * u; f.yaw = f.want = yaw; return u >= 1; };
    this.thump(x1 - a, z1 - b, 2.1, 1.1); G.sound('brk_bone', x1, z1, .9, .6); this.hitLane(x0, z0, x1, z1, W - .1, 1.45, { knock: 9 }); yield .7; const x2 = f.x, z2 = f.z, o = this.at(this.bear, this.hr); q = 0; yield (dt) => { q += dt; const u = ease(Math.min(1, q / .7)); f.x = x2 + (o.x - x2) * u; f.z = z2 + (o.z - z2) * u; return u >= 1; }; this.own9 = false;
  }
  // ---- hands off
  /** Her hand comes down there, out of the dark over the wall, in t seconds. Gives { p, a }: the hand, and where it has come from. */
  *hand(x, z, t, k = 1.4, r = 2.75) {
    const { G } = this, h = this.ang(x, z), a = clamp(Math.abs(h) > 2.5 ? Math.sign(h) * 105 * D : h, -88 * D, 105 * D), p = this.prop(CLAW, x, z, { yaw: this.yawOf(a) + Math.PI, y: 16, s: 1.12 }); this.round(x, z, r, t); G.fx.m.add({ type: M.blob, x, z, r: r * 1.5, y: .06, c: [.01, .008, .008], a: .75, life: t, fin: t * .8, add: 0 }); let q = 0, off = 9; yield (dt) => { q += dt; const u = Math.min(1, q / t), e = u < .82 ? 1 - .42 * ease(u / .82) : .58 * (1 - ((u - .82) / .18) ** 2); p.y = 15 * e; off = 7 * Math.max(0, 1 - u * 1.15); const o = this.at(a, off), c = this.L; p.x = x + o.x - c.x; p.z = z + o.z - c.z; p.rx = -.30 * e; p.set(); return u >= 1; };
    p.x = x; p.z = z; p.y = .02; p.rx = 0; p.set(); this.thump(x, z, r, k); G.sound('crate', x, z, .8, .5); this.hit(x, z, r, k, { knock: 7, stun: .25 }); return { p, a };
  }
  *lifts(p, sec = .8) { let q = 0; const y0 = p.y; yield (dt) => { q += dt; const u = q / sec; p.y = y0 + 17 * u * u; p.rx = -.3 * u; p.set(); return u >= 1; }; this.drop(p); }
  *claw(f, h) {
    const { G, L } = this; this.clip('calls'); const s = this.aimed(h, .35), o = this.off(s.x, s.z), { p, a } = yield* this.hand(o.x, o.z, this.onBeat(1.05)); yield .25;
    // and then it is drawn in, towards the nest, with everything under it
    let dx = L.x - o.x, dz = L.z - o.z, l = hyp(dx, dz), side = 0; const y = this.yawOf(a) + Math.PI; dx = S(y); dz = C(y); let e = 7.5; for (let d = .5; d < e; d += .25) if (hyp(o.x + dx * d - L.x, o.z + dz * d - L.z) < KEEP + .6 || L.inside(o.x + dx * d, o.z + dz * d) < .8) e = d; void l; void side; if (e > 1.4) { const t = this.onBeat(.75), x1 = o.x + dx * e, z1 = o.z + dz * e, once = new Set(); this.lane(o.x, o.z, x1 + dx, z1 + dz, 2.1, t); yield t - .1; G.sound('rattle', o.x, o.z, 1, .5); let q = 0; yield (dt) => { q += dt; const u = Math.min(1, q / .32); p.x = o.x + dx * e * ease(u); p.z = o.z + dz * e * ease(u); p.set(); if (Math.random() < .7) this.dust(p.x + rnd(-1.5, 1.5), p.z + rnd(-1.5, 1.5), 1.4, 5, ASH, 1.4); this.hitLane(o.x, o.z, p.x + dx, p.z + dz, 2.0, 1.1, { once, knock: 5 }); return u >= 1; }; for (const w of [-1.1, -.4, .4, 1.1]) G.fx.m.add({ type: M.slash, x: o.x + dx * e * .5 + dz * w, z: o.z + dz * e * .5 - dx * w, yaw: y, w: .3, l: e * .6, c: [.05, .03, .02], a: .9, life: 6, fout: .3, add: 0 }); G.stage.quake(.35); yield .3; } yield* this.lifts(p);
  }
  *claws(f, h) { this.clip('calls', { speed: 1.3 }); for (let i = 0; i < 3; i++) { const s = this.aimed(h, .25), o = this.off(s.x, s.z), me = this; this.also((function* () { const { p } = yield* me.hand(o.x, o.z, me.onBeat(.95), 1.25, 2.6); yield .3; yield* me.lifts(p, .6); })()); yield this.onBeat(.45); } yield 1.4; }

  // ---- fire. All of it, everywhere, and not there
  lee(m, x, z) { const L = this.L, dx = L.x - m.x, dz = L.z - m.z, l = hyp(dx, dz) || 1, a = dx / l, b = dz / l, X = x - L.x, Z = z - L.z, on = X * a + Z * b; return on > .2 && Math.abs(X * b - Z * a) < 1.95 + on * .20; }
  haven9(o = {}) { const p = this.at(this.bear + Math.PI, KEEP + 1.45); return Object.assign(o, { x: p.x, z: p.z, r: 1.5, stay: true }); }
  /** She takes a breath, one hears it; the egg lights up from within before anything else does, and points out where one ought to be. */
  *inhale(t) {
    const { G, L, f } = this, R = this.rig; this.busy9 = true; this.haven = this.haven9(); this.clip('draws', { speed: 2.7 / t }); this.round(L.x, L.z, this.floor, t, { a: .32 }); this.lees = [this.shade(this.haven.x, this.haven.z, 1.75, 30)]; for (const m of this.lees) { this.mine.add(m); m.kind = 'mark'; } let q = 0, n = 0; yield (dt) => { q += dt; const u = q / t; this.warm = .75 * u; this.mouth(30 + 60 * u); if ((n -= dt) < 0) { n = .07; const a = this.bear + Math.PI + rnd(-1, 1), p = this.at(a, rnd(4, this.floor)); const m = R.there('head', [0, -.4, 3]), l = hyp(m[0] - p.x, m[2] - p.z) || 1; G.fx.p.burst(p.x, .4, p.z, { n: 2, dir: [(m[0] - p.x) / l, .18, (m[2] - p.z) / l], cone: .08, v: [l * 1.2, l * 1.6], s: [.05, .12], c: EMBER, life: [.55, .75], t: T.ember }); } return u >= 1; }; G.sound('fire_boom', f.x, f.z, 1, .6); G.sound('gust', f.x, f.z, 1, .5); G.stage.quake(.7);
  }
  /** One frame of it, wherever her head is. */
  burns(dt) {
    const { G, L } = this, R = this.rig, m3 = R.there('head', [0, -.35, 2.9]), m = { x: m3[0], z: m3[2] }, dx = L.x - m.x, dz = L.z - m.z, l = hyp(dx, dz), y = Math.atan2(dx, dz), half = Math.asin(Math.min(.9, 1.75 / l)); this.warm = 1.1; this.mouth(170); this.dose = (this.dose || 0) - dt; this.puff = (this.puff || 0) + dt * 60;
    while (this.puff > 1) { this.puff -= 1; const w = rnd(-1.15, 1.15), at = Math.abs(w) < half * 1.05, V = rnd(15, 21); G.fx.p.burst(m.x, Math.max(1.1, m3[1]), m.z, { n: 1, exact: 1, dir: [S(y + w), at ? .10 : -.05, C(y + w)], cone: .05, v: V, s: [.45, .8], s1: [1.7, 2.6], c: FIRE, a: .85, life: at ? (l - 1.4) / V : [.7, 1.0], t: Math.random() < .5 ? T.flame : T.smoke, add: 1, spin: 3 }); if (Math.random() < .42) { const p = this.at(rnd(0, TAU), Math.sqrt(rnd(.08, 1)) * this.floor); if (!this.lee(m, p.x, p.z)) { G.fx.m.add({ type: M.fire, x: p.x, z: p.z, r: rnd(1.0, 1.9), y: .07, c: FIRE, a: .9, life: rnd(.5, .9), fin: .08, fout: .3 }); G.fx.p.burst(p.x, .2, p.z, { n: 2, up: 3, v: [1, 4], s: [.3, .6], s1: 1, c: FIRE, a: .7, life: [.3, .6], t: T.flame, add: 1 }); } } }
    if (this.dose <= 0) { this.dose = .3; G.sound('fire_cast', L.x, L.z, .7, .6); G.stage.quake(.22); G.circle(this.f, L.x, L.z, this.floor + 1.5, (u) => { if (!this.lee(m, u.x, u.z)) G.hurt(u, this.H(this.first9 ? 1.0 : .42, { el: 'fire', knock: 2 }), dx, dz); }); this.first9 = false; }
  }
  cools() { this.haven = null; this.busy9 = false; this.warm = 0; this.mouth(0); for (const m of this.lees || []) this.drop(m); this.lees = null; this.clip('shuts'); }
  *fire(f, h) { yield* this.inhale(this.onBeat(2.8)); this.clip('breathes', { fade: .1 }); let q = 0; this.dose = 0; this.first9 = true; yield (dt) => { q += dt; this.burns(dt); return q > 1.5; }; this.cools(); yield .5; }
  // ---- and round, with the shadow of the egg going the other way: one walks with it
  *sweep(f, h) {
    yield* this.inhale(this.onBeat(2.8)); this.clip('breathes', { fade: .1 }); const a0 = this.bear, a1 = (a0 > 0 ? -1 : 1) * 84 * D, sec = Math.abs(a1 - a0) / .46; let q = 0; this.dose = 0; this.first9 = true; const hv = this.haven; yield (dt) => { q += dt; const u = clamp((q - .5) / sec); this.bear = a0 + (a1 - a0) * u; this.haven9(hv); for (const m of this.lees || []) { m.x = hv.x; m.z = hv.z; } this.burns(dt); return u >= 1; }; this.cools(); yield .6;
  }
  // ---- it must be turned
  *rolls(turns = 1.4, sec = 1.6) { const e = this.egg; if (!e) return; const y = e.yaw; let q = 0; yield (dt) => { q += dt; const u = Math.min(1, q / sec); e.yaw = y + turns * ease(u); e.rz = .16 * S(u * Math.PI * 2) * (1 - u * .4); e.rx = .10 * S(u * Math.PI); e.set(); if (u >= 1) { e.rz = e.rx = 0; e.set(); } return u >= 1; }; }
  *turns(f, h) {
    const { G, L } = this; if (this.k > 1 || G.t - this.lastTurn < 14) { yield .3; return; } this.lastTurn = G.t; const t = this.onBeat(1.2), r = 5.6; this.busy9 = true; this.round(L.x, L.z, r, t, { hole: 0 }); this.clip('nudges', { speed: 1.1 / t }); const r0 = this.hr; let q = 0; yield (dt) => { q += dt; this.hr = r0 + (6.4 - r0) * ease(clamp(q / t)); return q >= t; }; this.also(this.rolls(1.8, 1.5)); this.thump(L.x, L.z, r * .6, .8); G.sound('rattle', L.x, L.z, 1, .5); this.hit(L.x, L.z, r, 1.15, { knock: 8 }); for (let i = 0; i < 10; i++) { const p = this.at(i / 10 * TAU, KEEP + .8); this.dust(p.x, p.z, 1.2, 5, ASH, 1.3); } yield 1.6; q = 0; yield (dt) => { q += dt; this.hr = 6.4 + (r0 - 6.4) * ease(clamp(q / .8)); return q > .8; }; this.hr = this.floor - 6.8; this.busy9 = false;
  }
  /** Somebody else does it, for once. */
  *turned(f, h) { const { G, L } = this; this.clip('rests'); G.sound('rattle', L.x, L.z, .7, .6); G.sound('chime', L.x, L.z, .5, .6); this.also(this.rolls(2.2, 2.2)); const h9 = this.slow9; this.slow9 = 1.7; yield 4.4; this.slow9 = h9 || 0; }
  *lidded(f, h) { const { G, L } = this; this.clip('nudges', { speed: .7 }); G.sound('brk_stone', L.x, L.z, .5, 1.6); G.sound('squelch', L.x, L.z, .8, .8); this.also(this.rolls(.5, 1.4)); yield 4.0; }
  // ---- mind my tail
  *tail(f, h) {
    const { G, L } = this, t = this.onBeat(1.3), s = this.aimed(h, .3), len = 21.5, a0 = LASH * D, th = this.thick(a0), o = this.at(a0, this.floor - .2); let dx = s.x - o.x, dz = s.z - o.z, l = hyp(dx, dz) || 1, y = Math.atan2(dx, dz); const c = Math.atan2(L.x - o.x, L.z - o.z), dc = hyp(L.x - o.x, L.z - o.z), min = Math.asin((KEEP + 1.9) / dc), d = between(y, c), sg = Math.abs(d) < .02 ? -1 : Math.sign(d); void th; if (Math.abs(d) < min) y = c + sg * min; dx = S(y); dz = C(y); let e = len; for (let q = 4; q < len; q += .5) if (L.inside(o.x + dx * q, o.z + dz * q) < .1) { e = q; break; } const w = 1.55; this.lashed = { x: o.x, z: o.z, a: dx, b: dz, len, y: 0 }; const x1 = o.x + dx * e, z1 = o.z + dz * e;
    this.lane(o.x, o.z, x1, z1, w, t); this.clip('calls', { speed: 1.4 }); G.sound('rattle', o.x, o.z, .9, .7); let q = 0; yield (dt) => { q += dt; const u = clamp(q / (t - .16)); this.lash = u; this.lashed.y = 7 * S(Math.min(1, u * 1.1) * Math.PI / 2); return u >= 1; }; q = 0; G.sound('whoosh', x1, z1, 1, .5); yield (dt) => { q += dt; const u = Math.min(1, q / .16); this.lashed.y = 7 * (1 - u * u); return u >= 1; }; G.sound('slam', s.x, s.z, 1, .8); G.stage.quake(.6); for (let i = 1; i < 9; i++) this.dust(o.x + dx * e * i / 9, o.z + dz * e * i / 9, 1.6, 7, ASH, 1.6); this.hitLane(o.x, o.z, x1, z1, w, 1.35, { knock: 8, out: true }); yield .55; q = 0; yield (dt) => { q += dt; const u = clamp(q / .8); this.lash = 1 - u; this.lashed.y = 2.2 * S(u * Math.PI); return u >= 1; }; this.lash = 0; this.lashed = null;
  }
  // ---- can you hear it: from her to the egg, on three beats
  *pulse(f, h) {
    const { G, L } = this, R = this.floor, r1 = KEEP + (R - KEEP) * .62, r2 = KEEP + (R - KEEP) * .30; this.clip('calls', { speed: .7 }); const beat = function* (me, t, r, hole, k) { me.round(L.x, L.z, r, t, hole ? { hole, a: .5 } : { a: .5 }); yield t; G.sound('heart', L.x, L.z, 1.2, .6); G.sound('slam', L.x, L.z, .6, .5); G.stage.quake(.45); me.hit(L.x, L.z, r, 1.2, { hole, knock: 3, el: 'fire' }); const m = ((hole || KEEP) + r) / 2; for (let i = 0; i < 18; i++) { const p = me.at(i / 18 * TAU + k, m + rnd(-1, 1)); G.fx.m.add({ type: M.fire, x: p.x, z: p.z, r: 1.7, y: .07, c: FIRE, a: .9, life: .7, fin: .02, fout: .4 }); G.fx.p.burst(p.x, .1, p.z, { n: 4, up: 5, v: [2, 7], s: [.12, .34], c: FIRE, life: [.3, .7], t: T.flame, add: 1 }); } };
    yield* beat(this, this.onBeat(1.25), R + .5, r1, 0); yield* beat(this, this.onBeat(1.0), r1, r2, .1); yield* beat(this, this.onBeat(1.0), r2, 0, .2); yield .4;
  }

  // ------------------------------------------------------------------------------------------------ what becomes of the place
  /** Both of them. It is meant kindly; it is very dark. */
  *turn1(f) {
    const { G } = this; this.clip('calls', { speed: .55 }); this.fans = [[-34, 1], [30, -1]].map(([a, s]) => { const p = this.at(a * D, this.floor + 6.4); return { s, a: a * D, t: 0, p: this.prop(WING, p.x, p.z, { yaw: this.yawOf(a * D) + Math.PI, y: -9, s: 1.12, stays: 1 }) }; }); this.cover = true; let q = 0; G.sound('gust', G.hero.x, G.hero.z, 1, .4); yield (dt) => { q += dt; this.wings = clamp(q / 1.7); return q >= 1.5; }; G.sound('gust', G.hero.x, G.hero.z, 1, .5); this.light(.34, .46, .9); q = 0; yield (dt) => { q += dt; this.night9 = clamp(q / .9); return q >= 1.4; }; this.cover = false; yield .3;
  }
  /** She has never been careless before. */
  *turn2(f) {
    const { G, L } = this; this.busy9 = true; const h = G.hero; { const a = this.ang(h.x, h.z), d = hyp(h.x - L.x, h.z - L.z); if (d < 6.2) { const p = this.at(a, 6.4), n = G.nav.free(p.x, p.z, 4); if (n) { h.x = n.x; h.z = n.z; } } } const a = 74 * D, o = this.at(a, 1.3), p = this.prop(CLAW, o.x, o.z, { yaw: this.yawOf(a) + Math.PI, y: 15, s: 1.12 }); let q = 0; yield (dt) => { q += dt; const u = Math.min(1, q / .8), c = this.at(a, 1.4 + 7 * (1 - u)); p.x = c.x; p.z = c.z; p.y = 15 - 12.2 * u * u; p.rx = -.3 * (1 - u); p.set(); return u >= 1; };
    G.slowmo(.25, .6); G.sound('brk_stone', L.x, L.z, 1, .7); G.sound('brk_bone', L.x, L.z, 1, .5); G.sound('squelch', L.x, L.z, 1, .5); G.stage.quake(1, L.x, L.z); this.drop(this.egg); this.egg = this.prop(SHELL, L.x, L.z, { yaw: Math.PI / 4, y: .30, s: EGGS, stays: 1 }); G.fx.p.burst(L.x, 3.8, L.z, { n: 40, up: 4, v: [3, 9], s: [.10, .40], c: [.62, .54, .42], life: [.8, 1.6], t: T.splinter, add: 0, lit: 1, g: 13, land: 3, spin: 9 }); G.fx.p.burst(L.x, 3.4, L.z, { n: 34, up: 4, v: [2, 7], s: [.12, .34], c: [2.2, 1.1, .12], life: [.7, 1.3], t: T.gob, g: 13 }); for (let i = 0; i < 6; i++) { const m = this.at(rnd(2.2, 4.4), rnd(3.4, 5.2)); this.mark({ type: M.pool, x: m.x, z: m.z, r: rnd(.7, 1.5), y: .06, c: [1.5, .72, .06], a: .9, stays: 1, fin: .4 }); } yield .5; this.also(this.lifts(p, 1.4));
    // and one hears it a long way off
    yield .5; this.clip('cries'); yield .7; G.voice(f, 'roar'); G.sound('thunder', f.x, f.z, 1, .7); G.stage.quake(1.1); this.light(.62, .7, .8); q = 0; let s = 0; const r0 = this.floor; yield (dt) => { q += dt; this.floor = r0 + (SMALL - r0) * ease(clamp(q / 1.8)); this.hr = this.floor - 6.2; this.legs9(); if ((s -= dt) < 0) { s = .12; const c = this.at(rnd(0, TAU), rnd(4, this.floor)); G.fx.p.burst(c.x, 9, c.z, { n: 3, dir: [0, -1, 0], cone: .1, v: [2, 6], s: [.10, .3], c: ASH, life: [1, 1.6], t: T.splinter, add: 0, lit: 1, g: 10, land: 3, spin: 6 }); const w = this.at(rnd(0, TAU), this.floor); this.dust(w.x, w.z, 2, 8, ASH, 1.4); G.stage.quake(.25); } return q >= 1.9; }; this.close((x, z) => hyp(x - L.x, z - L.z) > SMALL); yield .5; this.busy9 = false; this.egged();
  }
  legs9() { const p = this.at(-99 * D, this.floor - .1); this.leg.x = p.x; this.leg.z = p.z; this.leg.set(); }

  // ------------------------------------------------------------------------------------------------ a thousand years
  *ending(f) {
    const { G, L } = this, h = G.hero, say = (t, p) => { this.spoken.push([0, t]); if (p) G.hud?.above?.(p, t); else this.say(t); }; this.slow9 = 1.4; this.own9 = false; this.near9 = true; this.nape = undefined; this.light(.8, .85, 2); const b0 = this.bear, h0 = this.ang(h.x, h.z), b2 = [-36, 36].map((d) => d * D).sort((p, q) => Math.abs(between(q, h0)) - Math.abs(between(p, h0)) + (Math.abs(p - b0) - Math.abs(q - b0)) * .2)[0], r0 = this.hr; this.clip('peers', { hold: true, fade: .3 }); let q = 0; yield (dt) => { q += dt; const u = ease(clamp(q / 1.6)); this.bear = b0 + (b2 - b0) * u; this.hr = r0 + (5.9 - r0) * u; return u >= 1; };
    // she looks in. She has not dared to until now
    yield .5; say('There was nobody in.'); yield 1.9; say('No.', h); yield 1.3; say('I could have got up.'); yield 1.5;
    // three more, each later than the last
    for (const p of [1.1, 1.5, 2.0]) { this.still9 = true; this.beat = 0; this.slow9 = p; G.sound('heart', h.x, h.z, 1.2, .55); G.stage.quake(.3); yield p * .82; } q = 0; yield (dt) => { q += dt; this.grey = Math.min(1, q / 1.5); return q >= 1.5; };
    // and then what has held for so long lets go, from the tail to the head
    G.slowmo(.5, .3); const Z = this.Z9, n = Z?.m || 0; for (let i = n - 1; i >= 0; i -= 2) { const [a, s] = Z.list[i], p = this.at(a, this.floor - .2), c = L, l = hyp(p.x - c.x, p.z - c.z) || 1, dx = (c.x - p.x) / l, dz = (c.z - p.z) / l; G.vfx.gore(p.x, .4 + 1.6 * s, p.z, dx, dz, .8 + 1.3 * s); this.splat(p.x + dx * 1.2, p.z + dz * 1.2, .9 + 1.8 * s); if (i % 4 === 0) { G.sound('gib', p.x, p.z, .9, .7 + .3 * (1 - s)); this.splat(p.x + dx * 3.2, p.z + dz * 3.2, .8 + 1.4 * s); } G.stage.quake(.18 + .2 * s); yield .05; }
    const m = f.body.at('head', G.va); G.vfx.gore(m.x, 1.0, m.z, S(f.yaw), C(f.yaw), 2.6); this.splat(m.x + S(f.yaw) * 2, m.z + C(f.yaw) * 2, 3); G.stage.quake(.7); this.free9 = true; yield .9; const o = L.place(1.5, -5.6); this.leave(o.x, o.z, 1.8);
  }
}

// ------------------------------------------------------------------------------------------------ the place, as far as it is not her
const hearth = kit({
  name: KALD, country: 'open', floors: 'basalt cliff dirt', across: [3.8, 3.4, 3.0], bright: 1.0, mote: '#ff9a50', inlay: 'patches .4', earth: 'edges .5', blood: 0, low: '', trees: '', weeds: '', small: '', first: () => {}, last: () => {},
  more: { lay: ground({ shape: 'round', across: ROOM * 2, way: 15, up: 0, wild: .05, rise: [[7, .1], [15, 1.5], [24, 12]], front: .1 }), packs: [], throne: 3 },
});
export const land = {
  kit: hearth, foes: FOES, only: Kaldurra, ...MOVES, voices: voices({ [KALD]: 'giant breath deep old' }),
  mood: mood({ hour: 'inside', high: '#e9ddd2', shadow: '#3a4a60', low: '#3a2016', mist: .35, dark: .05, wet: .15, from: 'behind' }), air: { hearthash: { n: 110, v: [.05, .22, .03], sway: .9, s: [.014, .045], how: 1, c: [1.0, .46, .16], a: .7, add: .7, high: 8 } }, brittle: {}, litter: '',
};
