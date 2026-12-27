import { act, hit, cast, late, poise, warded } from './kit.js'; import WARD from './lancer_ward.js';
import { aloft, on, plain, stand } from './line.js';

// ---- The lancer: a wall that walks. The door never leaves his front, he looks over its edge; the lance lies couched under the arm and is driven by the back foot, never swung.
const S = { hips: [7, -46, 0], spine: [20, 17, -11], chest: [5, -10, 6], look: [5, 6, 0], root: [0, -.20, .02], kL: [0, 0, .30], kR: [0, 0, -.40],
  aR: [.62, -.32, -.72], fR: [-.10, -.72, .69], hR: [.05, .02, 1], aL: [.71, -.70, .06], fL: [.26, -.16, .95], sh: [52, -5, -5] };
// He used to stand in a lunge more than a metre long, hips at the height of his knees. A man behind a door stands as wide as a man, the front knee pushed against the wood. Every deed below was written over that lunge: near() brings its boots and its hips to where they belong over the
// shorter stand (as written -> as it is now); what is deep on purpose, a knee on the floor, a long thrust, stays nearly as deep and as long.
const curve = (T) => (v) => { let i = 1; while (i < T.length - 1 && v > T[i][0]) i++; const [a, b] = T[i - 1], [c, d] = T[i]; return b + (d - b) * (v - a) / (c - a); };
const FRONT = curve([[-1, -1], [0, 0], [.49, .30], [.70, .50], [.90, .74], [1.6, 1.44]]), HIND = curve([[-1.4, -1.12], [-1, -.72], [-.75, -.40], [-.45, -.28], [0, 0], [1, 1]]), LOW_ = curve([[-1, -1], [-.76, -.75], [-.60, -.50], [-.44, -.28], [-.37, -.20], [-.14, -.08], [0, 0], [1, 1]]);
const near = (f) => (dur, ev, keys, o) => f(dur, ev, keys.map(([t, v, e]) => { const q = { ...v }; if (v.kL) q.kL = [v.kL[0], v.kL[1], FRONT(v.kL[2]), ...v.kL.slice(3)]; if (v.kR) q.kR = [v.kR[0], v.kR[1], HIND(v.kR[2]), ...v.kR.slice(3)]; if (v.root) q.root = [v.root[0], LOW_(v.root[1]), v.root[2]]; return [t, q, e]; }), o);
const PLUS = { spine: [5, 0, 0], chest: [3, 0, 0], head: [-5, 0, 0], root: [0, -.05, 0] }, L = near(plain(S, PLUS)), A = near(aloft(S, { hips: [0, 1.257, -.012], L: { h: [.177, 1.14, -.012], f: [.323, .199, -.067] }, R: { h: [-.182, 1.14, -.012], f: [-.323, .194, .067] } }, PLUS));          // L: what stays on the floor, A: what leaves it (the numbers are this skeleton)

// what his skills are put together from: where the lance is, where the door is, what the body does
const COUCH = { aR: S.aR, fR: S.fR, hR: S.hR }, BACK = { aR: [.55, -.02, -.84], fR: [-.10, -.78, .62], hR: [.08, .05, 1] }, OUT = { aR: [.12, -.36, .92], fR: [-.04, -.10, .99], hR: [0, -.02, 1] }, OVER = { aR: [.72, .40, -.56], fR: [.40, .86, -.30], hR: [.04, .12, .99] }, FLAG = { aR: [.86, .10, .20], fR: [.62, .70, .34], hR: [.30, .95, .04] },
  OPEN = { aL: [.80, -.54, -.10], fL: [.35, .12, .93], sh: [84, 6, 0] }, SHUT = { aL: [.30, -.80, .52], fL: [-.50, -.16, .85], sh: [10, 6, 0] }, ROOF = { aL: [.34, .78, .52], fL: [-.16, .80, .58], sh: [8, -72, 0] },
  LOAD = { root: [0, -.44, -.14], hips: [5, -66, 0], spine: [14, 4, -8], chest: [4, -14, 4] }, DRIVE = { root: [0, -.44, .30], hips: [12, 0, 0], spine: [14, 12, 0], chest: [10, 14, 0], kL: [0, 0, .86], kR: [0, 0, -.70] }, TALL = { root: [0, -.14, .03], hips: [-2, -26, 0], spine: [2, 14, 0], chest: [-12, 6, 0] },
  LOW = { root: [0, -.58, .02], hips: [12, -44, 0], spine: [24, 10, -2], chest: [10, -2, 0] }, KNEEL = { root: [0, -.60, .02], hips: [6, -30, 0], spine: [20, 12, 0], chest: [8, 6, 0], kL: [0, 0, .40], kR: [.02, .10, -.50] };

const FIRST = Object.fromEntries(['aR', 'fR', 'hR', 'aL', 'fL', 'sh'].map((c) => [c, stand(S)[c]]));          // his arms as he stands: the fall begins out of them
const HELD = { aR: S.aR, fR: S.fR, hR: S.hR, aL: S.aL, fL: S.fL, sh: S.sh };          // the same, told by the floor: how lance and door are held at the beginning and at the end of a recorded deed
const TURN = { ...HELD, sh: [S.sh[0], S.sh[1] + 12, S.sh[2] - 20] };          // the same while he turns under it: the door leans against the turn, or it would tip over to the side for a tenth of a second

