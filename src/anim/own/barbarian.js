import { sure, legs } from './deeds.js'; import { made, line } from './made.js'; import { BONE } from '../motion.js'; import { qMul } from '../../core/math.js'; import { edged } from '../edge.js'; import EDGE from './barbarian_edge.js';
import { act, clip, fist, hit, cast, warded } from './kit.js'; import WARD from './barbarian_ward.js';
import { done } from './tall.js'; import { deeds } from './deeds.js'; import STAND from '../stand/barbarian.js';

// The bruiser, made anew in December 2026 round his new stand (stand/barbarian.js): tall, two axes at the end of two heavy arms. Whatever a man could act is a cut out of a whole recorded body, boots, hips and back included, told again in his own time;
// written by hand are only the arms, where the recorded man had something else in them. The hips go first, the breast after them, the iron starts late and stops late: it swings him round and he lets it.
/** Where his arms are when he stands (against the floor, as in the stand): the way home of every deed. */
const HANG = { aL: [.36, -.92, -.06], fL: [.02, -.34, .94], hL: [.05, .10, .99], aR: [.38, -.90, -.20], fR: [.02, -.22, .97], hR: [.05, .16, .98] };
/** The recorded back, so many degrees straighter (mutants and old swordsmen stoop, he does not); he goes on looking where he looked. */
const tall = (d) => ({ hips: [-d * .3, 0, 0], spine: [-d * .45, 0, 0], chest: [-d * .25, 0, 0], head: [d * .3, 0, 0] });
/** A deed: recording, [[second of the deed, second of the recording]...], what happens when, and what else: `aim` where an arm has to be told (against the floor; null: the recording's again), `up` how much straighter his back is, `home` from when on the stand takes him back. */
/** `bow` in cut(): the recorded man may lean so many degrees and no more; three quarters of what is over is taken off the whole upper body at once, arms and axes with it, so that nothing in it breaks and the recorded turn of hips and breast stays (a key on the trunk would throw it away). */
const QB = new Float64Array(8), unbowed = (c, mo, at, most) => { const L = at.map(([t, v]) => [t, v]), end = L.at(-1)[0], p = made(mo, end, line(L), (m) => { const [x, y, z, w] = [m[8], m[9], m[10], m[11]], u = [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)], a = Math.acos(Math.max(-1, Math.min(1, u[1]))) * 180 / Math.PI, l = Math.hypot(u[0], u[2]); if (a > most && l > .02) { const by = (a - most) * .75 * Math.PI / 180; for (let k = 0; k < 13; k++) { const h = by * (k ? k === BONE.spine ? .7 : 1 : .34) / 2, g = Math.sin(h) / l; QB[0] = -u[2] * g; QB[1] = 0; QB[2] = u[0] * g; QB[3] = Math.cos(h); qMul(QB, 4, QB, 0, m, k * 4); for (let i = 0; i < 4; i++) m[k * 4 + i] = QB[4 + i]; } } legs(m); }); Object.assign(p, { t0: 0, t1: end }); c.parts = [p]; return c; };
const cut = (mo, at, ev, { up = 0, keys, bow, ...o } = {}) => { const dur = at[at.length - 1][0]; return done((bow ? (c) => unbowed(c, mo, at, bow) : (c) => sure(c, mo, at))(act(mo, at, ev, { full: true, fade: .10, out: .34, depth: .25, home: dur - .26, ...(up || keys ? { keys: keys || [[0, tall(up)]] } : {}), ...o }))); };
/** Struck: the recorded blow, the axes stay in his fists. */
const flinch = (mo, at, up = 0, keys) => done(act(mo, at, [], { out: .24, fade: .07, depth: .4, ...(keys ? { keys } : up ? { keys: [[0, tall(up)]] } : {}) }));
/** Struck from the front: the breast goes back from the blow at once, by b degrees, the chin comes down, and he comes forward over it again; end: when he is his own again. */
const recoil = (b, end, more = {}) => [[.07, { hips: [-b * .2, 0, 0], spine: [-b * .35, 0, 0], chest: [-b * .45, 0, 0], head: [b * .5, 0, 0], ...more }, 'o'], [.17, { hips: [-b * .2, 0, 0], spine: [-b * .32, 0, 0], chest: [-b * .40, 0, 0], head: [b * .4, 0, 0], ...more }, 's'], [end * .62, { hips: [2, 0, 0], spine: [3, 0, 0], chest: [2, 0, 0], head: [-3, 0, 0] }, 's'], [end, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], ...Object.fromEntries(Object.keys(more).map((k) => [k, null])) }, 's']];
const R = (a, f, h) => ({ aR: a, fR: f, hR: h }), L = (a, f, h) => ({ aL: a, fL: f, hL: h }), both = (a, f, h) => ({ ...R(a, f, h), ...L(a, f, h) });
const FREE = { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null };          // the recording has both arms
/** Both axes come down in front of him and stay there: for recorded beasts who beat the ground with bare fists. t: they still hang in the air, h: they are down, e: the recording has the arms again. */
const beat = (t, h, e, w = .36) => [[t, both([.40, .84, .36], [-.10, .90, .42], [-.10, .86, -.50])], [h, both([w, -.62, .70], [.02, -.80, .60], [.10, -.62, .78])], [e, both([w + .04, -.76, .50], [.06, -.84, .54], [.12, -.66, .74])]];
/** Deeds gone over again on 29 December 2026 are written with u() (deeds.js): legs, hips and back are a recording's, stood upright, and both arms and both axes are told by the floor, [outwards, up, forwards] of the way he faces. (A key on hips, spine or chest in cut() above throws the recorded turn of the trunk away: he stood like a post and waved.) */
const { u } = deeds(STAND.armed, { cm: 1.272e-2, h: [0, .02], z: [-.001, .001], two: true, J: { hips: [0, 1.303, .02], L: { h: [.173, 1.182, .02], f: [.327, .217, -.001] }, R: { h: [-.174, 1.181, .02], f: [-.322, .207, .001] } } });
/** One moment: how much more the back bows [forward, turned to his left, sideways], the right arm and axe, the left arm and axe ([upper arm, forearm, haft]; nothing: as he stands), and where the head looks besides. */
const M = (bow, r, l, eye) => ({ ...(bow && { bow }), ...(eye && { eye }), ...(r ? R(...r) : R(HANG.aR, HANG.fR, HANG.hR)), ...(l ? L(...l) : L(HANG.aL, HANG.fL, HANG.hL)) });
/** He turns like a top (the game turns him, to his left, about three times a second): the trunk leans into the turn, the hips go before the breast, the right axe leads above the line of the shoulders and the left one trails below and behind it, the knees give, and with every half turn a boot comes off the floor and is set down again: the right one ahead, the left one behind, as the turn carries them. n half turns of `b` seconds from second a on; the last key is the first again. */
const SPIN = 17, HALF = Math.PI / SPIN;
const top = (a, b, n, low) => { const arms = (k) => (low ? { aR: [.90, -.30 + .05 * k, .30], fR: [.92, -.36 + .05 * k, .16], hR: [.96, -.22, .16], aL: [.80, -.50 - .05 * k, -.34], fL: [.84, -.50 - .05 * k, -.20], hL: [.90, -.38, -.22] } : { aR: [.92, .03 + .05 * k, .36], fR: [.93, -.09 + .05 * k, .34], hR: [.95, .14, .28], aL: [.78, -.26 - .05 * k, -.56], fL: [.80, -.38 - .05 * k, -.46], hL: [.84, -.26, -.48] }), trunk = (s) => ({ hips: [5, 4 + 3 * s, -6 + 3 * s], spine: [2, -2, -3], chest: [2, -2, -3 + 2 * s], head: [-6, 16, 4] }), down = { root: [0, -.18, .01], ...trunk(0), kL: [.12, 0, -.03], kR: [.12, 0, .03], ...arms(0) };
  return [...Array.from({ length: n }, (_, i) => { const s = i % 2 ? -1 : 1, t = a + i * b; return [[t, down, 's'], [t + b / 2, { root: [.06 * s, -.13, .01], ...trunk(s), kL: s > 0 ? [.10, 0, -.05] : [.16, .15, -.14], kR: s > 0 ? [.16, .17, .15] : [.10, 0, .06], ...arms(s) }, 's']]; }).flat(), [a + n * b, down, 's']]; };

