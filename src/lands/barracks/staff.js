// The two of the Abandoned Barracks who were trusted with something: the colours, and the grenades. In the words of data/vale.js and anim/own_foes.js.
import * as THREE from 'three';
import { T, M, B } from '../../render/fx.js';
const TAU = Math.PI * 2, O = [0, 0, 0], rnd = (a, b) => a + Math.random() * (b - a), RIME = [[.62, .70, .80], [.78, .84, .92], [.46, .54, .64]], SMOKE = [[.34, .35, .38], [.26, .27, .30], [.44, .45, .48]], TOLD = [2.8, .55, .12];
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
const deed = (dur, ev, keys, o = {}) => ({ dur, ev, keys, own: true, ...o }), STAYS = [999, 'fall'], dead = (dur, keys) => deed(dur, [STAYS], keys, { hold: true, full: true, free: false });          // STAYS: nobody lays him down flat; how he lies is written here
const top = (r, re) => { const L = r.layers[r.layers.length - 1]; return L && re.test(L.name || '') ? L : null; };
/** The pole is grown fast at its foot and is loose in its socket: it goes the other way first, then too far, and the flag after it. */
const mast = (r, st, dt, add) => {
  const m = r.pole ||= { x: 0, z: 0, vx: 0, vz: 0, of: null, sp: 0 }, L = top(r, /^hurt/), h = Math.min(.034, dt || 0); if (L && L !== m.of) { const k = { hurt: [-210, 40], hurtB: [230, -30], hurtL: [30, -210], hurtR: [40, 210] }[L.name] || [-150, 0]; m.vx += k[0]; m.vz += k[1]; } m.of = L;
  const v = Math.hypot(st.vx || 0, st.vz || 0), a = h ? (v - m.sp) / h : 0; m.sp = v; m.vx -= Math.max(-9, Math.min(9, a)) * 60 * h; for (const [p, q] of [['x', 'vx'], ['z', 'vz']]) { m[q] += (-74 * m[p] - 4.2 * m[q]) * h; m[p] = Math.max(-26, Math.min(26, m[p] + m[q] * h)); } const c = r.id.chest * 4, q = r.wq, w = L && !/^hurt/.test(L.name) && L.out === null ? 0 : 1, up = -Math.asin(Math.max(-1, Math.min(1, -2 * (q[c + 1] * q[c + 2] - q[c + 3] * q[c])))) * 57.3 * .80; m.up = (m.up ?? up) + ((w ? up : 0) - (m.up ?? up)) * Math.min(1, h * 7); add('mast', m.x + m.up, 0, m.z);          // whatever he does with his back, the colours stand up
};
const TEAR = .46, THROW = 1.16;          // when it comes out of him, and when it leaves his hand
/** What he still has under his skin, and what he has in his hand. r.gone: so many have been thrown. */
const shells = (r, st, dt, add) => { const w = r.moveW || 0; if (w > .02) for (const k of ['kL', 'kR']) add(k, .085 * w, 0, 0); const L = top(r, /^lob$/), out = L && L.t > TEAR ? 1 : 0, n = Math.min(5, (r.gone || 0) + (out && !r.flown ? 1 : 0)); if (!L) r.flown = false; for (let i = 1; i <= 5; i++) { const b = r.id['hngshell' + i]; if (b !== undefined) r.sc[b] = i <= n ? .001 : 1; } const h = r.id.hngbomb; if (h !== undefined) r.sc[h] = out && L.t < THROW ? 1 : .001; };
/** One grenade in the air: a cast ball, a wooden plug, and a match that spits. */
let IRON = null; const grenade = (G, k) => { IRON ||= [new THREE.IcosahedronGeometry(.085, 2), new THREE.TorusGeometry(.086, .010, 5, 14), new THREE.CylinderGeometry(.020, .028, .045, 7).translate(0, .10, 0), new THREE.MeshStandardMaterial({ color: '#3a3b40', roughness: .62, metalness: .55 }), new THREE.MeshStandardMaterial({ color: '#4a3524', roughness: .9 })]; const g = new THREE.Group(); IRON.slice(0, 3).forEach((q, i) => { const m = new THREE.Mesh(q, IRON[i < 2 ? 3 : 4]); m.castShadow = i < 1; g.add(m); }); g.scale.setScalar(k); G.stage.S.add(g); return g; };
/** The same fall for somebody struck from the side: from t0 on he turns about his own pole and sinks to that side. */
const askew = (D, t0, yaw, roll) => ({ ...D, keys: D.keys.map(([t, k, e]) => { const w = Math.max(0, Math.min(1, (t - t0) / .9)), P = (v, y, z) => (v ? [v[0], v[1] + y * w, v[2] + z * w] : v); return [t, { ...k, hips: P(k.hips, yaw, roll), chest: P(k.chest, yaw * .4, roll * .5), head: P(k.head, -yaw * .5, roll), mast: P(k.mast, 0, -roll * 1.3), root: [k.root[0] - .16 * w * Math.sign(roll), k.root[1], k.root[2]] }, e]; }) });
export const STAFF = {
  foes: {
    colour_sergeant: foe('Colour Sergeant', 190, 20, .62, 2.0, 58, 'barrcolour', { heavy: 1, blood: 1.6 }, [strike('plant', 0, 8.5, 13, 'barrcolours', { r: 4.6, sec: 4.2, less: 45, out: 2.6 }), strike('fell', 1.3, 3.1, 5.6, 'barrmast', { l: 3.3, w: .50 }), blow('atk', 2.9, 120, 2.2, { knock: 4, bleed: true })]),
    last_grenadier: foe('Last Grenadier', 60, 14, .46, 2.3, 27, 'barrfuse', { keeps: 5.4, blood: 1.7 }, [strike('match', 0, 40, 900, 'barrmatch'), strike('lob', 2.6, 10.5, 4.4, 'barrlob', { r: 2.1, fly: .85 }), blow('atk', 2.1, 80, 2.0, { knock: 6 }), blow('atk2', 1.8, 60, 1.7, { knock: 2 })]),
  },
  who: {
    colour_sergeant: [G(1.0, 9, { bob: .8, sway: .5, twist: .3, weave: 0 }), go('plain/idle', 'magic/walk-forward', 'plain/running', { rest: .22, over: { walk: 'plain/walking', w: .45 }, add: { spine: [-2, 0, 0], chest: [-5, 0, 0], neck: [-4, 0, 0], head: [-2, 0, 0] }, keep: { right: [.97, .97, .96], left: [.85, .8, .7] } }), {}],
    last_grenadier: [G(1.05, 9, { bob: 1.7, sway: 1.9, twist: .2, limp: .05 }), go('plain/idle5', 'bow/walk-forward', 'plain/running', { rest: .7, over: { walk: 'dead/walk', w: .4 }, add: { spine: [-3, 0, 0], chest: [-3, 0, 0], neck: [6, 0, 0], head: [2, 0, 0] }, keep: { left: [.9, .85, .8], right: [.9, .85, .8] } }), {}],
  },
  die: {},
  is: {
    colour_sergeant: { w: 2, feel: 'heavy', steel: 1, hangs: [{ bones: ['hngfl1', 'hngfl2', 'hngfl3'], stiff: 2.2, grav: 15, drag: 3.2, tip: [0, -.36, 0], wind: .55 }] },
    last_grenadier: { w: 1, feel: 'fat' },
  },
  falls: { colour_sergeant: 'B,F,S', last_grenadier: 'B4 B3,F3,S S3' }, beasts: {}, aim: {},
  own: {
    // the slow march: he has never been in a hurry since, and the pole answers every step; the sabre at the carry, the free hand where a sash would be held
    colour_sergeant: {
      extra: ['mast'], round: .11, weapon: { R: [0, .04, .999] }, pose: mast,
      stance: { aR: [.26, -.95, -.14], fR: [.10, -.22, .97], hR: [.06, .97, .24], aL: [.44, -.88, -.16], fL: [-.34, -.52, .78], hL: [-.60, -.40, .69] },
      hurts: ['load', { s: 1, k: 1.7, w: 1.5, a: { f: { aL: [.86, .10, .30], fL: [.40, .60, .69] }, b: { aL: [.60, -.30, .74], fL: [.20, .10, .97] }, l: { aL: [.92, .20, .20], fL: [.60, .60, .40] } } }], rise: ['throne', { s: -1, dur: 2.6, roar: false }],
      beat: [['mast', [0, 0, 6], 1, .16], ['mast', [3.5, 0, 0], 2, .10], ['chest', [0, 0, -2.4], 1], ['root', [0, .014, 0], 2]], sway: [['mast', [1.6, 0, 2.6], .27], ['chest', [1.4, 0, 0], .27, .8], ['head', [1, 5, 0], .11]],
      clips: {
        // from over his own shoulder, down and across: it was parade drill once, one, two, three
        atk: deed(1.38, [[.42, 'whoosh'], [.54, 'hit']], [
          [.20, { root: [0, .01, -.09], hips: [-3, -16, 0], chest: [-9, -26, 4], eyes: [-2, 0, 0], mast: [-8, 0, -6], aR: [.62, .56, -.08], fR: [.08, .98, -.16], hR: [.10, .74, -.66], aL: [.44, -.46, .77], fL: [-.40, .24, .88], hL: [-.5, .3, .8], kL: [.06, 0, .16], kR: [.08, 0, -.10] }, 'o'],
          [.42, { root: [0, .03, -.14], hips: [-5, -24, 0], chest: [-14, -38, 6], mast: [-13, 0, -9], aR: [.58, .72, -.38], fR: [.12, .90, -.42], hR: [.16, .40, -.90], kL: [.06, .10, .26], kR: [.09, 0, -.14] }, 's'],
          [.54, { root: [0, -.17, .30], hips: [10, 14, 0], chest: [20, 32, -7], eyes: [-6, 0, 0], mast: [17, 0, 6], aR: [.14, -.12, .98], fR: [-.26, -.34, .90], hR: [-.52, -.46, .72], aL: [.80, -.50, -.32], fL: [.50, -.60, .30], kL: [.07, 0, .54], kR: [.09, 0, -.24] }, 'i'],
          [.70, { root: [-.02, -.17, .30], hips: [9, 22, 0], chest: [22, 44, -8], mast: [11, 0, 12], aR: [-.24, -.42, .87], fR: [-.72, -.46, .50], hR: [-.86, -.42, .28], kL: [.07, 0, .54], kR: [.09, 0, -.24] }, 'o'],
          [1.02, { root: [0, -.06, .06], hips: [2, 4, 0], chest: [2, 6, 0], mast: [-5, 0, -4], aR: [.36, -.84, .30], fR: [.04, .10, .99], hR: [-.10, .80, .58], aL: [.44, -.86, .10], fL: [-.30, -.40, .86], kL: [.05, .05, .14], kR: [.07, 0, -.08] }, 'o']], { home: 1.08, live: [['aR', [0, .015, 0], 10, .55, .8]] }),
        // he leans back until the pole points behind him; and then he bows to you, and twelve feet of ash come over his head
        fell: deed(2.05, [[.76, 'whoosh'], [.90, 'hit']], [
          [.32, { root: [0, .01, -.16], hips: [-9, 0, 0], spine: [-5, 0, 0], chest: [-15, 0, 0], eyes: [-6, 0, 0], mast: [-26, 0, 0], aR: [.80, -.44, -.40], fR: [.40, .10, .91], hR: [.24, .60, .76], aL: [.84, -.36, -.40], fL: [.60, -.50, .40], hL: [.6, -.3, .7], kL: [.08, 0, .20], kR: [.10, 0, -.16] }, 'o'],
          [.74, { root: [0, .02, -.24], hips: [-13, 0, 0], spine: [-7, 0, 0], chest: [-21, 0, 0], eyes: [-10, 0, 0], mast: [-34, 0, 0], kL: [.08, .12, .30], kR: [.10, 0, -.20] }, 's'],
          [.90, { root: [0, -.32, .34], hips: [36, 0, 0], spine: [20, 0, 0], chest: [36, 0, 0], eyes: [-26, 0, 0], mast: [51, 0, 0], aR: [.90, -.10, -.42], fR: [.70, -.10, -.70], hR: [.74, .10, -.66], aL: [.88, -.24, -.40], fL: [.70, -.60, -.10], kL: [.12, 0, .62], kR: [.12, 0, -.32] }, 'i'],
          [1.00, { root: [0, -.29, .32], hips: [33, 0, 0], chest: [33, 0, 0], mast: [45, 0, 2], kL: [.12, 0, .62], kR: [.12, 0, -.32] }, 'o'], [1.14, { root: [0, -.33, .34], hips: [36, 0, 0], chest: [37, 0, 0], mast: [50, 0, 0], kL: [.12, 0, .62], kR: [.12, 0, -.32] }, 'i'],
          [1.62, { root: [0, -.08, .06], hips: [4, 0, 0], spine: [2, 0, 0], chest: [8, 0, 0], eyes: [6, 0, 0], mast: [-13, 0, 4], aR: [.40, -.86, .10], fR: [.10, -.10, .98], hR: [.06, .90, .42], aL: [.50, -.84, .0], fL: [-.20, -.60, .77], kL: [.07, .03, .16], kR: [.08, 0, -.10] }, 'o']], { home: 1.72 }),
        // the colours are dipped for a king and for the dead. He salutes with the fist, goes down behind them, and holds: as long as they stand in the ground nobody goes back a step
        plant: deed(6.0, [[.92, 'whoosh'], [1.06, 'cast']], [
          [.34, { root: [0, .03, -.08], hips: [-5, 0, 0], chest: [-15, 0, 0], eyes: [-12, 0, 0], mast: [-10, 0, 0], aR: [.30, -.93, -.20], fR: [.06, .10, .99], hR: [.02, .99, .10], aL: [.62, -.40, .66], fL: [-.80, .24, .55], hL: [-.90, .1, .4], kL: [.02, 0, 0], kR: [.02, 0, 0] }, 'o'],
          [.80, { root: [0, .04, -.14], hips: [-9, 0, 0], spine: [-4, 0, 0], chest: [-20, 0, 0], eyes: [-14, 0, 0], mast: [-24, 0, 0], aL: [.70, .36, .60], fL: [-.10, .98, .10], hL: [-.1, .98, .1], kL: [.04, .06, .12], kR: [.04, 0, -.06] }, 's'],
          [1.06, { root: [0, -.34, .32], hips: [35, 0, 0], spine: [20, 0, 0], chest: [35, 0, 0], eyes: [-14, 0, 0], mast: [51, 0, 0], aR: [.92, -.12, -.36], fR: [.64, -.20, -.74], hR: [.70, .04, -.71], aL: [.10, -.50, .86], fL: [-.55, -.12, .83], hL: [-.3, -.6, .74], kL: [.13, 0, .60], kR: [.13, 0, -.36] }, 'i'],
          [1.24, { root: [0, -.38, .30], hips: [37, 0, 0], spine: [20, 0, 0], chest: [33, 0, 0], eyes: [-10, 0, 6], mast: [53, 0, 0], aL: [.10, -.52, .85], fL: [-.55, -.14, .82], hL: [-.3, -.6, .74], kL: [.13, 0, .60], kR: [.13, 0, -.36] }, 'o'],
          [5.10, { root: [0, -.40, .30], hips: [38, 0, 0], spine: [20, 0, 0], chest: [34, 0, 0], eyes: [-4, 0, -6], mast: [50, 0, 0], aR: [.90, -.20, -.38], fR: [.66, -.26, -.70], hR: [.70, .0, -.71], aL: [.10, -.52, .85], fL: [-.55, -.14, .82], hL: [-.3, -.6, .74], kL: [.13, 0, .60], kR: [.13, 0, -.36] }, 'l'],
          [5.55, { root: [0, -.10, .06], hips: [4, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], eyes: [-4, 0, 0], mast: [-14, 0, 4], aR: [.40, -.86, .10], fR: [.10, -.10, .98], hR: [.06, .90, .42], aL: [.50, -.84, .0], fL: [-.20, -.60, .77], kL: [.07, .03, .16], kR: [.08, 0, -.10] }, 'o']], { home: 5.6, live: [['chest', [1.8, 0, .9], .9, 1.3, 5.1], ['head', [2, 5, 0], .5, 1.3, 5.1], ['fL', [0, .02, 0], 7, 1.2, 5.1]] }),
        // struck from behind he goes on to his own spear: the colours stand, and he hangs from them on his knees
        dieF: dead(2.4, [
          [.12, { root: [0, -.06, .16], hips: [10, 0, 0], chest: [4, 0, 0], neck: [-10, 0, 0], head: [-18, 0, 0], mast: [-20, 0, 0], aR: [.80, -.20, -.50], fR: [.50, .10, .20], aL: [.80, .10, -.40], fL: [.50, .70, .20], kL: [.06, .08, .30] }, 'o'],
          [.50, { root: [0, -.30, .40], hips: [34, 0, 0], spine: [16, 0, 0], chest: [30, 0, 0], neck: [0, 0, 0], head: [-10, 0, 0], mast: [56, 0, 0], aR: [.80, -.60, -.20], fR: [.60, -.70, -.40], hR: [.80, -.30, -.50], aL: [.60, -.60, .60], fL: [.20, -.40, .88], kL: [.10, 0, .62], kR: [.10, 0, -.24] }, 'i'],
          [.62, { root: [0, -.26, .38], hips: [31, 0, 0], chest: [27, 0, 0], head: [-16, 0, 6], mast: [51, 0, 3], kL: [.10, 0, .62], kR: [.10, 0, -.24] }, 'o'],
          [1.04, { root: [0, -.66, .30], hips: [24, 0, 2], spine: [16, 0, 0], chest: [30, 0, 0], neck: [14, 0, 0], head: [16, 0, 8], mast: [62, 0, 0], aR: [.62, -.78, .0], fR: [.60, -.60, -.50], hR: [.86, -.12, -.50], aL: [.24, -.96, .12], fL: [.06, -.98, .18], hL: [0, -.9, .4], kL: [.06, .02, -.10], kR: [.08, .02, -.40] }, 'i'],
          [1.20, { root: [0, -.62, .30], hips: [22, 0, 2], chest: [28, 0, 0], mast: [61, 0, 2], head: [10, 0, 10], kL: [.06, .02, -.20], kR: [.08, .02, -.42] }, 'o'],
          [1.44, { root: [0, -.68, .30], hips: [24, 0, 3], spine: [16, 0, 0], chest: [33, 0, 2], neck: [22, 0, 4], head: [30, 0, 14], mast: [63, 0, 0], aR: [.50, -.86, .0], fR: [.62, -.60, -.50], hR: [.86, -.12, -.50], aL: [.18, -.98, .06], fL: [.04, -.99, .10], hL: [0, -.96, .2], kL: [.06, .02, -.34], kR: [.08, .02, -.44] }, 'i'],
          [2.3, { root: [0, -.69, .30], hips: [24, 0, 3], spine: [16, 0, 0], chest: [35, 0, 3], neck: [26, 0, 5], head: [34, 0, 18], mast: [63, 0, 0], kL: [.06, .02, -.36], kR: [.08, .02, -.44] }, 'l']]),
        // struck in front he goes back, and there is the pole: its point goes in behind him, it takes his weight for a moment, and then it lets him down as far as it bends and no further. He sits against it
        dieB: dead(2.6, [
          [.12, { root: [0, -.02, -.16], hips: [-10, 0, 0], chest: [-14, 6, 0], neck: [8, 0, 0], head: [16, 0, 0], mast: [16, 0, 0], aR: [.80, .10, .50], fR: [.50, .70, .40], hR: [.40, .80, .30], aL: [.80, .20, .50], fL: [.40, .80, .40], kR: [.06, .06, -.24] }, 'o'],
          [.46, { root: [0, -.22, -.42], hips: [-26, 0, 0], spine: [-10, 0, 0], chest: [-20, 4, 0], neck: [-6, 0, 0], head: [-14, 0, 0], mast: [-58, 0, 0], aR: [.86, .36, .30], fR: [.60, .76, .10], hR: [.50, .80, -.10], aL: [.88, .30, .30], fL: [.50, .84, .10], kL: [.06, .10, .20], kR: [.10, 0, -.22] }, 'i'],
          [.60, { root: [0, -.26, -.40], hips: [-24, 0, 0], chest: [-17, 0, 0], mast: [-56, 0, 0], head: [-22, 0, 4], kL: [.06, .04, .26], kR: [.10, 0, -.20] }, 'o'],
          [.98, { root: [0, -1.00, -.42], hips: [-38, 0, 3], spine: [-8, 0, 0], chest: [-8, 0, 0], neck: [6, 0, 0], head: [10, 0, 0], mast: [-38, 0, 0], aR: [.86, -.40, .20], fR: [.80, -.50, .30], hR: [.80, -.20, .55], aL: [.88, -.40, .0], fL: [.70, -.66, .20], kL: [.16, .02, .66], kR: [.12, .02, .46] }, 'i'],
          [1.10, { root: [0, -.95, -.42], hips: [-36, 0, 3], chest: [-5, 0, 0], head: [22, 0, 0], mast: [-40, 0, 0], kL: [.16, .02, .66], kR: [.12, .02, .46] }, 'o'],
          [1.30, { root: [0, -1.02, -.42], hips: [-40, 0, 4], spine: [-8, 0, 0], chest: [-8, 0, 2], neck: [12, 0, 4], head: [20, 0, 10], mast: [-35, 0, 0], aR: [.74, -.62, .24], fR: [.80, -.50, .34], hR: [.86, -.10, .50], aL: [.72, -.68, .10], fL: [.70, -.66, .30], hL: [.7, -.4, .6], kL: [.18, .02, .68], kR: [.14, .02, .50] }, 'i'],
          [2.4, { root: [0, -1.03, -.42], hips: [-41, 0, 4], spine: [-8, 0, 0], chest: [-7, 0, 3], neck: [18, 0, 7], head: [28, 0, 16], mast: [-34, 0, 0], kL: [.18, .02, .68], kR: [.14, .02, .50] }, 'l']]),
      },
    },
    // he goes with his arms held off his sides and his feet apart, like somebody carrying eggs; whatever he carries is under the skin
    last_grenadier: {
      extra: [], round: .085, pose: shells,
      stance: { aR: [.62, -.76, .18], fR: [.12, -.70, .70], hR: [.0, -.70, .71], aL: [.62, -.76, .18], fL: [.12, -.70, .70], hL: [.0, -.70, .71] },
      hurts: ['light', { s: -1, k: 1.3, w: 1.3, a: { f: { arms: [.40, -.62, .67], fores: [-.86, -.06, .50] }, b: { arms: [.88, .10, .40], fores: [.50, .50, .70] }, l: { aL: [.40, -.60, .68], fL: [-.86, .0, .50], aR: [.90, .10, .20], fR: [.60, .50, .40] } } }], rise: ['heave', { s: 1, dur: 1.9 }],
      beat: [['root', [.035, 0, 0], 1, .02], ['hips', [0, 0, 6], 1], ['chest', [0, 0, -7], 1, .10], ['spine', [0, 5, 0], 1, .06], ['head', [0, 0, 5], 1, .20]], sway: [['chest', [2.6, 0, 1.2], .46], ['spine', [1.6, 0, 0], .46, .4], ['head', [2, 6, 3], .23]],
      clips: {
        // it has to be blown on before it is good for anything: one hand round it, and the cheeks
        match: deed(1.5, [[.34, 'whoosh'], [.86, 'cast']], [
          [.30, { root: [0, -.03, -.03], hips: [3, 0, 0], chest: [12, -8, 0], neck: [10, 0, 0], head: [10, -6, 0], aL: [.30, -.40, .86], fL: [-.62, .72, .30], hL: [-.60, .72, .30], aR: [.50, -.80, .30], fR: [-.20, -.30, .93] }, 'o'],
          [.80, { root: [0, -.05, -.05], hips: [4, 0, 0], chest: [17, -10, 0], neck: [12, 0, 0], head: [12, -8, 0], aL: [.28, -.36, .89], fL: [-.64, .72, .26], hL: [-.62, .72, .30] }, 's'],
          [.98, { root: [0, .02, .02], hips: [-4, 0, 0], chest: [-14, 4, 0], neck: [-10, 0, 0], head: [-14, 0, 0], aL: [.80, -.30, .52], fL: [.40, .60, .69], hL: [.4, .6, .7], aR: [.78, -.56, .10], fR: [.40, .10, .91] }, 'o']], { home: 1.12, live: [['chest', [2, 0, 1], 5, .34, .84]] }),
        // out with it: the hand goes in to the wrist, all of him pulls the other way, and it comes with a jerk; past the match; and over the top
        lob: deed(1.72, [[TEAR, 'whoosh'], [THROW, 'cast']], [
          [.24, { root: [0, -.07, -.02], hips: [6, 6, 0], chest: [20, 12, 0], neck: [10, 0, 0], head: [14, 0, 0], aR: [.44, -.74, .50], fR: [-.86, -.10, .50], hR: [-.90, -.02, .42], aL: [.40, -.80, .44], fL: [-.70, -.20, .68], hL: [-.8, -.1, .6], kL: [.08, 0, .10], kR: [.09, 0, -.10] }, 'o'],
          [.40, { root: [0, -.10, -.05], hips: [8, 10, 0], chest: [27, 18, 0], neck: [6, 0, 0], head: [2, 0, 6], aR: [.40, -.80, .44], fR: [-.90, -.16, .40], hR: [-.94, -.06, .34], kL: [.08, 0, .10], kR: [.09, 0, -.10] }, 's'],
          [.54, { root: [0, .01, .03], hips: [-7, -8, 0], chest: [-17, -22, 0], neck: [-10, 0, 0], head: [-22, 0, -6], aR: [.70, -.34, .62], fR: [.40, .30, .87], hR: [.30, .50, .81], aL: [.70, -.66, .20], fL: [.10, -.40, .91], kL: [.08, 0, .12], kR: [.09, 0, -.12] }, 'i'],
          [.78, { root: [0, 0, 0], hips: [0, 0, 0], chest: [4, 10, 0], neck: [2, 0, 0], head: [2, -22, 0], aR: [-.06, -.10, .99], fR: [-.66, .74, .12], hR: [-.60, .78, .20], aL: [.60, -.70, .38], fL: [-.10, -.10, .99], kL: [.08, 0, .16], kR: [.09, 0, -.12] }, 'o'],
          [.88, { root: [0, 0, 0], chest: [6, 12, 0], head: [0, -24, 0], aR: [-.06, -.08, .99], fR: [-.66, .75, .10], hR: [-.60, .78, .20], kL: [.08, 0, .16], kR: [.09, 0, -.12] }, 'l'],
          [1.05, { root: [0, .02, -.17], hips: [-8, -20, 0], chest: [-17, -32, 4], neck: [0, 0, 0], head: [0, 8, 0], aR: [.72, .44, -.54], fR: [.10, .84, -.53], hR: [.05, .7, -.7], aL: [.34, .24, .91], fL: [.10, .40, .91], hL: [.1, .4, .9], kL: [.07, .12, .34], kR: [.09, 0, -.16] }, 's'],
          [1.18, { root: [0, -.08, .24], hips: [8, 18, 0], chest: [22, 30, -4], neck: [-6, 0, 0], head: [-10, -10, 0], aR: [.24, .50, .83], fR: [-.10, .30, .95], hR: [-.1, -.1, .99], aL: [.74, -.60, -.30], fL: [.30, -.60, .40], kL: [.08, 0, .44], kR: [.09, 0, -.20] }, 'i'],
          [1.32, { root: [0, -.10, .24], hips: [8, 22, 0], chest: [26, 36, -4], head: [-14, -10, 0], aR: [-.24, -.46, .85], fR: [-.60, -.60, .53], hR: [-.6, -.7, .4], kL: [.08, 0, .44], kR: [.09, 0, -.20] }, 'o']], { home: 1.40 }),
        // too near for that. He knows what is in his belly, and so do you by now: he runs it into you
        atk: deed(1.12, [[.36, 'whoosh'], [.46, 'hit']], [
          [.20, { root: [0, -.07, -.16], hips: [8, 0, 0], spine: [8, 0, 0], chest: [16, 0, 0], neck: [-8, 0, 0], head: [-14, 0, 0], arms: [.74, -.56, -.38], fores: [.40, -.30, .87], kL: [.08, 0, -.02], kR: [.09, 0, -.16] }, 'o'],
          [.35, { root: [0, -.12, -.22], hips: [11, 0, 0], spine: [10, 0, 0], chest: [20, 0, 0], arms: [.78, -.40, -.48], fores: [.50, -.10, .86], kL: [.08, .08, .14], kR: [.09, 0, -.18] }, 's'],
          [.46, { root: [0, -.03, .42], hips: [-16, 0, 0], spine: [-12, 0, 0], chest: [-14, 0, 0], neck: [6, 0, 0], head: [10, 0, 0], arms: [.90, -.20, -.40], fores: [.70, .40, .10], kL: [.10, 0, .54], kR: [.10, 0, -.16] }, 'i'],
          [.58, { root: [0, -.05, .40], hips: [-13, 0, 0], spine: [-9, 0, 4], chest: [-8, 0, -4], head: [2, 0, 0], arms: [.86, -.46, -.20], fores: [.60, .10, .60], kL: [.10, 0, .54], kR: [.10, 0, -.16] }, 'o'],
          [.82, { root: [0, -.04, .10], hips: [3, 0, 0], chest: [6, 0, 3], head: [4, 0, 0], arms: [.66, -.72, .20], fores: [.20, -.50, .84], kL: [.08, .04, .18], kR: [.09, 0, -.08] }, 'o']], { home: .88 }),
        // or the back of a hand, without looking
        atk2: deed(1.0, [[.32, 'whoosh'], [.41, 'hit']], [
          [.18, { root: [0, -.03, -.08], hips: [2, -14, 0], chest: [6, -28, 0], head: [0, 16, 0], aL: [.10, -.10, .99], fL: [-.90, .30, .30], hL: [-.9, .3, .3], aR: [.80, -.50, -.30], fR: [.50, -.10, .60], kL: [.08, 0, .08], kR: [.09, 0, -.10] }, 'o'],
          [.31, { root: [0, -.04, -.12], hips: [2, -20, 0], chest: [8, -36, 0], aL: [-.10, .04, .99], fL: [-.96, .26, .10], hL: [-.96, .2, .1], kL: [.08, .06, .20], kR: [.09, 0, -.10] }, 's'],
          [.41, { root: [0, -.08, .20], hips: [4, 22, 0], chest: [8, 38, 0], head: [0, -20, 0], aL: [.76, .10, .64], fL: [.66, .20, .72], hL: [.8, .1, .6], aR: [.70, -.60, -.40], kL: [.10, 0, .40], kR: [.10, 0, -.16] }, 'i'],
          [.56, { root: [0, -.08, .18], hips: [4, 28, 0], chest: [6, 48, 0], aL: [.98, .0, .14], fL: [.94, .20, -.26], hL: [.9, .2, -.4], kL: [.10, 0, .40], kR: [.10, 0, -.16] }, 'o']], { home: .66 }),
      },
    },
  },
  deeds: ({ line, spot, dust, at, live }) => {
    const rime = (G, x, y, z, n, o = {}) => G.vfx.p.burst(x, y, z, { n, up: 1.4, v: [.6, 2.6], r: .25, s: [.03, .09], cs: RIME, life: [.5, 1.2], t: T.splinter, add: 0, lit: 1, d: 1.2, g: 7, land: 2, spin: 9, ...o });
    const gore = (G, x, y, z, n, s = 0, c = 0) => G.vfx.p.burst(x, y, z, { n, up: 1.2, v: [.8, 3.2], r: .10, s: [.05, .13], cs: [[.34, .02, .016], [.24, .014, .012], [.42, .04, .03]], life: [.4, .9], t: T.gob, add: 0, lit: 1, g: 10, land: 2, vx: s * 2, vz: c * 2 });
    const earth = (G, x, z, k = 1) => { dust(G, x, z, 12 * k, 1.3 * k); rime(G, x, .1, z, 10 * k, { up: 3, v: [1, 4] }); G.fx.m.add({ type: M.crack, x, z, r: 1.1 * k, c: [.10, .12, .16], life: 5, add: 0 }); };
    const spit = (G, x, y, z, n) => G.fx.p.burst(x, y, z, { n, up: .8, v: [.6, 2.6], s: [.022, .05], c: [7, 3.1, .7], life: [.15, .4], t: T.spark, g: 6, st: 1.2 });
    /** Cast iron, powder, and what it was wrapped in. */
    const blast = (G, x, z, r, k = 1) => { G.vfx.boom(x, z, r, 'fire', k, .4); G.vfx.p.burst(x, .3, z, { n: 14 * k, up: 1.6, v: [3, 9], s: [.04, .09], c: [.10, .10, .11], life: [.5, 1], t: T.splinter, add: 0, lit: 1, g: 13, land: 3, spin: 10 }); dust(G, x, z, 10, 1.5); };
    /** He is down, and for one breath nothing happens. Then it can be heard. The more he had left, the wider. */
    const undo = (u, n) => { const G = u.G, X = u.x, Z = u.z, r = (1.25 + n * .22) * Math.min(1.25, u.scale), FUSE = 1.15; let c = null; const where = () => { c ||= G.corpses.find((q) => q.u === u); return c ? c.body.at('chest', G.va) : { x: X, y: .2, z: Z }; };
      G.after(.42, () => { const p = where(), x = p.x, z = p.z; G.warn({ type: M.warn, x, z, r, c: TOLD, a: .9, life: FUSE, fout: .05 }); G.sound('fire_cast', x, z, .6, 1.8); G.during(FUSE, (dt, w) => { const q = where(), k = w / FUSE; if (Math.random() < dt * (24 + 70 * k)) spit(G, q.x + rnd(-.18, .18), Math.max(.12, q.y) + .06, q.z + rnd(-.18, .18), 1 + Math.round(k * 2)); if (Math.random() < dt * 12) G.vfx.p.burst(q.x, q.y + .1, q.z, { n: 1, up: 1, v: [.2, .6], s: [.10, .16], s1: .45, cs: SMOKE, a: [.3, .5], life: [.6, 1.1], t: [1, 2, 3], add: 0, lit: 1 }); },
        () => { if (c && G.corpses.includes(c)) G.burstCorpse(c); blast(G, x, z, r, 1.25); G.gibs.meat(x, .4, z, 5, 0, 0, 1.3); G.circle(u, x, z, r, (v) => G.hurt(v, { c: u, el: 'fire', d: [u.dmg * (1 + n * .12), u.dmg * (1.2 + n * .14)], crit: 0, m: {}, knock: 9 }, v.x - x, v.z - z)); for (const v of G.foes) if (!v.dead && !v.F.heavy && (v.x - x) ** 2 + (v.z - z) ** 2 < r * r) G.shove(v, v.x - x, v.z - z, 9); }); }); };
    return {
      /** Twelve feet of pole, from behind him over his own head. Where the point comes down the ground opens. */
      barrmast: { warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); line(f, S.l * f.scale, S.w, lead); f.G.sound('gate', f.x, f.z, .35, 1.5); }, go(f, S, H) {
        const G = f.G, s = Math.sin(f.yaw), c = Math.cos(f.yaw), l = S.l * f.scale, x = f.x + s * l * .88, z = f.z + c * l * .88, b = f.body.at('mast', G.va); gore(G, b.x, b.y, b.z, 9, -s, -c); G.sound('slam', x, z, .9, 1.1); G.sound('crate', x, z, .5, .8); G.stage.quake(.3, x, z); earth(G, x, z); for (let i = 1; i < 5; i++) dust(G, f.x + s * l * i * .18, f.z + c * l * i * .18, 3);
        G.line(f, f.x + s * .3, f.z + c * .3, f.x + s * l, f.z + c * l, S.w, (u) => { const n = Math.hypot(u.x - f.x, u.z - f.z) > l * .55; G.hurt(u, H(n ? 1.45 : 1.1, { knock: 6, m: { stun: n } }), s, c); }); } },
      /** The colours are planted. As long as they stand, and he with them, whoever is of the regiment and stands under them gives nothing: they take little more than half. He himself is not covered. It ends when he is moved, stunned or killed. */
      barrcolours: { warn(f, S, lead) {
        const G = f.G, r = S.r * f.scale, mates = G.foes.filter((u) => u !== f && !u.dead && !u.asleep && !u.F.boss && Math.hypot(u.x - f.x, u.z - f.z) < r + 2.5);
        if (!mates.length) { f.body.rig.stop(.12); f.act = null; f.aim = false; f.busy = .1; f.cds[f.F.do.findIndex((q) => q.strike?.[0] === 'barrcolours')] = 4; return; }          // nobody there to be held together: he does not bow to an empty yard
        f.aim = false; f.yaw = at(f, f.tgt || G.hero); const x = f.x + Math.sin(f.yaw) * S.out * f.scale, z = f.z + Math.cos(f.yaw) * S.out * f.scale; G.voice(f, 'roar'); G.fx.m.add({ type: M.ring, x, z, r: r * 1.5, grow: .66, c: [.45, .65, 1.3], a: .5, life: lead, fout: .1 }); }, go(f, S) {
        const G = f.G, r = S.r * f.scale, s = Math.sin(f.yaw), c = Math.cos(f.yaw), x = f.x + s * S.out * f.scale, z = f.z + c * S.out * f.scale, x0 = f.x, z0 = f.z, A = f.act, on = new Set(), b = f.body.at('mast', G.va); gore(G, b.x, b.y, b.z, 12, -s, -c); G.sound('slam', x, z, 1, .85); G.sound('bell', x, z, .35, .6); G.stage.quake(.28, x, z); earth(G, x, z, 1.4); let over = false, tick = 0;
        const marks = [G.fx.m.add({ type: M.circle, x, z, r, c: [.34, .52, 1.15], a: .85, life: S.sec + .1, fout: .4 }), G.fx.m.add({ type: M.frost, x, z, r: r * .92, c: [.30, .42, .75], a: .55, life: S.sec + .1, fout: .5 })]; G.fx.m.add({ type: M.ring, x, z, r: .8, grow: r / .8, c: [.7, .95, 1.7], a: .9, life: .45 });
        const free = (u) => { on.delete(u); if (u.amp === -S.less) u.amp = 0; if (u.coated === f) { u.coated = null; u.body.coat(null); } };
        const end = () => { if (over) return; over = true; for (const u of [...on]) free(u); for (const m of marks) m.life = Math.min(m.life, m.t + .4); if (f.dead || Math.hypot(f.x - x0, f.z - z0) > .7 || f.stun > 0) { G.sound('shatter', x, z, .7, .8); rime(G, x, .4, z, 22, { r: r * .5, v: [1, 4] }); } };
        G.during(S.sec, (dt) => { if (over) return; if (!live(f) || f.act !== A || Math.hypot(f.x - x0, f.z - z0) > .7) return end(); tick -= dt; const beat = tick <= 0; if (beat) tick = .5;
          for (const u of G.foes) { const is = u !== f && !u.dead && !u.F.boss && Math.hypot(u.x - x, u.z - z) < r + u.r * .5; if (!is) { if (on.has(u)) free(u); continue; } if (!on.has(u)) { on.add(u); G.fx.m.add({ type: M.ring, x: u.x, z: u.z, r: .8, c: [.6, .85, 1.6], a: .8, life: .5, follow: u }); if (!u.shell && !u.coated) { u.coated = f; u.body.coat({ c: [.36, .50, .78], c2: [.16, .24, .42], k: .38, k2: .6, metal: 0, rough: .5 }); } } if (!u.hexes.amp && !u.hexes.mark) u.amp = -S.less; if (beat) rime(G, u.x, 1.2 * u.scale, u.z, 1, { v: [.1, .6], up: .4 }); } }, end); } },
      /** As soon as he sees anybody he sees to the match; and from then on what is in him will go off when he falls. Whoever is quicker than that has a dead man and no more. */
      barrmatch: { warn(f, S, lead) { const G = f.G, r = f.body.rig; f.aim = true; f.iron = 5; r.gone = 0; G.after(lead * .4, () => live(f) && G.sound('fire_cast', f.x, f.z, .25, 2.2)); }, go(f) {
        const G = f.G, i = f.F.do.findIndex((q) => q.strike?.[0] === 'barrmatch'); if (i >= 0 && f.iron !== undefined && !f.lit) { f.F = { ...f.F, do: f.F.do.filter((_, n) => n !== i) }; f.cds.splice(i, 1); } if (f.lit) return; f.lit = true; f.cds = f.cds.map((q) => Math.min(q, .5));
        const h = f.body.at('head', G.va), s = Math.sin(f.yaw), c = Math.cos(f.yaw), x = h.x + s * .22, y = h.y + .02, z = h.z + c * .22; spit(G, x, y, z, 16); G.vfx.p.burst(x, y, z, { n: 4, up: 1, v: [.3, .9], r: .05, s: [.10, .18], s1: .5, cs: SMOKE, a: [.3, .5], life: [.8, 1.5], t: [1, 2, 3], add: 0, d: 2, vx: s, vz: c, lit: 1 }); G.sound('fire_cast', x, z, .5, 1.6);
        f.last = function () { Object.getPrototypeOf(this).last.call(this); const n = this.iron; if (n > 0) undo(this, n); }; } },
      /** One of the five. It is his, it hurts him, and he throws it high, and to where you are. */
      barrlob: { warn(f, S, lead) { const G = f.G, r = f.body.rig, k = lead / THROW; if (!(f.iron > 0)) { r.stop(.1); f.act = null; f.aim = false; f.busy = .1; const i = f.F.do.findIndex((q) => q.strike?.[0] === 'barrlob'); if (f.lit) { f.cds[i] = 900; f.F = { ...f.F, keeps: 0 }; } else { f.cds[i] = .3; f.cds[0] = 0; } return; }          // nothing left: from now on he comes himself. Or no fire yet: the match first
        f.aim = true; r.flown = false; G.after(TEAR * k, () => { if (!live(f) || f.act?.clip !== 'lob') return; const p = f.body.at('spine', G.va), s = Math.sin(f.yaw), c = Math.cos(f.yaw); gore(G, p.x + s * .24, p.y + .05, p.z + c * .24, 16, s, c); G.gibs.meat(p.x + s * .3, p.y, p.z + c * .3, 1, s, c); G.sound('squelch', f.x, f.z, .9, .9); G.stage.gore?.splat(f.x + s * .5, f.z + c * .5, .8, .8); }); G.after(.86 * k, () => { if (!live(f) || f.act?.clip !== 'lob') return; const p = f.body.at('handR', G.va); spit(G, p.x, p.y + .06, p.z, 9); G.sound('fire_cast', f.x, f.z, .4, 1.9); }); }, go(f, S, H) {
        const G = f.G, r = f.body.rig; if (!(f.iron > 0)) return; f.iron--; r.gone = 5 - f.iron; r.flown = true; f.aim = false; const t = f.tgt || G.hero, p = f.body.at('handR', G.va), x0 = p.x, y0 = p.y, z0 = p.z, d = Math.min(1, 10.5 / Math.max(.1, Math.hypot(t.x - x0, t.z - z0))), x = x0 + (t.x + (t.vx || 0) * .25 - x0) * d, z = z0 + (t.z + (t.vz || 0) * .25 - z0) * d, m = grenade(G, f.scale), sp = rnd(7, 11); spot(f, x, z, S.r, S.fly); G.sound('throw', x0, z0, .8, .9);
        G.during(S.fly, (dt, w) => { const k = Math.min(1, w / S.fly), b = k < .80 ? k / .80 : 1, u = (k - .80) / .20; m.position.set(x0 + (x - x0) * Math.min(1, k * 1.12), k < .80 ? y0 + (.10 - y0) * b * b + Math.sin(b * Math.PI) * 1.7 : .10 + Math.max(0, Math.sin(u * Math.PI)) * .16, z0 + (z - z0) * Math.min(1, k * 1.12)); m.rotation.set(w * sp, w * 3, w * 2); if (Math.random() < dt * 60) spit(G, m.position.x, m.position.y + .10, m.position.z, 1); if (Math.random() < dt * 34) G.vfx.p.burst(m.position.x, m.position.y, m.position.z, { n: 1, v: [0, .2], s: [.07, .11], s1: .24, cs: SMOKE, a: [.22, .4], life: [.4, .8], t: [1, 2, 3], add: 0, lit: 1 }); }, () => { m.removeFromParent(); blast(G, x, z, S.r); G.circle(f, x, z, S.r, (u) => G.hurt(u, H(1.35, { el: 'fire', knock: 7 }), u.x - x, u.z - z)); }); } },
    };
  },
  voices: ({ D, R }) => ({
    // it was a voice that could be heard across a parade ground: one long word, drawn out, and a short one like a door. What stands in his back creaks when he breathes for it
    barrcolour: (A, c, o, t, w, s) => { const d = D[w] || .4, long = w === 'attack' ? .30 : d * .72; A.throat(o, t, long, (w === 'die' ? 150 : 128) / s, (w === 'die' ? 52 : 154) / s, [[560, w === 'die' ? 380 : 640, 7], [1080, 980, 8], [2450, 2300, 9]], { v: .60, rough: .55, breath: .45, at: .03 }); if (w !== 'die') A.throat(o, t + long + .07, .16, 172 / s, 96 / s, [[720, 520, 7], [1250, 1050, 8], [2600, 2400, 9]], { v: .70, rough: .6, breath: .5, at: .008 }); for (let i = 0, n = w === 'die' ? 9 : 4; i < n; i++) A.tone(o, t + .06 + i * (w === 'die' ? .09 + i * .012 : .07), .07, (118 + i * 9) / s, (96 + i * 7) / s, 'sawtooth', .06, .015); A.hiss(o, t, .12, 1800, 700, 2, 'bandpass', .25, .01); },
    // his teeth are shut on the match, so all of it goes past them, wet, with a crackle in it; and the iron in him knocks when he moves
    barrfuse: (A, c, o, t, w, s) => { const d = D[w] || .4; A.hiss(o, t, d * .9, w === 'die' ? 5200 : 2600, w === 'die' ? 7400 : 4200, 3, 'bandpass', .5, .05); for (let i = 0, n = w === 'attack' ? 6 : 14; i < n; i++) A.hiss(o, t + R(0, d * .9), .008, R(3800, 6400), 3000, 9, 'bandpass', R(.5, 1), .001); A.throat(o, t + .04, d * .6, (w === 'attack' ? 134 : 108) / s, (w === 'die' ? 66 : 116) / s, [[300, 260, 8], [1500, 1650, 9], [2700, 2600, 9]], { v: .34, rough: .8, breath: 1.6, at: .04 }); for (let i = 0; i < 3; i++) A.tone(o, t + .10 + i * .13, .10, (410 - i * 36) / s, 330 / s, 'triangle', .14, .003); },
  }),
};
for (const D of [STAFF.own.colour_sergeant.clips]) D.dieS = askew(D.dieF, .2, 34, 9);          // struck from the side he goes down round the pole, not along it
