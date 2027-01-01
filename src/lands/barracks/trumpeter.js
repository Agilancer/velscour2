// The Last Trumpeter at Muster: the guardian of the Abandoned Barracks. Three calls: reveille, charge, retreat. In the words of data/vale.js and anim/own_foes.js.
import { T, M, B } from '../../render/fx.js';
import { clamp, sstep } from '../../core/math.js';
import { drill } from './lying.js';
import { aim, limb, off, ramp, clip } from '../../anim/ground.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), RIME = [[.62, .70, .80], [.78, .84, .92], [.46, .54, .64]], SNOW = [[.50, .56, .66], [.38, .43, .52], [.62, .68, .78]], COLD = [.62, .82, 1.25], TOLD = [2.6, .5, .14];
const deed = (dur, ev, keys, o = {}) => ({ dur, ev, keys, own: true, ...o }), O = [0, 0, 0];
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
/** The bell of the trumpet swells while there is breath in it, and stays torn open once he has sounded the retreat; the cape is gone from the charge on. r.call is set by the deeds (0 to 1). */
const horn = (r) => {
  const d = r.id, b = d.hngbell, c = d.hngcape1; if (b === undefined) return; const p = r.phase || 0, q = r.horn ||= { s: 1, t: 0 }; q.s += ((1 + (p > 1 ? .24 : 0) + (r.call || 0) * .20) - q.s) * .22; q.t += 1; r.sc[b] = q.s * (1 + (r.call > .3 ? .035 * Math.sin(q.t * 1.9) : .012 * Math.sin(q.t * .05))); if (c !== undefined) r.sc[c] = p > 0 ? .001 : 1;
};
/** Where the mace goes in the room: the great stroke comes down before him and not beside him, and when he lies it lies too. */
const WAYS = {
  atk: [[.38, 0, [-.60, 1.50, -.45], [-.62, .45, -.64]], [.50, 1, [-.62, 1.50, -.42], [-.62, .45, -.64]], [.60, 1, [-.80, 1.42, .0], [-.94, .28, -.18]], [.68, 1, [-.66, 1.32, .52], [-.86, .12, .50]], [.74, 1, [-.34, 1.28, .80], [-.12, .0, .99]], [.84, 1, [.04, 1.24, .78], [.80, -.04, .60]], [.96, 1, [.16, 1.16, .62], [.97, -.12, .10]], [1.22, 0, [-.34, 1.0, .60], [0, .80, .60]]],
  atk2: [[.84, 0, [-.34, 1.50, .50], [-.10, .80, .60]], [.93, 1, [-.34, 1.50, .50], [-.10, .80, .60]], [1.00, 1, [-.20, .60, .74], [.10, -.58, .81]], [1.05, 1, [-.20, .66, .74], [.10, -.50, .86]], [1.12, 1, [-.20, .59, .74], [.10, -.58, .81]], [1.28, 1, [-.20, .59, .74], [.10, -.58, .81]], [1.60, 0, [-.34, .86, .60], [0, .50, .86]]],
  die: [[2.70, 0, [-.80, .40, .90], [-.30, .10, .95]], [2.98, 1, [-.84, .10, 1.00], [-.24, .02, .97]], [4.0, 1, [-.84, .07, 1.00], [-.24, .02, .97]]],
};
/** Spent: the brass goes over on its side under him and no longer holds him up, and the left hand lies beside it. */
const spent = (r) => { const D = clip(r, /^die$/); if (!D) return; const w = ramp([[2.74, 0], [3.0, 1]], D[0]) * D[1], d = r.id, k = r.sz; if (!(w > .004)) return; aim(r, d.hngbell, [0, .30, 1], [.86, -.10, .50], w); limb(r, [d.armL, d.foreL, d.handL], [.74 * k, .06 * k, 1.16 * k], [.6, .5, -.4], w); aim(r, d.handL, off(r, d.handL), [.30, -.04, .95], w); };
export const TRUMPETER = {
  foes: {
    last_trumpeter: { name: 'The Last Trumpeter at Muster', hp: 6200, dmg: 28, r: 1.0, speed: 2.4, xp: 900, blood: 2, voice: 'barrhorn', title: 'He was never told', boss: 1, tall: 1.2, heavy: 9, glow: ['cold', .20], do: [
      strike('retreat', 0, 12, 13, 'barrretreat', { r: 6.0, pull: 3.4, wait: 1.25 }, { below: .33 }),
      strike('charge', 0, 14, 11, 'barrgallop', { n: 4, w: .95, gap: 2.7, l: 12, v: 15 }, { below: .66 }),
      strike('reveille', 0, 14, 17, 'barrreveille', { of: 'rank_and_file', n: 4, most: 9 }),
      strike('blare', 1.5, 9, 6.4, 'barrblare', { l: 8.6, arc: 58, n: 3 }),
      { clip: 'atk2', range: [0, 3.9], cd: 5.2, slam: { r: 2.4, ahead: 2.9, knock: 7 } }, blow('atk', 4.1, 180, 2.6, { knock: 5 })] },
  },
  who: { last_trumpeter: [{ walk: 1.2, runAt: 8, stride: 1.6, runStride: 2.6, armSwing: .2, lean: 2, runLean: 8, lift: .16, runLift: .28, weave: 0, bob: .9, sway: .6, twist: .5 }, { idle: 'plain/idle', walk: { f: 'great/walk' }, run: { f: 'great/run' }, over: { walk: 'plain/walking', w: .6 }, rest: .12, add: { spine: [-2, 0, 0], chest: [-4, 0, 0], neck: [-3, 0, 0], head: [-4, 0, 0] }, keep: { right: [.97, .97, .95], left: [.9, .75, .7] } }, {}, 1] },
  die: {},
  is: { last_trumpeter: { w: 2, feel: 'iron', steel: 1, hangs: [
    { bones: ['hngcape1', 'hngcape2', 'hngcape3'], wall: 'back', pad: .20, stiff: 11, grav: 15, drag: 4.4, tip: [0, -.60, -.06], wind: .5 },
    { bones: ['hngban1', 'hngban2'], stiff: 2.5, grav: 15, drag: 2.2, tip: [0, -.30, 0], wind: .7 },
    { bones: ['hngmane1', 'hngmane2'], stiff: 3, grav: 14, drag: 2.4, tip: [0, -.62, -.06], wind: .8 }] } },
  falls: { last_trumpeter: 'B B3,F3,S2' }, beasts: {}, aim: {},
  own: {
    // the mace stands upright beside him and is put down with every second step; the chin is up because it cannot come down
    last_trumpeter: {
      round: .10, pose: (r) => { horn(r); drill(r, WAYS, undefined, spent, { slow: .68 }); }, weapon: { R: [0, .04, .999] },
      stance: { kL: [-.05, 0, -.04], kR: [-.05, 0, .04], aR: [.40, -.88, .22], fR: [.08, -.02, .99], hR: [.06, .985, .12], aL: [.26, -.95, -.10], fL: [-.10, -.96, .20] },
      hurts: ['guard', { s: 1, k: 3.0, w: 2.6 }], beat: [['hR', [0, .10, .10], 1, 0], ['chest', [0, 5, 0], 1], ['root', [0, .012, 0], 2]], sway: [['chest', [2.2, 0, 0], .20], ['head', [1.5, 0, 0], .20, .4]],
      clips: {
        // he has been kneeling on the spot where they left him, doubled over the brass, one hand on the mace. The bell wakes first: it draws a breath, and what it has drawn pulls the rest of him up by the throat
        rise: deed(3.5, [[.05, 'burst'], [.62, 'quake'], [2.02, 'quake'], [2.34, 'roar']], [
          [0, { root: [.02, -.90, -.04], hips: [26, 0, 0], chest: [40, 0, 0], eyes: [34, 0, 0], aR: [.72, .20, .66], fR: [.30, .50, .81], hR: [.06, .99, .06], aL: [.40, -.66, .62], fL: [-.60, -.30, .74], hL: [-.4, -.2, .9], kL: [.10, 0, .28], kR: [.10, 0, -.42] }],
          [.62, { root: [.02, -.84, -.06], hips: [20, 0, 0], chest: [14, 0, 0], eyes: [6, 0, 0], aR: [.72, .16, .66], fR: [.30, .46, .83], hR: [.06, .99, .06] }, 'o'],
          [.95, { root: [.02, -.90, -.03], hips: [27, 0, 0], chest: [40, 0, 0], eyes: [30, 0, 0], aR: [.70, .22, .68], fR: [.28, .52, .80], hR: [.06, .99, .06] }, 's'],
          [1.50, { root: [.03, -.56, .06], hips: [16, -6, 0], chest: [4, -8, 0], eyes: [-16, 0, 0], aR: [.72, .04, .69], fR: [.28, .36, .89], hR: [.06, .99, .06], aL: [.70, -.62, .30], fL: [.30, -.60, .74], hL: [.1, -.5, .86], kL: [.11, 0, .32], kR: [.11, 0, -.36] }, 'o'],
          [1.72, { root: [.02, -.60, .06], hips: [20, -4, 0], chest: [16, -6, 0], eyes: [0, 0, 0], kR: [.10, .12, -.20] }, 's'],
          [2.04, { root: [0, -.16, .02], hips: [8, 0, 0], chest: [8, 0, 0], eyes: [-6, 0, 0], aR: [.72, -.40, .56], fR: [.26, .12, .96], hR: [.06, .99, .06], aL: [.50, -.84, .10], fL: [.10, -.90, .40], kL: [.05, 0, .10], kR: [.05, 0, .02] }, 'i'],
          [2.38, { root: [0, .05, -.08], hips: [-7, 0, 0], chest: [-26, 0, 0], eyes: [-24, 0, 0], aR: [.90, -.06, .42], fR: [.50, .14, .85], hR: [.06, .99, .04], aL: [.80, -.56, -.20], fL: [.50, -.60, .60], kL: [0, 0, 0], kR: [0, 0, 0] }, 'i'],
          [2.92, { root: [0, .05, -.09], hips: [-7, 0, 0], chest: [-28, 0, 0], eyes: [-26, 0, 0], aR: [.90, -.06, .42], fR: [.50, .14, .85], hR: [.06, .99, .04] }, 's'],
          [3.16, { root: [0, -.03, 0], hips: O, chest: [2, 0, 0], eyes: O, aR: [.44, -.84, .30], fR: [.10, .0, .99], hR: [.06, .985, .12], aL: [.28, -.95, -.04], fL: [-.06, -.96, .24] }, 'o']], { full: true, fade: .01, out: .3, home: 3.18, lag: .6, live: [['chest', [1.4, 0, 1], 19, 2.38, 2.95]] }),
        // with the whole length of it, from behind his own back; the globe drags him round after it, and he has to put a foot out
        atk: deed(1.72, [[.58, 'whoosh'], [.74, 'hit']], [
          [.26, { root: [.02, -.06, -.10], hips: [0, -34, -2], chest: [-4, -24, -3], eyes: [-4, 0, -4], aR: [.86, .08, -.42], fR: [.50, .34, -.78], hR: [.62, .50, -.60], aL: [.42, -.42, .80], fL: [-.40, .10, .90], kL: [.07, 0, .16], kR: [.08, 0, -.12] }, 'o'],
          [.56, { root: [.03, -.12, -.16], hips: [2, -50, -3], chest: [-6, -30, -4], eyes: [-4, 0, -8], aR: [.80, .14, -.56], fR: [.42, .22, -.88], hR: [.52, .26, -.81], kL: [.07, 0, .24], kR: [.09, 0, -.18] }, 's'],
          [.74, { root: [-.02, -.18, .30], hips: [8, 22, 3], chest: [10, 38, 5], eyes: [-6, 0, 4], aR: [.30, -.10, .95], fR: [-.10, .0, .99], hR: [-.24, .02, .97], aL: [.80, -.40, -.40], fL: [.50, -.30, -.60], kL: [.08, 0, .52], kR: [.08, 0, -.26] }, 'i'],
          [.92, { root: [-.05, -.17, .30], hips: [6, 40, 4], chest: [10, 64, 6], eyes: [-4, 0, 8], aR: [-.24, -.02, .96], fR: [-.86, .06, .48], hR: [-.95, .10, .28], kL: [.08, 0, .52], kR: [.10, 0, -.26] }, 'o'],
          [1.26, { root: [-.01, -.07, .08], hips: [0, 12, 1], chest: [0, 18, 2], eyes: O, aR: [.30, -.62, .72], fR: [-.10, .30, .95], hR: [-.10, .92, .36], aL: [.36, -.88, .10], fL: [-.05, -.80, .50], kL: [.06, .05, .16], kR: [.07, 0, -.08] }, 'o']], { home: 1.36, live: [['aR', [0, .015, 0], 9, .76, 1.05]] }),
        // straight up, as at a parade, and it is held there for as long as a parade would hold it; and down
        atk2: deed(2.10, [[.84, 'whoosh'], [1.00, 'slam']], [
          [.30, { root: [0, .0, -.05], hips: [-4, 0, 0], chest: [-10, -6, 0], eyes: [-8, 0, 0], aR: [.46, .56, .68], fR: [.04, .98, .16], hR: [.02, .99, .08], aL: [.34, -.60, .70], fL: [-.30, .30, .90], kL: [.07, 0, .10], kR: [.07, 0, -.08] }, 'o'],
          [.84, { root: [0, .03, -.14], hips: [-9, -2, 0], chest: [-20, -10, 0], eyes: [-12, 0, 0], aR: [.36, .90, .20], fR: [.06, .90, -.42], hR: [.04, .72, -.69], aL: [.30, .10, .94], fL: [-.40, .40, .82], kL: [.07, .16, .26], kR: [.08, 0, -.16] }, 's'],
          [1.00, { root: [0, -.30, .26], hips: [16, 4, 0], chest: [28, 6, 0], eyes: [-10, 0, 0], aR: [.20, -.24, .95], fR: [.02, -.30, .95], hR: [.0, -.42, .91], aL: [.66, -.60, -.40], fL: [.30, -.80, -.30], kL: [.09, 0, .52], kR: [.08, 0, -.30] }, 'i'],
          [1.24, { root: [0, -.33, .26], hips: [17, 4, 0], chest: [31, 6, 0], eyes: [-8, 0, 0], aR: [.20, -.28, .94], fR: [.02, -.33, .94], hR: [.0, -.44, .90], kL: [.09, 0, .52], kR: [.08, 0, -.30] }, 'o'],
          [1.62, { root: [0, -.10, .02], hips: [2, 0, 0], chest: [2, 0, 0], eyes: O, aR: [.40, -.60, .56], fR: [.06, .40, .91], hR: [.04, .90, .42], aL: [.26, -.90, .10], fL: [-.10, -.80, .50], kL: [.06, .04, .14], kR: [.07, 0, -.06] }, 'o']], { home: 1.72, live: [['chest', [1.4, 0, 1.2], 11, 1.0, 1.2]] }),
        // a short breath, and out with it: the bell goes from one side to the other, three times, and the whole of him is thrown back by each
        blare: deed(2.05, [[.62, 'cast']], [
          [.22, { root: [0, .01, -.08], hips: [-4, -8, 0], chest: [-14, -14, 0], eyes: [-6, 0, 0], aL: [.44, -.20, .86], fL: [-.46, .70, .54], hL: [-.60, .70, .20], aR: [.60, -.76, .20], fR: [.16, .10, .98], hR: [.12, .98, .14], kL: [.07, 0, .12], kR: [.07, 0, -.10] }, 'o'],
          [.58, { root: [0, .02, -.14], hips: [-7, -14, 0], chest: [-24, -24, 0], eyes: [-10, 0, 0], aR: [.90, -.40, -.16], fR: [.66, .10, .74], hR: [.26, .96, -.06], aL: [.42, -.10, .90], fL: [-.50, .74, .44], kL: [.07, .04, .20], kR: [.08, 0, -.14] }, 's'],
          [.68, { root: [0, -.12, .18], hips: [8, -14, 0], chest: [20, -20, 0], eyes: [4, 0, 0], aR: [.86, -.40, -.34], fR: [.84, .10, .52], hR: [.44, .84, -.32], aL: [.40, -.30, .86], fL: [-.52, .56, .64], kL: [.08, 0, .40], kR: [.08, 0, -.22] }, 'i'],
          [.92, { root: [0, -.10, .10], chest: [13, -6, 0], hips: [4, -4, 0] }, 'o'], [1.00, { root: [0, -.13, .19], chest: [21, 0, 0], hips: [8, 0, 0] }, 'i'],
          [1.22, { root: [0, -.10, .10], chest: [13, 12, 0], hips: [4, 6, 0] }, 'o'], [1.30, { root: [0, -.14, .20], chest: [22, 20, 0], hips: [8, 12, 0], eyes: [6, 0, 0], aR: [.80, -.40, -.46], fR: [.88, .10, .40], hR: [.46, .82, -.34] }, 'i'],
          [1.62, { root: [0, -.08, .04], hips: [2, 4, 0], chest: [14, 6, 0], eyes: [8, 0, 4], aL: [.34, -.80, .40], fL: [-.20, -.30, .90], kL: [.06, .03, .12], kR: [.07, 0, -.08] }, 'o']], { home: 1.72, live: [['chest', [1.2, 0, .8], 17, .70, 1.5]] }),
        // reveille: heels together, the mace out at arm's length, and the head goes back until the bell looks at the moon
        reveille: deed(2.75, [[.80, 'cast'], [1.95, 'slam']], [
          [.34, { root: [0, -.02, -.02], hips: [0, 0, 0], chest: [8, 0, 0], eyes: [10, 0, 0], arms: [.40, -.90, .10], fores: [.05, -.70, .70], hR: [.06, .99, .10], kL: [.03, 0, 0], kR: [.03, 0, 0] }, 'o'],
          [.78, { root: [0, .03, -.08], hips: [-6, 0, 0], chest: [-26, 0, 0], eyes: [-24, 0, 0], aR: [.93, .06, .36], fR: [.60, .10, .79], hR: [.06, .99, .06], aL: [.46, -.12, .88], fL: [-.52, .74, .42], hL: [-.6, .7, .2], kL: [.03, 0, .02], kR: [.03, 0, -.02] }, 's'],
          [1.10, { root: [0, .04, -.10], hips: [-7, 0, 0], chest: [-30, -10, 0], eyes: [-28, 0, 0] }], [1.60, { root: [0, .05, -.11], hips: [-7, 0, 0], chest: [-31, 12, 0], eyes: [-30, 0, 0], aR: [.90, .22, .36], fR: [.50, .30, .80], hR: [.06, .99, .06] }, 's'],
          [1.95, { root: [0, -.10, .02], hips: [3, 0, 0], chest: [10, 0, 0], eyes: [6, 0, 0], aR: [.66, -.60, .44], fR: [.20, -.24, .95], hR: [.02, .99, .08], aL: [.24, -.94, .20], fL: [-.10, -.90, .40], kL: [.05, 0, .04], kR: [.05, 0, 0] }, 'i'],
          [2.28, { root: [0, -.04, 0], chest: [-4, 0, 0], eyes: [-4, 0, 0] }, 'o']], { home: 2.38, live: [['chest', [.9, 0, .6], 21, .85, 1.7]] }),
        // the charge: he turns the mace over like a sword and shows them where; five short notes, and with the last he steps out himself
        charge: deed(2.30, [[.46, 'whoosh'], [1.05, 'cast']], [
          [.26, { root: [0, -.02, -.06], hips: [-2, -14, 0], chest: [-8, -22, 0], eyes: [-6, 0, 0], aR: [.70, .56, .10], fR: [.20, .96, .10], hR: [.06, .94, -.32], aL: [.40, -.50, .76], fL: [-.40, .40, .82], kL: [.06, 0, .10], kR: [.07, 0, -.08] }, 'o'],
          [.46, { root: [0, -.04, -.10], hips: [-3, -20, 0], chest: [-12, -30, 0], eyes: [-8, 0, 0], aR: [.74, .62, .06], fR: [.26, .95, -.12], hR: [.08, .78, -.60] }, 's'],
          [.67, { root: [0, -.12, .18], hips: [6, 14, 0], chest: [6, 24, 0], eyes: [-10, 0, 0], aR: [.26, .12, .95], fR: [.04, .10, .99], hR: [.02, .10, .99], aL: [.44, -.10, .90], fL: [-.54, .72, .42], kL: [.07, 0, .38], kR: [.08, 0, -.20] }, 'i'],
          ...[.76, .86, .95, 1.04].flatMap((t, i) => [[t - .05, { root: [0, -.10, .14], chest: [0, 24, 0], eyes: [-12, 0, 0] }, 'o'], [t, { root: [0, -.13, .19 + i * .01], chest: [8 + i * 1.5, 25, 0], eyes: [-8, 0, 0] }, 'i']]),
          [1.50, { root: [0, -.14, .22], hips: [7, 15, 0], chest: [10, 27, 0], eyes: [-8, 0, 0], aR: [.24, .08, .96], fR: [.04, .06, .99], hR: [.0, .06, .99] }, 's'],
          [1.86, { root: [0, -.07, .04], hips: [0, 4, 0], chest: [-2, 6, 0], eyes: [-4, 0, 0], aR: [.44, -.50, .66], fR: [.06, .30, .95], hR: [.04, .90, .42], aL: [.26, -.92, .10], fL: [-.10, -.80, .50], kL: [.05, .04, .12], kR: [.06, 0, -.06] }, 'o']], { home: 1.96 }),
        // the retreat: he draws in what he has blown out for thirty years, all of it, doubled over it, both arms round the brass; and lets it go upwards, off his feet
        retreat: deed(3.30, [[.50, 'cast'], [1.80, 'boom']], [
          [.40, { root: [0, -.12, -.04], hips: [8, 0, 0], chest: [24, 0, 0], eyes: [16, 0, 0], aR: [.72, -.50, .40], fR: [.10, .10, .99], hR: [.10, .97, .20], aL: [.40, -.44, .80], fL: [-.60, .30, .74], kL: [.10, 0, .14], kR: [.10, 0, -.12] }, 'o'],
          [1.10, { root: [0, -.24, -.10], hips: [14, 0, 0], chest: [38, 0, 0], eyes: [22, 0, 0], aR: [.66, -.40, .60], fR: [.0, .24, .97], hR: [.10, .96, .24], aL: [.36, -.36, .86], fL: [-.66, .30, .68], kL: [.13, 0, .18], kR: [.13, 0, -.18] }, 's'],
          [1.68, { root: [0, -.32, -.12], hips: [17, 0, 0], chest: [44, 0, 0], eyes: [26, 0, 0], kL: [.14, 0, .20], kR: [.14, 0, -.20] }, 's'],
          [1.82, { root: [0, .06, .02], hips: [-12, 0, 0], chest: [-34, 0, 0], eyes: [-30, 0, 0], arms: [.90, .20, -.30], fores: [.72, .40, .50], hR: [.60, .76, .20], hL: [.6, .5, .5], kL: [.14, .02, .20], kR: [.14, .02, -.18] }, 'i'],
          [2.20, { root: [0, .04, -.04], hips: [-13, 0, 0], chest: [-37, 4, 0], eyes: [-34, 0, 0], arms: [.92, .10, -.34], fores: [.76, .30, .50], kL: [.14, 0, .20], kR: [.14, 0, -.18] }, 'l'],
          [2.66, { root: [0, -.18, .06], hips: [6, 0, 0], chest: [22, 0, 0], eyes: [18, 0, 5], aR: [.50, -.70, .50], fR: [.10, .20, .97], hR: [.06, .95, .30], aL: [.44, -.86, .20], fL: [.0, -.90, .40], kL: [.10, 0, .10], kR: [.10, 0, -.10] }, 'o']], { home: 2.86, live: [['chest', [1.8, 1.2, 1.6], 15, 1.84, 2.5], ['head', [0, 3, 3], 13, 1.84, 2.4]] }),
        // between two calls: he folds up round the brass, and then it straightens him, whether he wants it or not (only.js: what comes off him then)
        call: deed(1.55, [[.52, 'whoosh']], [
          [.30, { root: [0, -.20, -.04], hips: [10, 0, 0], chest: [32, 0, 0], eyes: [24, 0, 0], aR: [.50, -.60, .62], fR: [-.20, .30, .93], hR: [.10, .94, .30], aL: [.30, -.40, .86], fL: [-.76, .30, .56], kL: [.10, 0, .12], kR: [.10, 0, -.10] }, 'o'],
          [.54, { root: [0, .05, -.06], hips: [-10, 0, 0], chest: [-32, 0, 0], eyes: [-26, 0, 0], arms: [.93, .10, -.20], fores: [.80, .40, .30], hR: [.40, .90, .10], hL: [.6, .6, .3], kL: [.12, 0, .16], kR: [.12, 0, -.14] }, 'i'],
          [1.02, { root: [0, .04, -.08], hips: [-11, 0, 0], chest: [-35, 0, 0], eyes: [-28, 0, 0], arms: [.94, .02, -.24], fores: [.84, .30, .30] }, 'l'],
          [1.28, { root: [0, -.06, 0], hips: [2, 0, 0], chest: [4, 0, 0], eyes: [2, 0, 0], aR: [.46, -.80, .30], fR: [.08, .10, .98], hR: [.06, .98, .14], aL: [.34, -.92, .0], fL: [-.06, -.90, .30], kL: [.06, 0, .06], kR: [.06, 0, -.06] }, 'o']], { home: 1.36, live: [['chest', [1.6, 1, 1.4], 19, .56, 1.0]] }),
        // nobody has the breath for this: he falls in, as he was taught; the arm goes up to the helmet; and the note goes on after he has gone down under it
        die: deed(4.0, [[.10, 'roar'], [1.30, 'quake'], [2.90, 'boom'], [3.10, 'quake'], [60, 'fall']], [
          [.24, { root: [0, .02, -.10], hips: [-8, 0, 0], chest: [-28, 8, 0], neck: [-6, 0, 0], head: [-14, 0, 6], aR: [.86, .10, .30], fR: [.40, .60, .60], hR: [.20, .95, .10], aL: [.86, -.10, .30], fL: [.40, .50, .70], kL: [.10, 0, .12], kR: [.10, 0, -.16] }, 'o'],
          [.80, { root: [-.02, -.14, -.02], hips: [6, 0, -3], chest: [20, 0, -5], neck: [6, 0, 0], head: [10, 0, -6], aR: [.50, -.40, .76], fR: [.0, .10, .99], hR: [.05, .97, .20], aL: [.30, -.50, .80], fL: [-.60, .20, .76], kL: [.10, 0, .10], kR: [.10, 0, -.16] }],
          [1.28, { root: [-.02, -.52, .02], hips: [4, 0, -2], chest: [14, 0, -4], neck: [4, 0, 0], head: [12, 0, -4], aR: [.46, .06, .88], fR: [-.06, .40, .91], hR: [.06, .97, .20], kL: [.12, 0, .30], kR: [.12, 0, -.44] }, 'i'],
          [1.44, { root: [-.02, -.50, .02], chest: [18, 0, -5], head: [16, 0, -5] }, 'o'],
          [2.00, { root: [0, -.48, 0], hips: [-2, 0, 0], chest: [-8, 0, 0], neck: [-6, 0, 0], head: [-6, 0, 0], aL: [.84, .16, .40], fL: [-.72, .60, .20], hL: [-.80, .50, .10] }, 'o'],
          [2.56, { root: [0, -.48, -.02], hips: [-4, 0, 0], chest: [-12, 0, 0], neck: [-8, 0, 0], head: [-10, 0, 0], aL: [.84, .18, .38], fL: [-.74, .60, .16] }, 's'],
          [2.90, { root: [.10, -.86, .40], hips: [68, 0, 6], chest: [14, 0, 4], neck: [-10, 0, 0], head: [-14, 10, 0], aR: [.90, -.10, .40], fR: [.90, -.10, .40], hR: [.30, .10, .94], aL: [.80, .50, .20], fL: [-.20, .70, .60], kL: [.12, 0, -.30], kR: [.12, 0, -.60] }, 'i'],
          [3.04, { root: [.10, -1.02, .44], hips: [82, 0, 6], chest: [6, 0, 3], neck: [-8, 14, 0], head: [-8, 26, 0], aR: [.84, .10, .52], fR: [.84, .10, .52], hR: [.20, -.02, .98], aL: [.46, .20, .86], fL: [.50, .46, .73], kL: [.13, 0, -.64], kR: [.13, 0, -.62] }, 'o'],
          [3.30, { root: [.10, -1.05, .44], hips: [84, 0, 6], chest: [4, 0, 3], neck: [-6, 20, 0], head: [-6, 38, 0] }], [4.0, { root: [.10, -1.05, .44], hips: [84, 0, 6], chest: [4, 0, 3], neck: [-6, 20, 0], head: [-6, 40, 0] }]], { full: true, hold: true, home: 99, fade: .08 }),
      },
    },
  },
  deeds: ({ line, spot, dust, at, live }) => {
    // brass that has been outside for a hundred winters: the note, the fifth over it that breaks, and the air that goes past it
    const note = (G, x, z, v = 1, f = 98, sec = .55, up = 1) => G.phrase([['~tone', .42 * v, f, f * up, sec, 'sawtooth'], ['~tone', .26 * v, f * 1.503, f * 1.49 * up, sec * .8, 'square', .03], ['~tone', .15 * v, f * 3.02, f * 2.9 * up, sec * .5, 'sawtooth', .02], ['~hiss', .30 * v, 2100, 900, sec, 1.4], ['~tone', .5 * v, 62, 40, .3, 'sine']], x, z);
    const call = (G, x, z, L, v = 1) => { let t = 0; const P = []; for (const [k, d] of L) { P.push(['~tone', .34 * v, 196 * k, 196 * k * .995, d, 'sawtooth', t], ['~tone', .16 * v, 196 * k * 2.01, 196 * k * 1.98, d * .7, 'square', t + .01], ['~hiss', .14 * v, 3000, 1500, d, 1.6, t]); t += d * .92; } G.phrase(P, x, z); };
    const hooves = (G, x, z, sec) => { const P = []; for (let i = 0; i < sec / .085; i++) P.push(['~tone', .30 + .2 * Math.random(), i % 3 ? 96 : 74, 42, .07, 'sine', i * .085 + rnd(0, .02)], ['~hiss', .20, i % 3 ? 900 : 620, 300, .05, 1.6, i * .085]); G.phrase(P, x, z); };
    const rime = (G, x, y, z, n, o = {}) => G.vfx.p.burst(x, y, z, { n, up: 1.6, v: [.8, 3.2], r: .3, s: [.04, .11], cs: RIME, life: [.5, 1.2], t: T.splinter, add: 0, lit: 1, d: 1.2, g: 8, land: 2, spin: 9, ...o });
    const breath = (G, x, y, z, vx, vz, s = .5) => G.fx.p.one({ x, y, z, vx: vx * rnd(.7, 1.2), vz: vz * rnd(.7, 1.2), vy: rnd(-.2, .5), s: s * rnd(.7, 1.2), s1: s * 2.4, c: [.30, .35, .44], a: .34, life: rnd(.4, .8), t: T.smoke, add: 0, lit: 1, d: 2, spin: rnd(-1, 1) });
    const bell = (f) => { const h = f.body.at('hngbell', f.G.va), s = Math.sin(f.yaw), c = Math.cos(f.yaw); return [h.x + s * .7 * f.scale, h.y + .2, h.z + c * .7 * f.scale]; };
    /** While he blows: the bell swells, and what comes out of it can be seen. */
    const blow_ = (f, sec, k = 1) => { const R = f.body.rig; f.G.during(sec, (dt, w) => { R.phase = f.phase || 0; R.call = f.dead ? 0 : k * Math.min(1, w * 8) * Math.min(1, (sec - w) * 6); }, () => { R.call = 0; }); };
    return {
      /** Three waves of one note, each a little further round than the one before: walk against the turn of it, or behind him. */
      barrblare: { warn(f, S, lead, t) { const G = f.G; f.aim = false; f.yaw = at(f, t); f.way = Math.random() < .5 ? 1 : -1; blow_(f, lead + .9); for (let i = 0; i < S.n; i++) { const y = f.yaw + f.way * (i - 1) * .42; f.G.warn({ type: M.cone, x: f.x, z: f.z, yaw: y, r: S.l, c: TOLD, a: .55 - i * .10, life: lead + i * .31, fout: .05 }); } }, go(f, S, H) {
        const G = f.G; for (let i = 0; i < S.n; i++) G.after(i * .31, () => { if (!live(f)) return; const yaw = f.yaw + f.way * (i - 1) * .42, s = Math.sin(yaw), c = Math.cos(yaw), [bx, by, bz] = bell(f), hit = new Set(), D = .30; let was = 0; note(G, f.x, f.z, 1, 98 * [1, 1.26, 1.5][i], .42); G.stage.quake(.22, f.x, f.z); G.stage.post.wave(bx, by, bz, .25, .4, .5);
          G.during(D, (dt, w) => { const q = Math.min(1, w / D), l = S.l * q; for (let k = 0; k < 5; k++) { const a = yaw + rnd(-.5, .5) * S.arc / 57; breath(G, f.x + Math.sin(a) * l, rnd(.3, 1.9), f.z + Math.cos(a) * l, Math.sin(a) * 9, Math.cos(a) * 9, .42); } for (let k = -2; k <= 2; k++) { const a = yaw + k * S.arc / 57 / 4.6, b = a + S.arc / 57 / 4.6; if (k < 2) G.fx.b.add({ type: B.thread, a: [f.x + Math.sin(a) * l, .9, f.z + Math.cos(a) * l], b: [f.x + Math.sin(b) * l, .9, f.z + Math.cos(b) * l], w: .20, c: COLD, add: .6, life: .05 }); }
            if (Math.random() < .6) rime(G, f.x + s * l, .12, f.z + c * l, 2); G.circle(f, f.x, f.z, l, (u) => { if (hit.has(u)) return; const d = Math.hypot(u.x - f.x, u.z - f.z), o = Math.atan2(u.x - f.x, u.z - f.z) - yaw; if (d < was - .8 || Math.abs(Math.atan2(Math.sin(o), Math.cos(o))) > S.arc / 57 / 2 + .06) return; hit.add(u); G.hurt(u, H(.62, { el: 'cold', knock: 4 }), u.x - f.x, u.z - f.z); G.afflict(u, 'slow', 35, 1.2); }); was = l; }); }); } },
      /** Reveille. A line of men gets up out of the frost, dressed by the right, stands there for two breaths, and falls on you in step. */
      barrreveille: { warn(f, S, lead, t) { const G = f.G, up = G.foes.filter((u) => !u.dead && !u.asleep && !u.F.boss).length, n = Math.max(0, Math.min(S.n, S.most - up)), A = G.A.boss, along = Math.abs(t.x - f.x) > Math.abs(t.z - f.z); f.aim = false; f.yaw = at(f, t); blow_(f, lead + 1.0); f.loop = [];
        // the rank is laid out square to the room, never square to him: this is a parade ground
        const sx = Math.sign(f.x - t.x) || 1, sz = Math.sign(f.z - t.z) || 1; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 1.7, x = along ? t.x + sx * 5.2 : t.x + o, z = along ? t.z + o : t.z + sz * 5.2, p = G.nav.free(x, z, 2.5); if (p) { f.loop.push([p.x, p.z, along ? (sx > 0 ? -Math.PI / 2 : Math.PI / 2) : (sz > 0 ? Math.PI : 0)]); spot(f, p.x, p.z, .62, lead + .25, [.8, 1.1, 1.9]); } } }, go(f, S) {
        const G = f.G; call(G, f.x, f.z, [[1, .22], [1.26, .16], [1.5, .16], [1, .16], [1.26, .16], [1.5, .55]]); const [bx, by, bz] = bell(f); G.stage.post.wave(bx, by, bz, .35, .6, .6); G.fx.m.add({ type: M.ring, x: f.x, z: f.z, r: 1, grow: 11, c: [.6, .8, 1.4], a: .5, life: 1.1 }); const men = []; f.loop.forEach(([x, z, yaw], i) => G.after(.12 + i * .14, () => { if (f.dead) return; rime(G, x, .1, z, 16, { up: 3.2 }); dust(G, x, z, 8); G.sound('dig', x, z, .5); const u = G.spawn(S.of, x, z, f.lvl, { asleep: false, thin: true }); u.yaw = yaw; u.born = Math.min(1.5, (u.body.rig.clips.rise?.dur || 1.4) * .9); u.body.rig.play('rise', { fade: .001 }); u.xp = 0; men.push(u); })); G.after(1.15, () => { if (!f.dead) G.rollcall?.muster(men, f); }); } },
      /** The charge. Nobody rides any more; they come all the same. Lanes as straight as a ruler, hoof beside hoof, and between two of them there is just room for one man who stands still. */
      barrgallop: { warn(f, S, lead, t) { const G = f.G, along = Math.random() < .5; f.aim = false; f.yaw = at(f, t); blow_(f, lead + .8, .8); const N = [[along, 0], [!along, 1.05]]; f.loop = N.map(([a, wait]) => { const way = Math.random() < .5 ? 1 : -1, off = (Math.random() < .5 ? .5 : 0) * S.gap; return { a, wait, way, x: t.x, z: t.z, L: Array.from({ length: S.n }, (_, i) => (i - (S.n - 1) / 2) * S.gap + off - S.gap * .25) }; }); call(G, f.x, f.z, [[1.5, .30], [1.5, .11], [1.5, .11], [1.5, .11], [2, .5]]); this.tell(f, S, f.loop[0], lead); },
        tell(f, S, q, life) { for (const o of q.L) f.G.warn({ type: M.line, x: q.a ? q.x : q.x + o, z: q.a ? q.z + o : q.z, yaw: q.a ? Math.PI / 2 : 0, w: S.w, l: S.l * .75, c: TOLD, a: .7, life, fout: .05 }); },
        go(f, S, H) { const G = f.G, ride = (q) => { if (f.dead) return; const D = S.l * 1.5 / S.v, hit = new Set(), s = q.a ? q.way : 0, c = q.a ? 0 : q.way; let e = 0, n = 0; hooves(G, q.x, q.z, D); G.during(D, (dt, w) => { const d = -S.l * .75 + S.v * w; e += dt; const step = e > .05; if (step) { e = 0; n++; } for (const o of q.L) { const x = q.a ? q.x + s * d : q.x + o, z = q.a ? q.z + o : q.z + c * d; if (!G.nav.ok(x, z)) continue; if (step) { const k = n % 2 ? .26 : -.26; for (const b of [0, -.9]) { const X = x + (q.a ? s * b : k), Z = z + (q.a ? k : c * b); G.fx.m.add({ type: M.blob, x: X, z: Z, r: .20, c: [.030, .034, .042], a: .8, life: 6, add: 0 }); rime(G, X, .06, Z, 2, { up: 2.4 }); } G.stage.quake(.05, x, z); }
              // what one sees of them: the snow they kick up as high as a saddle, the breath of the horse, and a lance that has nobody behind it
              for (let i = 0; i < 2; i++) G.fx.p.one({ x: x - s * rnd(0, 1.6) + rnd(-.4, .4) * Math.abs(c), y: rnd(.1, 1.5), z: z - c * rnd(0, 1.6) + rnd(-.4, .4) * Math.abs(s), vx: s * rnd(4, 9), vz: c * rnd(4, 9), vy: rnd(0, 1.4), s: rnd(.45, .85), s1: 1.5, c: [.66, .74, .88], a: .52, life: rnd(.25, .6), t: T.smoke, add: 0, lit: 1, d: 3, spin: rnd(-2, 2) }); G.fx.p.one({ x: x + s * .5, y: 1.55, z: z + c * .5, vx: s * S.v, vz: c * S.v, s: .55, s1: .7, c: [.9, 1.15, 1.7], a: .5, life: .07, t: T.glow });
              G.fx.b.add({ type: B.beam, a: [x - s * .4, 1.5, z - c * .4], b: [x + s * 2.4, 1.15, z + c * 2.4], w: .10, c: [1.3, 1.6, 2.2], k: .8, life: .05 }); if (Math.random() < .4) rime(G, x, .4, z, 1, { v: [2, 5], up: 3 });
              G.circle(f, x, z, S.w * .85, (u) => { if (hit.has(u)) return; hit.add(u); G.hurt(u, H(1.0, { knock: 6, m: { bleed: true } }), s, c); G.sound('hit', u.x, u.z, .8, .8); }); } }); }; const [a, b] = f.loop; ride(a); this.tell(f, S, b, b.wait); G.after(b.wait, () => ride(b)); } },
      /** The retreat. First everything goes to him: the air, the snow, his men, you. Then he gives it back, all at once. */
      barrretreat: { warn(f, S, lead) { f.aim = false; blow_(f, lead + S.wait + .7, 1); }, go(f, S, H) { const G = f.G, r = S.r, x = f.x, z = f.z; spot(f, x, z, r, S.wait); G.fx.m.add({ type: M.ring, x, z, r: r * 1.5, grow: .12, c: [.6, .8, 1.4], a: .7, life: S.wait }); G.phrase([['~hiss', .8, 300, 4200, S.wait, 1.1], ['~hiss', .4, 900, 7000, S.wait, 3], ['~tone', .3, 40, 150, S.wait, 'sawtooth']], x, z); G.voice(f, 'attack');
        G.during(S.wait, (dt, w) => { if (!live(f)) return; const [bx, by, bz] = bell(f); for (let i = 0; i < 5; i++) { const a = rnd(0, TAU), d = rnd(2.4, r * 1.35), L = rnd(.28, .5); G.fx.p.one({ x: x + Math.cos(a) * d, y: rnd(.1, 1.6), z: z + Math.sin(a) * d, vx: (bx - x - Math.cos(a) * d) / L, vz: (bz - z - Math.sin(a) * d) / L, vy: by / L * .6, s: rnd(.08, .30), s1: .04, c: i ? [.46, .52, .62] : [.75, .95, 1.5], a: .55, life: L, t: i ? T.smoke : T.ice, add: i ? 0 : .6, lit: 1, d: 0 }); }
          for (const u of [...G.enemies(f), ...G.foes]) { if (u === f || u.dead || u.asleep || u.fixed) continue; const dx = x - u.x, dz = z - u.z, d = Math.hypot(dx, dz) || 1; if (d < 1.7 || d > r * 1.5) continue; const v = S.pull * (u.hero ? .62 : 1) * Math.min(1, w * 2.5) * dt; G.nav.move(u, dx / d * v, dz / d * v); } }, () => { if (f.dead || f.stun > 0) return; note(G, x, z, 1.5, 49, 1.6, .5); G.sound('thunder', x, z, .8); G.stage.quake(.9, x, z); G.stage.post.wave(x, 2.4, z, 1, .8, 1); G.vfx.nova(x, z, r, 'cold', 1.2); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; for (const q of [.4, .75]) rime(G, x + Math.cos(a) * r * q, .1, z + Math.sin(a) * r * q, 3, { up: 4 }); breath(G, x + Math.cos(a) * 1.5, rnd(.5, 2), z + Math.sin(a) * 1.5, Math.cos(a) * 12, Math.sin(a) * 12, .7); } G.gibs?.jet(f.body, 'hngbell', 1.4, 1.2, 1); G.circle(f, x, z, r, (u) => { G.hurt(u, H(1.7, { el: 'cold', knock: 9 }), u.x - x, u.z - z); G.afflict(u, 'slow', 50, 1.6); });
          for (const u of G.foes.slice()) if (u !== f && !u.dead && !u.asleep && !u.F.boss && Math.hypot(u.x - x, u.z - z) < 2.6) { G.mend(f, f.hpMax * .006, true); G.hurt(u, { c: G.hero, el: 'phys', d: [u.hpMax * 2, u.hpMax * 2], crit: 0, m: {}, dot: true, proc: true }, u.x - x, u.z - z); } }); } },
    };
  },
  voices: ({ D, R }) => ({
    // there is no voice left, only a column of air and what it has to go through: a cracked note, that breaks upwards when he is hurt and does not stop when he falls
    barrhorn: (A, c, o, t, w, s) => { const L = { hurt: .34, attack: .55, wake: 1.2, roar: 1.9, die: 3.6 }[w] || .6, f0 = (w === 'hurt' ? 196 : w === 'attack' ? 147 : 98) / s; A.throat(o, t, L, f0 * .97, (w === 'die' ? f0 * .46 : w === 'hurt' ? f0 * 1.5 : f0 * 1.01), [[620, 560, 5], [1250, 1150, 6], [2300, 2100, 7]], { v: .55, rough: .30, breath: .5, at: .05 }); if (w !== 'hurt') { A.throat(o, t + L * .12, L * .8, f0 * 1.5, f0 * (w === 'die' ? .8 : 1.49), [[900, 860, 6], [1900, 1700, 7]], { v: .26, rough: .55, breath: .3, at: .08 }); A.hiss(o, t + L * .7, L * .6, 1900, 500, 2, 'bandpass', .22, .05); } A.hiss(o, t, L, 3400, 1500, 1.8, 'bandpass', .20, .04); },
  }),
};