const W = {
  calm: { idle: ['great/idle2'], walk: { f: 'paladin/stroll' }, track: { walk: .10, run: .07 }, run: { f: 'plain/runningb' }, gait: { step: 1 } },          // nobody about
  soft: .34,
  stance: { ...HANG, ...fist(74, 74) },
  runPose: { aR: [.44, -.86, -.24], fR: [.16, -.36, .92], hR: [.02, .10, .99], aL: [.44, -.86, -.20], fL: [.10, -.38, .92], hL: [.02, .06, .99] },
  gait: { breath: Math.PI * 2 / 4.5, stir: { every: [7, 13], s: 1.1 }, step: 1, leap: 1, carry: { turn: [0, 0] }, twist: 1.2, lean: 3, runLean: 12 },
  moves: { ward: true, edge: true, track: { stand: .05, walk: .10, run: .07 }, idle: ['beast/breathing-idle'], walk: { f: 'plain/walkingb', b: 'axe/unarmed-walk-back', l: 'axe/walk-left', r: 'axe/walk-right' }, run: { f: 'plain/runningb', b: 'axe/unarmed-run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' }, over: null, keep: { arms: [.72, .5, .9], fores: [.8, .6, .95], hands: [1, 1, 1], chest: [0, 0, .75], spine: [0, 0, .75] }, gaze: { by: .7, most: 40, up: 26 }, rest: 1 },
  clips: {
    // the right axe from behind the shoulder down through them, slantwise; the left arm is thrown back against it
    swing1: cut('axe/downward', [[0, .20], [.18, .52], [.26, .66], [.35, .86], [.44, .98], [.62, 1.12], [.88, 1.34]], hit(.35, .13), { bow: 30 }),
    // the left one flat after it, with the whole back
    swing2: cut('~axe/horizontal', [[0, .30], [.24, .60], [.33, .78], [.41, .94], [.52, 1.03], [.70, 1.16], [.90, 1.40]], hit(.41, .15), { home: .56, out: .44 }),
    // both together from the left, across and through: they turn him half round
    swing3: cut('great/slash3', [[0, .40], [.14, .66], [.22, .78], [.31, .94], [.40, 1.03], [.58, 1.12], [.92, 1.22]], [...hit(.35, .13), [.55, 'whoosh']], { up: 26, aim: [[.27, FREE], [.40, both([.34, -.68, .65], [.06, -.84, .54], [.10, -.70, .71])], [.52, both([.34, -.76, .55], [.08, -.88, .46], [.12, -.76, .64])], [.66, both([.38, -.84, .39], [.06, -.60, .80], [.08, -.30, .95])]] }),
    // the breast still turned from the third blow: the right axe from the left hip up through them and out over the right shoulder, backhand, the whole back unwinding under it; the left one is drawn back to the hip against it
    swing4: u(.94, 'strike/attack-one-hand-slash-combo', [[0, .80], [.12, .90], [.24, .97], [.32, 1.02], [.42, 1.12], [.62, 1.26], [.94, 1.50]], hit(.32, .15), [
      [.12, M([-2, 2, 0], [[-.30, -.80, .52], [-.78, -.36, .52], [-.80, -.50, .33]], [[.52, -.70, .49], [.52, -.12, .85], [.44, .46, .77]])],
      [.24, M([1, 2, 0], [[-.05, -.70, .71], [-.40, -.30, .87], [-.55, -.40, .73]], [[.54, -.78, .32], [.58, -.34, .74], [.48, .20, .85]])],
      [.32, M([4, -8, 0], [[.24, -.22, .94], [.14, .06, .99], [.06, .34, .94]], [[.56, -.80, -.22], [.66, -.62, .42], [.50, -.20, .84]])],
      [.42, M([2, -14, 0], [[.64, .40, .66], [.58, .68, .45], [.46, .88, .12]], [[.56, -.78, -.30], [.72, -.60, .34], [.58, -.26, .77]])],
      [.56, M([0, -12, 0], [[.82, .10, .56], [.80, .40, .45], [.62, .72, -.30]], [[.52, -.82, -.24], [.66, -.66, .36], [.50, -.30, .81]])]], { drive: { ahead: .16, down: .05 }, steps: [[.02, .15, 'R', .07, 0, 'home']] }),
    // both from over his head
    swing5: cut('strike/attack-two-handed-overhead-slam', [[0, .24], [.22, .50], [.31, .62], [.40, .76], [.52, .90], [.70, 1.14], [.95, 1.40]], hit(.40, .12)),
    throw: cut('strike/attack-overhandthrow', [[0, .06], [.18, .24], [.25, .31], [.31, .36], [.42, .46], [.64, .70], [.86, 1.05]], [[.18, 'whoosh'], [.31, 'throw'], [.64, 'draw']], { depth: .42, up: 28 }),
    // away: both at once over the shoulders, elbows to the sky, and they cross behind his neck; out: he grips them there and tears them apart
    stow: act('paladin/overback2', [[0, .10], [.20, .40], [.42, .80], [.60, 1.02], [.92, 1.50]], [], { fade: .10, out: .20, turns: .42, stows: { R: [.275, .58], L: [.275, .58] }, keys: [[.18, { ...both([.86, .16, .48], [.10, .96, .26], [.0, .90, .43]), chest: [2, 0, 0] }], [.36, { ...both([.66, .70, .26], [-.40, .30, -.86], [-.50, -.30, -.81]), chest: [-8, 0, 0], head: [6, 0, 0] }], [.50, { ...both([.66, .70, .24], [-.40, .24, -.88], [-.50, -.36, -.78]), chest: [-8, 0, 0], head: [6, 0, 0] }], [.68, { ...both([.88, -.10, .46], [.20, .20, .96], [.10, -.10, .99]), chest: [0, 0, 0], head: [0, 0, 0] }], [.92, { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null, chest: [0, 0, 0] }]] }),
    fetch: act('axe/unarmed-equip-over-shoulder', [[0, .60], [.18, 1.02], [.34, 1.22], [.58, 1.50]], [[.18, 'whoosh']], { fade: .10, out: .20, turns: .18, fetches: { R: [.035, .34], L: [.035, .34] }, keys: [[.10, { ...both([.66, .70, .26], [-.40, .30, -.86], [-.50, -.30, -.81]), chest: [-6, 0, 0] }], [.18, { ...both([.68, .70, .22], [-.36, .34, -.87], [-.46, -.20, -.86]), chest: [-8, 0, 0] }], [.32, { ...both([.92, .10, .38], [.62, .50, .60], [.60, .60, .53]), chest: [4, 0, 0] }], [.44, { ...both([.80, -.50, .34], [.40, .06, .91], [.40, .20, .90]) }], [.58, { ...HANG, chest: [0, 0, 0] }]] }),
    guard: cut('axe/block-react-large', [[0, .06], [.16, .26], [.30, .37], [.60, .74]], [], { home: .32 }),
    cast: cut('rokoko/block-bash', [[0, .02], [.08, .06], [.20, .18], [.40, .50], [.64, .75]], cast(.20, .12)),
    // braced behind both crossed axes, one boot far behind; it shoves him and he shoves back
    channel: done(clip(1, [[.1, 'cast']], [[0, { root: [0, -.10, .06], hips: [8, -14, 0], spine: [6, 4, 0], chest: [4, 8, 0], head: [-8, 4, 0], kL: [.05, 0, .30], kR: [.07, 0, -.34], aR: [.40, -.10, .91], fR: [-.44, .72, .54], hR: [-.46, .84, .28], aL: [.42, -.04, .91], fL: [-.42, .76, .50], hL: [-.50, .82, .28] }], [.30, { root: [0, -.07, -.02], hips: [3, -12, 0], chest: [-1, 10, 0], aR: [.48, -.24, .84], aL: [.50, -.18, .84] }, 's'], [.46, { root: [0, -.12, .10], hips: [11, -15, 0], chest: [8, 6, 0], aR: [.34, .02, .94], aL: [.36, .08, .93] }, 's'], [.72, { root: [0, -.08, .01], hips: [5, -13, 0], chest: [1, 9, 0], aR: [.45, -.18, .87], aL: [.47, -.12, .87] }, 's'], [1, { root: [0, -.10, .06], hips: [8, -14, 0], spine: [6, 4, 0], chest: [4, 8, 0], head: [-8, 4, 0], kL: [.05, 0, .30], kR: [.07, 0, -.34], aR: [.40, -.10, .91], fR: [-.44, .72, .54], hR: [-.46, .84, .28], aL: [.42, -.04, .91], fL: [-.42, .76, .50], hL: [-.50, .82, .28] }, 's']], { fade: .09, full: true, loop: true })),
    whirl: done(clip(HALF * 2, [], top(0, HALF, 2, true), { fade: .08, full: true, loop: true })),          // the turn every hero has; his own, Whirlwind, carries the axes higher
    // the left wrist at the beard, head back, one pull; the axe hangs over the shoulder meanwhile
    drink: done(clip(.8, [[.3, 'cast']], [[.16, { ...L([.52, -.44, .73], [-.52, .80, .30], [-.10, .30, .95]), chest: [-3, 4, 0], head: [-6, 4, 0] }, 'o'], [.30, { ...L([.45, .22, .86], [-.88, .46, -.12], [-.60, .55, -.58]), hips: [-3, 0, 0], chest: [-8, 5, 0], head: [-20, 4, 0] }, 's'], [.50, { chest: [-9, 5, 0], head: [-22, 3, 0] }, 's'], [.64, { ...L([.52, -.60, .60], [-.30, .34, .88], [.0, -.1, .99]), chest: [2, 0, 0], head: [2, -4, 0] }, 's'], [.8, { ...L(HANG.aL, HANG.fL, HANG.hL), hips: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0] }]], { fade: .08, out: .2, gone: { L: [.07, .70] } })),
    push: cut('strike/attack-two-hand-blast', [[0, 0], [.13, .045], [.25, .11], [.45, .24], [.66, .38]], cast(.25, .12), { depth: .35 }),
    raise: cut('great/casting', [[0, .20], [.18, .42], [.40, .79], [.60, 1.10], [.94, 1.60]], cast(.40, .22), { keys: [[.20, both([.70, .20, .69], [.30, .90, .32], [.34, .90, -.26])], [.40, both([.66, .66, .36], [.30, .94, .14], [.36, .90, -.24])], [.58, both([.72, .40, .56], [.34, .86, .38], [.34, .88, -.32])]] }),
    slam: cut('axe/melee-run-jump-attack', [[0, 1.45], [.20, 1.66], [.38, 1.90], [.60, 2.17], [.90, 2.70]], hit(.38, .18), { flat: true, depth: .42 }),
    leap: cut('axe/melee-run-jump-attack', [[0, .66], [.10, .90], [.34, 1.30], [.50, 1.68], [.58, 1.86], [.70, 1.95], [.94, 2.30]], [[.10, 'jump'], [.58, 'hit']], { flat: true, loose: true, depth: .45 }),
    dash: cut('gait/sprint', [[0, 0], [.40, .40]], [[.02, 'whoosh']], { fade: .05, home: undefined }),
    roar: cut('beast/roaring', [[0, .70], [.20, 1.20], [.32, 1.50], [.70, 2.00], [1.05, 2.50]], [[.20, 'roar'], [.32, 'cast']], { up: 20 }),
    pray: cut('sword/death2', [[0, .90], [.50, 1.50], [.70, 1.62], [1.20, 1.66], [1.50, 1.44], [1.90, .90]], [[.70, 'cast']], { depth: 1 }),
    wake: cut('sword/death2', [[0, 2.60], [.60, 2.70], [1.40, 1.90], [2.00, 1.30], [2.60, .60]], [], { depth: 1, fade: .01 }),
    hurt: flinch('great/impact2', [[0, .10], [.16, .33], [.35, .55], [.63, .95]], 0, recoil(34, .63, L([.50, -.72, .48], [.42, -.24, .87], [.52, .46, .72]))),          // the left axe stays outside the shoulder, not before his nose
    hurt2: flinch('sword/impact3', [[0, .08], [.12, .22], [.45, .58]], 0, recoil(40, .45)),
    hurt3: flinch('axe/react-large-from-left', [[0, .06], [.14, .25], [.30, .42], [.56, .75]]),
    hurtB: flinch('magic/react-small-from-back', [[0, .06], [.14, .25], [.47, .70]]),
    hurt4: flinch('axe/react-large-from-right', [[0, .10], [.20, .42], [.50, .80], [.86, 1.20]]),
    die: cut('great/death', [[0, .12], [.40, .46], [.80, 1.04], [1.15, 1.60], [1.50, 1.90], [2.14, 2.35]], [[1.15, 'fall']], { hold: true, fade: .22, home: undefined, drops: 1.0 }),
    die2: cut('dead/dying', [[0, .40], [.40, .95], [.90, 1.50], [1.56, 2.30], [2.00, 2.70]], [[1.56, 'fall']], { hold: true, home: undefined, drops: 1.4, keys: [[.30, { aL: [.60, -.70, .38], fL: [.40, -.50, .77], hL: [.50, .10, .86] }], [.66, { aL: [.66, -.66, .36], fL: [.50, -.60, .62], hL: [.60, -.10, .79] }], [1.0, { aL: null, fL: null, hL: null }]] }),
  },
  skills: {
    'Frenzy': cut('axe/melee-combo-attack3', [[0, .55], [.10, .70], [.22, .88], [.34, 1.06], [.54, 1.42], [.72, 1.66], [.94, 1.95]], [[.10, 'whoosh'], [.22, 'hit'], [.34, 'whoosh'], [.54, 'whoosh']]),
    'Furious Charge': cut('rokoko/block-dash', [[0, .05], [.12, .16], [.24, .30], [.50, .52], [.70, .75], [.90, 1.00]], [[.08, 'whoosh'], [.24, 'hit']], { up: 15 }),
    'Whirlwind': done(clip(3.9, [[.12, 'whoosh'], [.28, 'hit']], [[.13, { root: [.02, -.06, 0], hips: [0, -24, 0], spine: [2, -10, 0], chest: [2, -14, 0], head: [0, 34, 0], ...R([.50, -.40, .76], [-.50, .10, .86], [-.70, .20, .68]), ...L([.60, -.60, -.50], [.70, -.40, -.60], [.86, -.20, -.46]) }, 'o'], ...top(.28, HALF, 17), [3.60, { root: [0, -.04, 0], hips: [2, 8, 0], spine: [2, 4, 0], chest: [3, 8, 0], head: [0, -8, 0], kL: [0, 0, 0], kR: [0, 0, 0], ...R([.70, -.66, .28], [.50, -.60, .62], [.60, -.50, .62]), ...L([.70, -.68, -.20], [.60, -.76, .24], [.66, -.66, .36]) }, 's'], [3.9, { root: [0, 0, 0], hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], ...HANG }, 's']], { fade: .08, out: .3, full: true })),
    'Cleave': cut('great/slash', [[0, .22], [.16, .50], [.24, .60], [.32, .69], [.42, .78], [.60, .90], [.84, 1.06]], hit(.32, .14)),
    'Double Throw': cut('~barbarian/attack-boulder', [[0, .06], [.18, .26], [.25, .34], [.31, .41], [.44, .52], [.68, .80], [.98, 1.12]], [[.18, 'whoosh'], [.31, 'throw'], [.68, 'draw']]),
    // both axes together from over the right shoulder down to the left knee, as one fells a tree: the trunk stays tall and turns under them, no lunge (that picture is the great stroke's)
    'Executioner': u(1.05, 'strike/attack-chop-wood', [[0, 0], [.24, .12], [.34, .26], [.42, .37], [.60, .46], [1.05, .90]], hit(.42, .12), [
      [.24, M([-6, -8, 0], [[.62, .50, -.30], [.20, .90, -.38], [.10, .50, -.86]], [[-.40, -.20, .89], [-.84, .30, .45], [-.44, .66, -.61]])],
      [.36, M([4, 2, 0], [[.20, .30, .93], [.0, .50, .87], [-.10, .86, .50]], [[-.10, .10, .99], [-.30, .40, .87], [-.30, .86, .40]])],
      [.42, M([14, 12, 0], [[-.25, -.60, .76], [-.50, -.70, .50], [-.60, -.70, .40]], [[.30, -.80, .52], [.20, -.90, .38], [.10, -.85, .52]])],
      [.56, M([16, 16, 0], [[-.30, -.70, .65], [-.60, -.75, .28], [-.75, -.62, .10]], [[.40, -.86, .30], [.40, -.90, .10], [.40, -.86, -.30]])],
      [.74, M([10, 10, 0], [[-.10, -.80, .59], [-.40, -.70, .59], [-.50, -.50, .70]], [[.40, -.86, .30], [.40, -.84, .36], [.40, -.60, .69]])]], { steps: [] }),
    'Bloodlust': cut('axe/taunt-chest-thump', [[0, .35], [.21, .68], [.42, .90], [.76, 1.27], [1.00, 1.50], [1.28, 2.10]], [[.21, 'whoosh'], [.42, 'cast'], [.76, 'whoosh']]),
    'Wrath of the Berserker': cut('beast/flexing-muscles', [[0, 1.10], [.21, 1.44], [.42, 1.77], [.80, 2.20], [1.40, 3.20]], cast(.42, .21), { up: 18 }),
    'Battle Orders': cut('axe/taunt-battlecry', [[0, .10], [.21, .30], [.42, .52], [.62, .75], [.90, 1.20], [1.14, 1.70]], cast(.42, .21)),
    'Howl': cut('dead/scream', [[0, .50], [.17, .75], [.34, 1.05], [.70, 1.50], [1.06, 2.20]], cast(.34, .17), { up: 22 }),
    'Taunt': cut('magic/1h-attack1', [[0, .30], [.17, .50], [.34, .74], [.70, .87], [1.12, 1.04]], cast(.34, .17)),
    'War Cry': cut('sword/power-up', [[0, .15], [.18, .36], [.36, .56], [.70, 1.10], [1.00, 1.70]], cast(.36, .18), { keys: [[0, { hips: [0, 0, 0] }], [.22, { hips: [0, 10, 0] }], [.38, { hips: [0, 55, 0] }], [.72, { hips: [0, 55, 0] }], [1, { hips: [0, 0, 0] }]] }),
    'Battle Command': cut('strike/attack-weapon-draw', [[0, .14], [.21, .36], [.42, .62], [.62, .84], [1.20, 1.20]], cast(.42, .21)),
    // he roars with the right axe lifted head down, drives it into the ground before him and lays the other fist on its butt: a post set up
    'Grim Ward': u(1.24, 'great/casting', [[0, .40], [.21, .62], [.42, .80], [.80, 1.00], [1.24, 1.30]], [[.21, 'roar'], [.42, 'cast']], [
      [.21, M([-8, 0, 0], [[.40, .66, .64], [.10, .90, .42], [.0, -.80, .60]], [[.70, -.60, .39], [.80, -.30, .52], [.80, .30, .52]], [-10, 0, 0])],
      [.42, M([30, 0, 0], [[-.05, -.72, .69], [-.40, -.82, .41], [.0, -.99, .10]], [[-.05, -.70, .71], [-.60, -.70, .39], [.92, .06, .38]], [-22, 0, 0])],
      [.96, M([28, 0, 0], [[-.05, -.72, .69], [-.40, -.82, .41], [.0, -.99, .10]], [[-.05, -.70, .71], [-.60, -.70, .39], [.92, .06, .38]], [-16, 0, 0])]], { stones: [[.42, .96]], steps: [], depth: 1, drive: { hit: .42, ahead: .08, down: .12, back: .02 } }),
    'Rallying Cry': cut('~vampire/salute', [[0, .06], [.20, .36], [.40, .78], [.76, 1.24], [1.16, 1.62]], cast(.40, .20), { home: .68 }),
    // one axe at the sky, the other at the ground before him: there they are to come up
    'Call of the Ancients': u(1.44, 'magic/2h-cast-spell1', [[0, .62], [.21, .95], [.34, 1.22], [.42, 1.36], [.90, 1.60], [1.44, 2.00]], cast(.42, .21), [
      [.21, M([6, 0, 0], [[.60, -.74, .30], [.70, -.50, .51], [.80, -.20, .57]], [[.60, -.74, .30], [.70, -.50, .51], [.80, -.20, .57]])],
      [.42, M([-6, -8, 0], [[.34, .86, .38], [.10, .99, .10], [.04, .98, -.20]], [[.30, -.56, .77], [.10, -.60, .79], [.0, -.64, .77]], [-6, 0, 0])],
      [.90, M([-4, -8, 0], [[.36, .82, .44], [.12, .97, .20], [.06, .99, -.10]], [[.30, -.60, .74], [.10, -.66, .74], [.0, -.70, .71]], [-4, 0, 0])]]),
    // arms thrown wide, then both axes crossed on the breast and the head back: he will not go down
    'Undying Rage': u(1.40, 'magic/2h-attack1', [[0, .30], [.21, .60], [.42, .86], [.90, 1.02], [1.40, 1.20]], cast(.42, .21), [
      [.21, M([-4, 0, 0], [[.80, -.20, .56], [.86, .30, .41], [.70, .70, .14]], [[.80, -.20, .56], [.86, .30, .41], [.70, .70, .14]])],
      [.42, M([-10, 0, 0], [[.30, -.86, .42], [-.72, .30, .63], [-.72, .64, .26]], [[.30, -.86, .42], [-.72, .30, .63], [-.72, .64, .26]], [-22, 0, 0])],
      [.90, M([-12, 0, 0], [[.30, -.86, .42], [-.72, .30, .63], [-.72, .64, .26]], [[.30, -.86, .42], [-.72, .30, .63], [-.72, .64, .26]], [-20, 0, 0])],
      [1.12, M([-2, 0, 0], [[.56, -.80, .22], [.60, -.60, .53], [.50, -.20, .84]], [[.56, -.80, .22], [.60, -.60, .53], [.50, -.20, .84]])]]),
    // the right boot up to the hip, both axes out to the sides for balance, and down with all his weight
    'Ground Stomp': done(clip(.86, cast(.34, .16), [
      [.20, { root: [.07, .0, -.02], hips: [-5, 0, -3], spine: [-3, 0, 0], chest: [-4, 0, 0], head: [6, 0, 0], kL: [.12, 0, -.08], kR: [.12, .50, .18], ...R([.84, .30, .10], [.74, .60, .16], [.50, .86, .10]), ...L([.84, .30, .10], [.74, .60, .16], [.50, .86, .10]) }, 'o'],
      [.34, { root: [-.03, -.12, .07], hips: [9, 0, 2], spine: [5, 0, 0], chest: [5, 0, 0], head: [-10, 0, 0], kL: [.12, 0, -.08], kR: [.15, 0, .24], ...R([.84, -.46, .20], [.90, -.32, .26], [.93, -.10, .32]), ...L([.84, -.46, .20], [.90, -.32, .26], [.93, -.10, .32]) }, 'i'],
      [.50, { root: [-.03, -.15, .07], hips: [11, 0, 2], spine: [6, 0, 0], chest: [5, 0, 0], head: [-12, 0, 0], kL: [.12, 0, -.08], kR: [.15, 0, .24], ...R([.80, -.54, .20], [.86, -.42, .26], [.90, -.24, .34]), ...L([.80, -.54, .20], [.86, -.42, .26], [.90, -.24, .34]) }, 's'],
      [.70, { root: [0, -.05, .03], hips: [4, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], head: [-4, 0, 0], kL: [.12, 0, -.08], kR: [.14, 0, .16], ...R([.56, -.80, .10], [.50, -.60, .62], [.30, -.10, .95]), ...L([.56, -.80, .10], [.50, -.60, .62], [.30, -.10, .95]) }, 's'],
      [.86, { root: [0, 0, 0], hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], kL: null, kR: null, ...HANG }, 's']], { fade: .08, out: .26, full: true })),
    'Leap Attack': cut('beast/jump-attack', [[0, .36], [.10, .66], [.30, 1.00], [.50, 1.44], [.62, 1.72], [.80, 1.98], [1.16, 2.60]], [[.10, 'jump'], [.50, 'whoosh']], { flat: true, loose: true, depth: .25, keys: [[0, tall(26)], ...beat(.46, .60, .96)] }),
    // down to it, both fists under the weight; up through the legs, fists at the breast and the breast back; the heave, arms long, forward and up, the hind boot off the floor; and a step to catch himself
    'Boulder Toss': u(1.06, 'barbarian/lift-boulder', [[0, .10], [.20, 1.36, 'barbarian/lift-boulder', .52, .10], [.36, 1.52], [.42, 1.62], [.60, 1.80], [1.06, 2.30]], [[.30, 'whoosh'], [.42, 'throw']], [
      [.20, M([14, 0, 0], [[.36, -.80, .48], [.0, -.86, .51], [.70, -.50, .51]], [[.36, -.80, .48], [.0, -.86, .51], [.70, -.50, .51]], [-10, 0, 0])],
      [.35, M([-14, 0, 0], [[.50, -.82, .28], [-.10, .50, .86], [.60, .60, .53]], [[.50, -.82, .28], [-.10, .50, .86], [.60, .60, .53]])],
      [.42, M([10, 0, 0], [[.24, .44, .87], [.14, .50, .85], [.36, .62, .70]], [[.24, .44, .87], [.14, .50, .85], [.36, .62, .70]])],
      [.54, M([16, 0, 0], [[.22, .06, .97], [.10, -.10, .99], [.30, .10, .95]], [[.22, .06, .97], [.10, -.10, .99], [.30, .10, .95]])]], { depth: .18, drive: { hit: .42, ahead: .18, back: .04 }, steps: [[.40, .58, 'L', .12], [.84, 1.02, 'L', .05, 0, 'home']] }),
    'Fissure': cut('magic/2h-attack5', [[0, .35], [.19, .60], [.38, .84], [.60, 1.02], [1.04, 1.34]], cast(.38, .19), { up: 15, depth: .3 }),
    'Seismic Step': cut('axe/unarmed-jump-running', [[0, .16], [.08, .28], [.24, .36], [.55, .74], [.72, .97], [1.04, 1.25]], [[.08, 'whoosh'], [.24, 'jump']], { flat: true }),
    // a short hop, both axes over his head, and down with both into the floor before him: the height is what the time allows, not a metre in a sixth of a second
    'Earthquake': done(clip(1.26, cast(.32, .16), [
      [.06, { root: [0, -.07, 0], hips: [6, 0, 0], chest: [2, 0, 0], kL: [.12, 0, -.06], kR: [.12, 0, .08], ...both([.50, -.20, .84], [.30, .60, .74], [.10, .96, .26]) }, 'o'],
      [.18, { root: [0, .15, .05], hips: [-6, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], head: [6, 0, 0], kL: [.13, .20, -.04], kR: [.13, .24, .12], ...both([.30, .80, .52], [.10, .97, .22], [.0, .80, -.60]) }, 'o'],
      [.32, { root: [0, -.30, .16], hips: [20, 0, 0], spine: [13, 0, 0], chest: [10, 0, 0], head: [-26, 0, 0], kL: [.16, 0, -.30], kR: [.16, 0, .50], ...both([.20, -.30, .93], [.08, -.10, .99], [.04, .05, 1]) }, 'i'],
      [.52, { root: [0, -.33, .16], hips: [21, 0, 0], spine: [14, 0, 0], chest: [10, 0, 0], head: [-28, 0, 0], kL: [.16, 0, -.30], kR: [.16, 0, .50], ...both([.22, -.32, .92], [.10, -.12, .99], [.06, .03, 1]) }, 's'],
      [.84, { root: [0, -.14, .08], hips: [9, 0, 0], spine: [5, 0, 0], chest: [4, 0, 0], head: [-8, 0, 0], kL: [.16, 0, -.30], kR: [.16, 0, .50], ...both([.34, -.70, .62], [.20, -.50, .84], [.10, -.20, .97]) }, 's'],
      [1.26, { root: [0, 0, 0], hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], kL: null, kR: null, ...HANG }, 's']], { fade: .06, out: .3, full: true, loose: true, depth: 1, stones: [[.32, .62]] })),
    'Avalanche': cut('great/slash2', [[0, 1.90], [.23, 2.30], [.36, 2.50], [.44, 2.62], [.60, 2.75], [.90, 2.95], [1.20, 3.10]], hit(.44, .21), { bow: 30 }),
    'Stone Skin': cut('great/power-up', [[0, .10], [.21, .33], [.42, .75], [1.00, 1.60], [1.40, 2.60]], cast(.42, .21)),
    'Worldsplitter': cut('magic/2h-area-attack1', [[0, .50], [.23, .92], [.36, 1.15], [.45, 1.33], [.90, 1.60], [1.20, 1.85], [1.56, 2.20]], cast(.45, .22), { depth: .15, bow: 30 }),
    'Rending Chop': cut('strike/attack-dual-wield-cross-slash', [[0, .16], [.14, .40], [.25, .60], [.34, .72], [.46, .90], [.66, 1.10], [.88, 1.30]], [[.14, 'whoosh'], [.25, 'hit'], [.40, 'whoosh']]),
    'Bloodletting Nova': cut('axe/360-low', [[0, .30], [.18, .59], [.36, .92], [.54, 1.13], [.80, 1.40], [1.06, 1.60]], cast(.36, .18), { loose: true, depth: .2, up: 22 }),
    'Crimson Cleave': cut('rokoko/slash-a', [[0, .08], [.18, .20], [.25, .24], [.31, .27], [.40, .32], [.60, .38], [.90, .40]], hit(.31, .13)),
    // the fists come together before the belt, then go back behind the hips, the breast out and the head back: the howl goes up, not out
    'Blood Howl': u(1.44, 'magic/2h-area-attack2', [[0, 1.30], [.21, 1.55], [.42, 1.90], [.90, 2.15], [1.44, 2.60]], cast(.42, .21), [
      [.21, M([8, 0, 0], [[.20, -.80, .57], [-.30, -.50, .81], [-.20, .30, .93]], [[.20, -.80, .57], [-.30, -.50, .81], [-.20, .30, .93]])],
      [.42, M([-12, 0, 0], [[.62, -.58, -.53], [.72, -.64, -.27], [.78, -.48, .40]], [[.62, -.58, -.53], [.72, -.64, -.27], [.78, -.48, .40]], [-26, 0, 0])],
      [.90, M([-14, 0, 0], [[.60, -.62, -.50], [.70, -.66, -.27], [.76, -.52, .39]], [[.60, -.62, -.50], [.70, -.66, -.27], [.76, -.52, .39]], [-24, 0, 0])]]),
    'Blood Totem': cut('magic/2h-attack4', [[0, .45], [.21, .72], [.42, 1.03], [.80, 2.00], [1.24, 2.90]], cast(.42, .21), { up: 15 }),
    'Massacre': cut('axe/melee-combo-attack1', [[0, 1.30], [.12, 1.55], [.24, 1.86], [.36, 2.12], [.52, 2.50], [.70, 3.05], [.86, 3.40], [1.10, 3.75]], [[.12, 'whoosh'], [.24, 'hit'], [.36, 'whoosh'], [.52, 'whoosh'], [.70, 'whoosh']]),
    // both axes back behind the right shoulder as for a throw, then forward and up with the whole back; he looks after them until they come down
    'Axe Rain': u(1.44, 'great/casting', [[0, .40], [.23, .60], [.44, .84], [.60, 1.00], [1.04, 1.30], [1.44, 1.56]], [[.23, 'whoosh'], [.44, 'cast'], [1.04, 'draw']], [
      [.23, M([-6, -24, 0], [[.66, .30, -.69], [.30, .90, -.32], [.20, .40, -.90]], [[-.36, .30, .88], [-.66, .70, .27], [-.40, .56, -.72]])],
      [.35, M([0, -8, 0], [[.52, .70, .49], [.22, .97, .10], [.12, .90, -.42]], [[-.10, .50, .86], [-.30, .92, .24], [-.20, .90, -.38]])],
      [.44, M([8, 10, 0], [[.26, .50, .83], [.16, .56, .81], [.10, .70, .71]], [[.26, .44, .86], [.16, .50, .85], [.10, .64, .76]], [-10, 0, 0])],
      [.60, M([12, 8, 0], [[.24, .0, .97], [.10, -.20, .97], [.06, -.30, .95]], [[.24, -.06, .97], [.10, -.26, .96], [.06, -.36, .93]], [-14, 0, 0])],
      [1.04, M([0, 0, 0], [[.50, -.80, .33], [.50, -.50, .70], [.50, .0, .87]], [[.50, -.80, .33], [.50, -.50, .70], [.50, .0, .87]], [-16, 0, 0])]]),
    'Bloodbath': cut('axe/360-high', [[0, .30], [.20, .60], [.39, .97], [.55, 1.20], [.80, 1.45], [1.30, 1.85]], cast(.39, .19)),
    // both axes crossed high over his head, torn apart and down to either side, and there he stands, shoulders forward, glaring from under his brows: a bull before it goes
    'Avatar of Carnage': u(2.05, 'great/casting', [[0, .40], [.30, .66], [.56, .90], [1.50, 1.30], [2.05, 1.56]], [[.30, 'roar'], [.56, 'cast']], [
      [.30, M([-8, 0, 0], [[.30, .84, .45], [-.36, .92, .16], [-.56, .80, .22]], [[.30, .84, .45], [-.36, .92, .16], [-.56, .80, .22]], [-8, 0, 0])],
      [.56, M([12, 0, 0], [[.72, -.62, .30], [.86, -.44, .26], [.90, -.36, .24]], [[.72, -.62, .30], [.86, -.44, .26], [.90, -.36, .24]], [-8, 0, 0])],
      [1.50, M([10, 0, 0], [[.70, -.66, .28], [.84, -.48, .26], [.88, -.42, .22]], [[.70, -.66, .28], [.84, -.48, .26], [.88, -.42, .22]], [-6, 0, 0])]], { drive: { hit: .56, ahead: .06, down: .05, back: .03 }, steps: [] }),
  },
  signs: {
    signature: cut('great/high-spin-attack', [[0, .10], [.30, .50], [.50, .95], [.62, 1.20], [.80, 1.40], [1.60, 1.80]], [[.30, 'roar'], [.50, 'whoosh'], [.62, 'hit']], { bow: 32 }),
    great: cut('axe/melee-combo-attack2', [[0, 1.00], [.26, 1.60], [.52, 2.20], [.66, 2.50], [.74, 2.72], [1.00, 2.90], [1.28, 3.20], [1.88, 3.90]], [[.26, 'whoosh'], [.66, 'whoosh'], [.74, 'cast'], [1.28, 'whoosh']], { depth: .16 }),
  },
};
const H = edged(warded(W, WARD), EDGE);
/** In a whirl the game turns him, to his left; edges.mjs plays the clip on the spot and cannot know which way the heads then go, so its table leaves the hafts as they hang and both axes went round with the flat ahead (measured with the turn laid over the clip: 91 and 99 degrees off their way). Here the hafts lie turned in the fists for the whole turn so that the edges lead: so many degrees right and left, from second a to z. */
const led = (c, a, z, r, l) => { const T = []; for (let t = a; t <= z + .001; t += .16) T.push(+t.toFixed(2)); c.rolls = { R: [...(c.rolls?.R || []), ...T.map((t) => [t, r])], L: [...(c.rolls?.L || []), ...T.map((t) => [t, l])] }; };
led(H.skills.Whirlwind, .52, 3.40, 77, 45); led(H.clips.whirl, 0, HALF * 2, 100, 33);
export default H;