export default warded({
  // behind the wall, pushed into the front knee
  soft: .36,          // no deed gives the body back to the stand faster than this
  poise: poise(8.2, { root: [.07, .13, .07], kL: [0, 0, -.19], kR: [0, 0, .35], hips: [0, -3, 5], spine: [0, 0, -2], chest: [-2, 4, -2], neck: [-2, 0, 0], head: [-4, 0, 4] }, { root: [.0, .16, .01], kL: [0, 0, -.19], kR: [0, 0, .35], hips: [0, -2, 1], chest: [0, 3, 0], head: [-4, 10, 0] }),
  stance: stand(S),
  straps: { way: 20, at: [-.035, .008], deep: .095, arm: [.18, .055] },          // how the door is buckled to his forearm: buckle.js
  runPose: { aR: [.73, -.64, .23], fR: [-.59, -.53, .61], hR: [.12, .58, .80], aL: [.66, -.80, .10], fL: [.18, -.10, .98], sh: [6, 6, 84] },
  gait: { step: .95, leap: 1.0, carry: { L: [6, 7], R: [10, 10], turn: [9, 6], late: .10, nod: [1.5, 1.5] }, armSwing: .04, twist: .35, lean: 2, runLean: 7, bob: 1.4 },
  moves: { ward: true, idle: ['sword/block-idle'], walk: { f: 'bow/walk-forward', b: 'great/walk2', l: 'great/strafe', r: 'great/strafe2' }, run: { f: 'sword/run', b: 'axe/run-back', l: 'great/strafe3', r: 'great/strafe4' }, keep: { left: 1, right: 1, sh: 1, hips: .4, spine: [0, 0, .8], chest: [0, 0, .8] }, add: PLUS, rest: .6, track: { toes: 34 } },
  clips: {
    // head down behind the door and everything he weighs goes after it
    dash: L(.36, [[.02, 'whoosh']], [
      [.07, { root: [0, -.40, .16], hips: [16, -50, 0], spine: [26, 8, -4], chest: [10, 0, 0], look: [2, 2, 0], ...SHUT, aR: [.60, -.40, -.68], fR: [-.06, -.50, .86], hR: [.04, .06, 1], kL: [0, .10, .66], kR: [0, .06, -.70] }],
      [.26, { still: 1, root: [0, -.42, .20], hips: [18, -56, 0], kL: [0, 0, .70] }]], { fade: .05 }),
    // the charge: knees up behind the wood, the door carried before them as a ram, a hand further out than the knees come
    charge: L(.78, [[.06, 'whoosh'], [.20, 'hit']], [
      [.10, { root: [0, -.40, .10], hips: [18, -40, 0], spine: [26, 10, -4], chest: [10, 0, 0], look: [-4, 4, 0], aL: [.44, -.54, .72], fL: [-.20, .06, .98], sh: [26, 6, 0], aR: [.62, -.36, -.70], fR: [-.06, -.46, .88], hR: [.04, .06, 1], kL: [0, .16, .60], kR: [0, 0, -.90] }],
      [.24, { still: 1, root: [0, -.42, .20], kL: [0, 0, .66], kR: [0, .16, -.40], hips: [20, -26, 0] }], [.40, { still: 1, root: [0, -.38, .20], kL: [0, 0, -.30], kR: [0, .10, .50], hips: [18, 4, 0] }],
      [.56, { still: 1, root: [0, -.42, .16], kL: [0, .16, .20], kR: [0, 0, .10], hips: [16, -20, 0], sh: [40, 2, 0] }], [.68, { root: [0, -.40, .06], hips: [10, -40, 0], spine: [22, 16, -8], chest: [6, -6, 4], look: [2, 6, 0], aL: [.68, -.70, .16], fL: [.18, -.10, .97], sh: [50, 0, 0], ...COUCH, kL: [0, 0, .54], kR: [0, .06, -.50] }]], { out: .24 }),
    // the thrust: weight on the back foot, the door swings open like a gate, the back foot drives and the whole man goes in behind the point
    swing1: L(.64, hit(.25), [
      [.12, { root: [0, -.44, -.14], hips: [5, -66, 0], spine: [14, 4, -8], chest: [4, -14, 4], look: [6, 4, 0], aR: [.55, -.02, -.84], fR: [-.10, -.78, .62], hR: [.08, .05, 1], aL: [.72, -.66, .20], fL: [.20, .06, .98], sh: [66, 2, 0], kL: [0, 0, .49], kR: [0, 0, -.75] }],
      [.18, { root: [0, -.40, .06], kL: [0, .10, .64], hips: [8, -40, 0] }],
      [.25, { root: [0, -.44, .30], hips: [12, 0, 0], spine: [14, 12, 0], chest: [10, 14, 0], look: [4, 0, 0], aR: [.12, -.36, .92], fR: [-.04, -.10, .99], hR: [0, -.02, 1], aL: [.80, -.54, -.10], fL: [.35, .12, .93], sh: [84, 6, 0], kL: [0, 0, .86], kR: [0, 0, -.70] }],
      [.35, { root: [0, -.46, .36], hips: [14, 6, 0], chest: [12, 20, 0], aR: [.04, -.28, .96], hR: [-.02, -.05, 1], kL: [0, 0, .86], kR: [0, 0, -.58] }],
      [.48, { root: [0, -.40, .12], hips: [9, -30, 0], spine: [18, 14, -6], chest: [6, -2, 3], look: [-2, 2, 0], aR: [.56, -.62, -.30], fR: [-.10, -.40, .91], hR: [.05, .06, 1], aL: [.76, -.62, .16], fL: [.24, .10, .96], sh: [72, 0, 0], kL: [0, .06, .66], kR: [0, .02, -.66] }]]),
    // the shove: shoulder behind the door, half a step, and it stops dead
    swing2: L(.72, hit(.29, .13), [
      [.14, { root: [0, -.48, -.12], hips: [8, -40, 0], spine: [18, 12, -6], chest: [6, 6, 0], look: [6, 4, 0], aL: [.44, -.88, -.18], fL: [-.62, .40, .68], sh: [16, -10, 0], aR: [.74, -.30, -.60], fR: [.10, -.70, .70], hR: [.24, -.08, .97], kL: [0, 0, .49] }],
      [.21, { root: [0, -.40, .10], kL: [0, .09, .66], hips: [10, -56, 0] }],
      [.29, { root: [0, -.40, .36], hips: [12, -76, 0], spine: [16, -4, 0], chest: [8, -14, 0], look: [2, 0, 0], aL: [.16, -.32, .93], fL: [-.06, .10, .99], sh: [4, -8, 0], aR: [.50, -.40, -.77], fR: [.16, -.60, .78], hR: [.30, -.14, .94], kL: [0, 0, .90] }],
      [.40, { root: [0, -.43, .33], sh: [2, 7, -3], hips: [13, -70, 0], fL: [-.10, .04, .99], look: [6, 2, 0], kL: [0, 0, .90] }],
      [.54, { root: [0, -.40, .16], hips: [9, -54, 0], aL: [.36, -.78, .52], fL: [-.10, .12, .98], sh: [40, 0, 0], look: [0, 4, 0], kL: [0, .06, .70] }]]),
    // from below: the point scrapes the stones, then legs and back heave man and lance up under the ribs of whoever stands there
    swing3: L(1.06, hit(.38, .14), [
      [.11, { hips: [10, -62, 0], spine: [24, 2, -4], chest: [10, -14, 0], look: [4, 6, 0], aR: [.60, -.30, -.74], fR: [-.06, -.80, .60], hR: [.10, -.16, .98], aL: [.42, -.86, .30], fL: [-.40, .10, .91], sh: [34, 6, 0] }],
      [.25, { hips: [16, -56, 0], spine: [30, 6, 0], chest: [16, -12, 0], look: [0, 4, 0], aR: [.56, -.56, -.60], fR: [-.06, -.76, .65], hR: [.06, -.27, .96], aL: [.56, -.74, .36], fL: [-.20, .16, .97], sh: [56, 6, 0] }],
      [.38, { hips: [6, -4, 0], spine: [6, 10, 0], chest: [-2, 14, 0], look: [-8, 0, 0], aR: [.20, -.10, .97], fR: [-.02, .40, .92], hR: [0, .36, .93], aL: [.82, -.52, -.20], fL: [.40, .06, .91], sh: [92, 6, 0] }],
      [.50, { hips: [2, 4, 0], spine: [0, 14, 0], chest: [-8, 18, 0], look: [-14, 0, 0], aR: [.20, .16, .97], fR: [0, .56, .83], hR: [.02, .54, .84], sh: [98, 0, 0] }],
      [.68, { hips: [5, -12, 0], spine: [8, 14, -2], chest: [-2, 8, 0], look: [-6, 2, 0], aR: [.36, -.26, .72], fR: [-.04, .30, .95], hR: [.03, .30, .95], aL: [.80, -.58, .0], fL: [.34, .06, .93], sh: [84, 0, 0] }],
      [.88, { hips: [7, -30, 0], spine: [15, 15, -6], chest: [3, -2, 2], look: [2, 4, 0], aR: [.56, -.46, -.20], fR: [-.08, -.30, .94], hR: [.04, .08, 1], aL: [.74, -.66, .10], fL: [.28, -.04, .95], sh: [66, 0, 0] }]], { legs: ['sword/slash5', [[0, .10], [.24, .42], [.38, .60], [.45, .68], [.68, .84], [1.06, 1.35]]], out: .34 }),
    // over the edge of the door. Eight hundred years they came at him from the front and learned to look at the point beside the wood; this one comes from above it: a step up to the foe, the door against his hip as the wall he leans over, and the lance is driven down out of the raised fist into the hollow behind the collar bone
    swing4: late(act('lancer/attack-over-the-door', [[0, .15], [.12, .37], [.20, .50], [.27, .68], [.35, .72], [.50, .84], [.76, 1.05]], hit(.27, .13), { fade: .09, out: .34, home: .54, steps: [[.03, .15, 'L', .07], [.44, .62, 'L', .06, 0, 'home'], [.60, .78, 'R', .06, 0, 'home']] }), () => [
      [.01, { ...FIRST }], [.04, { ...on([17, -44, -4], TURN) }], [.12, { ...on([-3, -60, 2], { aR: [.66, .56, -.50], fR: [.30, .90, -.30], hR: [.04, -.12, .99], aL: [.52, -.72, .46], fL: [-.16, -.06, .98], sh: [24, 0, 0] }) }],
      [.20, { ...on([21, 22, 1], { aR: [.44, .74, .40], fR: [.10, .76, .64], hR: [.02, -.30, .95], aL: [.64, -.74, .20], fL: [.06, -.10, .99], sh: [48, 4, 0] }) }],
      [.27, { ...on([27, 45, 4], { aR: [.24, .36, .90], fR: [.02, .0, .99], hR: [.0, -.34, .94], aL: [.72, -.68, .06], fL: [.24, -.14, .96], sh: [66, 6, 0] }) }],
      [.35, { ...on([26, 42, 4], { aR: [.20, .16, .97], fR: [.0, -.10, .99], hR: [.0, -.38, .92], aL: [.74, -.67, .04], fL: [.26, -.16, .95], sh: [70, 8, 0] }) }],
      [.50, { ...on([21, 27, 1], { aR: [.50, .10, .60], fR: [.06, .30, .95], hR: [.03, -.12, .99], aL: [.74, -.67, .06], fL: [.28, -.14, .95], sh: [66, 2, 0] }) }], [.61, { ...on([18, 10, 1], { aL: S.aL, fL: S.fL, sh: S.sh }) }], [.67, { ...on([21, -14, -1], TURN) }], [.71, { ...on([25, -30, -3], TURN) }], [.80, { ...FIRST }]]),
    // the boot. The door swings open and nobody comes out: a foot does. Then it is shut again, and the boot has come down as a step
    swing5: late(act('lancer/attack-boot', [[0, .38], [.15, .60], [.23, .80], [.30, .87], [.42, 1.04], [.58, 1.28], [.75, 1.40]], hit(.23, .11), { fade: .08, out: .30, home: .56, on: .50, steps: [[.52, .70, 'R', .07, 0, 'home'], [.68, .84, 'L', .05, 0, 'home']] }), () => [
      [.02, { hips: [6, 2, 0], chest: [2, 0, 0], kL: [0, 0, .27], root: [0, -.06, .06], ...FIRST }], [.035, { ...on([21, -14, -2], TURN) }], [.055, { ...on([20, -1, -3], TURN) }],
      [.13, { hips: [0, 0, -9], spine: [8, 0, 0], chest: [4, 0, 0], ...on([8, 6, -9], { aR: [.62, -.50, -.60], fR: [-.04, -.40, .91], hR: [.06, .10, .99], aL: [.70, -.66, .28], fL: [.10, .06, .99], sh: [62, 0, 0] }) }],
      [.23, { hips: [-14, 26, -16], kL: [0, 0, .17], root: [.03, .01, .09], spine: [4, 0, 0], chest: [-2, 0, 0], ...on([-10, 22, -13], { aR: [.70, -.46, -.54], fR: [.04, -.30, .95], hR: [.10, .20, .97], aL: [.90, -.40, .06], fL: [.60, .06, .80], sh: [104, -4, 0] }) }],
      [.32, { hips: [-14, 26, -14], kL: [0, 0, .18], root: [.03, -.02, .10], spine: [4, 0, 0], chest: [-2, 0, 0], ...on([-10, 20, -11], { aR: [.70, -.48, -.52], hR: [.10, .20, .97], fR: [.04, -.30, .95], aL: [.90, -.40, .06], fL: [.60, .04, .80], sh: [106, -4, 0] }) }],
      [.46, { hips: [4, 6, -4], kL: [0, 0, .24], root: [.02, -.10, .24], spine: [12, 0, 0], chest: [4, 0, 0], ...on([18, 4, -4], { aR: [.60, -.50, -.50], fR: [-.06, -.50, .86], hR: [.05, .04, 1], aL: [.60, -.72, .34], fL: [.0, -.06, .99], sh: [50, 2, 0] }) }], [.56, { ...on([27, 4, -1], HELD) }], [.60, { hips: [3, 4, 0], ...on([26, 4, 0], HELD) }], [.65, { ...on([21, -4, 0], TURN) }], [.70, { ...on([22, -23, -2], TURN) }], [.80, { hips: [2, 2, 1], kL: [0, 0, .28], root: [0, -.14, .10], ...FIRST }]]),
    // the foot of the door on the stones, the lance up like a standard: here he stands
    cast: L(.70, cast(.28, .12), [
      [.14, { root: [0, -.20, -.02], hips: [2, -40, 0], spine: [10, 14, -4], chest: [-4, -4, 0], look: [0, 4, 0], aL: [.44, -.36, .82], fL: [-.36, .62, .70], sh: [14, -10, 0], aR: [.80, -.52, -.30], fR: [.52, .30, .80], hR: [.42, .84, .34] }],
      [.28, { root: [0, -.50, .04], hips: [8, -34, 0], spine: [20, 14, -4], chest: [2, 0, 0], look: [-14, 6, 0], aL: [.36, -.92, .16], fL: [-.30, -.52, .80], sh: [14, 7, 0], aR: [.78, .46, .20], fR: [.42, .90, .10], hR: [.30, .95, .04] }, 'i'],
      [.42, { root: [0, -.46, .03], look: [-10, 8, 0], aR: [.80, .38, .22], hR: [.26, .96, .10], sh: [16, 4, 0] }]]),
    throw: L(.70, cast(.26, .12, 'throw'), [
      [.15, { root: [0, -.40, -.14], hips: [2, -70, 0], spine: [6, -8, -4], chest: [-6, -24, 0], look: [-2, 6, 0], aR: [.72, .40, -.56], fR: [.40, .86, -.30], hR: [.04, .12, .99], aL: [.40, -.40, .82], fL: [-.30, .30, .90], sh: [20, -6, 0], kL: [0, .05, .55] }],
      [.26, { root: [0, -.44, .26], hips: [14, 6, 0], spine: [16, 14, 0], chest: [10, 20, 0], look: [4, 0, 0], aR: [.30, .30, .90], fR: [.10, .06, .99], hR: [.02, -.06, 1], aL: [.84, -.50, -.20], fL: [.50, .10, .86], sh: [92, 4, 0], kL: [0, 0, .80] }],
      [.38, { root: [0, -.46, .32], hips: [18, 14, 0], chest: [14, 30, 0], aR: [-.20, -.50, .84], fR: [-.40, -.56, .72], hR: [-.10, -.15, .98], kL: [0, 0, .80] }],
      [.52, { root: [0, -.40, .12], hips: [9, -26, 0], aR: [.46, -.76, .10], fR: [-.10, -.40, .91], aL: [.60, -.74, .20], sh: [50, 0, 0], kL: [0, .06, .62] }]]),
    // the phalanx: down behind the door, its foot on the floor, the shoulder against it, the point beside its edge
    guard: L(.48, [], [
      [.08, { root: [0, -.62, .0], hips: [6, -40, 0], spine: [16, 6, -4], chest: [2, -4, 0], look: [-4, 4, 0], aL: [.46, -.80, .40], fL: [-.24, -.20, .95], sh: [26, 6, 0], aR: [.66, -.20, -.72], fR: [-.06, -.56, .82], hR: [.02, .08, 1], kR: [.04, .07, -.86] }],
      [.17, { root: [0, -.66, -.14], hips: [2, -36, 0], sh: [30, -10, 3], look: [-10, 6, 0], fL: [-.30, -.06, .95], kR: [.04, 0, -1.02] }],
      [.30, { root: [0, -.60, -.03], hips: [8, -42, 0], sh: [28, 5, 0], look: [-4, 4, 0] }], [.38, { root: [0, -.48, -.01], kR: [.02, .07, -.90] }]], { out: .20 }),
    // the other guard: both arms behind the wood and all he weighs leaned against it. It pushes him one step back over the stones, and there the wall stands again
    guard2: late(act('lancer/block-lean', [[0, .0], [.10, .10], [.22, .40], [.34, .55], [.46, .55], [.70, .52]], [], { fade: .07, out: .26, home: .46, steps: [[.09, .22, 'R', .07], [.20, .33, 'L', .05], [.50, .68, 'L', .06, 0, 'home'], [.66, .84, 'R', .06, 0, 'home']] }), () => [
      [.01, { hips: [18, -20, -6], ...FIRST }], [.03, { ...on([31, -16, -3], TURN) }], [.07, { hips: [12, -14, -5], neck: [-8, 0, 0], head: [-10, 0, 0], ...on([27, 6, 2], { aL: [.40, -.70, .60], fL: [-.40, .10, .91], sh: [24, 6, 0], aR: [.44, -.76, .48], fR: [-.40, .10, .91], hR: [.10, .24, .96] }) }],
      [.15, { hips: [6, -12, -5], root: [0, -.12, -.10], ...on([21, 6, 2], { aL: [.46, -.76, .46], fL: [-.40, .06, .91], sh: [28, -12, 4], aR: [.50, -.80, .30], fR: [-.40, .10, .91], hR: [.10, .34, .93] }) }],
      [.30, { hips: [12, -14, -5], root: [0, -.14, -.06], ...on([27, 6, 2], { aL: [.40, -.68, .62], fL: [-.40, .10, .91], sh: [24, 8, 0], aR: [.44, -.74, .50], fR: [-.40, .10, .91], hR: [.10, .22, .97] }) }], [.48, { hips: [12, -18, -4], root: [0, -.10, -.02], ...on([27, 0, 1], { aL: [.60, -.72, .34], fL: [.10, -.06, .99], sh: [46, 0, 0], aR: [.60, -.60, -.30], fR: [-.20, -.40, .90], hR: [.06, .10, .99] }) }], [.55, { ...on([30, -5, -1], TURN) }], [.60, { ...on([31, -17, -3], TURN) }], [.65, { ...on([29, -28, -5], TURN) }], [.72, { hips: [10, -30, -2], root: [0, 0, 0], ...FIRST }]]),
    // the blow goes into the door and the door into him
    hurt: L(.64, [], [
      [.07, { root: [0, -.36, -.24], hips: [-8, -40, 0], spine: [0, 14, -4], chest: [-16, -2, 0], look: [16, 8, 0], kR: [0, .09, -.90], aL: [.74, -.66, -.10], fL: [.10, .06, .98], sh: [56, -20, 8], aR: [.74, -.36, -.56], fR: [.10, -.50, .86], hR: [.14, .24, .96] }],
      [.15, { still: 1, root: [0, -.46, -.34], chest: [-22, -8, 0], look: [8, 12, 4], kR: [0, 0, -1.10] }], [.27, { root: [0, -.54, -.26], hips: [6, -44, 0], look: [-12, 10, 4], sh: [58, -8, 4], kR: [0, 0, -1.10] }],
      [.42, { root: [0, -.50, -.08], hips: [12, -48, 0], spine: [24, 14, -8], look: [6, 6, 0], sh: [52, 8, 0], hR: [.06, -.10, .99], kR: [0, .08, -.90] }], [.52, { kR: [0, 0, -.75] }]], { out: .26 }),
    // beaten aside with it, one knee gives
    hurt2: L(.66, [], [
      [.07, { root: [-.12, -.40, -.14], kR: [.12, .09, -.80], hips: [4, -14, 6], spine: [14, 22, 4], chest: [-2, 20, 8], look: [8, -26, 14], aL: [.86, -.46, .20], fL: [.40, .20, .90], sh: [66, 6, -14], aR: [.60, -.74, -.30], fR: [.20, -.70, .68], hR: [.20, -.22, .95] }],
      [.15, { still: 1, root: [-.19, -.52, -.16], hips: [6, -8, 12], chest: [-2, 24, 14], kR: [.24, 0, -.76] }], [.28, { root: [-.16, -.66, -.08], hips: [14, -20, 6], look: [16, -14, 8], sh: [66, 14, -10], hR: [.12, -.20, .97], kR: [.24, 0, -.76] }],
      [.45, { root: [-.05, -.50, -.03], kR: [.10, .08, -.75], hips: [10, -40, 0], look: [0, 4, 0], sh: [52, 4, 0] }], [.55, { kR: [0, 0, -.75] }]], { out: .26 }),
    // from behind: thrown into his own door, a step catches it
    hurtB: L(.54, [], [
      [.07, { root: [0, -.36, .16], hips: [18, -40, 0], spine: [30, 14, -6], chest: [18, -8, 0], look: [-20, 6, 0], aL: [.90, -.30, .30], fL: [.76, .10, .64], sh: [78, 10, 0], aR: [.70, -.10, -.70], fR: [.20, -.50, .84], hR: [.16, -.28, .95], kL: [0, .08, .62] }],
      [.13, { still: 1, root: [0, -.40, .20] }], [.22, { root: [0, -.46, .24], hips: [22, -44, 0], look: [10, 6, 0], sh: [70, 12, 0], kL: [0, 0, .80] }],
      [.37, { root: [0, -.42, .10], hips: [12, -46, 0], look: [2, 6, 0], aL: [.76, -.62, .16], fL: [.40, -.06, .91], sh: [56, 0, 0], kL: [0, .05, .62] }]]),
    // from the left: the open side of the door; he folds over the hip and shuts it
    hurtL: L(.66, [], [
      [.07, { root: [-.20, -.38, -.02], kR: [.16, .09, -.70], hips: [6, -64, 16], spine: [16, 4, 18], chest: [4, -28, 16], look: [8, -20, 30], aL: [.95, -.20, -.24], fL: [.80, -.10, .40], sh: [112, -4, 4], aR: [.80, -.50, -.30], fR: [.40, -.60, .70], hR: [.30, .12, .94] }],
      [.15, { still: 1, root: [-.27, -.48, -.03], kR: [.28, 0, -.66] }], [.27, { root: [-.16, -.56, -.04], kR: [.28, 0, -.66], hips: [10, -40, 4], spine: [22, 20, 0], look: [10, 22, 6], aL: [.80, -.58, .10], fL: [.50, -.10, .86], sh: [76, 4, 4] }],
      [.43, { root: [-.04, -.44, -.01], hips: [8, -44, 0], look: [2, 14, 0], sh: [54, 2, 0], kR: [.12, .08, -.70] }], [.54, { kR: [0, 0, -.75] }]], { out: .26 }),
    // from the right: the arm with the lance is knocked in, the elbow comes back over it
    hurtR: L(.62, [], [
      [.06, { root: [.14, -.38, .02], kL: [.12, .09, .52], hips: [6, -26, -12], spine: [16, 26, -18], chest: [4, 12, -12], look: [6, 24, -20], aR: [.10, -.90, -.40], fR: [-.40, -.30, .86], hR: [-.22, .16, .96], aL: [.60, -.76, .20], fL: [-.20, .10, .97], sh: [44, 4, -14] }],
      [.14, { still: 1, root: [.23, -.46, .02], kL: [.26, 0, .50] }], [.26, { root: [.15, -.54, .0], kL: [.26, 0, .50], hips: [9, -48, -4], look: [8, -10, -6], aR: [.84, -.10, -.52], fR: [.10, -.76, .64], hR: [.22, .04, .97], sh: [34, 4, -4] }],
      [.41, { root: [.03, -.43, 0], look: [2, 0, 0], sh: [50, 0, 0], kL: [.12, .08, .50] }], [.51, { kL: [0, 0, .49] }]], { out: .26 }),
    // low, into the foot of the door: it is knocked in against his shins, he goes down with it on the hind knee and hangs on to its rim
    hurt3: L(.70, [], [
      [.08, { root: [0, -.50, -.10], hips: [18, -44, 0], spine: [28, 14, -4], chest: [14, -4, 0], look: [22, 8, 0], aL: [.50, -.78, .38], fL: [-.16, -.50, .85], sh: [34, 26, 0], aR: [.80, -.30, -.52], fR: [.40, -.40, .82], hR: [.30, .24, .92] }],
      [.19, { still: 1, root: [0, -.76, -.06], kR: [.02, .06, -.80], hips: [14, -34, 0], look: [10, 8, 0], sh: [36, 14, 0] }], [.34, { still: 1, root: [0, -.72, -.04], look: [-14, 6, 0], spine: [22, 14, -4] }],
      [.52, { root: [0, -.50, .0], hips: [9, -44, 0], spine: [20, 16, -8], chest: [5, -6, 4], look: [-2, 6, 0], aL: [.68, -.70, .16], fL: [.18, -.16, .96], sh: [50, 0, 0], kR: [0, 0, -.76] }]], { out: .28 }),
    die: late(act('~magic/react-death-left', [[0, .32], [.28, .82], [.76, 1.48], [1.10, 1.96], [1.30, 2.25], [1.9, 3.3]], [[1.21, 'fall']], { hold: true, full: true, fade: .18, drops: .62 }), () => [[.02, { ...FIRST }], [.14, { aR: [-.20, -.72, -.60], fR: [-.24, -.84, -.30], hR: [.60, -.32, .70], aL: [.10, -.56, .80], fL: [-.10, -.30, .94], sh: [-30, 26, 5] }], [.46, { aR: [-.13, -.98, -.13], fR: [-.23, -.97, .04], hR: [.41, -.36, .84], aL: [.20, -.40, .88], fL: [.0, -.20, .97], sh: [-14, 24, 14] }], [.70, on([20, 20, 4], { aR: [.60, -.80, .20], fR: [.40, -.70, .56], hR: [.20, -.36, .92] })], [.84, on([-10, 50, 34], { aR: [.70, -.70, .30], fR: [.50, -.60, .60], hR: [.20, -.12, .97], aL: [.92, -.20, .34], fL: [.88, -.20, .40], sh: [50, 34, -20] })], [1.20, { neck: [-4, 44, 0], head: [-4, 26, 0], aR: [.80, .10, .40], fR: [.60, .20, .75], aL: [.40, -.60, .70], fL: [-.50, -.10, .86], sh: [10, 0, 0] }]]),
    // behind the door nobody sees that he drinks
    drink: L(.95, [[.34, 'cast']], [
      [.20, { root: [0, -.36, -.06], hips: [2, -40, 0], spine: [10, 14, -4], chest: [-4, 2, 0], look: [-4, 10, 0], aL: [.42, -.30, .86], fL: [-.74, .66, .10], sh: [18, -12, 0] }],
      [.36, { chest: [-10, 2, 0], look: [-26, 12, 4], aL: [.44, -.10, .89], fL: [-.72, .69, -.06], sh: [20, -18, 4] }],
      [.60, { chest: [-12, 2, 0], look: [-32, 12, 4], aL: [.44, -.04, .90], root: [0, -.34, -.08], sh: [20, -20, 5] }],
      [.74, { chest: [2, -4, 0], look: [12, 6, 0], aL: [.46, -.66, .60], fL: [-.56, .40, .72], sh: [24, 4, 0], root: [0, -.40, 0] }]]),
    // three times the haft against the iron of the door, then the shout over it
    roar: L(1.0, [[.10, 'whoosh'], [.34, 'roar'], [.38, 'cast']], [
      [.10, { root: [0, -.42, -.04], hips: [6, -58, 0], chest: [4, -14, 4], look: [6, 4, 0], aR: [.92, -.20, -.34], fR: [.70, .10, .70], hR: [.62, .30, .72] }],
      [.17, { root: [0, -.40, .04], hips: [8, -34, 0], chest: [6, 4, 0], aR: [.62, -.60, .50], fR: [-.30, .14, .94], hR: [-.24, .34, .90], sh: [30, 6, 0] }],
      [.25, { root: [0, -.44, -.02], hips: [6, -58, 0], chest: [4, -14, 0], look: [12, 6, 0], aR: [.92, -.10, -.36], fR: [.72, .24, .64], hR: [.60, .46, .66], sh: [22, -2, 0] }],
      [.33, { root: [0, -.38, .08], hips: [8, -26, 0], chest: [6, 8, 0], aR: [.60, -.50, .62], fR: [-.34, .20, .92], hR: [-.28, .44, .85], sh: [32, 8, 0], look: [6, 4, 0] }],
      [.46, { root: [0, -.24, .06], hips: [-2, -24, 0], spine: [4, 16, 0], chest: [-14, 6, 0], look: [-26, 2, 0], aR: [.86, .10, .20], fR: [.62, .70, .34], hR: [.50, .86, .08], aL: [.80, -.40, .44], fL: [.30, .30, .90], sh: [66, -8, 0] }],
      [.70, { root: [0, -.27, .06], chest: [-12, 4, 0], look: [-22, -6, 2], aR: [.86, .02, .24], hR: [.54, .84, .02], sh: [70, -4, 0] }]]),
    // the door goes up over his head and becomes a roof
    raise: L(.92, [[.14, 'whoosh'], [.38, 'cast']], [
      [.16, { root: [0, -.54, .02], hips: [12, -40, 0], spine: [26, 12, -4], chest: [10, 0, 0], look: [18, 6, 0], aL: [.40, -.86, .30], fL: [-.50, -.30, .80], sh: [16, 14, 0], aR: [.80, -.50, -.20], fR: [.30, -.40, .86], hR: [.36, .50, .79] }],
      [.38, { root: [0, -.12, .04], hips: [-2, -28, 0], spine: [2, 14, 0], chest: [-12, 4, 0], look: [-24, 4, 0], aL: [.84, .50, .20], fL: [.36, .86, .36], sh: [24, -72, 0], aR: [.86, -.40, .30], fR: [.62, .46, .64], hR: [.34, .93, .10] }],
      [.62, { root: [0, -.16, .03], look: [-18, -8, 0], aL: [.84, .46, .26], sh: [22, -67, 5], hR: [.38, .92, .04] }]]),
    // up with the door and down with it on its edge
    slam: L(.90, [[.18, 'whoosh'], [.36, 'hit']], [
      [.20, { root: [0, -.12, -.08], hips: [-6, -50, 0], spine: [-2, 8, 0], chest: [-12, -8, 0], look: [4, 4, 0], aL: [.80, .50, .30], fL: [.30, .92, .20], sh: [48, -14, 0], aR: [.76, -.56, -.30], fR: [.40, -.50, .77], hR: [.40, .16, .90], kL: [0, .04, .52] }],
      [.36, { root: [0, -.56, .26], hips: [16, -56, 0], spine: [30, 4, 0], chest: [16, -8, 0], look: [10, 2, 0], aL: [.26, -.62, .74], fL: [-.20, -.74, .64], sh: [4, 13, 0], aR: [.60, -.20, -.77], fR: [.30, -.40, .86], hR: [.44, .10, .89], kL: [0, 0, .78] }, 'i'],
      [.50, { root: [0, -.53, .25], look: [4, 4, 0], sh: [4, 9, 2], fL: [-.20, -.68, .70], kL: [0, 0, .78] }],
      [.68, { root: [0, -.42, .10], hips: [9, -48, 0], aL: [.40, -.80, .44], sh: [20, 0, 0], kL: [0, .06, .60] }]]),
    // the lance at arm's length past the edge of the door: that one there
    push: L(.66, cast(.24, .12), [
      [.12, { root: [0, -.36, -.12], hips: [2, -64, 0], spine: [8, 0, -4], chest: [-2, -16, 0], look: [0, 4, 0], aR: [.74, .06, -.66], fR: [.10, .50, .86], hR: [.08, .30, .95] }],
      [.24, { root: [0, -.26, .16], hips: [6, -20, 0], spine: [8, 10, 0], chest: [4, 16, 0], look: [0, 0, 0], aR: [.34, .16, .92], fR: [.06, .12, .99], hR: [.02, .06, 1], aL: [.62, -.78, .10], fL: [-.10, .30, .95], sh: [60, -4, 0], kL: [0, 0, .62] }],
      [.40, { root: [0, -.28, .18], aR: [.36, .10, .92], hR: [.03, .02, 1], sh: [56, 0, 0], kL: [0, 0, .62] }]]),
    // on one knee, the forehead against the wood
    pray: L(2.3, [[.9, 'cast']], [
      [.50, { root: [0, -.60, .02], hips: [6, -30, 0], spine: [20, 12, 0], chest: [8, 6, 0], look: [34, 0, 0], aL: [.30, -.80, .50], fL: [-.50, .06, .86], sh: [6, 4, 0], aR: [.70, -.60, .40], fR: [.20, .10, .97], hR: [.06, 1, .02], kL: [0, 0, .40], kR: [.02, .10, -.50] }],
      [.90, { still: 1, root: [0, -.61, .03], look: [40, 0, 0], spine: [23, 12, 0] }],
      [1.65, { still: 1, root: [0, -.60, .02], look: [36, 2, 0], sh: [6, 6, 0], hR: [.08, .99, .02] }]]),
    // asleep on his knee behind the door; the head comes up over its edge first
    wake: L(2.6, [], [
      [.01, { root: [0, -.61, .02], hips: [8, -30, 0], spine: [26, 12, 0], chest: [12, 6, 0], look: [46, -4, 10], aL: [.30, -.84, .44], fL: [-.50, .0, .86], sh: [6, 6, 0], aR: [.70, -.66, .30], fR: [.20, -.10, .97], hR: [.10, .98, .16], kL: [0, 0, .40], kR: [.02, .10, -.50] }],
      [.80, { still: 1, root: [0, -.60, .02], spine: [22, 12, 0], look: [36, 0, 4] }],
      [1.15, { look: [-4, 14, 0], chest: [4, 6, 0] }], [1.45, { still: 1, look: [-2, -20, 0], root: [0, -.58, .02] }],
      [2.0, { root: [0, -.34, .02], hips: [4, -40, 0], look: [2, 6, 0], sh: [22, -8, 0], aL: [.42, -.60, .60], aR: [.72, -.50, -.20], fR: [.10, -.30, .95], hR: [.20, .60, .77], kL: [0, .02, .47], kR: [0, .05, -.70] }]], { fade: .05, out: .4 }),
    // a wall does not fly, it is thrown: off the hind foot with the door ahead of him, one knee up behind it, and down on the heel so that the plates ring
    leap: A(1.0, [[.14, 'jump'], [.64, 'hit']], [
      [.11, { root: [0, -.62, -.08], kL: [0, 0, .40], kR: [0, 0, -.62], hips: [20, -40, 0], spine: [28, 12, -6], chest: [8, 0, 0], look: [-8, 6, 0], aR: [.66, -.40, -.60], fR: [.06, -.50, .86], hR: [.10, .06, .99], aL: [.40, -.80, .50], fL: [-.30, -.10, .94], sh: [16, 6, 0] }],
      [.24, { root: [0, .02, .10], lL: [.06, -.44, .66, 10], lR: [.08, -.86, -.44, 50], hips: [14, -36, 0], spine: [16, 12, -6], chest: [2, 2, 0], look: [2, 4, 0], aR: [.66, -.10, -.72], fR: [.10, -.60, .80], hR: [.06, .10, .99], aL: [.90, -.36, .24], fL: [.24, -.10, .96], sh: [60, -20, 0] }],
      [.44, { still: 1, lL: [.08, -.36, .62, 0], lR: [.10, -.70, -.54, 50], hips: [18, -30, 0], look: [14, 4, 0] }],
      [.60, { lL: [.06, -.84, .40, 0], lR: [.10, -.80, -.36, 30], hips: [12, -36, 0] }],
      [.67, { root: [0, -.72, .14], kL: [.02, 0, .64], kR: [.02, 0, -.56, 40], hips: [24, -34, 0], spine: [30, 12, -6], chest: [12, 0, 0], look: [-6, 4, 0], aR: [.66, -.30, -.70], fR: [.0, -.66, .76], hR: [.05, .04, .99], aL: [.40, -.80, .46], fL: [-.30, -.20, .92], sh: [16, 4, 0] }],
      [.80, { still: 1, root: [0, -.60, .10], look: [-10, 6, 0] }]]),
    // the gate off its hinges: door out on one side, lance on the other, one goes down when the other comes up; he stamps himself round, foot after foot
    whirl: Object.assign(L(.80, [], [
      [.01, { root: [.03, -.34, 0], kL: [.06, 0, .24], kR: [.06, .26, -.20], hips: [8, 0, 5], spine: [14, 8, 0], chest: [6, 8, 4], look: [8, 26, 0], aR: [.94, -.10, .10], fR: [.96, -.04, .20], hR: [.96, .10, .20], aL: [.94, -.34, .0], fL: [.90, -.20, .30], sh: [84, 8, 0] }],
      [.20, { root: [0, -.50, 0], kL: [.06, .0, .10], kR: [.06, 0, -.16], hips: [14, 0, 0], aR: [.94, -.30, .10], fR: [.96, -.20, .20], hR: [.98, -.06, .20] }],
      [.40, { root: [-.03, -.34, 0], kL: [.06, .26, -.12], kR: [.06, 0, .16], hips: [8, 0, -5], spine: [14, 8, 0], chest: [6, 8, -4], look: [6, 26, 0], aR: [.90, -.44, .10], fR: [.94, -.34, .20], hR: [.96, -.18, .20], aL: [.98, .06, .0], fL: [.94, .16, .30], sh: [84, -8, 0] }],
      [.60, { root: [0, -.50, 0], kL: [.06, 0, .0], kR: [.06, 0, .0], hips: [14, 0, 0], aR: [.94, -.30, .10], fR: [.96, -.20, .20], hR: [.98, -.06, .20] }],
      [.80, { root: [.03, -.34, 0], kL: [.06, 0, .24], kR: [.06, .26, -.20], hips: [8, 0, 5], spine: [14, 8, 0], chest: [6, 8, 4], look: [8, 26, 0], aR: [.94, -.10, .10], fR: [.96, -.04, .20], hR: [.96, .10, .20], aL: [.94, -.34, .0], fL: [.90, -.20, .30], sh: [84, 8, 0] }]], { loop: true, hold: true, slide: true, full: true, fade: .12, lead: 0 }), { hold: false }),
    // the lance is a beam under a sagging roof and he is what holds it up there: shoved back on the hind leg, and he shoves again
    channel: Object.assign(L(.84, [[.10, 'cast']], [
      [.01, { root: [0, -.44, .16], kL: [0, 0, .66], kR: [0, 0, -.70], hips: [12, -30, 0], spine: [20, 14, -4], chest: [6, 4, 0], look: [0, 6, 0], aR: [.50, -.56, .30], fR: [.0, -.20, .97], hR: [.0, .02, .99], ...OPEN }],
      [.21, { root: [0, -.48, .0], hips: [4, -40, 0], spine: [14, 10, -8], chest: [-2, 0, 4], look: [2, 4, 0], aR: [.60, -.50, -.30], fR: [.10, -.24, .96], hR: [.04, .08, .99] }], [.42, { root: [0, -.46, .20], hips: [14, -26, 0], spine: [22, 16, -4], chest: [8, 8, 0], look: [-2, 0, 0], aR: [.48, -.52, .40], fR: [.0, -.16, .98], hR: [-.02, .0, .99] }],
      [.63, { root: [0, -.50, -.02], hips: [4, -42, 0], spine: [14, 10, -8], chest: [-2, 0, 4], look: [2, 8, 0], aR: [.60, -.46, -.34], fR: [.10, -.20, .97], hR: [.04, .06, .99] }],
      [.84, { root: [0, -.44, .16], hips: [12, -30, 0], spine: [20, 14, -4], chest: [6, 4, 0], look: [0, 6, 0], aR: [.50, -.56, .30], fR: [.0, -.20, .97], hR: [.0, .02, .99], ...OPEN }]], { loop: true, hold: true, fade: .10, lead: 0 }), { hold: false }),
  },  // every skill is one sentence with the door, the lance, or both
  skills: {
    // down behind the door, then he goes through whatever is there, legs driving under him
    'Lance Charge': L(.68, [[.08, 'whoosh'], [.15, 'hit']], [
      [.10, { ...LOAD, ...BACK, ...SHUT, root: [0, -.54, -.18], look: [6, 4, 0] }],
      [.18, { ...DRIVE, root: [0, -.40, .30], spine: [26, 10, 0], look: [-8, 0, 0], aR: [.50, -.70, .10], fR: [.02, -.10, .99], hR: [.02, -.02, 1], aL: [.78, -.62, .06], fL: [.34, -.06, .94], sh: [80, 6, 0] }],
      [.29, { still: 1, kL: [0, .06, .0], kR: [0, .22, .16], root: [0, -.34, .30] }], [.40, { still: 1, kL: [0, .12, -.50], kR: [0, 0, .62], root: [0, -.40, .30], hips: [12, 24, 0] }], [.54, { still: 1, kL: [0, .12, .40], kR: [0, 0, -.30], root: [0, -.38, .14], hips: [8, -20, 0] }]], { full: true }),
    // three times in one breath: throat, breast, knee
    'Lance Barrage': L(.78, [[.09, 'whoosh'], [.18, 'hit'], [.30, 'whoosh'], [.44, 'whoosh']], [
      [.10, { ...LOAD, ...BACK, ...OPEN }], [.18, { ...DRIVE, ...OUT, root: [0, -.30, .26], aR: [.12, .0, .99], hR: [.0, .10, .99], sh: [90, 4, 0] }],
      [.27, { hips: [8, -30, 0], chest: [6, -6, 0], aR: [.50, -.50, -.50], fR: [-.10, -.30, .95], hR: [.06, .04, 1], root: [0, -.38, .20], kL: [0, 0, .86] }], [.34, { ...OUT, hips: [12, 4, 0], chest: [10, 16, 0], root: [0, -.42, .32], kL: [0, 0, .86] }],
      [.42, { hips: [8, -30, 0], chest: [6, -6, 0], aR: [.50, -.40, -.60], fR: [-.10, -.40, .92], hR: [.06, -.06, 1], root: [0, -.46, .20] }], [.50, { hips: [16, 8, 0], spine: [22, 12, 0], chest: [14, 20, 0], aR: [.10, -.60, .80], fR: [-.04, -.40, .92], hR: [-.02, -.22, .98], root: [0, -.54, .36], kL: [0, 0, .86] }], [.62, { hips: [8, -34, 0], ...COUCH, sh: [50, 2, 0], root: [0, -.40, .10], kL: [0, .06, .62] }]]),
    // the whole length of the lance goes round at the height of their knees
    'Sweeping Cleave': L(.84, hit(.31, .15), [
      [.16, { root: [0, -.44, -.10], hips: [6, -78, 0], spine: [16, -8, -4], chest: [4, -22, 0], look: [6, 8, 0], aR: [.88, -.40, -.30], fR: [.86, -.20, -.40], hR: [.90, -.06, -.42], ...OPEN }],
      [.24, { root: [0, -.46, .10], hips: [12, -34, 0], aR: [.92, -.36, .24], fR: [.86, -.26, .44], hR: [.88, -.16, .44], sh: [100, 6, 0] }],
      [.31, { root: [0, -.50, .24], hips: [16, 10, 0], spine: [24, 12, 0], chest: [10, 18, 0], look: [8, 0, 0], aR: [.44, -.50, .75], fR: [.20, -.24, .95], hR: [.20, -.20, .96], aL: [.90, -.34, -.30], fL: [.70, .10, .40], sh: [130, 6, 0], kL: [.14, 0, .62] }],
      [.40, { root: [.02, -.48, .24], hips: [14, 34, 0], chest: [8, 30, 0], look: [6, -8, 0], aR: [-.20, -.46, .87], fR: [-.70, -.10, .70], hR: [-.86, -.04, .50], sh: [140, 0, 0], kL: [.14, 0, .62] }],
      [.58, { root: [0, -.40, .08], hips: [8, -14, 0], chest: [6, 4, 0], aR: [.40, -.60, .60], fR: [-.10, .20, .97], hR: [-.10, .36, .93], sh: [80, 2, 0], kL: [.06, .06, .54] }]]),
    // up to the sun with the point, and flicked down on them from the full height of his arm, like a line from a rod
    'Sunspear': L(.96, cast(.24, .12), [
      [.12, { ...TALL, root: [0, -.14, -.12], ...FLAG, look: [-26, 0, 0], hips: [-10, -36, 0], aR: [.60, .76, -.20], fR: [.30, .90, -.30], hR: [.12, .80, -.60], sh: [50, 0, 0] }],
      [.24, { root: [0, -.10, .30], kL: [0, 0, .56], kR: [0, .10, -.60], hips: [10, -6, 0], spine: [12, 12, 0], chest: [4, 12, 0], look: [6, 0, 0], aR: [.30, .74, .60], fR: [.06, .50, .86], hR: [.0, -.14, .99], ...OPEN }],
      [.38, { still: 1, root: [0, -.18, .32], hips: [16, 2, 0], chest: [10, 16, 0], aR: [.24, .50, .84], fR: [.0, .20, .98], hR: [.0, -.34, .94] }], [.62, { root: [0, -.30, .12], kL: [0, .05, .54], hips: [8, -24, 0], spine: [16, 14, -4], chest: [6, 4, 0], look: [2, 4, 0], aR: [.44, .10, .56], fR: [.0, .10, .98], hR: [.03, -.14, .99], sh: [74, 0, 0] }]], { out: .3 }),
    // the lance as a falling tree
    'Lance of Ruin': L(.98, hit(.34, .16), [
      [.19, { root: [0, -.20, -.16], hips: [-6, -60, 0], spine: [-2, 0, 0], chest: [-14, -14, 0], look: [4, 4, 0], aR: [.50, .84, -.16], fR: [.20, .86, -.40], hR: [.16, .74, -.64], ...OPEN, sh: [60, -10, 0], kL: [0, .08, .55] }],
      [.27, { root: [0, -.30, .12], hips: [6, -24, 0], aR: [.36, .70, .60], fR: [.06, .60, .76], hR: [.06, .70, .70], kL: [0, .05, .76] }],
      [.34, { ...DRIVE, root: [0, -.70, .24], kR: [.03, .08, -.70], hips: [28, 4, 0], spine: [36, 12, 0], chest: [22, 14, 0], look: [16, 0, 0], aR: [.20, -.56, .80], fR: [.0, -.46, .88], hR: [.02, -.20, .97], sh: [100, 6, 0] }],
      [.44, { still: 1, root: [0, -.66, .22], hR: [.02, -.08, .99], look: [0, 0, 0] }], [.54, { still: 1, root: [0, -.68, .22], hR: [.03, -.16, .98] }], [.74, { root: [0, -.40, .10], hips: [8, -34, 0], ...COUCH, sh: [48, 2, 0], kL: [0, .06, .62] }]]),
    // the door is stood on its foot and turned on it like on a hinge
    'Tower Shield': L(.92, cast(.34, .14), [
      [.17, { root: [0, -.28, -.04], hips: [2, -44, 0], chest: [-4, -4, 0], look: [-4, 4, 0], aL: [.76, -.20, .60], fL: [.10, .56, .82], sh: [30, -8, 0] }],
      [.34, { root: [0, -.22, -.16], kL: [0, 0, .30], kR: [0, 0, -.80], hips: [4, -40, 0], spine: [12, 12, 0], chest: [-6, 2, 0], look: [4, 4, 0], aL: [.26, -.84, .48], fL: [-.16, -.80, .58], sh: [-16, 6, 0], aR: [.74, -.20, -.64] }, 'i'], [.48, { still: 1, sh: [66, 5, 0], hips: [4, -24, 0], look: [2, 18, 0] }], [.62, { still: 1, root: [0, -.18, -.12], sh: [0, 4, 0], hips: [2, -44, 0], look: [0, 0, 0] }], [.74, { still: 1, root: [0, -.24, -.12], sh: [14, 4, 0] }]]),
    // the door stood shut across him; now it is torn open in their faces, hinges on the left, and they were leaning on it: back of the hand, whole arm, and the hips go round after it
    'Shield Slam': L(.80, hit(.24, .11), [
      [.12, { root: [0, -.50, -.12], hips: [12, -84, 0], spine: [22, -8, 0], chest: [10, -20, 0], look: [6, 10, 0], aL: [.06, -.60, .80], fL: [-.70, .10, .70], sh: [-24, 4, 6], aR: [.70, -.20, -.70], fR: [.20, -.60, .76], hR: [.34, .10, .94] }],
      [.24, { root: [.04, -.30, .24], hips: [2, 10, 0], spine: [6, 14, 0], chest: [-6, 20, 0], look: [0, -8, 0], aL: [.80, -.06, .60], fL: [.66, .16, .73], sh: [84, -8, -10], aR: [.80, -.30, -.52], fR: [.40, -.60, .70], hR: [.40, -.06, .92], kL: [.06, 0, .80], kR: [0, .06, -.40] }],
      [.34, { still: 1, root: [.04, -.36, .28], hips: [4, 24, 0], chest: [-6, 28, 0], sh: [112, -4, -14], kR: [0, .03, -.16] }], [.56, { root: [0, -.38, .10], hips: [7, -34, 0], spine: [18, 15, -8], chest: [5, -4, 3], ...COUCH, aL: [.74, -.66, .10], fL: [.30, -.08, .95], sh: [66, 0, 0], kL: [0, .06, .62], kR: [0, .06, -.50] }]], { out: .24 }),
    // as they stood in the old ranks: door on the ground, lance over its upper edge; something runs into it, twice, and he gives an inch and takes it back
    'Shield Wall': L(1.40, cast(.42, .2), [
      [.22, { ...TALL, root: [0, -.24, -.04], aL: [.50, .10, .86], fL: [-.16, .66, .73], sh: [14, -8, 0], look: [-6, 6, 0] }],
      [.42, { ...LOW, ...SHUT, aL: [.34, -.90, .30], fL: [-.40, -.24, .90], kL: [0, 0, .60], aR: [.72, .40, -.50], fR: [.10, .70, .30], hR: [.0, .0, 1], look: [-4, 6, 0] }],
      [.58, { still: 1, root: [0, -.50, -.10], hips: [4, -50, 0], hR: [.0, .10, .99], look: [6, 6, 0] }], [.72, { still: 1, root: [0, -.62, .10], hips: [18, -40, 0], hR: [.0, -.06, 1], look: [-6, 6, 0] }], [.88, { still: 1, root: [0, -.54, -.06], hips: [8, -48, 0], look: [0, -10, 0], hR: [.0, .06, 1] }], [1.04, { still: 1, root: [0, -.60, .06], hips: [14, -42, 0], look: [-4, 12, 0], hR: [.0, .0, 1] }]]),
    // wound up across the body, let go like a plate; it comes home by itself
    'Shield Throw': L(.80, hit(.27, .12), [
      [.14, { root: [0, -.44, -.12], hips: [6, -86, 0], spine: [18, -10, 0], chest: [6, -30, 0], look: [4, 14, 0], aL: [-.50, -.40, .76], fL: [-.94, .0, .20], sh: [-74, 10, 40], aR: [.80, -.30, -.50], fR: [.30, -.60, .74], hR: [.40, .10, .91] }],
      [.27, { root: [0, -.40, .24], hips: [8, -10, 0], spine: [12, 16, 0], chest: [4, 22, 0], look: [0, -4, 0], aL: [.50, -.10, .86], fL: [.36, .04, .93], sh: [10, 60, 40], kL: [0, 0, .74] }],
      [.38, { root: [0, -.40, .24], hips: [8, 6, 0], chest: [4, 34, 0], aL: [.96, .0, .20], fL: [.90, .20, .30], sh: [60, 40, 20], kL: [0, 0, .74] }], [.58, { root: [0, -.36, -.02], hips: [4, -44, 0], chest: [0, -6, 0], aL: [.40, -.50, .76], fL: [-.30, .30, .90], sh: [22, -14, 0] }]], { gone: { L: [.27, .56] } }),
    // rolled up small behind the door, then everything flies open
    'Bulwark Nova': L(.88, cast(.36, .16), [
      [.20, { ...LOW, root: [0, -.62, .0], look: [28, 4, 0], ...SHUT, aL: [.30, -.94, .20], aR: [.62, -.76, .20], fR: [.20, .26, .94], hR: [.30, .94, .14] }],
      [.36, { ...TALL, root: [0, -.24, .10], look: [-14, 0, 0], aL: [.94, .10, .24], fL: [.86, .36, .36], sh: [72, -14, -10], aR: [.94, .10, .24], fR: [.86, .40, .30], hR: [.80, .60, .04] }], [.52, { still: 1, root: [0, -.27, .10], hR: [.86, .50, -.06], sh: [80, -8, -12] }]]),
    // the butt goes into the ground behind his knee, the point waits at the height of a horse's breast; he looks along it, picks one, and presses the knee down
    'Spear Wall': L(1.40, cast(.42, .2), [
      [.22, { ...TALL, aR: [.60, .10, .30], fR: [.20, .40, .90], hR: [.10, .80, .60], look: [-4, 6, 0] }],
      [.42, { root: [0, -.66, -.02], kL: [0, 0, .62], kR: [0, .06, -.60], hips: [4, -44, 0], spine: [14, 12, -4], chest: [-4, 0, 0], look: [-6, 6, 0], aR: [.60, -.72, .34], fR: [-.10, -.60, .80], hR: [.02, .38, .92], ...SHUT, aL: [.36, -.90, .26], fL: [-.40, -.60, .70], sh: [22, -4, 0] }],
      [.60, { still: 1, root: [0, -.66, .04], hips: [8, -40, 0], look: [-14, -12, 0], hR: [.10, .34, .93] }], [.80, { still: 1, root: [0, -.66, -.02], hips: [2, -48, 0], look: [-12, 16, 0], hR: [-.10, .40, .91] }], [1.00, { still: 1, root: [0, -.67, .06], hips: [10, -40, 0], look: [-16, 4, 0], hR: [.0, .30, .95] }]]),
    // twice the iron door against his own breastplate: harder than that they do not hit
    'Ironclad Juggernaut': L(.98, [[.24, 'whoosh'], [.42, 'cast']], [
      [.13, { ...BACK, root: [0, -.50, -.18], hips: [10, -66, 0], spine: [20, 4, 0], chest: [8, -14, 0], look: [8, 6, 0], aL: [.36, -.84, .36], fL: [-.44, .0, .90], sh: [14, 0, 0], kL: [0, .06, .46] }],
      [.20, { still: 1, root: [0, -.44, -.04], kL: [0, .20, .60] }], [.26, { ...COUCH, root: [0, -.56, .12], hips: [22, -56, 0], spine: [32, 8, 0], chest: [14, -6, 0], look: [-14, 4, 0], aL: [.44, -.70, .56], fL: [-.30, -.04, .95], sh: [16, 10, 0], kL: [0, 0, .78] }],
      [.35, { still: 1, root: [0, -.44, .22], look: [-22, 4, 0], kR: [0, .18, -.44] }], [.42, { still: 1, root: [0, -.56, .28], hips: [24, -40, 0], look: [-20, 6, 0], kR: [0, 0, -.34], sh: [30, 12, 0] }],
      [.54, { still: 1, root: [0, -.46, .32], kL: [0, .18, .84] }], [.62, { still: 1, root: [0, -.58, .34], hips: [24, -56, 0], look: [-22, 2, 0], kL: [0, 0, .96], sh: [16, 12, 0] }], [.72, { still: 1, root: [0, -.54, .32], look: [-14, 8, 0] }], [.86, { root: [0, -.40, .10], kL: [0, .08, .62], kR: [0, .06, -.62], aL: [.62, -.74, .24], fL: [.0, -.04, .99], sh: [40, 0, 0] }]], { full: true }),
    // he shows the door to all sides, one wall after the other
    'Bastion of Ten': L(.98, cast(.38, .18), [
      [.17, { root: [0, -.36, -.04], hips: [4, -84, 0], spine: [12, -6, 0], chest: [2, -20, 0], look: [0, -30, 0], aL: [-.10, -.40, .90], fL: [-.70, .20, .70], sh: [-56, -4, 0], ...FLAG }],
      [.38, { root: [0, -.40, .10], hips: [8, 4, 0], spine: [14, 20, 0], chest: [4, 26, 0], look: [0, 44, 0], aL: [.86, -.36, .36], fL: [.60, .20, .76], sh: [104, -4, 0], hR: [.20, .96, .20] }],
      [.56, { root: [0, -.76, .06], kR: [.02, 0, -.62], hips: [10, -44, 0], spine: [22, 8, 0], chest: [6, 0, 0], look: [-10, 0, 0], aL: [.34, -.60, .72], fL: [-.40, -.24, .88], sh: [12, 8, 0], aR: [.66, -.26, -.70], fR: [.0, -.40, .91], hR: [.16, .16, .97] }], [.72, { still: 1, root: [0, -.73, .08], look: [-12, 8, 0], sh: [14, 5, 0] }]]),
    // the door goes up as high as he can lift it and into the ground with everything he weighs; then he climbs up behind it, slowly, tower after tower, till he stands over his own wall and looks down into the streets
    'Living Fortress': A(2.00, [[.24, 'whoosh'], [.42, 'cast']], [
      [.14, { root: [0, -.56, -.06], hips: [16, -50, 0], spine: [26, 12, -6], chest: [10, -4, 0], look: [16, 10, 0], aL: [.40, -.88, .30], fL: [-.20, -.60, .76], sh: [16, 10, 0], aR: [.66, -.60, -.40], fR: [.20, -.70, .60], hR: [.20, -.20, .96] }],
      [.29, { root: [0, .10, .0], kL: [0, 0, .30, 40], kR: [.02, 0, -.40, 40], hips: [-10, -40, 0], spine: [-4, 12, 0], chest: [-20, 4, 0], look: [-20, 6, 0], aL: [.44, .80, .50], fL: [.0, .94, .40], sh: [16, -26, 0], aR: [.80, -.40, -.30], fR: [.70, -.40, .50], hR: [.70, .10, .70] }],
      [.43, { root: [0, -.74, .16], kL: [.02, 0, .56], kR: [.04, 0, -.50, 60], hips: [26, -36, 0], spine: [30, 12, -4], chest: [14, 0, 0], look: [10, 6, 0], aL: [.34, -.50, .80], fL: [-.40, -.22, .89], sh: [12, 4, 0], aR: [.84, -.20, -.40], fR: [.80, .10, .0], hR: [.80, .36, .30] }],
      [.60, { still: 1, root: [0, -.66, .12], look: [20, 6, 0], hips: [22, -36, 0] }], [.84, { root: [0, -.44, .06], kL: [.02, 0, .50], kR: [.02, 0, -.50, 20], hips: [8, -34, 0], spine: [18, 12, -2], chest: [2, 4, 0], look: [6, 24, 0], aL: [.44, -.76, .60], fL: [-.40, -.50, .80], sh: [14, 2, 0], aR: [.80, -.50, -.10], fR: [.70, -.10, .50], hR: [.46, .80, .30] }],
      [1.14, { still: 1, root: [0, -.12, -.02], kR: [.02, 0, -.40, 0], kL: [.02, 0, .34], hips: [-4, -24, 0], spine: [2, 12, 0], chest: [-14, 6, 0], look: [14, 16, 0], hR: [.26, .95, .10], aL: [.40, -.90, .40], fL: [-.30, -.56, .76] }],
      [1.36, { still: 1, root: [-.03, -.04, -.02], hips: [-4, -36, 0], look: [16, -30, 0], chest: [-18, -14, 2] }], [1.62, { still: 1, root: [.02, -.14, .0], hips: [-2, -20, 0], look: [4, 18, 0], chest: [-8, 14, -2] }]]),
    // he raps on empty iron with the guard of the lance, twice; the second time something in there raps back, and he starts, and steps aside and nods it to its place
    'Squire Knight': L(1.30, [[.22, 'whoosh'], [.42, 'cast']], [
      [.14, { root: [.08, -.44, .06], hips: [16, -20, 8], spine: [26, 14, 6], chest: [8, 4, 4], look: [18, -16, 0], aR: [.66, .10, .50], fR: [.10, .50, .86], hR: [.70, .60, .20], aL: [.80, -.54, .10], fL: [.44, .0, .90], sh: [60, -5, 0] }],
      [.24, { still: 1, root: [.08, -.54, .10], aR: [.50, -.50, .70], fR: [.06, -.36, .93], hR: [.80, .40, .30] }], [.32, { still: 1, root: [.08, -.44, .06], aR: [.60, .10, .60], fR: [.10, .44, .89], hR: [.70, .60, .20] }],
      [.42, { still: 1, root: [.08, -.56, .12], aR: [.50, -.56, .66], fR: [.06, -.44, .90], hR: [.80, .36, .30], look: [22, -16, 0] }],
      [.58, { root: [-.04, -.26, -.12], hips: [0, -40, 0], spine: [8, 6, 0], chest: [-6, -10, 0], look: [2, -34, -6], aR: [.52, -.84, .14], fR: [.34, -.70, .62], hR: [.06, .99, .06], aL: [.92, -.30, -.24], fL: [.76, .10, .64], sh: [100, 0, 0] }],
      [.74, { still: 1, root: [-.08, -.34, -.14], hips: [8, -38, 0], spine: [16, 6, 0], look: [26, -30, -6], sh: [88, 0, 0], hR: [.20, .96, .20] }], [.92, { still: 1, root: [-.06, -.24, -.10], hips: [0, -42, 0], spine: [6, 6, 0], look: [-8, -26, -4], aL: [.80, -.42, .20], sh: [70, 0, 0], hR: [.04, .99, .02] }],
      [1.08, { still: 1, root: [-.02, -.32, .0], hips: [4, -46, 0], look: [2, -6, 0], aL: [.70, -.62, .20], fL: [.24, -.06, .96], sh: [54, 0, 0], aR: [.62, -.60, -.20], fR: [.10, -.70, .70], hR: [.06, .60, .80] }]]),
    // the lance is stood in the ground beside him, he has no more need of it; and the door, that has kept everything out for eight hundred years, is laid flat before him and is a table: sit, eat; and he bows his head over the bread
    'Bread and Banner': L(1.40, cast(.40, .2), [
      [.18, { root: [0, -.20, .02], kL: [0, 0, .40], kR: [0, 0, -.44], hips: [0, -24, 0], spine: [8, 12, 0], chest: [-6, 4, 0], look: [4, 10, 0], aR: [.90, -.10, .20], fR: [.60, .50, .60], hR: [.02, .99, .04], aL: [.60, -.50, .62], fL: [-.10, .36, .93], sh: [16, 24, 0] }],
      [.40, { root: [0, -.34, .02], hips: [6, -8, 0], spine: [14, 8, 0], chest: [0, 4, 0], look: [22, 4, 0], aR: [.90, -.42, .10], fR: [.66, .0, .75], hR: [.02, .99, .04], aL: [.42, -.60, .68], fL: [-.30, .10, .95], sh: [4, 74, 0] }],
      [.62, { still: 1, root: [0, -.42, .02], hips: [14, -6, 0], spine: [22, 8, 0], chest: [6, 4, 0], look: [40, 2, 0], sh: [4, 80, 0], hR: [.04, .99, .10] }], [.86, { still: 1, root: [0, -.38, .02], hips: [10, -10, 0], look: [30, -8, 0], sh: [4, 78, 0] }],
      [1.10, { root: [0, -.32, .02], hips: [6, -34, 0], spine: [16, 14, -6], chest: [2, -2, 2], look: [-2, 2, 0], aL: [.62, -.66, .42], fL: [.10, .06, .98], sh: [38, 16, 0], aR: [.76, -.44, -.20], fR: [.30, -.30, .90], hR: [.06, .60, .80] }]]),
    // the lance goes into the ground with its butt and stays standing till they have seen it
    'War Banner': L(1.0, cast(.42, .18), [
      [.21, { ...TALL, root: [0, -.10, .02], look: [-10, 0, 0], aR: [.40, .90, .16], fR: [.14, .98, .10], hR: [.06, .99, .06], sh: [48, 0, 0] }],
      [.42, { ...LOW, root: [0, -.62, .06], look: [6, 0, 0], aR: [.60, -.72, .34], fR: [.30, -.84, .44], hR: [.06, .99, .10], sh: [50, 8, 0] }], [.64, { still: 1, look: [-12, 6, 0], hR: [.12, .99, .04] }]]),
    // the captain was only lying down: feet together before the tomb, three raps on the lid with the butt, each harder, and at the third he steps back from what opens and shows it the way with the point
    'Knight Captain': L(1.30, [[.20, 'whoosh'], [.42, 'cast']], [
      [.12, { root: [0, -.06, .06], kL: [0, 0, .20], kR: [0, 0, -.16], hips: [-2, -10, 0], spine: [6, 8, 0], chest: [-8, 2, 0], look: [16, 0, 0], aR: [.40, .10, .90], fR: [.0, .50, .86], hR: [.0, .99, .10], aL: [.76, -.62, .0], fL: [.40, -.30, .86], sh: [70, 0, 0] }],
      [.19, { still: 1, root: [0, -.14, .08], aR: [.36, -.30, .90], fR: [.0, -.10, .99] }], [.26, { still: 1, root: [0, -.04, .06], aR: [.40, .20, .88], fR: [.0, .56, .82] }], [.32, { still: 1, root: [0, -.16, .08], aR: [.36, -.34, .88], fR: [.0, -.14, .99] }], [.37, { still: 1, root: [0, .0, .06], aR: [.40, .40, .82], fR: [.0, .70, .70], chest: [-14, 2, 0] }],
      [.43, { still: 1, root: [0, -.24, .10], hips: [10, -10, 0], chest: [4, 2, 0], aR: [.36, -.46, .82], fR: [.0, -.26, .96] }], [.60, { still: 1, root: [0, -.20, .06], look: [20, 6, 0] }],
      [.76, { root: [0, -.26, -.20], kL: [0, 0, .26], kR: [0, 0, -.66], hips: [-6, -24, 0], spine: [6, 10, 0], chest: [-12, 0, 0], look: [-6, 0, 0], aR: [.66, .30, .10], fR: [.30, .50, .80], hR: [.06, .60, .80], aL: [.60, -.60, .40], fL: [.0, .10, .98], sh: [40, -6, 0] }], [.90, { root: [0, -.30, .06], kL: [0, 0, .56], kR: [0, 0, -.66], hips: [4, -4, 0], spine: [8, 12, 0], chest: [-4, 10, 0], look: [-4, 0, 0], aR: [.20, .10, .97], fR: [.0, .16, .98], hR: [-.02, .10, .99], aL: [.86, -.44, .0], fL: [.60, .0, .80], sh: [78, 0, 0] }, 'i'], [1.04, { still: 1, root: [0, -.33, .10], hR: [-.02, .05, .99], chest: [-2, 14, 0] }]]),
    // the heel digs itself in; the shoulder goes against the wood, and once more
    'Hold the Line': L(1.05, cast(.42, .2), [
      [.08, { fR: [.60, .16, .60], aR: [.76, -.20, -.60], hR: [.26, .16, .95] }], [.16, { root: [0, -.36, .08], hips: [10, -60, 0], kR: [0, .10, -.62], look: [6, 4, 0], aR: [.96, -.06, -.28], fR: [.74, .50, .45], hR: [-.04, .02, .99], ...SHUT, aL: [.40, -.86, .32], fL: [-.40, -.44, .80] }], [.28, { still: 1, root: [0, -.48, -.04], kR: [0, 0, -.96], hips: [10, -66, 0], spine: [18, 4, 0], chest: [-2, -8, 0], look: [-2, 4, 0] }],
      [.42, { still: 1, root: [0, -.46, .22], look: [-4, 4, 0], aL: [.34, -.70, .62], fL: [-.30, -.34, .89], sh: [12, 12, 0] }], [.55, { still: 1, root: [0, -.50, .02], aL: [.40, -.86, .32], fL: [-.40, -.44, .80], sh: [12, 0, 0] }], [.68, { still: 1, root: [0, -.46, .22], aL: [.34, -.70, .62], fL: [-.30, -.34, .89], sh: [12, 12, 0] }]]),
    // breath, and then over the edge of the door with the whole upper body
    'Shout of Valor': L(.98, [[.18, 'whoosh'], [.34, 'roar'], [.36, 'cast']], [
      [.20, { ...TALL, root: [0, -.24, -.16], chest: [-18, -4, 0], look: [-16, 4, 0], aR: [.80, -.50, -.40], fR: [.50, -.50, .60], hR: [.60, -.04, .80], aL: [.70, -.60, .30], fL: [.20, .10, .97], sh: [50, -8, 0] }],
      [.36, { root: [0, -.44, .32], hips: [22, -30, 0], spine: [34, 12, 0], chest: [10, 8, 0], look: [-24, 0, 0], aR: [.86, -.50, -.10], fR: [.80, -.50, .20], hR: [.62, -.30, .72], aL: [.80, -.58, -.16], fL: [.50, -.10, .86], sh: [92, 4, 0], kL: [0, 0, .84] }], [.50, { still: 1, root: [.02, -.40, .28], look: [-24, 18, 4], chest: [4, 4, 0] }], [.70, { still: 1, root: [-.02, -.45, .32], look: [-24, -16, -4], chest: [11, 12, 0], hR: [.70, -.26, .66] }]]),
    // both fists on the bars of a portcullis: he hangs from it with his knees drawn up, pulls, and it comes down with him; on one knee, the lance driven in like the last bar
    'Valiant Leap': A(1.24, [[.14, 'jump'], [.48, 'whoosh']], [
      [.11, { root: [0, -.60, .0], kL: [0, 0, .40], kR: [0, 0, -.44], hips: [18, -30, 0], spine: [26, 12, -4], chest: [6, 2, 0], look: [-24, 4, 0], aR: [.70, -.66, .20], fR: [.40, -.10, .90], hR: [.60, .60, .50], aL: [.70, -.66, .20], fL: [.30, .10, .94], sh: [40, -10, 0] }],
      [.26, { root: [0, .06, .04], lL: [.04, -.90, -.10], lR: [.04, -.90, -.10], hips: [-4, -10, 0], spine: [0, 4, 0], chest: [-14, 0, 0], look: [-44, 0, 0], aR: [.40, .90, .10], fR: [.20, .97, .10], hR: [.0, .99, .10], aL: [.86, .40, -.10], fL: [.66, .70, .10], sh: [76, -20, 0] }],
      [.42, { still: 1, lL: [.10, -.24, .56, 20], lR: [.10, -.24, .56, 20], hips: [-18, 0, 0], spine: [16, 0, 0], chest: [0, 0, 0], look: [-20, 0, 0], hR: [.0, -.20, .98] }],
      [.58, { lL: [.06, -.70, .56, 0], lR: [.10, -.90, -.10, 20], hips: [6, -10, 0], spine: [14, 4, 0], chest: [2, 0, 0], look: [20, 0, 0], aR: [.40, .50, .76], fR: [-.10, .50, .86], hR: [.0, -.70, .71], aL: [.86, .06, .44], fL: [.50, .36, .78], sh: [66, -16, 0] }],
      [.70, { root: [0, -.80, .14], kL: [.02, 0, .60], kR: [.04, .04, -.40, 70], hips: [24, -14, 0], spine: [32, 8, 0], chest: [16, 4, 0], look: [6, 0, 0], aR: [.44, .10, .89], fR: [-.10, .10, .99], hR: [.0, -.36, .93], aL: [.76, -.46, .30], fL: [.40, -.10, .91], sh: [60, 0, 0] }],
      [.86, { still: 1, root: [0, -.74, .14], look: [-14, 0, 0] }], [1.02, { root: [0, -.44, .04], kL: [0, 0, .52], kR: [0, 0, -.66], hips: [8, -40, 0], spine: [20, 16, -8], chest: [4, -6, 4], look: [4, 6, 0], aR: [.66, -.40, .0], fR: [.0, -.50, .86], hR: [.04, -.10, .99], aL: [.70, -.70, .10], fL: [.26, -.20, .94], sh: [54, -5, -3] }]]),
    // before the round table nobody stands: the door is grounded, he goes down on the hind knee behind it and lays his brow against the shaft; then up, to all four sides
    'Knights of the Round': A(1.60, [[.20, 'whoosh'], [.42, 'cast']], [
      [.18, { root: [0, -.10, .0], kL: [0, 0, .20], kR: [.02, 0, -.20], hips: [8, 10, 0], spine: [14, 6, 0], chest: [2, 10, 0], look: [16, -10, 0], aR: [.40, -.60, .70], fR: [-.30, -.10, .94], hR: [-.90, .36, .20], aL: [.90, -.40, .10], fL: [.80, -.20, .50], sh: [90, 0, 0] }],
      [.42, { root: [0, -.84, .0], kL: [.02, 0, .44], kR: [.04, .04, -.46, 70], hips: [12, -8, 0], spine: [30, 4, 0], chest: [16, 2, 0], look: [40, -4, 0], aR: [.40, -.44, .80], fR: [-.36, .30, .88], hR: [.02, .99, -.10], aL: [.56, -.46, .56], fL: [.10, -.16, .98], sh: [34, 4, 0] }],
      [.60, { still: 1, root: [0, -.80, .0], look: [54, -4, 0], spine: [38, 4, 0], chest: [20, 2, 0] }], [.80, { still: 1, root: [0, -.82, .02], look: [22, 0, 0], spine: [22, 4, 0], chest: [8, 2, 0] }],
      [1.06, { root: [0, -.20, .02], kL: [.02, 0, .40], kR: [.02, 0, -.40, 20], hips: [2, -20, 0], spine: [6, 10, 0], chest: [-6, 6, 0], look: [-2, 26, 0], aR: [.56, -.20, .76], fR: [.10, .40, .90], hR: [.04, .99, .06], aL: [.80, -.50, .20], fL: [.40, -.20, .90], sh: [60, 0, 0] }], [1.26, { still: 1, root: [0, -.24, .02], hips: [2, -34, 0], look: [-2, -26, 0], hR: [.20, .95, .20] }]]),
    // he comes out from behind his door, sinks before those he has buried, and is lifted: off his heels, off his toes, breast first, the lance down and the door open; then the ground has him back, and he is heavier than he was
    "Hero's Ascension": A(1.95, [[.30, 'whoosh'], [.42, 'cast']], [
      [.07, { root: [0, -.30, .0], hips: [10, -30, 0], spine: [22, 12, -4], aR: [.70, -.50, .20], fR: [.40, -.10, .91], hR: [.50, .16, .85], aL: [.66, -.70, .10], fL: [.30, -.30, .90], sh: [60, 0, 0] }], [.18, { root: [0, -.58, .0], kL: [0, 0, .30], kR: [.02, 0, -.40, 50], hips: [18, -10, 0], spine: [30, 8, 0], chest: [18, 2, 0], look: [44, 0, 0], aR: [.56, -.80, .10], fR: [.20, -.70, .68], hR: [.60, -.10, .80], aL: [.60, -.80, .0], fL: [.30, -.76, .50], sh: [70, 10, 0] }],
      [.44, { root: [0, .13, .02], kL: [.02, 0, .06, 62], kR: [.04, 0, -.16, 66], hips: [-8, 0, 0], spine: [-4, 4, 0], chest: [-24, 2, 0], look: [-36, 0, 0], aR: [.86, -.46, -.10], fR: [.84, -.44, .30], hR: [.80, -.50, .30], aL: [.86, -.46, -.10], fL: [.84, -.36, .30], sh: [96, -10, 0] }],
      [.68, { still: 1, root: [.02, .17, .02], hips: [-10, 12, 3], look: [-40, 8, 0], kL: [.02, 0, .06, 68], kR: [.04, 0, -.16, 70], aR: [.92, -.26, -.10], fR: [.92, -.20, .30], aL: [.92, -.26, -.10], fL: [.92, -.16, .30] }],
      [.92, { still: 1, root: [-.02, .15, .02], hips: [-8, -12, -3], look: [-34, -8, 0], kL: [.02, 0, .06, 66], kR: [.04, 0, -.16, 70], aR: [.90, -.36, -.10], aL: [.90, -.36, -.10] }],
      [1.14, { root: [0, -.66, .06], kL: [.10, 0, .40], kR: [.14, 0, -.40], hips: [20, 0, 0], spine: [26, 8, 0], chest: [10, 4, 0], look: [-12, 0, 0], aR: [.84, -.44, .20], fR: [.60, -.16, .76], hR: [.80, .0, .60], aL: [.80, -.56, .20], fL: [.50, -.20, .84], sh: [70, 0, 0] }],
      [1.34, { still: 1, root: [0, -.50, .04], look: [-14, 10, 0], hips: [12, -10, 0], hR: [.50, .60, .62] }], [1.56, { hR: [.20, .60, .76], still: 1, root: [0, -.30, .0], hips: [2, -30, 0], spine: [14, 12, -4], chest: [-6, 0, 0], look: [-8, 0, 0] }]]),
    // over the edge of the door, from the shoulder, into the face
    'Radiant Thrust': L(.70, hit(.24, .11), [
      [.12, { root: [0, -.26, -.16], hips: [0, -70, 0], spine: [4, -8, 0], chest: [-8, -20, 0], look: [0, 6, 0], ...OVER, sh: [18, 2, 0] }],
      [.24, { root: [0, -.24, .30], hips: [8, -6, 0], spine: [12, 12, 0], chest: [6, 16, 0], look: [2, 0, 0], aR: [.26, .40, .88], fR: [.02, .20, .98], hR: [.0, -.12, .99], aL: [.84, -.50, -.20], fL: [.50, .10, .86], sh: [90, 4, 0], kL: [0, 0, .72], kR: [0, .04, -.52] }],
      [.34, { still: 1, root: [0, -.26, .34], chest: [8, 22, 0], hR: [-.02, -.16, .99] }], [.48, { root: [0, -.32, .06], hips: [4, -44, 0], aR: [.72, .10, -.40], fR: [.20, .60, .70], hR: [.06, .06, .99], kL: [0, .06, .60] }]]),
    // flat out of the hip, like a stone over water: the whole man lies over to the left with it and the lance goes up behind him to hold the balance
    'Shield Disc': L(.80, hit(.22, .11), [
      [.11, { root: [.06, -.44, -.10], hips: [4, 10, -10], spine: [16, 20, -6], chest: [4, 30, -4], look: [4, -22, 6], aL: [.86, -.30, -.40], fL: [.90, .0, .0], sh: [110, 10, -50], aR: [.70, -.20, .50], fR: [.20, -.10, .96], hR: [.10, .10, .99] }],
      [.22, { root: [-.10, -.52, .16], hips: [6, -50, 22], spine: [10, -4, 16], chest: [2, -10, 14], look: [2, 6, -30], aL: [.50, -.10, .86], fL: [.20, .06, .97], sh: [0, 70, 0], kL: [.06, 0, .66], aR: [.86, .40, -.40], fR: [.80, .56, -.30], hR: [.70, .60, -.40] }],
      [.36, { still: 1, root: [-.12, -.48, .14], hips: [6, -76, 24], aL: [-.20, .20, .96], fL: [-.50, .30, .80], look: [2, 10, -30] }], [.56, { root: [0, -.40, .02], hips: [8, -50, 0], spine: [18, 12, -8], chest: [4, -10, 2], look: [4, 6, 0], aL: [.40, -.56, .72], fL: [-.40, .30, .86], sh: [20, -12, 0], kL: [0, .05, .60], aR: [.66, -.20, -.60], fR: [.20, -.40, .80], hR: [.10, .20, .97] }]], { gone: { L: [.22, .50] } }),
    // three flicks upward from the wrist: they come down where he looks
    'Sunlance Volley': L(.82, [[.11, 'whoosh'], [.22, 'cast'], [.34, 'whoosh'], [.46, 'whoosh']], [
      [.12, { root: [0, -.46, -.08], hips: [10, -60, 0], aR: [.60, -.70, -.20], fR: [.0, -.50, .86], hR: [.06, -.06, .99], sh: [48, 4, 0] }], [.22, { root: [0, -.28, .12], hips: [2, -30, 0], spine: [8, 14, 0], chest: [-8, 4, 0], look: [-10, 0, 0], aR: [.50, .0, .86], fR: [.10, .60, .79], hR: [.16, .70, .69], sh: [56, 0, 0] }],
      [.29, { still: 1, fR: [.06, .20, .98], hR: [.06, .30, .95], root: [0, -.34, .06] }], [.35, { still: 1, fR: [.10, .60, .79], hR: [-.10, .72, .68], root: [0, -.28, .12] }], [.42, { still: 1, fR: [.06, .20, .98], hR: [.02, .30, .95], root: [0, -.34, .06] }], [.48, { still: 1, fR: [.10, .66, .74], hR: [.04, .80, .60], root: [0, -.26, .14] }]]),
    // the point scratches a line in the stones; behind it goes the door
    'Holy Bastion': L(1.10, cast(.42, .22), [
      [.18, { root: [0, -.42, -.04], hips: [10, -70, 0], spine: [22, 0, 0], chest: [10, -10, 0], look: [22, -20, 0], ...OPEN, aL: [.90, .10, .20], fL: [.80, .30, .40], aR: [.86, -.50, .0], fR: [.60, -.50, .60], hR: [.70, -.26, .66] }], [.36, { still: 1, root: [0, -.36, .0], hips: [20, 0, 0], spine: [28, 6, 0], chest: [14, 24, 0], look: [22, 16, 0], aR: [.30, -.60, .74], fR: [-.10, -.40, .90], hR: [-.50, -.26, .82], sh: [110, 4, 0] }],
      [.44, { still: 1, hR: [-.60, .0, .80] }], [.62, { ...LOW, look: [0, 4, 0], aL: [.36, -.90, .24], fL: [-.30, -.38, .87], sh: [12, 7, 0], ...COUCH }], [.76, { still: 1, sh: [14, 3, 0] }]]),
    // he goes through the roof of the king's tent with the door under him: crouched on it like a boy on a sledge, lance over his head, and it is the door that arrives; then he gets off it and picks it up
    'Phalanx Leap': A(1.34, [[.14, 'jump'], [.50, 'whoosh']], [
      [.11, { root: [0, -.54, .10], kL: [0, 0, .60], kR: [0, 0, -.44], hips: [26, -40, 0], spine: [26, 12, -4], chest: [8, 0, 0], look: [-10, 6, 0], aR: [.80, -.10, -.50], fR: [.70, .20, -.40], hR: [.60, .60, -.20], ...SHUT }],
      [.26, { root: [0, .04, .06], lL: [.10, -.50, .60, 0], lR: [.10, -.40, .60, 0], hips: [-6, -20, 0], spine: [16, 8, 0], chest: [4, 2, 0], look: [10, 0, 0], aR: [.60, .76, -.10], fR: [.50, .86, .0], hR: [.40, .70, .60], aL: [.40, -.60, .70], fL: [-.20, -.70, .70], sh: [10, 40, 0] }],
      [.33, { lL: [.18, -.24, .40, 0], lR: [.18, -.20, .40, 0], aL: [.36, -.50, .80], fL: [-.20, -.50, .84], sh: [6, 58, 0] }], [.40, { lL: [.24, -.20, .52, 0], lR: [.24, -.20, .52, 0], hips: [10, 0, 0], spine: [34, 4, 0], chest: [16, 0, 0], look: [30, 0, 0], aR: [.60, .80, -.20], fR: [.50, .86, -.10], hR: [.80, .50, .20], aL: [.24, -.90, .40], fL: [-.30, -.90, .20], sh: [0, 84, 0] }],
      [.60, { still: 1, lL: [.24, -.28, .50, 0], lR: [.24, -.28, .50, 0], hips: [6, 0, 0], hR: [.60, .10, .76] }],
      [.67, { root: [0, -.78, .06], kL: [.10, .02, .24], kR: [.12, .02, .10], hips: [26, 0, 0], spine: [36, 4, 0], chest: [18, 0, 0], look: [-6, 0, 0], aR: [.80, .30, -.20], fR: [.80, .40, .10], hR: [.90, .10, .30], aL: [.24, -.92, .30], fL: [-.20, -.90, .30], sh: [0, 80, 0] }],
      [.84, { still: 1, root: [0, -.70, .06], look: [-16, 0, 0] }], [1.04, { root: [0, -.40, -.06], kL: [0, 0, .40], kR: [0, 0, -.70], hips: [6, -30, 0], spine: [20, 14, -4], chest: [4, 0, 0], look: [2, 4, 0], aR: [.70, -.20, -.40], fR: [.30, -.30, .80], hR: [.20, .10, .97], aL: [.50, -.70, .50], fL: [-.10, .10, .98], sh: [30, 10, 0] }]]),
    // he knocks at the sky till it opens: once from the shoulder, once with the knee up and all his height, and what comes loose he drags down with him
    'Spear Rain': A(1.35, [[.16, 'whoosh'], [.44, 'cast']], [
      [.13, { ...TALL, root: [0, -.10, .0], look: [-30, 0, 0], aR: [.50, .84, .10], fR: [.20, .96, .10], hR: [.06, .99, .06], sh: [40, 0, 0], aL: [.70, -.66, .10], fL: [.26, -.10, .94] }],
      [.27, { root: [0, -.50, .0], kL: [.02, 0, .40], kR: [.02, 0, -.40], hips: [6, -30, 0], spine: [12, 12, 0], chest: [0, 0, 0], look: [-34, 0, 0], aR: [.80, -.40, .20], fR: [.40, .80, .30], hR: [.06, .99, .06], sh: [40, 0, 0], aL: [.60, -.80, .10], fL: [.10, -.10, .97] }],
      [.44, { root: [0, .12, .06], kL: [0, 0, .20, 45], lR: [.10, -.34, .60, 40], hips: [-10, -4, 0], spine: [-4, 10, 0], chest: [-20, 8, 0], look: [-50, 0, 0], aR: [.30, .95, .06], fR: [.04, .99, .04], hR: [.0, .99, .06], aL: [.86, -.40, -.20], fL: [.70, -.50, .40], sh: [80, 0, 0] }],
      [.62, { root: [.0, -.60, .30], kL: [0, 0, .10, 20], kR: [.06, 0, .72], hips: [26, 20, 0], spine: [26, 10, 0], chest: [12, 14, 0], look: [-10, -6, 0], aR: [.56, -.36, .75], fR: [.14, -.56, .82], hR: [-.24, -.19, .95], aL: [.84, -.10, -.50], fL: [.80, -.10, -.40], sh: [100, 0, 0] }],
      [.80, { still: 1, root: [.0, -.56, .30], look: [-26, -6, 0], hips: [22, 16, 0] }], [1.04, { root: [0, -.36, .06], kL: [0, 0, .40], kR: [.02, 0, -.40], hips: [6, -36, 0], spine: [18, 14, -6], chest: [2, -4, 2], look: [0, 6, 0], aR: [.64, -.36, -.40], fR: [.0, -.60, .80], hR: [.04, .04, .99], aL: [.72, -.70, .06], fL: [.28, -.14, .95], sh: [54, -5, -4] }]]),
    // the troop rides: the lance goes round over his head once and falls forward, that way, and he is in the saddle again and goes with the horse, knees, back and neck, for as long as they ride over the place
    'Solar Lancestorm': L(1.60, [[.24, 'roar'], [.44, 'cast']], [
      [.16, { ...TALL, root: [0, -.10, -.08], kL: [0, .20, .36], hips: [-10, -30, 0], chest: [-18, 4, 0], look: [-20, 4, 0], aR: [.70, .70, -.10], fR: [.60, .80, -.20], hR: [.76, .40, -.50], aL: [.76, -.64, .10], fL: [.30, -.10, .94], sh: [66, 4, 0] }],
      [.30, { still: 1, kL: [0, .26, .40], hR: [-.60, .50, -.60], aR: [.50, .86, .0], fR: [.10, .98, -.10] }],
      [.44, { root: [0, -.54, .24], kL: [.10, 0, .70], kR: [.10, 0, -.60], hips: [16, -10, 0], spine: [22, 12, 0], chest: [8, 10, 0], look: [-8, 0, 0], aR: [.40, .30, .86], fR: [.10, .20, .97], hR: [.0, .06, .99], aL: [.80, -.60, -.10], fL: [.35, -.10, .93], sh: [84, 6, 0] }],
      [.56, { still: 1, root: [0, -.38, .14], hips: [4, -14, 0], chest: [-2, 8, 0], look: [-2, 0, 0], hR: [.0, .16, .98] }], [.68, { still: 1, root: [0, -.60, .24], hips: [18, -10, 0], chest: [10, 10, 0], look: [-10, 0, 0], hR: [.0, .0, .99] }],
      [.80, { still: 1, root: [0, -.38, .14], hips: [4, -14, 0], chest: [-2, 8, 0], look: [-2, 10, 0], hR: [.06, .16, .98] }], [.92, { still: 1, root: [0, -.60, .24], hips: [18, -10, 0], chest: [10, 10, 0], look: [-10, 10, 0], hR: [.06, .0, .99] }],
      [1.04, { still: 1, root: [0, -.38, .14], hips: [4, -16, 0], chest: [-2, 6, 0], look: [-2, -6, 0], hR: [.0, .16, .98] }], [1.16, { still: 1, root: [0, -.56, .20], hips: [16, -16, 0], chest: [8, 6, 0], look: [-8, -6, 0], hR: [.0, .02, .99] }], [1.36, { root: [0, -.38, .04], kL: [0, 0, .52], kR: [0, 0, -.72], hips: [6, -40, 0], spine: [20, 16, -8], chest: [3, -6, 4], look: [3, 4, 0], aR: [.60, -.20, .10], fR: [.0, -.50, .86], hR: [.04, .02, .99], aL: [.70, -.70, .10], fL: [.24, -.14, .95], sh: [48, -5, -4] }]]),
    // the salute, as at the grave of a king; then the heel comes down
    'Paragon Form': L(1.26, cast(.42, .16), [
      [.20, { root: [0, -.34, -.12], kL: [.03, .04, .30], kR: [.05, 0, -.44], hips: [8, -40, 0], spine: [18, 12, 0], chest: [6, 0, 0], look: [14, 0, 0], aR: [.56, -.80, .10], fR: [.10, .10, .98], hR: [.16, .80, .56], aL: [.74, -.66, .16], fL: [.24, -.14, .96], sh: [56, 4, 0] }], [.32, { still: 1, kL: [.02, .16, .44], root: [0, -.22, .10] }],
      [.42, { root: [0, -.10, .36], kL: [.02, 0, .44], kR: [.05, .05, -.22], hips: [0, -24, 0], spine: [2, 12, 0], chest: [-14, 6, 0], look: [-20, 0, 0], aR: [.40, .90, .10], fR: [.06, .99, .04], hR: [.02, .99, .04], aL: [.80, -.60, -.10], fL: [.40, -.10, .91], sh: [84, 6, 0] }], [.58, { still: 1, root: [.02, -.13, .34], chest: [-9, 6, 0], look: [-15, 4, 0] }], [.76, { still: 1, root: [-.01, -.10, .35], chest: [-15, 6, 0], look: [-20, 8, 0] }], [.98, { root: [0, -.24, .14], kL: [.01, .05, .46], kR: [.02, 0, -.50], hips: [4, -36, 0], spine: [12, 14, -4], chest: [0, 0, 2], look: [-2, 6, 0], aR: [.66, .10, .10], fR: [.20, .30, .90], hR: [.06, .50, .86], aL: [.76, -.64, .06], fL: [.32, -.14, .93], sh: [66, 0, 0] }]], { full: true, out: .3 }),
    // the point goes into a keyhole as big as a gate; then he turns the key: elbow up, shoulder over, the whole man goes round with the bit
    'Lance of Light': L(1.20, [[.10, 'whoosh'], [.20, 'cast']], [
      [.10, { root: [0, -.40, -.16], hips: [4, -64, 0], spine: [12, 6, -8], chest: [0, -12, 4], look: [0, 10, 0], aR: [.80, .10, -.60], fR: [.10, -.10, .99], hR: [.04, .02, .99], ...SHUT }],
      [.20, { root: [0, -.42, .34], kL: [0, 0, .86], kR: [0, 0, -.70], hips: [12, -8, 0], spine: [16, 14, 0], chest: [8, 12, 0], look: [-2, 0, 0], aR: [.16, -.06, .98], fR: [.0, .0, 1], hR: [.0, .02, .99], ...OPEN }],
      [.36, { still: 1, root: [.04, -.36, .36], hips: [10, 0, -12], chest: [6, 16, -12], look: [0, 0, 10], aR: [.24, -.02, .97], fR: [-.03, -.03, .99], hR: [.01, -.01, .99] }], [.52, { still: 1, root: [.08, -.46, .34], hips: [14, 4, -18], chest: [10, 18, -18], look: [4, 0, 16], aR: [.34, .02, .94], fR: [-.06, -.06, .99], hR: [.02, -.03, .99] }],
      [.76, { still: 1, root: [.03, -.42, .24], hips: [10, -10, -8], chest: [6, 8, -8], look: [2, 4, 6], aR: [.38, -.14, .91], fR: [-.06, -.10, .99] }], [.94, { still: 1, root: [.01, -.40, .12], hips: [8, -28, -3], chest: [4, 0, -2], look: [2, 4, 2], aR: [.56, -.46, .30], fR: [-.06, -.20, .97], sh: [66, 0, 0] }]], { strain: 9, out: .3 }),
    // hand over hand: he hauls the bridge chain in over his shoulder, a jerk of the whole back for every link, and the lance runs out and in beside his cheek like the bolt of a loom
    'Storm Lance': L(1.30, [[.10, 'whoosh'], [.20, 'cast']], [
      [.10, { root: [0, -.26, -.14], hips: [-4, -60, 0], spine: [8, 10, -6], chest: [-10, -6, 0], look: [0, 6, 0], aR: [.80, .40, -.50], fR: [.10, .60, .60], hR: [.10, -.02, .99], aL: [.74, -.64, .10], fL: [.30, -.10, .95], sh: [48, -4, 0] }],
      [.20, { still: 1, root: [0, -.40, .26], kL: [0, 0, .80], kR: [0, 0, -.70], hips: [16, -14, 0], chest: [10, 8, 0], aR: [.50, .60, .62], fR: [.0, .06, .99], hR: [.0, -.14, .99] }],
      [.34, { still: 1, root: [0, -.44, -.16], kL: [0, .0, .80], hips: [-10, -60, 0], spine: [4, 6, -6], chest: [-16, -14, 0], aR: [.80, .50, -.40], fR: [.0, .50, .70], hR: [.08, .02, .99] }], [.47, { still: 1, root: [0, -.40, .22], hips: [14, -18, 0], spine: [16, 14, -4], chest: [8, 6, 0], aR: [.50, .56, .66], fR: [.0, .06, .99], hR: [-.06, -.12, .99], look: [0, -6, 0] }],
      [.62, { still: 1, root: [0, -.48, -.20], hips: [-14, -62, 0], spine: [2, 6, -6], chest: [-20, -14, 0], aR: [.80, .54, -.44], fR: [.0, .60, .66], hR: [.08, .06, .98], look: [4, 6, 0] }], [.75, { still: 1, root: [0, -.38, .26], hips: [16, -14, 0], spine: [18, 14, -4], chest: [10, 8, 0], aR: [.50, .60, .62], fR: [.0, .06, .99], hR: [.04, -.16, .99] }],
      [.94, { still: 1, root: [0, -.54, -.18], hips: [-14, -58, 0], spine: [4, 6, -6], chest: [-18, -10, 0], aR: [.84, .20, -.40], fR: [.20, .30, .86], hR: [.10, .20, .96] }], [1.10, { root: [0, -.40, .0], kL: [0, 0, .52], hips: [6, -46, 0], spine: [18, 14, -9], chest: [4, -6, 4] }]], { strain: 9 }),
    // the door is the last mirror: he catches the sun with it high on the left, tips it down on to the lance, and the lance is run out level under it; at every beat it shines harder and holds him less
    'Prismatic Lance': L(2.10, [[.08, 'whoosh'], [.28, 'cast']], [
      [.19, { root: [0, -.06, -.12], kL: [0, 0, .40], kR: [0, 0, -.44], hips: [-8, -20, 0], spine: [4, 12, 0], chest: [-14, 4, 0], look: [-30, 40, 0], aL: [.86, .46, .30], fL: [.40, .86, .30], sh: [40, -40, 0], aR: [.60, -.70, -.40], fR: [.10, -.60, .80], hR: [.10, -.10, .99] }],
      [.31, { root: [0, -.44, .26], kL: [0, 0, .84], kR: [0, 0, -.74], hips: [10, -18, 0], spine: [16, 14, -2], chest: [4, 8, 0], look: [-6, 0, 0], aL: [.94, -.34, .02], fL: [.84, -.20, .50], sh: [82, -18, 8], aR: [.40, -.04, .92], fR: [.0, .02, .99], hR: [.0, .0, .99] }],
      [.46, { still: 1, root: [0, -.40, .10], hips: [2, -30, 0], chest: [-4, 2, 0], aR: [.60, .06, .20], fR: [.06, -.04, .99], hR: [.04, .04, .99] }], [.64, { still: 1, root: [0, -.48, .28], hips: [12, -14, 0], chest: [6, 10, 0], aR: [.36, .0, .93], fR: [.0, .0, .99], hR: [-.08, .0, .99], look: [0, -6, 0] }],
      [.84, { still: 1, root: [0, -.42, .08], hips: [0, -34, 0], chest: [-6, 0, 0], aR: [.64, .10, .0], fR: [.10, -.06, .99], hR: [.02, .06, .99] }], [1.02, { still: 1, root: [0, -.52, .32], hips: [16, -10, 0], chest: [10, 12, 0], aR: [.34, -.04, .94], fR: [.0, .0, .99], hR: [.08, .0, .99], look: [2, 6, 0] }],
      [1.22, { still: 1, root: [0, -.46, .04], hips: [-2, -40, 0], chest: [-10, -4, 0], aR: [.70, .10, -.20], fR: [.10, .0, .99], hR: [.02, .10, .99] }], [1.38, { still: 1, root: [0, -.58, .38], kL: [0, 0, .90], hips: [20, -4, 0], spine: [20, 14, 0], chest: [12, 14, 0], aR: [.26, -.06, .96], fR: [.0, -.02, .99], hR: [.0, -.04, .99], look: [-2, 0, 0] }],
      [1.56, { root: [0, -.30, -.14], kL: [0, 0, .60], kR: [0, 0, -.74], hips: [-10, -44, 0], spine: [2, 10, -4], chest: [-16, 0, 0], look: [-10, 4, 0], aR: [.80, .30, .10], fR: [.60, .60, .50], hR: [.40, .76, .50], aL: [.80, -.50, .10], fL: [.50, .0, .86], sh: [60, -10, 0] }], [1.80, { root: [0, -.40, .0], kL: [0, 0, .49], kR: [0, 0, -.75], hips: [6, -48, 0], spine: [18, 16, -10], chest: [4, -8, 5], look: [5, 6, 0] }]], { strain: 9 }),
    // the road out. The lance goes up once so that they all see it, comes down level with both his feet behind it, and the door is flung back like a sail: he is pushed, he gives a foot of ground, he takes it back, three times, and the last time he throws all of it after them
    'Final Lance': A(2.60, [[.10, 'whoosh'], [.20, 'roar'], [.26, 'cast']], [
      [.15, { root: [0, .02, -.14], kL: [0, .16, .40, 0], kR: [.02, 0, -.50, 30], hips: [-12, -50, 0], spine: [-4, 12, -4], chest: [-18, 0, 0], look: [-28, 6, 0], aR: [.50, .84, -.20], fR: [.30, .94, .0], hR: [.10, .97, .20], aL: [.60, -.30, .70], fL: [-.10, .10, .98], sh: [20, -10, 0] }],
      [.28, { root: [0, -.62, .46], kL: [0, 0, 1.06], kR: [.02, 0, -.78, 40], hips: [24, 6, 0], spine: [20, 14, 0], chest: [10, 18, 0], look: [-14, 0, 0], aR: [.14, -.04, .99], fR: [.0, .02, .99], hR: [.0, .02, .99], aL: [.90, .24, -.40], fL: [.84, .40, -.36], sh: [100, 0, 0] }],
      [.50, { still: 1, root: [0, -.46, .16], kR: [.02, 0, -.86, 20], hips: [4, -20, 0], spine: [10, 10, 0], chest: [-8, 6, 0], look: [-4, 0, 0], aR: [.56, .04, .40], fR: [.10, .0, .99], hR: [.03, .06, .99], aL: [.90, .40, -.20], fL: [.80, .56, -.20] }],
      [.72, { still: 1, root: [0, -.64, .48], kR: [.02, 0, -.80, 40], hips: [26, 8, 0], spine: [22, 14, 0], chest: [12, 18, 0], look: [-14, 0, 0], aR: [.14, -.06, .99], fR: [.0, .0, .99], hR: [-.05, .0, .99], aL: [.90, .20, -.44], fL: [.84, .36, -.40] }],
      [.94, { still: 1, root: [0, -.48, .08], kR: [.02, 0, -.92, 20], hips: [2, -26, 0], spine: [8, 8, 0], chest: [-12, 2, 0], look: [-2, 0, 0], aR: [.60, .06, .20], fR: [.14, .0, .99], hR: [.03, .08, .99], aL: [.90, .44, -.10], fL: [.80, .60, -.10] }],
      [1.16, { still: 1, root: [0, -.66, .50], kR: [.02, 0, -.80, 45], hips: [28, 10, 0], spine: [22, 14, 0], chest: [14, 18, 0], look: [-16, 0, 0], aR: [.12, -.08, .99], fR: [.0, .0, .99], hR: [.05, .0, .99], aL: [.90, .16, -.46], fL: [.84, .30, -.44] }],
      [1.40, { still: 1, root: [0, -.50, .0], kR: [.02, 0, -.98, 20], hips: [-4, -34, 0], spine: [4, 6, 0], chest: [-18, -4, 0], look: [2, 0, 0], aR: [.74, .10, -.10], fR: [.20, .06, .97], hR: [.04, .14, .99], aL: [.86, .50, .0], fL: [.74, .66, .0] }],
      [1.58, { root: [0, -.58, .70], kL: [0, 0, 1.10], kR: [.04, 0, -.10, 50], hips: [34, 26, 0], spine: [24, 14, 0], chest: [16, 24, 0], look: [-24, 0, 0], aR: [.02, .06, .99], fR: [.0, .04, .99], hR: [.0, .04, .99], aL: [.86, .10, -.50], fL: [.80, .20, -.56], sh: [110, 0, 0] }],
      [1.86, { still: 1, root: [0, -.62, .74], look: [-30, 0, 0], hR: [.0, -.02, .99] }], [2.16, { root: [0, -.24, .30], kL: [0, 0, .70], kR: [0, 0, -.30, 20], hips: [2, -20, 0], spine: [10, 12, -4], chest: [-6, 4, 0], look: [-10, 0, 0], aR: [.70, .20, .30], fR: [.50, .60, .60], hR: [.30, .86, .40], aL: [.70, -.60, .20], fL: [.30, -.10, .94], sh: [54, -5, 0] }]], { strain: 9 }),
  },
  /* signs */
  signs: {
    // Charge of the Order. He hears them coming up behind him and looks round; then he makes himself the ramp: down on a knee, the door flat over his back, the lance along the stones to show them the way; the captain's horse goes over him, fore hooves, hind hooves; and he comes up from under and runs after them with the point
    signature: L(1.66, [[.24, 'cast'], [.36, 'whoosh'], [.84, 'whoosh']], [
      [.12, { root: [0, -.20, -.08], hips: [-4, -20, 0], spine: [2, 18, 0], chest: [-12, 12, 0], look: [-12, 62, 0], aR: [.62, -.40, -.60], fR: [.0, -.40, .91], hR: [.10, .34, .93], aL: [.95, .06, .10], fL: [.70, .50, .51], sh: [84, -30, 0], kL: [0, .05, .52], kR: [0, 0, -.72] }],
      [.27, { root: [0, -.80, .10], hips: [30, -24, 0], spine: [34, 10, 0], chest: [14, 4, 0], look: [6, 0, 0], aL: [.40, .80, -.44], fL: [-.56, .22, -.80], sh: [6, -112, 0], aR: [.60, -.64, .48], fR: [.26, -.14, .95], hR: [.10, .0, .99], kL: [.04, 0, .62], kR: [.06, .04, -.56] }, 'i'],
      [.37, { still: 1, root: [0, -.94, .14], spine: [40, 8, 0], look: [2, 0, 0], sh: [4, -118, 4], aL: [.42, .76, -.50], aR: [.66, -.44, .61], fR: [.28, -.06, .96] }, 'i'],
      [.47, { still: 1, root: [0, -.82, .10], spine: [32, 10, 0], look: [-6, 0, 0], sh: [6, -108, 0], aL: [.40, .84, -.36], aR: [.60, -.60, .53], fR: [.26, -.12, .95] }],
      [.56, { still: 1, root: [0, -.93, .18], spine: [40, 6, 0], look: [-2, 0, 0], sh: [4, -104, -4], aL: [.42, .78, -.46], aR: [.66, -.44, .61], fR: [.28, -.06, .96] }, 'i'],
      [.76, { root: [0, -.62, .30], hips: [24, -40, 0], spine: [26, 4, 0], chest: [8, -10, 0], look: [-10, 0, 0], aL: [.88, .46, -.10], fL: [.50, .60, -.10], sh: [70, -50, 0], aR: [.66, -.30, -.68], fR: [.0, -.60, .80], hR: [.08, .0, .99], kL: [.04, 0, .62], kR: [.04, .14, .10] }],
      [.87, { root: [0, -.50, .52], hips: [17, -4, 0], spine: [17, 10, 0], chest: [2, 6, 0], aR: [.52, -.56, .20], fR: [.0, -.14, .99], hR: [.04, .06, .99] }],
      [.97, { root: [0, -.40, .74], hips: [10, 36, 0], spine: [8, 14, 0], chest: [-4, 20, 0], look: [-16, 0, 0], aR: [.10, .26, .96], fR: [.0, .20, .98], hR: [.0, .14, .99], aL: [.90, -.14, -.42], fL: [.84, .0, -.54], sh: [100, -30, 0], kL: [.04, .02, .50], kR: [.04, 0, 1.52] }, 'i'],
      [1.11, { still: 1, root: [0, -.44, .84], hips: [14, 42, 0], chest: [0, 26, 0], look: [-18, 0, 0], aR: [.04, .20, .98], fL: [.80, .20, -.56], aL: [.90, .10, -.42], kL: [.04, .12, .44] }, 'o'],
      [1.31, { root: [0, -.30, .50], hips: [4, 0, 0], spine: [12, 14, -4], chest: [-2, 8, 0], look: [-16, 0, 0], aR: [.56, -.40, .40], fR: [.0, .20, .98], hR: [.04, .20, .98], aL: [.80, -.50, .10], fL: [.40, .0, .91], sh: [70, -8, 0], kL: [.02, 0, .56], kR: [.02, .10, .60] }]]),
    // Gungnir's Fall. He is the hand of the clock: the lance held out, the door against it, and once round with the shadow, faster and faster; at noon he leaves the floor, the lance turned point down in his fist, and stands it in the middle of the dial; and there he hangs, as high as he can reach, and is the needle, till his weight brings him down
    great: A(1.88, [[.20, 'whoosh'], [.44, 'whoosh'], [.75, 'cast']], [
      [.13, { spin: [0], root: [0, -.56, -.04], hips: [10, 26, 0], spine: [16, 14, 0], chest: [6, 16, 0], look: [8, 10, 0], aR: [.10, -.50, .86], fR: [-.40, -.10, .91], hR: [-.60, .04, .80], aL: [.80, -.50, -.30], fL: [.60, -.20, -.70], sh: [110, 6, 0], kL: [-.04, 0, .30], kR: [.0, 0, -.40, 20] }],
      [.26, { spin: [-90], root: [0, -.40, .0], hips: [2, 0, 0], spine: [4, -6, 0], chest: [-2, -10, 0], look: [4, 0, 0], own: 1, aR: [.90, -.06, .40], fR: [.86, .0, .50], hR: [.70, .0, .71], aL: [.94, -.20, -.20], fL: [.90, .0, -.30], sh: [96, 0, 0], kL: [-.47, .10, .33, 20], kR: [-.47, 0, -.33, 30] }],
      [.37, { still: 1, own: 1, spin: [-180], root: [0, -.30, .0], hips: [0, 0, 4], sh: [90, 0, 0], kL: [-.58, 0, -.08, 30], kR: [-.58, .10, .08, 20] }],
      [.47, { still: 1, own: 1, spin: [-270], root: [0, -.30, .0], hips: [2, 0, 4], aR: [.80, .10, .50], sh: [82, 0, 0], kL: [-.17, .10, -.19, 20], kR: [-.17, 0, .19, 30] }],
      [.57, { spin: [-360], root: [0, -.44, .0], hips: [6, 0, 0], spine: [8, 0, 0], chest: [-6, 0, 0], look: [-14, 0, 0], aR: [.30, .30, .90], fR: [.0, .70, .71], hR: [.0, .10, .99], aL: [.90, -.10, .20], fL: [.80, .10, .50], sh: [70, 0, 0], kL: [-.06, 0, .22, 10], kR: [-.06, 0, -.22, 10] }],
      [.66, { spin: [-360], root: [0, .26, .06], hips: [-6, -10, 0], spine: [-6, 0, 0], chest: [-18, 0, 0], look: [-4, 0, 0], aR: [-0.16, 0.9, 0.4], fR: [-0.28, 0.91, 0.3], hR: [.0, -.88, .47], aL: [.86, .30, -.10], fL: [.80, .50, .10], sh: [80, -20, 0], lL: [.10, -.84, .10, 60], lR: [.10, -.66, -.30, 70] }],
      [.75, { spin: [-360], root: [.02, -.14, -.04], hips: [-4, -8, 6], spine: [-4, 0, 4], chest: [-12, 0, 2], look: [-8, 0, 0], aR: [-0.22, 0.92, 0.32], fR: [-0.34, 0.9, 0.28], hR: [0.056, -1, 0.418], aL: [.90, .10, -.10], fL: [.86, .26, .10], sh: [78, -14, 0], lL: [.24, -.56, .26, 50], lR: [.02, -.50, -.10, 60] }, 'i'],
      [.81, { spin: [-360], root: [0.09, -0.2, 0.02], hips: [6, 6, 14], spine: [2, 2, 6], chest: [-10, 2, 2], look: [-14, 0, 0], aR: [-0.14, 0.95, 0.26], fR: [-0.26, 0.93, 0.24], hR: [0.062, -1, 0.162], aL: [.92, -.10, .0], fL: [.88, .06, .20], sh: [74, -12, 6], lL: [.34, -.52, .22, 50], lR: [.16, -.46, -.02, 60] }, 'o'],
      [.86, { spin: [-360], root: [0.04, -0.26, 0.02], hips: [6, -4, 2], spine: [4, 0, 0], chest: [-8, 0, 0], look: [-14, 0, 0], aR: [-0.18, 0.93, 0.3], fR: [-0.3, 0.91, 0.26], hR: [-0.024, -1, 0.264], aL: [.92, -.20, .10], fL: [.86, -.06, .36], sh: [66, -10, 0], lL: [.14, -.47, .30, 30], lR: [.08, -.56, -.24, 60] }],
      [.94, { spin: [-360], root: [.0, -.77, .0], hips: [16, -10, 0], spine: [12, 0, 0], chest: [-6, 0, 0], look: [-20, 0, 0], aR: [-0.16, 0.8, 0.57], fR: [-0.3, 0.87, 0.38], hR: [-0.071, -1, 0.329], aL: [.83, -.49, .18], fL: [.52, -.80, .34], sh: [44, -8, 0], kL: [.02, 0, .46], kR: [.02, 0, -.90, 80] }, 'i'],
      [1.14, { still: 1, hR: [-0.078, -1, 0.338], spin: [-360], root: [.0, -.80, .02], hips: [14, -14, 0], spine: [12, 2, 0], chest: [-12, 0, 0], look: [-24, 0, 0], kL: [.02, 0, .46], kR: [.02, 0, -.90, 80] }],
      [1.36, { spin: [-360], root: [.0, .0, .02], hips: [-4, -20, 0], spine: [-2, 4, 0], chest: [-12, 0, 0], look: [-12, 0, 0], aR: [-0.06, 0.96, 0.28], fR: [-0.2, 0.95, 0.26], hR: [0.04, -1, 0.131], aL: [.84, -.50, .20], fL: [.60, -.20, .77], sh: [60, -6, 0], kL: [.0, 0, .40, 10], kR: [.0, 0, -.40, 40] }],
      [1.56, { spin: [-360], root: [.0, -.26, .0], hips: [4, -34, 0], spine: [10, 12, -5], chest: [-6, -4, 2], look: [-8, 0, 0], aR: [.50, .40, .76], fR: [.06, .60, .80], hR: [.06, -.36, .93], aL: [.72, -.66, .10], fL: [.28, -.20, .93], sh: [54, -5, 0], kL: [.0, .06, .46], kR: [.0, 0, -.60] }]], { out: .3 }),
  },
  /* end of signs */
}, WARD);
