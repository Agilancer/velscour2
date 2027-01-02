// What happens only in Bellmourn. They ring once for each of the dead of Phobos and have not stopped in eleven years: four bells in changes, and after every fourth stroke a hole where the fifth would be.
//   A name.     Every quarter of a minute Cecily Orrell reads one; all four toll it at once, everybody covers his ears, and the snow comes down off the roofs.
//   The breath. One shift hands the rope to the next, and for three seconds nothing rings. Then one hears the other bell, higher up, that nobody hung. Everybody looks at his shoes; the two at the rope look at each other; the dead man and the child look up.
//   The fifth.  A tap on the pale rope: whoever plays takes hold of it, there is no hole any more, something up there answers, and somebody brings a small thing from the house of whoever was read.
// For the quests:  G.briars.breath()  (or G.town.breath())  stops the bells for three seconds now and gives back how long it will take;  .hushed is true meanwhile.
import * as THREE from 'three';
import { load } from '../../game/body.js';
import { T, M } from '../../render/fx.js';
import { goldOf } from '../../data/scale.js';
import { meets } from '../../quest/ledger.js';
import { TRADE } from './people.js';
import './motion.js';
const rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[Math.random() * l.length | 0], hyp = Math.hypot, S = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const BEAT = .66, PULL = .40, HUSH = 3.1, TUNE = [1.5, 1.3333, 1.2, 1], EDGE = 'v_bellm_';
const MA = new THREE.Matrix4(), MB = new THREE.Matrix4(), HUE = new THREE.Color(1, 1, 1), WOOL = [[.62, .12, .09], [.95, .86, .70], [.62, .12, .09], [.40, .42, .46], [.95, .70, .40], [.62, .12, .09]];
const NAMES = ['Anna Weil. She lived over the bakery in Candle Street.', 'Joost Pell. He kept the third lock.', 'Mara Pell. She outlived Joost by fifteen minutes.', 'Old Teck. That\'s all anyone knew to call him.', 'Ruben Hale, from the left side of Tanners\' Steps.', 'Ida Mott. She sewed my first dress.', 'Tobias Krey. He was here on a visit.', 'Lena Krey. She invited Tobias.', 'Osk Brandt. He lit the lamps that night too.', 'Sefa Lind. We found homes for all eleven cats.', 'Konrad Vey. He sold umbrellas.', 'Hanne Vey. She never lent hers to anyone.', 'A man from Dukes\' Row. We never got his name.', 'Bruno Stahl. He carried two others down first.', 'Greta Amsel. We heard her singing in the yard.', 'Emmerich Tull. He asked us to read his name twice.', 'Emmerich Tull.', 'Nils Oren. They found the key in his hand.', 'Widow Oren. She had the spare key.', 'Pia Rask. She left the soup on.', 'Jakob Rask. He went back for the soup.', 'Doctor Hemm. He thought it would pass.', 'Ursel Bode. She always laughed at the wrong time.', 'Falk Bode. He could always make Ursel laugh.'];
const THINGS = ['Her thimble. She wore the tip right through.', 'That\'s his key. Door\'s long gone.', 'The last spoon! We\'ve got all six back now.', 'Try his spectacles on. Better with them off, eh?', 'One glove. She hated losing the other one.', 'An unpaid bill. I\'d put that one straight back.', 'Her comb. Be gentle. That\'s her hair.'];
export class Ringing {
  constructor(G) {
    this.G = G; this.t = 0; this.eye = 1; this.F = G.A.props.find((p) => p.m === EDGE + 'frame'); this.bells = []; this.q = []; this.held = []; this.row = [0, 1, 2, 3]; this.k = 4; this.odd = 0; this.beat = 1.2; this.toll = null; this.still = null; this.tollIn = 7; this.stillIn = 24; this.puff = 0; this.names = NAMES.slice().sort(() => Math.random() - .5).filter((n) => !n.startsWith('Emmerich')); this.look0 = 0; this.night = false; this.slides = [];
    const W = G.town; if (W) { for (const k in TRADE) if (W.by['npc_' + k]) W.by[TRADE[k]] ||= W.by['npc_' + k]; for (const p of W.all) if (p.id.startsWith('folk_')) W.by[p.id.slice(5)] ||= p; W.breath = (s) => this.breath(s); this.some = [['henrik_stoll', { flag: 'henrik_down' }], ['thora_lind', { not: 'thora_south' }], ['matthis_kolb', { not: 'p_matthis' }]].map(([id, n]) => ({ id, n, p: W.by[id] })).filter((o) => o.p); this.who(); }
    this.hang().catch((e) => console.warn('the bells', e.message)); this.felt().catch((e) => console.warn('the felt', e.message)); this.no = (e) => this.tapped(e); addEventListener('pointerdown', this.no);
  }
  clear() { this.gone = true; removeEventListener('pointerdown', this.no); for (const b of this.bells) { b.bell?.removeFromParent(); b.rope.removeFromParent(); } this.bells.length = 0; for (const q of this.many || []) { q.removeFromParent(); q.dispose(); } this.many = null; this.pads?.removeFromParent(); this.pads?.dispose(); this.pads = null; if (this.G.town) this.G.town.breath = null; }
  /** A place under the Frame, in its own measure: u along it, v towards the eye. */
  at(u, v) { const F = this.F, c = Math.cos(F.yaw), s = Math.sin(F.yaw); return [F.x + u * c + v * s, F.z + v * c - u * s]; }
  /** Some are only here at certain times: Henrik when he has come down again, Thora until she goes, Matthis until he may stop; then Berta has his rope. */
  who() { const W = this.G.town, s = this.G.hero.save; for (const o of this.some) { const on = meets(s, o.n); if (on === o.on) continue; o.on = on; const i = W.all.indexOf(o.p); if (on && i < 0) W.all.push(o.p); if (!on && i >= 0) { W.all.splice(i, 1); if (o.p.body) o.p.body.root.visible = false; } W.by[o.id] = W.by['folk_' + o.id] = on ? o.p : undefined; W.order = null; if (o.id === 'matthis_kolb' && !on) { const b = W.by.berta_kolb; if (b) { b.x = b.hx = o.p.hx; b.z = b.hz = o.p.hz; b.hy = b.yaw = o.p.hy; b.set = true; b.rope = o.p.rope; b.act = ['bellm_ring']; } } } }
  /** The four great ones have bodies of their own, because they swing. */
  async hang() {
    const G = this.G, [B, R, P] = await Promise.all(['bell', 'rope', 'fifth'].map((n) => load(EDGE + n))); if (this.gone || !this.F) return; const y = this.F.y || 0, up = G.A.heights ? G.A.heights.at?.(this.F.x, this.F.z) || 0 : 0, put = (m, u, v, h, s, yaw) => { const o = m === P ? new THREE.Mesh(m.geo, G.loot.mat(m)) : new THREE.Object3D(), [x, z] = this.at(u, v); o.position.set(x, y + h, z); o.scale.setScalar(s); o.rotation.set(0, yaw, 0, 'YXZ'); o.castShadow = m === P; o.receiveShadow = true; if (m === P) G.stage.S.add(o); return o; }; void up; this.many = [B, R].map((m, i) => { const q = new THREE.InstancedMesh(m.geo, G.loot.mat(m), 4); q.castShadow = false; q.receiveShadow = true; q.frustumCulled = false; G.stage.S.add(q); return q; });
    [[1.2, .74, 1], [-1.2, .74, 1], [2.4, .86, 1], [-2.4, .86, 1]].forEach(([u, s], i) => { const e = Math.sign(u), a = this.F.yaw + (e > 0 ? 0 : Math.PI); this.bells.push({ i, u, s, e, t: 9, k: 0, bell: put(B, u - e * .74 * s, .15, 5.72, s, a), rope: put(R, u, .15 - .72 * s, 0, 1, this.F.yaw + i) }); });
    this.bells.push({ i: 4, u: 0, s: 1, e: 1, t: 9, k: 0, rope: put(P, 0, -.36, 0, 1, this.F.yaw) });
  }
  /** Felt over everybody's ears: one model, as many times as there are heads, each where that head is. Only the child has none, and Gudrun, whose hat is new. */
  async felt() { const m = await load(EDGE + 'ears'); if (this.gone) return; const L = m.extras?.lods?.[2]; if (L) m.geo.setDrawRange(L[0], L[1]); const P = this.pads = new THREE.InstancedMesh(m.geo, this.G.loot.mat(m), 40); P.count = 0; P.frustumCulled = false; P.castShadow = false; P.receiveShadow = true; for (let i = 0; i < 40; i++) P.setColorAt(i, HUE); this.G.stage.S.add(P); }
  /** Where a body has its ears, in the pose it was made in: over the joint of the head, as far out as the head is broad there (hair, hood and all). */
  earsOf(b) {
    if (b.model.bellm !== undefined) return b.model.bellm; const B = b.model.bones, G = b.model.geo.attributes, i = B.findIndex((q) => q.name === 'head'); if (i < 0) return (b.model.bellm = null); const X = [], P = G.position, J = G.skinIndex, W = G.skinWeight; let top = -9, low = 9; for (let v = 0; v < P.count; v++) { let w = 0; for (let k = 0; k < 4; k++) if (J.getComponent(v, k) === i) w += W.getComponent(v, k); if (w < .6) continue; X.push(v); top = Math.max(top, P.getY(v)); low = Math.min(low, P.getY(v)); }
    if (X.length < 20) return (b.model.bellm = null); const k = b.model.height / 1.76, y = Math.min(low + .125 * k, top - .10 * k), L = X.filter((v) => Math.abs(P.getY(v) - y) < .035 * k), xs = L.map((v) => P.getX(v)).sort((a, c) => a - c), zs = L.map((v) => P.getZ(v)).sort((a, c) => a - c), at = (l, q) => l[Math.floor((l.length - 1) * q)] || 0, x0 = at(xs, .03), x1 = at(xs, .97); return (b.model.bellm = { i, x: (x0 + x1) / 2, y, z: (at(zs, .05) + at(zs, .95)) / 2 - .004, w: Math.min(1.5, Math.max(.8, (x1 - x0) / 2 / .080)), k });
  }
  /** The four nearest throw a shadow. The square holds a dozen people, and nobody counts what lies under the ringers. */
  shade() { let n = 0; for (const p of this.G.town.order || []) if (p.body && p.seen && ++n > 4) p.body.o.mesh.castShadow = false; }
  wool() {
    const P = this.pads; if (!P) return; let n = 0; for (const p of this.G.town.all) { const b = p.body; if (!b || !p.seen || p.k === 'beast' || p.id === 'folk_lotte_quill' || p.id === 'folk_gudrun_tamm' || n >= 40) continue; const e = this.earsOf(b), S = b.o.mesh.skeleton, j = e && S.bones[e.i]; if (!j) continue; j.updateWorldMatrix(true, false); MA.multiplyMatrices(j.matrixWorld, S.boneInverses[e.i]).multiply(MB.makeTranslation(e.x, e.y, e.z)).multiply(MB.makeScale(e.w, e.k, e.k)); P.setMatrixAt(n, MA); P.setColorAt(n, HUE.setRGB(...WOOL[p.n % WOOL.length])); n++; } P.count = n; P.visible = n > 0; P.instanceMatrix.needsUpdate = true; if (P.instanceColor) P.instanceColor.needsUpdate = true;
  }
  ringer(i) { const u = [1.2, -1.2, 2.4, -2.4][i], W = this.G.town; return W?.all.find((p) => p.rope === u && !p.off); }
  /** How far up the hands are with the rope between them, at a moment of the pull: 1 above, -1 below. */
  static high(t) { return 1 - 2 * (S(0, .36, t) - S(.56, 1.18, t)); }
  /** Hands that hold something hold it: both fists on the wool, one over the other, and the rope goes where they go; both on the handle of the shovel; one round the crook. */
  hands() {
    for (const p of this.G.town.all) {
      const R = p.body?.rig; if (!R || !(p.rope || p.stock) || !p.seen) continue; let H = p.fists; if (!H || H.R !== R) {
        H = p.fists = { R, L: [], w: 0 }; const one = (s, at, up) => { const g = R.rw, i = R.id['hand' + s] * 3, f = R.id['fing' + s] * 3, d = [g[f] - g[i], g[f + 1] - g[i + 1], g[f + 2] - g[i + 2]], l = Math.hypot(...d) || 1; H.L.push({ s, w: 0, at, ...(up ? { axis: () => [0, 1, 0], v: { x: d[0] / l * .088, y: d[1] / l * .088 - .026, z: d[2] / l * .088 } } : {}) }); };
        if (p.rope) { const b = this.bells.find((q) => q.i < 4 && q.u === p.rope), go = (up) => (O) => { const k = p.body.st.scale || 1, c = Math.cos(p.yaw), s = Math.sin(p.yaw), dx = (b?.rope.position.x ?? p.x) - p.x, dz = (b?.rope.position.z ?? p.z) - p.z; O[0] = (dx * c - dz * s) / k; O[2] = (dx * s + dz * c) / k; O[1] = (1.33 + up + (b?.rope.position.y || 0)) / k; }; one('L', go(.10), true); one('R', go(-.11), true); }
        else if (p.stock === 'lean') { const go = (x) => (O) => { const k = p.body.st.scale || 1; O[0] = x / k; O[1] = 1.195 / k; O[2] = .345 / k; }; one('L', go(.045)); one('R', go(-.045)); }
        else one('R', (O) => { const k = p.body.st.scale || 1; O[0] = -.27 / k; O[1] = 1.17 / k; O[2] = .27 / k; }, true);
      }
      const on = p.rope ? !p.off && R.playing('bellm_ring') : R.playing(p.stock === 'lean' ? 'bellm_lean' : 'bellm_crook'); H.w += ((on ? 1 : 0) - H.w) * (1 - Math.exp(-9 * this.dt)); for (const h of H.L) h.w = H.w > .02 ? S(0, 1, H.w) : 0; R.holds = H.w > .02 ? H.L : null;
    }
  }
  /** One stroke: first the arm, then the rope, then the bell. */
  pull(i, k = 1) { const p = this.ringer(i), R = p?.body?.rig; if (R && !p.shopping) { const L = R.playing('bellm_ring'); if (L) L.t = 0; else R.play('bellm_ring', { fade: .16 }); p.now = 'bellm_ring'; p.wait = 99; } this.q.push({ t: PULL, i, k }); }
  speakOf(i, k) { const b = this.bells[i], G = this.G, [x, z] = this.at(0, 0); if (b) { b.t = 0; b.k = k; } if (i === 4) { G.sound('bellmfar', x, z, .8, 1.5); return; } G.sound(k > 1 ? 'bellmtoll' : 'bellm', x, z, k > 1 ? .5 : .30, k > 1 ? TUNE[i] * .5 : TUNE[i]); }
  /** Everybody whom one sees does it. */
  all(act, secs, except) { const W = this.G.town, h = this.G.hero; for (const p of W.all) { const R = p.body?.rig; if (!R || !p.seen || p.k === 'beast' || p.shopping || hyp(p.x - h.x, p.z - h.z) > 30) continue; const a = except?.(p); if (a === null) continue; const n = (p.sits ? 'sit:' : '') + (a || act); if (!R.clips[n]) continue; R.play(n, { fade: rnd(.16, .34) }); p.wait = Math.max(p.wait, secs + .5); if (p.walk && act === 'bellm_shoes') { if (!(p.rest > 0)) { p.leg = (p.leg + p.walk.length - 1) % p.walk.length; p.now = p.walk[p.leg][4] || 'stand'; } p.rest = Math.max(p.rest || 0, secs + .2); p.vx = p.vz = 0; } this.held.push({ p, t: secs + rnd(-.15, .35) }); } }
  /** The bells stop for a breath, and go on. Gives back how many seconds it takes. */
  breath(secs = HUSH) { if (this.still) return this.still.secs - this.still.t; this.toll = null; this.q.length = 0; this.still = { t: 0, secs, far: false, on: false }; return secs; }
  get hushed() { return !!this.still; }
  /** Snow comes down off a roof, and lies. */
  slide(h) { const G = this.G, q = h.q, x0 = -q.w - .3, y0 = Math.min(3.6, q.h * .42) + h.l * 2, n = Math.round(9 + q.w * 5); const [sx, sz] = h.P(0, q.d + .6); for (let i = 0; i < n; i++) { const u = x0 + (q.w * 2 + .6) * Math.random(), [x, z] = h.P(u, q.d + .35), [dx, dz] = h.P(u, q.d + 1.35), s = rnd(.10, .34); G.fx.p.one({ x, y: y0 + rnd(0, .8), z, vx: (dx - x) * rnd(.5, 1.6), vz: (dz - z) * rnd(.5, 1.6), vy: rnd(-.5, .4), s, s1: s * .8, c: [.46, .52, .60], a: .95, life: rnd(.75, 1.1), t: 1 + (Math.random() * 3 | 0), add: 0, g: 8.5 }); } this.slides.push({ t: .62, h, x: sx, z: sz, y: h.l * 2 }); G.sound('bellmslide', sx, sz, .55, rnd(.85, 1.15)); }
  land(o) { const { h } = o, G = this.G; for (let i = 0; i < 12; i++) { const [x, z] = h.P(rnd(-h.q.w, h.q.w), h.q.d + rnd(.6, 1.5)); G.fx.p.one({ x, y: .12, z, vx: rnd(-.7, .7), vz: rnd(-.7, .7), vy: rnd(.3, 1.3), s: rnd(.12, .3), s1: rnd(.5, .9), c: [.42, .48, .56], a: .5, life: rnd(.6, 1.2), t: 1 + (Math.random() * 3 | 0), add: 0, g: 2, d: 1.6 }); } }
  tapped(e) { const st = this.G.stage, h = this.G.hero, G = this.G; if (this.hand || this.still || !this.F || !G.live || h.dead || G.hud?.what) return; const [x, z] = this.at(0, -.2), s = innerWidth / st.w; if (hyp(h.x - x, h.z - z) > 8) return; for (const y of [.6, 1.5, 2.6]) { const q = st.screen(x, y, z, {}); if (hyp(q.x * s - e.clientX, q.y * s - e.clientY) < 62) { this.take(); return; } } }
  /** The hero has the fifth rope. */
  take() { this.hand = { t: 0, n: 3, own: true }; this.toll = null; const h = this.G.hero, [x, z] = this.at(0, -.2); h.face?.(x, z); h.body?.rig?.play?.('raise', { fade: .12 }); this.name(); this.k = 4; this.beat = 1.5; }
  name() { const W = this.G.town, c = W.by.cecily_orrell; if (!this.names.length) this.names = NAMES.slice(); const n = this.names.pop(); if (c?.seen) W.say(c, n, 2.6); return n; }
  update(dt) {
    const G = this.G, W = G.town, h = G.hero; if (!W || !this.F) return; this.t += dt; if ((this.whoT = (this.whoT || 0) - dt) < 0) { this.whoT = 1; this.who(); }
    for (let i = this.held.length - 1; i >= 0; i--) { const o = this.held[i]; if ((o.t -= dt) > 0) continue; this.held.splice(i, 1); if (!o.p.shopping && o.p.now !== 'bellm_ring' && !this.held.some((q) => q.p === o.p)) W.turnTo(o.p, o.p.now || 'stand'); }
    for (let i = this.q.length - 1; i >= 0; i--) if ((this.q[i].t -= dt) <= 0) { const o = this.q[i]; this.q.splice(i, 1); this.speakOf(o.i, o.k); }
    for (let i = this.slides.length - 1; i >= 0; i--) if ((this.slides[i].t -= dt) <= 0) this.land(this.slides.splice(i, 1)[0]);
    if (this.still) this.silence(dt); else this.ring(dt); this.swing(dt); this.dt = dt; this.hands(); this.frost(dt); this.wool(); this.shade();
  }
  ring(dt) {
    const G = this.G, W = G.town, h = G.hero, [fx, fz] = this.at(0, 1), d = hyp(h.x - fx, h.z - fz);
    if (this.toll) { const o = this.toll; o.t += dt; if (!o.ears && o.t > 1.05) { o.ears = true; this.all('bellm_ears', 1.8, (p) => (p.rope && !p.off ? null : p.id === 'folk_cecily_orrell' ? null : undefined)); } if (!o.arm && o.t > 1.3) { o.arm = true; for (let i = 0; i < 4; i++) this.pull(i, 1.6); }
      if (!o.hit && o.t > 1.3 + PULL) { o.hit = true; const [x, z] = this.at(0, 0); G.fx.m.add({ type: M.ring, x, z, r: 9, c: [.42, .48, .56], a: .30, life: 1.3, fin: .04, fout: .9 }); for (const q of G.A.houses.filter((q) => hyp(q.x - h.x, q.z - h.z) < 20).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)).slice(0, 3)) this.slide(q); if (d < 16) G.shake?.(.05); } if (o.t > 4.2) { this.toll = null; this.tollIn = rnd(11, 16); this.beat = .3; } return; }
    if (this.hand) { this.hand.t += dt; }
    if ((this.tollIn -= dt) < 0 && !this.hand && this.k >= 4) { this.toll = { t: 0 }; this.name(); return; } if ((this.stillIn -= dt) < 0 && !this.hand && this.k >= 4) { this.breath(); return; }
    if ((this.beat -= dt) > 0) return; this.beat += BEAT;
    if (this.k >= 4) { this.k = 0; const r = this.row, w = (a) => { [r[a], r[a + 1]] = [r[a + 1], r[a]]; }; if (this.odd ^= 1) { w(0); w(2); } else w(1); }
    this.pull(this.row[this.k++], 1); if (this.k === 4) { this.beat += BEAT; const o = this.hand; if (o) { this.q.push({ t: PULL + BEAT, i: 4, k: 1 }); if (--o.n <= 0) this.bring(); else if (o.n === 1) this.all('bellm_up', 2.2, (p) => (p.rope ? null : undefined)); } }
  }
  /** Somebody brings a small thing. */
  bring() { const G = this.G, W = G.town, h = G.hero; this.hand = null; this.tollIn = rnd(9, 13); const p = W.all.filter((q) => q.body && q.seen && !q.rope && !q.shop && q.k !== 'beast' && q.id !== 'folk_cecily_orrell').sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0]; if (p) W.say(p, pick(THINGS), 3.4); const n = this.gave ? 0 : Math.round(goldOf(h.save.lvl) * rnd(2, 4)); this.gave = true; if (n) { h.save.gold += n; G.sound('coin', h.x, h.z, .6); } G.fx.p.burst?.(h.x, .9, h.z, { n: 9, up: 1.2, v: [.6, 1.8], s: [.02, .05], c: [1.1, .9, .5], life: .9, add: 1, g: 4 }); }
  silence(dt) {
    const o = this.still, G = this.G, W = G.town, A = W.by.jorun_aske, B = W.by.piet_aske; o.t += dt;
    if (!o.on && o.t > .35) { o.on = true; this.all('bellm_shoes', o.secs - .35, (p) => (p === A || p === B ? 'bellm_two' : p.id === 'folk_matthis_kolb' || p.id === 'folk_lotte_quill' ? 'bellm_up' : undefined)); for (const p of [A, B]) if (p) p.now = 'stand'; }
    if (!o.far && o.t > 1.25) { o.far = true; const [x, z] = this.at(0, 0); G.sound('bellmfar', x, z, .9, 1); const b = this.bells[4]; if (b) { b.t = 0; b.k = 1; } }
    if (A && B && o.t > o.secs - 1.35) {                                      // the one goes off the board, the other onto it: round each other, not through
      if (!o.go) { o.go = [A, B].map((p) => ({ p, x: p.x, z: p.z, y: p.yaw, hy: p.hy })); for (const p of [A, B]) W.turnTo(p, 'stand'); }
      const t = Math.min(1, (o.t - o.secs + 1.35) / 1.25), e = t * t * (3 - 2 * t), [a, b] = o.go; for (const [m, n] of [[a, b], [b, a]]) { const dx = n.x - m.x, dz = n.z - m.z, l = Math.hypot(dx, dz) || 1, q = Math.sin(e * Math.PI) * .42, x = m.x + dx * e - dz / l * q, z = m.z + dz * e + dx / l * q; if (dt > 0) { m.p.vx = (x - m.p.x) / dt; m.p.vz = (z - m.p.z) / dt; } m.p.x = m.p.hx = x; m.p.z = m.p.hz = z; let w = n.hy - m.hy; w = Math.atan2(Math.sin(w), Math.cos(w)); m.p.hy = m.p.yaw = m.hy + w * e; }
    }
    if (o.t < o.secs) return; this.still = null; if (A && B) { A.vx = A.vz = B.vx = B.vz = 0; A.off = !A.off; B.off = !A.off; for (const p of [A, B]) { p.act = [p.off ? 'warm' : 'bellm_ring']; p.i = 0; if (p.off) { p.now = 'warm'; p.wait = 9; } } } this.stillIn = rnd(38, 60); this.tollIn = Math.max(this.tollIn, 5); this.k = 4; this.beat = .05;
  }
  swing(dt) {
    const F = this.F, off = (F.cut ?? 99) < 9 || hyp(this.G.hero.x - F.x, this.G.hero.z - F.z) > 46; for (const b of this.bells) { b.t += dt; const a = b.k * Math.exp(-b.t * (b.i === 4 ? .5 : .75)) * Math.sin(b.t * 3.5), y = b.i === 4 ? Math.max(0, Math.sin(Math.min(1, b.t / 2.4) * Math.PI)) * .34 * (b.k > 0 ? 1 : 0) + Math.sin(this.t * .7) * .012 : -a * .34; if (b.bell) { b.bell.rotation.x = a * .62 * b.e; b.bell.visible = !off; } { const L = b.i < 4 && this.ringer(b.i)?.body?.rig?.playing('bellm_ring'); b.y = (b.y || 0) + ((L ? Ringing.high(L.t) * .40 : y) - (b.y || 0)) * (1 - Math.exp(-(L ? 26 : 8) * dt)); b.rope.position.y = b.i < 4 ? b.y : y; } b.rope.visible = !off; if (b.i === 4) { b.rope.rotation.z = Math.sin(this.t * .9) * .004; } }
    if (this.many) for (const [k, n] of ['bell', 'rope'].entries()) { const q = this.many[k]; q.visible = !off; if (off) continue; for (let i = 0; i < 4; i++) { const o = this.bells[i][n]; o.updateMatrix(); q.setMatrixAt(i, o.matrix); } q.instanceMatrix.needsUpdate = true; }
  }
  /** One sees who is alive. */
  frost(dt) {
    const G = this.G, h = G.hero; let n = 0; const one = (p, x, z, yaw, y) => { if ((p.br = (p.br ?? rnd(0, 2.6)) - dt) > 0) return; p.br = rnd(2.1, 3.1); for (let i = 0; i < 2; i++) G.fx.p.one({ x: x + Math.sin(yaw) * (.24 + i * .07), y: y + i * .02, z: z + Math.cos(yaw) * (.24 + i * .07), vx: Math.sin(yaw) * rnd(.25, .5) + .08, vy: rnd(.06, .2), vz: Math.cos(yaw) * rnd(.25, .5), s: .05 + i * .02, s1: rnd(.24, .38), c: [.44, .56, .66], a: .34, life: rnd(1.0, 1.6), t: 1 + (Math.random() * 3 | 0), add: 0, d: 1.4, weak: true }); };
    if (!h.dead) one(this.mine ||= {}, h.x, h.z, h.yaw || 0, (h.y || 0) + (h.body?.height || 1.8) * (h.scale || 1) * .90); for (const p of G.town.all) { if (!p.body || !p.seen || p.d > 15 || p.id === 'folk_matthis_kolb' || p.y > 1 || n++ > 18) continue; const s = p.body.st.scale || 1; if (p.k === 'beast') one(p, p.x, p.z, p.yaw, .62 * s); else one(p, p.x, p.z, p.yaw, (p.body.height || 1.7) * s * .89 - (p.sits ? .47 : 0)); }
  }
  /** On arrival one sees what the town stands under; near the Frame the eye steps back a little. */
  look(st) {
    const h = this.G.hero, F = this.F; if (!F || this.G.over) { this.eye = 1; return; } const wide = st.w > st.h, a = S(5.4, 2.7, this.t), [x, z] = this.at(0, 4), b = S(11, 5, hyp(h.x - x, h.z - z)) * (1 - a), d = hyp(F.x - h.x, F.z - h.z); const far = a * Math.min(1, d / 14), up = far * (wide ? 10.5 : 9) + b * (wide ? 2.4 : 1.6); st.aim.x -= up * .7071 * 1.02; st.aim.z -= up * .7071 * .98; this.eye = 1 + far * (wide ? .85 : .58) + b * (wide ? .26 : .10);
  }
}
/** What it sounds like. A bell is five notes that do not agree. */
const bell = (A, o, t, f, v, L, soft = .003) => { for (const [k, a, d] of [[.5, .34, 1], [1, .42, .8], [1.2, .26, .62], [1.5, .15, .5], [2, .26, .42], [2.66, .10, .24], [3.0, .07, .18]]) A.tone(o, t, L * d, f * k, f * k * .9985, 'sine', v * a, soft); };
export const sounds = () => ({
  bellm: (A, c, o, t, s = 1) => { bell(A, o, t, 291 * s, .8, 2.3); A.hiss(o, t, .03, 3200 * s, 1400, 1.4, 'bandpass', .12, .001); },
  bellmtoll: (A, c, o, t, s = 1) => { bell(A, o, t, 291 * s, 1, 5.2); bell(A, o, t + .012, 293.4 * s, .4, 4.4); A.hiss(o, t, .06, 1500, 500, 1.1, 'bandpass', .3, .001); },
  // higher up, further off, and as if it were being rung on the other side of the stroke
  bellmfar: (A, c, o, t, s = 1) => { for (const [k, a, d] of [[1, .5, 4.6], [2.02, .2, 3.4], [2.76, .12, 2.6], [5.4, .04, 1.4]]) A.tone(o, t, d, 436 * s * k, 434 * s * k, 'sine', a * .5, .22, [.8, 1.6]); A.hiss(o, t, 1.4, 5200, 2600, 3, 'bandpass', .03, .5); },
  bellmslide: (A, c, o, t, s = 1) => { A.hiss(o, t, .72, 700 * s, 260, .8, 'lowpass', .7, .22); A.hiss(o, t + .58, .24, 420, 120, .7, 'lowpass', 1.0, .01); A.tone(o, t + .60, .16, 82 * s, 46, 'sine', .5, .004); },
});
