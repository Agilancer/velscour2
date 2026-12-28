import { O3, act, bent, deed, late, poise, rec , cast } from './kit.js';
import { borne } from './borne.js';

// carrion_witch: bent double, chin up out of the bend, one hand hanging on the crook she has planted beside her, the lantern held low before her feet; one hip is bad, and she never straightens but to curse
const B = 30, CW = bent(B, { aR: [.67, -.68, -.05], fR: [.57, -.54, .36], hR: [.31, .90, -.16], aL: [.74, -.58, .34], fL: [.56, -.02, .83], hL: [0, .8, .6] });
// What she bows for in a deed she bows from the hips and out of the knees, not with the back: a back bent double and bent once more shows the camera a tuft of hair. And the lantern does not hang before her belly: a hand's breadth further out than the elbow would like it, there is floor to be seen between the light and her rags
const FOLD = (v) => { const o = { ...v }; let more = 0; for (const [c, k] of [['spine', .3], ['chest', .3]]) if (o[c] && o[c][0] > 0) { more += o[c][0] * (1 - k); o[c] = [o[c][0] * k, o[c][1], o[c][2]]; } if (more && o.root) o.root = [o.root[0], o.root[1] - Math.min(.05, more * .004), o.root[2]]; const out = (n, x, top) => { const a = o[n]; if (!a || a[1] > .4 || a[0] > top) return; const l = Math.hypot(...a), b = [Math.min(top * l, a[0] + x * (1 - Math.abs(a[1] / l) * .5)), a[1], a[2]], m = Math.hypot(...b); o[n] = b.map((q) => q / m); }; if (!o.near) { out('aL', .22, .78); out('fL', .38, .66); } delete o.near; return o; };
// And from the blow on the chin goes twelve degrees further out of the bend; the rig stops it where a neck stops (`gaze.up`)
const cw1 = deed(CW, B), cw0 = (dur, ev, rows, o) => { const hit = ev.find((e) => /^(cast|hit|throw)/.test(e[1]))?.[0] ?? 99, at = {}; return cw1(dur, ev, rows.map(([t, v, e]) => { let p = 0; for (const c of ['hips', 'spine', 'chest']) p += at[c] = v[c]?.[0] ?? at[c] ?? 0; const w = FOLD(v); if (t >= hit - .03 && t < dur - .14 && w.head && p > -6) w.head = [w.head[0] - 12, w.head[1], w.head[2]]; return [t, w, e]; }), o); }, cw = (dur, ev, rows, o) => late(cw0(dur, ev, [], o), () => cw0(dur, ev, rows(), o).keys), PL = { aR: [.67, -.68, -.05], fR: [.57, -.54, .36], hR: [.31, .90, -.16] };
// Three of her moves are free recordings (Mesh2Motion, CC0) on her own bones, brought there with Rokoko in Blender: assets/motion/carrionwitch.bin. What she holds was not in them: hook and lantern are written here.
const back = (rows) => rows.flatMap(([t, v, e]) => (Object.values(v).includes(null) ? [[t, v, e]] : cw0(9, [], [[t, v, e]], { hold: true }).keys)), U = (mo, at, ev, { keys, ...o } = {}) => { const c = act('carrionwitch/' + mo, at, ev, { out: .30, fade: .08, ...o }); return keys ? late(c, () => back(keys())) : c; };
// how she stands: the arm with the crook by the floor, the arm with the lantern by her breast, which looks 21 degrees to her right (borne.js); legs, hips and back come out of recordings: old, not folded
const cz = borne({ yaw: -21.5, aR: [.40, -.91, -.03], fR: [.54, -.11, .83], hR: [.16, .93, .32], aL: [.40, -.83, .39], fL: [.12, -.31, .94], hL: [0, 1, .05] });
// The recorded legs stay on their spot; hers go somewhere: a boot, or both, and the hips over it set out at a, are there at b, still there at c, home at d; in leg lengths, as in the stance
const ST = { root: [-.04, -.13, -.02], kL: [.03, 0, .13], kR: [.02, 0, -.11] }, paces = (a, b, c, d, to) => { const at = (P) => Object.fromEntries(['kL', 'kR', 'root'].map((k) => [k, P[k] || ST[k]])); return [[a, at(ST)], [b, at(to)], [c, at(to)], [d, at(ST)]]; };
export default {
  // both hands' worth of her hangs on the crook
  poise: poise(9.2, { root: [-.17, -.01, .02], hips: [0, 0, -8], spine: [2, -4, 5], chest: [2, -8, 7], neck: [-4, 2, 0], head: [-12, 12, -10] }, { root: [-.07, -.02, 0], hips: [0, 0, -4], chest: [2, 0, 4], head: [-9, -6, 0] }),
  // the hump is in the back; the neck goes out in front of it and the face is lifted to whoever stands over her: that is all anybody sees of her from above
  stance: { ...CW, hips: [9, 8, -5], spine: [8, 0, 4], chest: [18, -6, 5], neck: [8, 0, -4], head: [-56, 6, -8], kL: [.03, 0, .13], kR: [.02, 0, -.11], root: [-.04, -.13, -.02] },
  runPose: { ...bent(34, { aR: [.62, -.66, .42], fR: [.50, -.10, .86], hR: [.20, .72, .66], aL: [.64, -.56, .52], fL: [.42, .04, .91] }) },
  // the left hip is the bad one: that foot is put far out and rolled over with a dip, the crook goes down beside it, and the good one only just comes up level
  gait: { step: 1.04, leap: .86, carry: { L: [4, 5], R: [10, 6], turn: [9, 9], late: .10, hand: -.75 }, walk: 2.2, lean: 2, runLean: 6, twist: .6, bob: 1, weave: .08, sway: 1.5, armSwing: .06, crouch: .12, breathe: 1.5, limp: .9 },
  moves: { track: { stand: .15, walk: .10, run: .02 }, gaze: { by: .7, most: 40, up: 36, low: 28, nape: 46, flinch: 12 }, idle: ['dead/idle', 'magic/crouch-idle'], walk: { f: 'axe/walk-forward', b: 'magic/crouch-walk-back', l: 'magic/crouch-walk-left', r: 'magic/crouch-walk-right' }, run: { f: 'dead/run', b: 'magic/run-back', l: 'magic/run-left', r: 'magic/run-right' }, keep: { hips: [.8, .6, .4], spine: [.8, .9, .7], chest: [.8, .9, .7], neck: [.8, .9, .7], head: [.7, .8, .6], root: [.9, .45, .3], kL: [1, 0, 0], kR: [1, 0, 0], right: 1, left: [.8, .9, .8] }, add: { chest: [-6, 0, 0], head: [-14, 0, 0] }, limp: .07, rest: .9 },
  clips: {
    // a rake: the hook goes out over them as far as she reaches, all of her behind it on the front boot, and is hauled in past the hip; the light is flung out behind, clear of the shaft
    swing1: cz(.64, ['magic/2h-attack5', [[0, 1.74], [.11, 1.91], [.22, 2.08], [.33, 2.20], [.64, 2.60]]], cast(.22), [...paces(.05, .21, .34, .52, { kL: [.03, 0, .44], root: [-.03, -.17, .20] }),
      [.10, { aR: [.52, -.20, .60], fR: [.24, .74, .62], hR: [.08, .92, -.38], aL: [.60, -.72, .34], fL: [.50, -.20, .84], bow: [-2, 0, 0] }],
      [.17, { aR: [.42, -.0, .90], fR: [.12, .40, .90], hR: [.02, .62, .78], aL: [.46, -.87, -.18], fL: [.44, -.62, .65], bow: [6, 5, 0] }],
      [.22, { aR: [.32, -.12, .94], fR: [.06, .04, 1], hR: [-.04, .26, .97], aL: [.36, -.90, -.25], fL: [.38, -.66, .65], bow: [11, 10, 0], eye: [-4, 0, 0] }],
      [.33, { aR: [.42, -.56, .71], fR: [.20, -.10, .97], hR: [0, .22, .98], aL: [.34, -.92, -.20], fL: [.36, -.66, .66], bow: [11, 8, 0], eye: [-4, 0, 0] }],
      [.44, { aR: [.52, -.84, .10], fR: [.46, -.12, .88], hR: [.06, .60, .80], aL: [.34, -.93, .10], fL: [.36, -.56, .75], bow: [4, 3, 0], eye: [0, 0, 0] }]], { full: true, out: .28, steps: [[.05, .21, 'L', .10], [.34, .52, 'L', .08, 0, 'home']] }),
    // the curl of the crook takes them by the belt and holds them there; and with a step after it the lantern comes round over her shoulder and into their faces
    swing2: cz(.66, ['~sword/attack4', [[0, .06], [.12, .28], [.25, .45], [.38, .56], [.66, .94]]], cast(.25, .12), [
      [.12, { aR: [.44, -.70, .56], fR: [.16, -.10, .98], hR: [.04, .50, .86], aL: null, fL: null, hL: null }],
      [.25, { aR: [.48, -.78, .40], fR: [.20, -.16, .97], hR: [-.04, .10, .99], aL: null, fL: null, hL: null }],
      [.38, { aR: [.54, -.84, .06], fR: [.34, -.14, .93], hR: [.02, .20, .98], aL: null, fL: null, hL: null }],
      [.52, { aR: [.44, -.88, .16], fR: [.46, -.12, .88], hR: [.12, .74, .66] }]], { full: true, out: .26 }),
    // both hands up on the crook, up on her toes with it, and down, the light flung out from her: the ground hears it
    swing3: act('strike/attack-two-handed-overhead-slam', [[0, .26], [.15, .52], [.29, .76], [.42, .88], [.58, 1.10], [.84, 1.60]], cast(.29, .13), { out: .28, full: true, aim: [[.16, { aL: null, fL: null }], [.28, { aL: [.42, -.56, .71], fL: [.26, -.44, .86] }], [.40, { aR: null }], [.50, { aR: [.70, -.60, .38], fR: [.44, -.20, .87], hR: [.30, .30, .90] }], [.64, { aR: [.66, -.68, .32], fR: [.40, -.20, .89], hR: [.24, .60, .76] }], [.66, { aL: [.64, -.66, .40], fL: [.40, -.30, .87] }], [.80, { aR: [.56, -.80, .20], fR: [.44, -.14, .88], hR: [.16, .86, .48], aL: [.44, -.80, .41], fL: [.16, -.30, .94] }]] }),
    // gleaning: she stoops for them, the knees first and the hand last, the lantern down between her feet to see by, and the hook creeps in under them the whole time; and then she straightens the old back for once and has them off the ground like a sheaf on a fork, hung out before her on the long end, and leans back against the load
    swing4: U('attack-gather', [[0, .30], [.10, .52], [.20, .72], [.30, 1.00], [.38, 1.32], [.52, 1.55], [.80, 1.95]], [[.27, 'whoosh'], [.37, 'cast']], { steps: [[.03, .17, 'L', .09], [.30, .43, 'R', .09], [.52, .66, 'L', .06, 0, 'home'], [.65, .79, 'R', .06, 0, 'home']], keys: () => [
      [.09, { hips: [8, -4, 0], spine: [0, -2, 0], chest: [0, -4, 0], neck: [-2, 2, 0], head: [-6, 8, 0], root: [.03, -.12, .05], kL: [.01, 0, .20], kR: O3, aR: [.74, -.62, .26], fR: [.54, -.36, .76], hR: [-.50, .40, .77], aL: [.80, -.50, .30], fL: [.70, -.30, .64], hL: [0, .8, .6] }],
      [.19, { hips: [9, -9, 0], spine: [2, -4, 0], chest: [0, -8, 0], neck: [-4, 4, 0], head: [-12, 14, 0], root: [.04, -.21, .09], kL: [.02, 0, .26], aR: [.62, -.66, .42], fR: [.30, -.50, .81], hR: [-.72, -.06, .66], aL: [.80, -.54, .26], fL: [.70, -.40, .59] }],
      [.285, { hips: [13, -13, 0], spine: [4, -6, 0], chest: [2, -10, 0], neck: [-6, 6, 0], head: [-16, 20, 0], root: [.07, -.37, .15], aR: [.52, -.62, .58], fR: [.14, -.46, .87], hR: [-1.1, -.20, .30], aL: [.82, -.56, .12], fL: [.74, -.50, .45] }, 'l'],
      [.335, { hips: [6, -4, 0], spine: [0, -2, 0], chest: [-2, -4, 0], neck: [-2, 0, 0], head: [-8, 8, 0], root: [.03, -.18, .07], aR: [.62, -.46, .62], fR: [.40, -.20, .90], hR: [.10, .10, .95], aL: [.84, -.52, .10], fL: [.76, -.46, .46] }, 'l'],
      [.38, { hips: [-3, 4, 0], spine: [-8, 2, 0], chest: [-10, 4, 0], neck: O3, head: [0, -6, 0], root: [-.03, .0, -.04], kL: [.02, 0, .22], kR: [.02, 0, -.12], aR: [.50, -.42, .76], fR: [.22, .0, .97], hR: [.26, .40, .88], aL: [.80, -.60, -.06], fL: [.72, -.62, .30] }, 'l'],
      [.45, { hips: [-9, 6, 0], spine: [-13, 3, 0], chest: [-17, 8, 4], head: [6, -10, 0], root: [-.07, .02, -.14], aR: [.54, -.42, .73], fR: [.26, .04, .96], hR: [.22, .50, .84], aL: [.76, -.64, -.14], fL: [.70, -.68, .20] }, 'o'],
      [.56, { hips: [-7, 5, 0], chest: [-14, 6, 5], head: [2, -8, 2], root: [-.08, -.03, -.14], aR: [.60, -.42, .68], fR: [.34, .04, .94], hR: [.16, .60, .80], aL: [.76, -.64, -.04], fL: [.68, -.60, .40] }],
      [.72, { hips: O3, spine: O3, chest: [-2, 0, 0], head: [-2, 0, 0], root: [-.02, -.06, -.02], kL: O3, kR: O3, aR: [.66, -.56, .50], fR: [.56, -.10, .82], hR: [.26, .95, -.16], aL: [.60, -.60, .52], fL: [.40, -.04, .91] }]] }),
    // the last of the round, and the crook as it was made to be used, only not on sheep: it hangs over the wrong shoulder with the whole old woman wound up under it, she goes into them with the bad leg, and the hook is torn down through them, at the height of their throats, as far as her other knee, and stays there while she looks what came with it; and by the front, as it went, she takes it home
    swing5: cz(.92, ['carrionwitch/attack-claw', [[0, .14], [.13, .36], [.23, .50], [.30, .585], [.38, .63], [.56, .68], [.92, .76]]], [[.19, 'whoosh'], [.30, 'cast']], [...paces(.14, .29, .54, .74, { kL: [.03, 0, .50], root: [.03, -.20, .24] }),
      [.12, { aR: [.60, .44, .20], fR: [.20, .94, .10], hR: [.06, .90, -.42], aL: [.70, -.60, .40], fL: [.50, -.30, .81] }],
      [.21, { aR: [.60, .56, .24], fR: [.26, .90, .10], hR: [.14, .86, -.48], aL: [.80, -.50, .20], fL: [.70, -.20, .68] }],
      [.26, { aR: [.44, .30, .85], fR: [.16, .56, .81], hR: [.10, .66, .74] }],
      [.30, { aR: [.32, -.10, .94], fR: [.06, .06, 1], hR: [-.02, .14, .99], aL: [.90, -.30, -.30], fL: [.94, .0, .20] }],
      [.38, { aR: [.0, -.44, .90], fR: [-.36, -.22, .91], hR: [-.56, -.24, .79], aL: [.94, -.10, -.30], fL: [.96, .16, .10] }],
      [.52, { aR: [-.02, -.46, .89], fR: [-.38, -.22, .90], hR: [-.58, -.22, .78], aL: [.94, -.16, -.26], fL: [.96, .10, .14] }],
      [.64, { aR: [.24, -.60, .76], fR: [.04, .0, 1], hR: [-.10, .30, .95], aL: [.76, -.56, .20], fL: [.60, -.16, .78] }],
      [.78, { aR: [.40, -.88, .20], fR: [.44, -.10, .89], hR: [.12, .80, .58], aL: [.44, -.80, .40], fL: [.18, -.30, .94] }]], { full: true, out: .36, steps: [[.03, .14, 'R', .06], [.14, .29, 'L', .13], [.54, .74, 'L', .08, 0, 'home']] }),
    // her knees go and she is on her hands, and the lantern rolls away from her; she lifts her face to it and drags herself after it, one pull, one knee; and lies there with the cheek on the ground and the hand not quite at the light
    die2: U('death-crawl', [[0, 0], [.95, .23], [1.12, .42], [1.40, .66], [1.70, .92], [2.0, 1.02]], [[1.52, 'fall']], { hold: true, full: true, drops: .46, keys: () => [
      [.10, { hips: [-4, 6, 0], spine: [-8, 4, 0], chest: [-12, 10, 6], neck: O3, head: [0, -8, 8], root: [0, -.04, -.06], kL: O3, kR: O3, aR: [.80, -.20, .56], fR: [.76, .20, .60], hR: [.10, .97, .20], aL: [.80, .10, .60], fL: [.70, .40, .58], hL: [0, .8, .6] }, 'o'],
      [.44, { hips: [14, 0, 0], spine: [4, 0, 0], chest: [0, 0, 0], head: [-10, 0, 0], root: [0, -.52, .06], kL: [.05, .02, -.26], kR: [.06, .02, -.06], aR: [.60, -.30, .74], fR: [.40, -.10, .90], aL: [.40, -.20, .90], fL: [.10, -.10, .99] }, 'i'],
      [.76, { hips: [44, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], neck: [-4, 14, 0], head: [-14, 24, 0], root: [0, -.68, .16], kL: [.06, .04, -.70], kR: [.10, .04, -.50], aR: [.50, -.30, .80], fR: [.20, -.50, .84], aL: [.40, -.30, .86], fL: [.10, -.40, .90] }, 'i'],
      [.94, { hips: null, spine: null, chest: null, neck: [-6, 20, 0], head: [-6, 40, 0], root: [0, -.80, .14], kL: null, kR: null, aL: null, fL: null, hL: null, aR: null, fR: null, hR: null }],
      [1.06, { neck: [-20, 20, 0], head: [-20, 46, 0] }], [1.40, { root: [.02, -.79, .38], head: [-20, 46, 0] }], [1.50, { root: [.02, -.80, .42], neck: [-10, 24, 0], head: [0, 50, 0] }], [1.70, { neck: [6, 26, 0], head: [30, 54, 0] }, 'i']] }),
    // the curse: down into the rags first, then the back comes up one bone at a time and the head last of all; the curl of the crook comes down out of it at them, and the light is held up beside her face so that they see who says it
    cast: cz(.84, 'rise', [[.18, 'roar'], [.33, 'cast']], [
      [.17, { aR: [.50, -.72, .40], fR: [.30, .10, .95], hR: [.10, .98, -.10], aL: [.30, -.92, .24], fL: [.10, -.40, .91] }],
      [.33, { aR: [.34, -.22, .91], fR: [.10, .10, .99], hR: [0, .44, .90], aL: [.44, -.20, .87], fL: [.30, .80, .52] }],
      [.52, { aR: [.34, -.18, .92], fR: [.10, .08, .99], hR: [0, .36, .93], aL: [.46, -.12, .87], fL: [.32, .82, .47] }]]),
    // as one empties a bucket: the crook goes back outside her arm, low, along the floor and up under them
    throw: cz(.54, 'spear', [[.1, 'whoosh'], [.23, 'throw']], [
      [.05, { aR: [.72, -.68, -.13], fR: [.76, -.58, .28], hR: [.63, .68, -.37] }],
      [.11, { aR: [.73, -.43, -.53], fR: [.64, -.56, -.53], hR: [.46, -.06, -.89], aL: [.53, -.58, .62], fL: [.44, -.09, .89], hL: [.15, .86, .49] }],
      [.16, { aR: [.74, -.67, .01], fR: [.64, -.77, .09], hR: [.95, -.33, .02] }],
      [.20, { aR: [.36, -.65, .67], fR: [.20, -.47, .86], hR: [.48, -.14, .87] }],
      [.24, { aR: [-.15, -.26, .96], fR: [-.31, .10, .94], hR: [-.26, .16, .95], aL: [.46, -.87, -.16], fL: [.40, -.56, .73] }],
      [.33, { aR: [.04, .01, 1], fR: [-.06, .42, .90], hR: [-.04, .69, .72] }],
      [.43, { aR: [.23, -.43, .87], fR: [.12, -.03, .99], hR: [.16, .88, .45] }]]),
    // the legs go both ways at once, she slides down the crook with the hand still on it, and what is left tips over backwards: for once in her life she lies straight, arms wide, the face to the sky for the crows
    die: cw(2.1, [[1.30, 'fall']], () => [
      [.12, { hips: [-8, 0, 0], spine: [-14, 0, 0], chest: [-18, -10, -8], neck: O3, head: [8, 10, -4], root: [0, -.02, -.08], kL: O3, kR: O3, aR: [.60, -.20, .76], fR: [.20, .20, .96], hR: [.04, .99, .10], aL: [.80, -.20, .50], fL: [.60, -.10, .80], hL: [0, .8, .6] }, 'o'],
      [.48, { hips: [2, -10, -6], spine: [2, 0, -4], chest: [0, 0, -6], head: [-6, 0, -4], root: [-.04, -.52, -.04], kL: [.16, .02, .04], kR: [.16, .02, 0], aR: [.50, .40, .76], fR: [.20, .60, .77], hR: [.10, .99, .10], aL: [.86, -.06, .50], fL: [.76, .20, .62] }, 'i'],
      [.80, { hips: [-10, -18, -14], spine: [6, 0, -6], chest: [2, 0, -8], neck: [2, 0, 0], head: [4, 6, -8], root: [-.10, -.78, -.14], kL: [.10, .04, .10], kR: [.22, .04, .14], aR: [.60, .70, .40], fR: [.30, .60, .74], hR: [.50, .80, .30], aL: [.90, .10, .42], fL: [.80, .20, .56] }],
      [1.28, { hips: [-62, -20, -34], spine: [-6, 0, 0], chest: [-18, 6, 0], neck: [6, 0, 0], head: [16, -10, 0], root: [-.22, -.91, -.24], kL: [.02, .02, .16], kR: [.20, .02, .26], aR: [.80, .50, .30], fR: [.70, .70, .10], hR: [.50, .80, .30], aL: [.90, .10, -.10], fL: [.96, .20, .10] }, 'i'],
      [1.42, { head: [32, -12, 0] }, 'o'], [1.75, { chest: [-20, 6, 0], head: [26, -16, 0] }]], { fade: .12, hold: true, full: true }),
    // she drinks the light out of the lantern: up over her face with it, two gulps like a crow
    drink: cz(.78, 'aria', [[.32, 'cast']], [
      [.16, { aR: [.52, -.83, .17], fR: [.62, -.20, .76], hR: [.15, .98, -.10], aL: [.37, .16, .91], fL: [-.28, .63, .72], hL: [-.04, .85, .53] }],
      [.28, { aL: [.34, .58, .74], fL: [-.35, .74, .58] }],
      [.64, { aL: [.51, -.53, .67], fL: [.33, -.01, .94] }]]),
    // a crow on a gallows: the arms go back like wings, the neck goes out, and it is said twice
    roar: cz(1.02, 'burst', [[.18, 'roar'], [.3, 'cast']], [
      [.15, { aR: [.39, -.66, .64], fR: [.10, -.18, .98], hR: [.22, .96, .18], aL: [.43, -.68, .60], fL: [.05, -.29, .95], hL: [-.02, .85, .53] }],
      [.22, { aR: [.90, -.34, .26], fR: [.90, .04, .44], aL: [.83, -.46, .33], fL: [.77, -.02, .64] }],
      [.31, { aR: [.87, .32, -.38], fR: [.89, .37, -.28], hR: [.41, .86, -.30], aL: [.97, .07, -.23], fL: [.99, .15, -.07] }],
      [.44, { aR: [.91, .11, -.40], aL: [.96, -.12, -.23] }],
      [.56, { aR: [.83, .38, -.40], fR: [.85, .42, -.30], aL: [.95, .15, -.26], fL: [.97, .25, -.08] }],
      [.80, { aR: [.68, -.71, .19], fR: [.59, -.19, .79], hR: [.15, .99, -.06], aL: [.64, -.64, .43], fL: [.45, -.09, .89] }]]),
    // she hooks the sky with the crook, as far up as a crooked back will go, and hauls it down on them
    raise: cz(.80, 'haul', [[.2, 'whoosh'], [.36, 'cast']], [
      [.12, { aR: [.68, -.73, .03], fR: [.77, .17, .61], hR: [.06, 1, -.01], aL: [.63, -.75, .20], fL: [.49, -.41, .77], hL: [.04, .86, .52] }],
      [.26, { aR: [.32, .85, .41], fR: [.12, .96, .27], hR: [-.02, .95, .30], aL: [.80, -.59, -.12], fL: [.57, -.49, .66] }],
      [.33, { aR: [.53, .10, .84], fR: [.32, .24, .92], hR: [.18, .42, .89] }],
      [.38, { aR: [.86, -.35, .38], fR: [.73, .04, .68], hR: [.67, .45, .59], aL: [.75, -.17, .63], fL: [.51, .18, .84] }],
      [.52, { aR: [.86, -.50, -.02], fR: [.88, -.11, .46], hR: [.76, .55, .33] }],
      [.66, { aR: [.56, -.80, .20], fR: [.55, -.19, .81], hR: [.13, .98, .17], aL: [.56, -.63, .53], fL: [.35, -.10, .93] }]]),
    // the lantern goes up, and is set down hard before them, with the whole back behind it; and with the other hand she drives the foot of the crook into the floor, and sinks on it
    slam: cz(.86, 'fell', [[.20, 'whoosh'], [.34, 'cast']], [
      [.18, { aR: [.44, -.40, .80], fR: [.30, .30, .90], hR: [.04, .98, .20], aL: [.44, .56, .70], fL: [.20, .90, .39], root: [-.04, -.10, -.02] }],
      [.34, { aR: [.40, -.88, .24], fR: [.24, -.74, .62], hR: [.02, .99, .14], aL: [.24, -.62, .75], fL: [.06, -.60, .80], bow: [10, 0, 0], root: [-.04, -.19, .04] }],
      [.54, { aR: [.40, -.88, .24], fR: [.24, -.76, .60], hR: [.02, .99, .14], aL: [.24, -.68, .69], fL: [.06, -.66, .75], bow: [10, 0, 0], root: [-.04, -.21, .04] }],
      [.70, { root: [-.04, -.13, -.02] }]], { both: true }),
    // the curl of the crook set against them and shoved off, as one shoves a boat off the bank: from the back foot, through the hip, down the whole length of it
    push: cz(.62, 'push', [[.14, 'whoosh'], [.24, 'cast']], [
      [.13, { aR: [.56, -.80, -.20], fR: [.30, -.10, .95], hR: [.06, .30, .95], aL: [.30, -.70, .65], fL: [-.10, .10, .99] }],
      [.24, { aR: [.28, -.24, .93], fR: [.02, .02, 1], hR: [0, .24, .97], aL: [.50, -.80, .33], fL: [.30, .10, .95] }],
      [.40, { aR: [.28, -.18, .94], fR: [.02, .06, 1], hR: [0, .28, .96], aL: [.50, -.80, .33], fL: [.30, .10, .95] }]]),
    // the crook is put up between them like a gatepost, slantwise, the curl of it over her head to catch what comes, and the light goes behind her
    guard: cz(.41, ['magic/block-react-large', [[0, .04], [.41, .70]]], [], [
      [.06, { aR: [.34, -.34, .88], fR: [-.20, .30, .93], hR: [-.30, .95, .10], aL: [.50, -.86, -.10], fL: [.40, -.20, .89] }],
      [.30, { aR: [.36, -.42, .83], fR: [-.16, .24, .96], hR: [-.26, .96, .10], aL: [.48, -.87, 0], fL: [.36, -.24, .90] }]], { fade: .05, out: .30 }),
    // she hangs on it like an old woman at a gate, the stick planted before her and the brow against the shaft, and rocks, and mumbles
    pray: cw(2.3, [[.9, 'cast']], () => [
      [.40, { hips: [-3, 0, 0], spine: [-2, 0, 0], chest: [-4, 6, 0], neck: [4, 0, 0], head: [24, -8, 0], root: [0, -.14, -.02], kL: [.02, 0, -.01], kR: [.03, 0, .01], aL: [.50, -.70, .50], fL: [.10, -.60, .80], hL: [0, .8, .6], aR: [.13, -.99, .10], fR: [-.05, -.93, .36], hR: [.02, 1, .02] }],
      [.80, { chest: [2, 8, 0], head: [29, -10, 0], root: [0, -.17, .01], aR: [.14, -.98, .12], fR: [-.05, -.93, .37], hR: [.01, 1, .01] }], [1.04, { chest: [-4, 4, 0], head: [23, -6, 0], root: [0, -.17, -.03], aR: [.14, -.98, .12], fR: [-.05, -.93, .37], hR: [.01, 1, .01] }], [1.28, { chest: [2, 8, 0], head: [30, -10, 4], root: [0, -.18, .02], aR: [.14, -.98, .12], fR: [-.05, -.93, .37], hR: [.01, 1, .01] }], [1.50, { chest: [-4, 4, 0], head: [28, -4, 0], root: [0, -.17, -.05], aR: [.14, -.98, .12], fR: [-.05, -.93, .37], hR: [.01, 1, .01] }],
      [2.02, { hips: O3, spine: O3, chest: [2, 0, 0], neck: O3, head: [4, 0, 0], root: [0, -.05, 0], kL: O3, kR: O3, aL: [.44, -.62, .64], fL: [.04, -.10, .99], aR: [.16, -.98, .10], fR: [.0, -.94, .34], hR: [.02, 1, .02] }]], { out: .5 }),
    // a bundle by the road with a stick standing in the ground before it; the head comes up first, listening, and then she climbs the stick, the foot of it where it was all the while, with a stop at the bad hip
    wake: { ...cw(2.7, [], () => [
      [0, { hips: [14, 0, 0], spine: [16, 0, 0], chest: [18, 0, 0], neck: [10, 0, 0], head: [44, 0, 0], root: [0, -.50, -.10], kL: [.08, 0, .02], kR: [.09, 0, -.04], aL: [.50, -.80, .30], fL: [.10, -.50, .86], hL: [0, .8, .6], aR: [.42, -.58, .70], fR: [.30, -.40, .86], hR: [-.01, .95, .29] }],
      [.60, { chest: [16, 6, 0], neck: [0, 6, 0], head: [6, 26, -10], root: [0, -.49, -.10], aR: [.42, -.70, .58], fR: [.30, -.50, .81], hR: [-.01, .95, .29] }], [.95, { neck: [0, -6, 0], head: [2, -26, 8], aR: [.28, -.86, .42], fR: [.15, -.70, .70], hR: [-.07, .95, .27] }],
      [1.40, { hips: [6, 0, 0], spine: [10, 0, 0], chest: [10, -4, 0], neck: O3, head: [10, 0, 0], root: [-.03, -.30, .02], aL: [.40, -.60, .70], fL: [.10, -.10, .99], aR: [.14, -.98, .17], fR: [-.04, -.89, .45], hR: [-.08, 1, .05] }], [1.62, { chest: [16, -8, 0], head: [22, 0, 6], root: [-.02, -.36, .00], aR: [.10, -.93, .35], fR: [-.06, -.80, .60], hR: [-.11, .98, .12] }],
      [1.85, { aR: [.17, -.98, -.15], fR: [-.01, -.99, .15], hR: [-.09, .97, .23] }],
      [2.10, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], head: [2, 0, 0], root: [-.02, -.02, .03], kL: [.02, 0, 0], kR: O3, aR: [.21, -.97, .11], fR: [.05, -.91, .41], hR: [-.09, .99, -.12] }], [2.45, { aR: [.22, -.95, .24], fR: [.05, -.85, .53], hR: [-.09, .96, -.27] }]]), out: .5, full: true, fade: .1 },
    // the crook goes in ahead of her and she goes round it, knees up beside her like an old goat over a ditch; and comes down on both feet on the other side with a grunt
    leap: cw(1.0, [[.10, 'jump'], [.58, 'hit']], () => [
      [.10, { hips: [8, 0, 0], spine: [6, 0, 0], chest: [8, -8, 0], neck: O3, head: [-10, 8, 0], root: [0, -.24, .06], kL: [.03, 0, .14], kR: [.03, 0, -.10], aR: [.44, .10, .89], fR: [.10, .30, .95], hR: [.04, .94, -.34], aL: [.50, -.50, .70], fL: [.20, .10, .97], hL: [0, .8, .6] }, 'o'],
      [.24, { hips: [-2, 12, 10], spine: [-4, 4, 4], chest: [-6, 10, 6], head: [2, -14, 0], root: [.06, .02, .08], kL: [.16, .34, .10], kR: [-.04, .40, -.10], aR: [.60, -.10, .79], fR: [.30, .10, .95], hR: [.04, .99, .10], aL: [.86, .20, .46], fL: [.76, .40, .50] }],
      [.42, { hips: [2, 4, 12], chest: [0, 0, 6], head: [4, -4, 0], root: [.05, .06, .04], kL: [.18, .46, .20], kR: [-.04, .50, .08], aR: [.66, -.30, .69], fR: [.40, 0, .92], hR: [.10, .90, .42], aL: [.90, .34, .26], fL: [.80, .54, .26] }],
      [.52, { hips: [4, 0, 2], spine: O3, chest: [2, 0, 0], root: [.01, -.04, .06], kL: [.08, .12, .22], kR: [.02, .16, .02], aR: [.60, .10, .79], fR: [.36, .40, .84], hR: [.10, .98, .20] }, 'l'],
      [.585, { hips: [12, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], head: [-14, 0, 0], root: [0, -.30, .10], kL: [.08, 0, .22], kR: [.08, 0, -.08], aR: [.60, .22, .77], fR: [.40, .40, .82], hR: [.14, .98, .06], aL: [.80, -.10, .59], fL: [.60, .30, .74] }, 'l'],
      [.70, { hips: [12, 0, 0], chest: [14, 0, 0], head: [-10, 0, 0], root: [0, -.32, .10] }, 'o'],
      [.86, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], head: [-2, 0, 0], root: [0, -.14, .04], kL: [.03, 0, .08], kR: [.03, 0, -.03], aR: [.56, -.60, .56], fR: [.50, -.16, .85], hR: [.14, .98, -.10], aL: [.50, -.56, .66], fL: [.20, .06, .97] }]], { full: true, out: .5 }),
    // she can run when she must, and nobody would have thought it: long strides, the hump down, the crook held low out before her, curl first, the light shut in against her ribs
    dash: cz(.44, ['magic/sprint-forward', [[0, .02], [.44, .58]]], [[.02, 'whoosh']], [
      [.09, { aR: [.42, -.66, .62], fR: [.10, -.06, .99], hR: [0, .40, .92], aL: [.30, -.94, .10], fL: [-.30, .20, .93] }],
      [.33, { aR: [.42, -.62, .66], fR: [.10, -.02, 1], hR: [0, .44, .90], aL: [.30, -.94, .10], fL: [-.30, .20, .93] }]], { fade: .05, full: true, back: .5 }),
    // the wheel: crook out one way, light out the other; she leans into the first half of the round and comes up out of the second on the good leg
    whirl: { ...cw(.80, [], () => [
      [.01, { hips: [6, 0, 6], spine: [2, 0, 4], chest: [4, 0, 6], neck: O3, head: [0, -14, -8], root: [-.04, -.12, 0], kL: [.08, 0, .06], kR: [.07, 0, -.04], aR: [.94, -.24, .24], fR: [.94, -.10, .32], hR: [.94, .10, .32], aL: [.92, .10, -.20], fL: [.92, .20, .10], hL: [0, .8, .6] }],
      [.20, { hips: [0, 0, 0], spine: [-4, 0, 0], chest: [-4, 0, 0], head: [2, -16, 0], root: [0, -.06, 0], kL: [.05, .04, .04], kR: [.05, 0, 0], aR: [.96, .06, .20], fR: [.95, .16, .26], hR: [.92, .30, .24], aL: [.95, -.16, -.10], fL: [.94, -.06, .20] }],
      [.40, { hips: [-6, 0, -6], spine: [-10, 0, -4], chest: [-10, 0, -8], head: [4, -18, 8], root: [.05, .02, 0], kL: [.16, .36, .14], kR: [.02, .02, 0], aR: [.92, .34, .16], fR: [.86, .48, .18], hR: [.84, .52, .14], aL: [.94, -.30, .10], fL: [.92, -.20, .30] }],
      [.60, { hips: [0, 0, 0], spine: [-4, 0, 0], chest: [-4, 0, 0], head: [2, -16, 0], root: [0, -.07, 0], kL: [.08, .06, .06], kR: [.06, 0, 0], aR: [.96, .06, .20], fR: [.95, .10, .26], hR: [.92, .24, .30], aL: [.95, -.10, -.10], fL: [.94, 0, .20] }],
      [.80, { hips: [6, 0, 6], spine: [2, 0, 4], chest: [4, 0, 6], head: [0, -14, -8], root: [-.04, -.12, 0], kL: [.08, 0, .06], kR: [.07, 0, -.04], aR: [.94, -.24, .24], fR: [.94, -.10, .32], hR: [.94, .10, .32], aL: [.92, .10, -.20], fL: [.92, .20, .10] }]], { loop: true, hold: true, slide: true, fade: .16 }), hold: false },
    // the whole of her is on the crook, and she rows with it: forward with the hump, back with the hump, the curl of it never off them, and the light swings under it
    channel: cz(.92, ['magic/2h-attack3', [[0, 1.60], [.46, 2.30], [.92, 1.60]]], [[.10, 'cast']], [
      [0, { aR: [.34, -.10, .94], fR: [.06, .06, 1], hR: [-.02, .44, .90], aL: [.30, -.80, .52], fL: [.10, .10, .99], bow: [8, 6, 0] }],
      [.23, { aR: [.46, -.58, .67], fR: [.14, .30, .94], hR: [.08, .74, .67], aL: [.40, -.60, .69], fL: [.20, .30, .93], bow: [0, 0, 3] }],
      [.46, { aR: [.52, -.76, .39], fR: [.24, .24, .94], hR: [.10, .60, .79], aL: [.44, -.50, .74], fL: [.24, .36, .90], bow: [-6, -8, 0] }],
      [.69, { aR: [.38, -.36, .85], fR: [.10, .16, .98], hR: [0, .44, .90], aL: [.36, -.74, .57], fL: [.14, .16, .98], bow: [2, 0, -3] }],
      [.92, { aR: [.34, -.10, .94], fR: [.06, .06, 1], hR: [-.02, .44, .90], aL: [.30, -.80, .52], fL: [.10, .10, .99], bow: [8, 6, 0] }]], { loop: true, fade: .14 }),
  },
  // ---- what she does with her skills. The crook is planted (PL) wherever she does not need it.
  skills: {
    // the curl of the crook goes in low where the belly of it is, and rips up; and she gets out of the way, leaning well back from it, with the light over her head
    'Corpse Burst': cz(.84, 'lift', [[.10, 'whoosh'], [.28, 'cast']], [
      [.13, { aR: [.44, -.64, .63], fR: [.10, -.30, .95], hR: [0, -.34, .94], aL: [.40, -.88, .24], fL: [.20, -.30, .93] }],
      [.20, { aR: [.34, -.50, .80], fR: [.06, -.30, .95], hR: [0, -.44, .90] }],
      [.28, { aR: [.36, -.14, .92], fR: [.10, .24, .97], hR: [0, .50, .87], aL: [.46, -.66, .60], fL: [.30, .20, .93] }],
      [.42, { aR: [.40, .10, .91], fR: [.20, .60, .77], hR: [.06, .92, .39], aL: [.56, -.10, .82], fL: [.40, .60, .69] }],
      [.58, { aR: [.42, -.10, .90], fR: [.24, .44, .86], hR: [.08, .96, .26], aL: [.54, -.30, .79], fL: [.36, .40, .84] }]]),
    // she draws a ring over her head with the curl of the crook, and the air goes brown in it; and then the apron is shaken out at them, all of it at once, with both arms and a step; and she shakes herself, for there are always some that stay in the cloth
    'Locust Swarm': cz(.94, 'burst', [[.16, 'whoosh'], [.34, 'cast']], [...paces(.18, .33, .56, .76, { kL: [.03, 0, .46], root: [-.03, -.18, .20] }),
      [.10, { aR: [.50, .60, .62], fR: [.0, .80, .60], hR: [-.50, .80, .30], aL: [.34, -.88, .34], fL: [-.10, .30, .95] }],
      [.17, { aR: [.60, .74, .20], fR: [.30, .94, .0], hR: [.10, .70, -.70] }],
      [.24, { aR: [.66, .60, .44], fR: [.50, .80, .34], hR: [.70, .66, .20], aL: [.40, -.80, .44], fL: [.0, .20, .98] }],
      [.34, { aR: [.44, -.16, .88], fR: [.30, .04, .95], hR: [.16, .30, .94], aL: [.44, -.20, .88], fL: [.30, 0, .95] }],
      [.46, { aR: [.60, -.30, .74], fR: [.50, .10, .86], hR: [.36, .60, .71], aL: [.60, -.34, .72], fL: [.50, .10, .86] }],
      [.58, { aR: [.46, -.40, .79], fR: [.30, .10, .95], hR: [.16, .70, .70], aL: [.46, -.44, .77], fL: [.30, .10, .95] }],
      [.70, { aR: [.54, -.44, .72], fR: [.44, .06, .90], hR: [.24, .84, .49], aL: [.52, -.50, .69], fL: [.40, 0, .92] }]], { both: true, steps: [[.18, .33, 'L', .10], [.58, .76, 'L', .08, 0, 'home']] }),
    // the bellows: the crook laid level at them under the arm, and the lantern arm works the handle, four strokes, with the whole back in it
    'Pestilent Spray': cz(2.10, 'hold', [[.14, 'whoosh'], [.3, 'hit']], [
      [.14, { aR: [.62, -.76, -.20], fR: [.70, -.27, .66], hR: [-.06, .05, 1], aL: [.57, .18, .80], fL: [.09, .36, .93], hL: [-.02, .85, .52] }],
      [.30, { hR: [-.18, -.09, .98], aL: [.53, -.62, .58], fL: [.34, -.34, .87] }],
      [.54, { hR: [-.19, .05, .98], aL: [.56, .11, .82], fL: [.10, .32, .94] }],
      [.70, { hR: [-.44, -.09, .90], aL: [.53, -.60, .60], fL: [.32, -.34, .89] }],
      [.96, { hR: [-.41, .05, .91], aL: [.54, .14, .83], fL: [.07, .32, .95] }],
      [1.12, { hR: [-.38, -.09, .92], aL: [.53, -.62, .58], fL: [.33, -.36, .88] }],
      [1.38, { hR: [-.15, .04, .99], aL: [.66, .04, .75], fL: [.11, .29, .95] }],
      [1.54, { hR: [-.40, -.11, .91], aL: [.52, -.63, .57], fL: [.32, -.38, .87] }],
      [1.88, { aR: [.49, -.85, .18], fR: [.40, -.28, .87], hR: [.12, .86, .49], aL: [.50, -.66, .56], fL: [.31, -.13, .94] }]]),
    // she knocks for the lady of the house, twice, for manners; then the curl of the crook goes down the hole after her, feels about, and brings her up by the scruff, and the light is held out to see how she has grown
    'Hive Mother': cz(.98, 'thump', [[.2, 'whoosh'], [.42, 'cast']], [
      [.10, { aR: [.50, -.36, .79], fR: [.40, .20, .89], hR: [.10, .99, .10] }],
      [.17, { aR: [.46, -.73, .50], fR: [.30, -.47, .83], hR: [.10, .99, .10] }],
      [.24, { aR: [.44, -.20, .88], fR: [.30, .30, .90], hR: [.06, .90, .43], aL: [.50, -.80, .33], fL: [.30, -.10, .95] }],
      [.34, { aR: [.34, -.40, .85], fR: [.10, -.30, .95], hR: [0, -.40, .92], bow: [6, 0, 0] }],
      [.42, { aR: [.30, -.44, .85], fR: [0, -.36, .93], hR: [-.14, -.60, .79], aL: [.50, -.70, .51], fL: [.30, 0, .95], bow: [10, 0, 0] }],
      [.52, { aR: [.36, -.40, .84], fR: [.10, -.30, .95], hR: [.20, -.52, .83], bow: [10, 0, 0] }],
      [.72, { aR: [.40, -.14, .91], fR: [.20, .40, .89], hR: [.04, .84, .54], aL: [.30, -.34, .89], fL: [.10, .20, .97], bow: [0, 0, 0] }]]),
    // the beak: drawn back low beside the hip, put straight in with a long step after it, turned round once in there, and held up to the light
    'Eye Gouge': cz(.76, 'stab', [[.18, 'whoosh'], [.34, 'cast']], [...paces(.16, .34, .50, .68, { kR: [.02, 0, .86], root: [-.01, -.18, .34] }),
      [.15, { aR: [.66, -.45, -.60], fR: [.90, -.39, .22], hR: [.37, -.01, .93], aL: [.58, -.54, .61], fL: [.44, -.06, .90], hL: [.05, .86, .50] }],
      [.27, { aR: [.77, -.50, .39], fR: [.50, -.20, .84], hR: [0, -.07, 1] }],
      [.35, { aR: [-.10, -.23, .97], fR: [-.30, -.09, .95], hR: [-.43, -.04, .90], aL: [.85, -.53, -.09], fL: [.47, -.22, .86] }],
      [.42, { hR: [-.16, -.23, .96] }],
      [.48, { hR: [-.44, .01, .90] }],
      [.62, { aR: [.70, -.50, .51], fR: [.53, -.04, .84], hR: [.24, .77, .59], aL: [.49, -.20, .85], fL: [.17, .18, .97] }]], { steps: [[.16, .33, 'R', .11], [.50, .68, 'R', .09, 0, 'home']] }),
    // she folds herself up small in the dark, and is drawn upward out of it like a thread; where she comes down she is small again
    'Night Wings': cz(.58, 'rise', [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { aR: [-.15, -.36, .92], fR: [-.53, .31, .79], hR: [-.09, .97, .25], aL: [.27, -.67, .69], fL: [-.61, -.02, .79], hL: [-.21, .84, .51] }],
      [.17, { aR: [.41, .40, .82], fR: [.09, .74, .67], hR: [.07, .98, .20], aL: [.55, -.03, .83], fL: [-.10, .44, .89] }],
      [.23, { aR: [.54, .81, -.23], fR: [.28, .95, -.09], hR: [.23, .97, -.06], aL: [.42, .81, .41], fL: [-.08, .88, .47], hL: [-.07, .84, .54] }],
      [.29, { aL: [.55, .11, .82], fL: [.09, .39, .92] }],
      [.38, { aR: [.61, -.01, .79], fR: [.32, .16, .94], hR: [.11, .98, .14], aL: [.37, -.63, .69], fL: [-.18, -.14, .97] }],
      [.50, { aR: [.52, -.72, .46], fR: [.45, -.38, .81], hR: [.15, .99, -.04], aL: [.50, -.66, .56], fL: [.28, -.10, .95] }]]),
    // called down like a falconer's: the crook is swept once round over her head, the curl of it stops where they are, and she looks up after what follows it
    'Crow Swarm': cz(.64, 'claw', [[.08, 'whoosh'], [.22, 'cast']], [
      [.07, { aR: [.60, .50, .30], fR: [.20, .94, .10], hR: [-.20, .80, -.50], aL: [.50, -.74, .45], fL: [.10, 0, .99] }],
      [.14, { aR: [.80, .40, .44], fR: [.76, .50, .42], hR: [.84, .50, .10] }],
      [.22, { aR: [.56, -.26, .79], fR: [.40, -.02, .92], hR: [.12, .20, .97], aL: [.60, -.76, .24], fL: [.44, -.10, .89] }],
      [.34, { aR: [.50, .20, .84], fR: [.36, .56, .75], hR: [.20, .74, .64], aL: [.60, -.76, .24], fL: [.44, -.10, .89], eye: [-8, 0, 0] }],
      [.46, { aR: [.46, -.14, .88], fR: [.36, .36, .86], hR: [.18, .86, .48] }]]),
    // the mantle: spread out behind her, thrown round, and shut: both hands are crossed before the breast with it, crook and light and all, and the head goes down between the shoulders; and she ruffles in it until it sits
    'Feathered Cloak': cz(1.06, 'sweep', [[.18, 'whoosh'], [.42, 'cast']], [
      [.20, { aR: [.70, .30, -.64], fR: [.70, .40, -.58], hR: [.40, .80, -.44], aL: [.90, .10, -.40], fL: [.94, .30, -.10], hL: [-.03, .86, .52] }],
      [.32, { aR: [.80, .06, .60], fR: [.50, .30, .81], hR: [.30, .90, .30], aL: [.80, .0, .60], fL: [.50, .20, .84] }],
      [.43, { aR: [.30, -.74, .60], fR: [-.62, .36, .70], hR: [-.12, .97, .20], aL: [.36, -.80, .48], fL: [-.62, .10, .78], bow: [8, 0, 0], eye: [4, 0, 0] }],
      [.56, { aR: [.34, -.74, .58], fR: [-.60, .36, .72], bow: [8, 6, 4] }], [.68, { aR: [.30, -.74, .60], fR: [-.62, .36, .70], bow: [8, -6, -4] }],
      [.80, { aR: [.30, -.76, .58], fR: [-.60, .34, .72], hR: [-.10, .98, .16], aL: [.36, -.82, .44], fL: [-.60, .10, .79], bow: [6, 0, 0], eye: [0, 0, 0] }],
      [.94, { aR: [.44, -.86, .26], fR: [.30, -.10, .95], hR: [.10, .97, .20], aL: [.46, -.76, .46], fL: [.10, -.10, .99], bow: [0, 0, 0] }]]),
    // they are lifted out to them on both arms, up, further than her back likes to bend, and rocked over there: which one first
    Unkindness: cz(1.04, 'tutti', [[.22, 'whoosh'], [.42, 'cast']], [
      [.18, { aR: [.44, -.74, .51], fR: [.20, -.10, .97], hR: [.04, .60, .80], aL: [.44, -.74, .51], fL: [.20, -.10, .97] }],
      [.42, { aR: [.38, .06, .92], fR: [.16, .34, .93], hR: [.04, .40, .92], aL: [.40, 0, .92], fL: [.20, .40, .89] }],
      [.54, { aR: [.44, .10, .89], fR: [.24, .40, .88], hR: [.24, .50, .83], bow: [0, -8, 4] }],
      [.66, { aR: [.36, .06, .93], fR: [.10, .36, .93], hR: [-.10, .46, .88], bow: [0, 8, -4] }],
      [.80, { aR: [.42, -.30, .86], fR: [.22, .20, .96], hR: [.06, .70, .71], aL: [.44, -.40, .80], fL: [.24, .10, .97], bow: [0, 0, 0] }]]),
    // the head goes under the wing and something works in there; and then it is out, all at once, with the whole neck behind it, the crook the beak of it, and the light flung out behind like a tail; and has said it, once
    Nevermore: cz(1.18, 'fling', [[.22, 'whoosh'], [.42, 'cast']], [
      [.17, { aR: [.44, -.60, .67], fR: [-.20, .50, .84], hR: [-.24, .96, .14], aL: [.40, -.30, .87], fL: [-.40, .40, .82], bow: [6, 0, 0], eye: [12, 0, 0] }],
      [.32, { aR: [.60, .10, .50], fR: [.24, .90, .36], hR: [.10, .94, -.30], aL: [.50, -.60, .62], fL: [-.10, .10, .99] }],
      [.42, { aR: [.34, .24, .91], fR: [.10, .28, .95], hR: [0, .36, .93], aL: [.70, -.56, -.44], fL: [.70, -.20, -.68], eye: [-10, 0, 0] }],
      [.58, { aR: [.34, .20, .92], fR: [.10, .24, .97], hR: [0, .24, .97], aL: [.72, -.50, -.48], fL: [.72, -.12, -.68], eye: [-12, 0, 0] }],
      [.74, { aR: [.42, -.10, .90], fR: [.20, .24, .95], hR: [.06, .70, .71], aL: [.60, -.76, -.10], fL: [.50, -.20, .84] }]], { back: .3 }),
    // she holds it up by the string, looks it in the face, and bends it: one way; and the other
    'Voodoo Doll': cz(.86, 'bless', [[.18, 'whoosh'], [.34, 'cast']], [
      [.15, { aR: [.62, -.76, .21], fR: [.66, -.29, .70], hR: [.12, .99, -.10], aL: [.35, -.13, .93], fL: [-.24, .35, .91], hL: [-.03, .85, .53] }],
      [.34, { aR: [.12, -.99, .13], fR: [.28, -.68, .68], hR: [.53, .83, .20], aL: [.07, .13, .99], fL: [-.16, .20, .97] }],
      [.52, { aR: [1, -.01, .07], fR: [.74, .23, .63], hR: [-.34, .94, -.08], aL: [.47, -.26, .85], fL: [.34, .15, .93] }],
      [.74, { aR: [.68, -.73, -.11], fR: [.64, -.68, .37], hR: [.35, .93, -.09], aL: [.50, -.60, .62], fL: [.27, -.06, .96] }]]),
    // she stirs: the crook upside down in it, once round and round again, all of her going round after it, and the light held over to see if it is done
    "Witch's Cauldron": cz(1.10, 'stir', [[.2, 'whoosh'], [.42, 'cast']], [
      [.13, { aR: [.88, .18, .43], fR: [.74, .27, .62], hR: [.49, -.78, .39], aL: [.72, -.14, .68], fL: [.36, .08, .93], hL: [.03, .86, .52] }],
      [.22, { aR: [.54, .08, .84], fR: [.21, .15, .97], hR: [.14, -.90, .41] }],
      [.32, { aR: [-.01, -.04, 1], fR: [-.57, .16, .81], hR: [-.33, -.90, .29] }],
      [.42, { aR: [.32, -.33, .89], fR: [-.21, .40, .89], hR: [-.05, -.95, .31] }],
      [.52, { aR: [.91, -.12, .40], fR: [.67, .36, .65], hR: [.37, -.90, .24] }],
      [.62, { aR: [.57, .10, .81], fR: [.29, .17, .94], hR: [.17, -.89, .41] }],
      [.72, { aR: [-.06, -.06, 1], fR: [-.61, .16, .78], hR: [-.37, -.88, .31] }],
      [.84, { aR: [.60, .01, .80], fR: [.40, .11, .91], hR: [.39, -.19, .90], aL: [.60, -.39, .70], fL: [.30, .02, .95] }],
      [.95, { aR: [.54, -.66, .52], fR: [.49, -.29, .82], hR: [.22, .75, .63], aL: [.53, -.59, .60] }]]),
    // she knocks the ground open: the whole back goes up with the crook, and the foot of it goes into the floor before her and her knees after it; and she hangs on it, and holds the light out over the hole at the end of her arm to see what has come
    'Carrion Grubs': cz(1.04, 'thump', [[.18, 'whoosh'], [.42, 'cast']], [
      [.18, { aR: [.44, .10, .89], fR: [.20, .60, .77], hR: [.02, .99, .14], aL: [.44, -.80, .40], fL: [.30, .10, .95], root: [-.03, -.03, -.02] }],
      [.30, { aR: [.42, .24, .87], fR: [.20, .74, .64], hR: [0, .99, .14], root: [-.03, .0, .0] }],
      [.42, { aR: [.34, -.84, .42], fR: [.10, -.80, .60], hR: [0, .99, .14], aL: [.50, -.40, .77], fL: [.30, .0, .95], bow: [12, 0, 0], root: [-.02, -.34, .06] }],
      [.60, { aR: [.34, -.84, .42], fR: [.10, -.80, .60], hR: [0, .99, .14], aL: [.44, -.04, .90], fL: [.10, -.16, .98], bow: [16, 0, 0], eye: [6, 0, 0], root: [-.02, -.36, .06] }],
      [.72, { aL: [.46, -.10, .88], fL: [.14, -.24, .96], root: [-.02, -.30, .05] }], [.86, { aR: [.36, -.88, .30], fR: [.16, -.50, .85], hR: [.04, .97, .22], aL: [.30, -.60, .74], fL: [.10, -.20, .97], bow: [0, 0, 0], eye: [0, 0, 0], root: [-.03, -.17, .0] }]], { both: true, depth: .9 }),
    // the laugh: it starts in the belly, which she has to hold with the light in her hand, and throws her head back; and the crook is shaken at them, the curl of it, for that is who it is about
    'Mass Hysteria': cz(1, 'roar', [[.18, 'roar'], [.34, 'cast']], [
      [.14, { aR: [.46, -.70, .55], fR: [.20, .20, .96], hR: [.06, .96, .27], aL: [.34, -.90, .28], fL: [-.60, .10, .79], bow: [8, 0, 0], eye: [10, 0, 0] }],
      [.34, { aR: [.38, -.04, .92], fR: [.14, .20, .97], hR: [.10, .44, .89], aL: [.36, -.90, .24], fL: [-.64, .20, .74], bow: [-4, 0, 0], eye: [-14, 0, 0] }],
      [.42, { hR: [-.16, .56, .81] }], [.49, { hR: [.26, .40, .88], bow: [2, 0, 0] }], [.56, { hR: [-.14, .54, .83], bow: [-4, 0, 0] }], [.63, { hR: [.22, .42, .88], bow: [2, 0, 0], eye: [-12, 0, 0] }],
      [.72, { aR: [.42, -.24, .87], fR: [.20, .20, .96], hR: [0, .66, .75], aL: [.36, -.90, .24], fL: [-.60, .14, .79], bow: [0, 0, 0] }]]),
    // sticks and strings: the crook is the bar they hang on, held out over them level, and it tips; the other hand goes up and down under it, and whatever hangs from that goes along; and at the end the light hangs there like the last of the puppets, and she makes it nod
    Puppeteer: cz(.94, 'aria', [[.18, 'whoosh'], [.34, 'cast']], [
      [.14, { aR: [.44, -.30, .85], fR: [.20, .50, .84], hR: [.04, .80, .60], aL: [.40, -.60, .69], fL: [.10, 0, .99] }],
      [.24, { aR: [.36, .30, .88], fR: [.14, .60, .79], hR: [0, .36, .93], aL: [.40, -.40, .82], fL: [.14, -.20, .97] }],
      [.34, { aR: [.34, .24, .91], fR: [.12, .44, .89], hR: [.24, -.06, .97], aL: [.40, .10, .91], fL: [.10, .60, .79] }],
      [.44, { hR: [-.20, .14, .97], aL: [.42, -.36, .83], fL: [.14, -.10, .98] }],
      [.54, { hR: [.22, -.04, .97], aL: [.40, .10, .91], fL: [.10, .56, .82] }],
      [.64, { aR: [.34, .20, .92], fR: [.12, .40, .91], hR: [-.10, .16, .98], aL: [.42, -.30, .86], fL: [.14, 0, .99] }],
      [.74, { aR: [.40, -.10, .91], fR: [.16, .30, .94], hR: [0, .60, .80], aL: [.40, -.40, .82], fL: [.12, .20, .97] }]]),
    // the hour: the lantern is the clapper and she is the bell, and it swings her from one foot to the other
    'Witching Hour': cz(1.16, 'swing', [[.2, 'whoosh'], [.42, 'cast']], [
      [.15, { aR: [.28, -.63, .72], fR: [.03, -.16, .99], hR: [.10, .99, .05], aL: [.83, -.20, .52], fL: [.68, -.06, .73], hL: [.02, .84, .54] }],
      [.28, { aL: [.16, -.26, .95], fL: [-.15, -.05, .99] }],
      [.42, { aL: [.93, .01, .37], fL: [.79, .32, .53] }],
      [.60, { aL: [-.03, -.20, .98], fL: [-.43, .12, .90] }],
      [.79, { aL: [.78, -.24, .58], fL: [.60, -.06, .80] }],
      [.97, { aR: [.52, -.82, .24], fR: [.60, -.43, .67], aL: [.33, -.57, .75], fL: [.13, -.13, .98] }]]),
    // she opens the lantern over her head, at the end of her arm, as high as an old woman gets, and up on her toes for it: out with you; the crook lies low along their knees meanwhile, so that they stay for it, and then she drags it out of the way behind her
    'Moon Moths': cz(.74, 'lift', [[.08, 'whoosh'], [.22, 'hit']], [
      [.10, { aR: [.44, -.80, .41], fR: [.24, -.20, .95], hR: [.06, .30, .95], aL: [.50, -.80, .34], fL: [.20, -.10, .97], root: [-.04, -.17, -.02] }],
      [.20, { aR: [.44, -.84, .32], fR: [.26, -.44, .86], hR: [.10, -.12, .99], aL: [.50, .70, .50], fL: [.20, .92, .33], root: [-.03, -.04, .02] }],
      [.27, { aR: [.52, -.84, .16], fR: [.44, -.60, .67], hR: [.40, -.20, .89], aL: [.44, .84, .32], fL: [.16, .96, .22], eye: [-8, 0, 0], root: [-.03, .0, .03] }],
      [.40, { aR: [.66, -.74, -.14], fR: [.76, -.60, .24], hR: [.86, -.24, .44], aL: [.42, .86, .28], fL: [.14, .97, .18], eye: [-10, 0, 0], root: [-.03, .0, .02] }],
      [.56, { aR: [.52, -.84, .16], fR: [.60, -.20, .77], hR: [.36, .60, .72], aL: [.50, -.10, .86], fL: [.20, .30, .93], eye: [0, 0, 0], root: ST.root }]], { both: true, open: true, out: .30 }),
    // they go before her: the light as high as it will go, two steps, a look into this face, and a look into that one
    'Lantern Procession': cz(1.10, 'note', [[.2, 'whoosh'], [.42, 'cast']], [
      [.14, { aR: [.70, -.70, -.18], fR: [.70, -.64, .30], hR: [.30, .95, -.13], aL: [.56, -.67, .50], fL: [.40, -.27, .88], hL: [.01, .85, .53] }],
      [.28, { aL: [.70, .03, .71], fL: [.31, .34, .89] }],
      [.42, { aR: [.57, -.68, .46], fR: [.57, -.24, .78], hR: [.18, .98, .10], aL: [.77, .45, .46], fL: [.41, .75, .52] }],
      [.60, { aL: [.85, .10, .51], fL: [.57, .46, .68] }],
      [.80, { aL: [.02, .01, 1], fL: [-.35, .27, .90] }],
      [.96, { aR: [.67, -.73, -.11], fR: [.63, -.68, .37], hR: [.36, .93, -.09], aL: [.49, -.54, .69], fL: [.28, .02, .96] }]]),
    // the good plate, with the moon painted on it: taken up off the shelf over her head, it slips; and then her hands are as far from it as they go, and she has not touched it
    'Moonfall Cataclysm': cz(1.44, 'drop', [[.22, 'whoosh'], [.44, 'cast']], [
      [.12, { aR: [.65, .02, .76], fR: [.21, .22, .95], hR: [-.79, .49, .37], aL: [.67, -.26, .70], fL: [.32, .09, .94], hL: [-.02, .50, .87] }],
      [.21, { aR: [.62, .51, .60], fR: [.15, .85, .50], hR: [-.90, .41, .16], aL: [.67, .31, .68], fL: [.07, .68, .73] }],
      [.32, { aR: [.57, .79, .22], fR: [.12, .97, .23], hR: [-.97, .25, 0], aL: [.63, .70, .32], fL: [0, .85, .53] }],
      [.37, { hR: [-.81, .57, .14] }],
      [.41, { hR: [-.94, -.05, .34] }],
      [.46, { aR: [.91, .10, .41], fR: [.81, .34, .47], hR: [.13, .88, .45], aL: [.87, -.11, .48], fL: [.69, .24, .68] }],
      [.55, { aR: [.91, .17, .38], fR: [.82, .26, .51], hR: [.20, .96, .21], aL: [.89, -.25, .39], fL: [.75, .05, .66] }],
      [.76, { aR: [.50, -.76, .41], fR: [.48, -.39, .79], hR: [.17, .99, -.04], aL: [.70, -.67, -.26], fL: [-.05, -.72, -.70], hL: [-.04, .85, .53] }],
      [1.30, { aR: [.68, -.73, -.11], fR: [.64, -.68, .37], hR: [.35, .93, -.09], aL: [.52, -.66, .54], fL: [.28, -.13, .95] }]]),
    // shaken out like a rug that nobody has beaten for a hundred years: the crook held out aslant beside her, and two hard jerks with her head turned away from what falls out of it
    Infest: cz(.84, 'twist', [[.16, 'whoosh'], [.34, 'cast']], [
      [.14, { aR: [.44, -.09, .89], fR: [.19, .29, .94], hR: [-.30, .81, .51], aL: [.84, -.48, -.26], fL: [.57, -.24, .79], hL: [-.08, .84, .54] }],
      [.21, { aR: [.63, -.40, .67], fR: [.36, -.12, .93], hR: [-.20, .54, .82] }],
      [.27, { aR: [.58, -.02, .81], fR: [.33, .32, .89], hR: [-.22, .80, .56] }],
      [.35, { aR: [.77, -.39, .50], fR: [.57, -.13, .81], hR: [-.04, .45, .89], aL: [.72, -.69, -.08], fL: [.54, -.59, .60] }],
      [.44, { aR: [.74, -.16, .65], fR: [.51, .14, .85], hR: [-.12, .72, .68] }],
      [.52, { aR: [.77, -.37, .53], fR: [.57, -.09, .82], hR: [-.04, .52, .85] }],
      [.68, { aR: [.53, -.68, .50], fR: [.44, -.39, .81], hR: [.13, .91, .40], aL: [.57, -.65, .51], fL: [.40, -.08, .91] }]]),
    // out of the wrist: the crook stands before her breast like a fan that is shut, and is flicked open, level, once; it is upright again before the first of them has landed, and the light never came out from behind her
    'Feather Blades': cz(.68, 'chop', [[.06, 'whoosh'], [.22, 'cast']], [
      [.11, { aR: [.14, -.76, .63], fR: [-.43, -.19, .88], hR: [-.19, .91, .36], aL: [.90, -.39, -.20], fL: [.96, -.20, -.19], hL: [-.23, .84, .50] }],
      [.17, { aR: [.49, -.54, .68], fR: [.12, -.13, .98], hR: [.03, .42, .91] }],
      [.23, { aR: [.83, -.33, .45], fR: [.68, .01, .73], hR: [.91, .21, .35] }],
      [.30, { aR: [.86, -.35, .37], fR: [.75, .12, .65], hR: [.60, .78, .16] }],
      [.40, { hR: [.24, .95, .17] }],
      [.54, { aR: [.55, -.73, .41], fR: [.48, -.48, .74], hR: [.20, .92, .34], aL: [.56, -.67, .49], fL: [.41, -.08, .91] }]]),
    // one flick of the wrist: the curl of the crook goes down to the floor, and comes up at them with a snap, and stays there a blink to see whether it took
    'Hex Bolt': cz(.62, 'scoop', [[.06, 'whoosh'], [.22, 'hit']], [
      [.11, { aR: [.44, -.76, .48], fR: [.16, -.40, .90], hR: [.04, -.30, .95], aL: [.50, -.76, .41], fL: [.30, -.10, .95] }],
      [.22, { aR: [.36, -.40, .84], fR: [.10, .10, .99], hR: [0, .28, .96], aL: [.60, -.76, -.24], fL: [.50, -.20, .84] }],
      [.34, { aR: [.38, -.34, .86], fR: [.12, .20, .97], hR: [.02, .40, .92] }],
      [.46, { aR: [.42, -.60, .68], fR: [.24, .20, .95], hR: [.08, .76, .65], aL: [.52, -.80, .30], fL: [.36, -.10, .93] }]]),
    // she fishes for them: the curl of the crook goes out over the ground and is dipped before their feet, a long step of the good leg after it; and the light she has put behind her, so that it is her shadow that falls on them
    'Moonlit Hex': cz(.66, 'spear', [[.06, 'whoosh'], [.22, 'cast']], [...paces(.06, .22, .38, .56, { kR: [.02, 0, .70], root: [-.02, -.18, .28] }),
      [.11, { aR: [.60, .10, .20], fR: [.24, .80, .55], hR: [.10, .90, -.42], aL: [.60, -.74, -.10], fL: [.54, -.70, .47] }],
      [.17, { aR: [.44, -.20, .86], fR: [.14, .10, .98], hR: [.06, .34, .94] }],
      [.22, { aR: [.34, -.44, .83], fR: [.08, -.36, .93], hR: [-.04, -.36, .93], aL: [.70, -.66, -.44], fL: [.70, -.50, -.50] }],
      [.38, { aR: [.34, -.48, .81], fR: [.08, -.40, .91], hR: [.04, -.42, .91], aL: [.70, -.66, -.46], fL: [.70, -.48, -.52] }],
      [.52, { aR: [.42, -.76, .50], fR: [.36, -.10, .93], hR: [.12, .60, .79], aL: [.50, -.80, .20], fL: [.36, -.34, .87] }]], { full: true, steps: [[.06, .22, 'R', .10], [.38, .56, 'R', .08, 0, 'home']] }),
    // three beats of what is on her back, out and down and up again, crook the one wing and light the other, the first the big one; and with the third they stay up there, both of them, and shut over her like a gate
    'Eclipse of Wings': cz(1.06, 'burst', [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { aR: [.80, .54, .26], fR: [.76, .60, .24], hR: [.50, .84, .20], aL: [.84, .50, .20], fL: [.80, .56, .20], root: [-.03, .0, -.02] }],
      [.36, { aR: [.84, -.40, .36], fR: [.84, -.26, .48], hR: [.60, .46, .66], aL: [.86, -.40, .32], fL: [.86, -.26, .44], root: [-.03, -.20, .03] }],
      [.48, { aR: [.84, .36, .40], fR: [.78, .50, .37], hR: [.50, .80, .33], aL: [.86, .34, .38], fL: [.80, .48, .36], root: [-.03, -.04, .0] }],
      [.58, { aR: [.84, -.20, .50], fR: [.80, -.06, .60], hR: [.50, .60, .62], aL: [.86, -.20, .46], fL: [.82, -.06, .57], root: [-.03, -.16, .02] }],
      [.70, { aR: [.60, .70, .38], fR: [.10, .97, .22], hR: [-.12, .98, .14], aL: [.60, .72, .34], fL: [.04, .98, .20], eye: [-6, 0, 0], root: [-.03, .0, .0] }],
      [.84, { aR: [.60, .66, .45], fR: [.10, .96, .26], hR: [-.10, .98, .16], aL: [.60, .68, .42], fL: [.04, .97, .24], eye: [-6, 0, 0], root: [-.03, -.02, .0] }],
      [.96, { aR: [.54, -.50, .68], fR: [.44, .16, .88], hR: [.16, .90, .40], aL: [.54, -.56, .63], fL: [.36, .0, .93], eye: [0, 0, 0] }]], { out: .34 }),
    // the ham is taken down off its hook with the curl of the crook, let down before their feet, and stirred up: a prod, and one more
    'Fly-Blown Fog': cz(1, 'hurl', [[.2, 'whoosh'], [.4, 'cast']], [
      [.15, { aR: [.29, .57, .77], fR: [.09, .78, .62], hR: [.06, .94, .34], aL: [.66, -.62, .43], fL: [.47, -.08, .88], hL: [-.04, .84, .54] }],
      [.25, { hR: [-.19, .85, .50] }],
      [.40, { aR: [.84, -.20, .51], fR: [.60, .03, .80], hR: [-.03, -.41, .91], aL: [.73, -.67, -.16], fL: [.58, -.33, .75] }],
      [.51, { aR: [.79, -.08, .61], fR: [.56, .10, .82], hR: [.06, -.56, .82] }],
      [.60, { aR: [.76, -.24, .60], hR: [-.17, -.38, .91] }],
      [.69, { aR: [.76, -.06, .65], hR: [-.01, -.50, .86] }],
      [.86, { aR: [.58, -.57, .58], fR: [.47, -.15, .87], hR: [.17, .88, .44], aL: [.57, -.62, .54], fL: [.40, -.08, .91] }]]),
    // it hangs over the room, full, tied up by its corners: she gives the belly of it a poke, and a better one, and gets out from under
    'Rain of Rot': cz(1.18, 'call', [[.22, 'whoosh'], [.44, 'cast']], [
      [.13, { aR: [.58, -.39, .72], fR: [.44, .21, .87], hR: [.14, .96, .24], aL: [.64, -.67, .38], fL: [.47, -.18, .86], hL: [-.03, .85, .53] }],
      [.23, { aR: [.48, .55, .69], fR: [.23, .87, .44], hR: [.08, .98, .19] }],
      [.33, { aR: [.59, -.19, .78], fR: [.41, .42, .81] }],
      [.44, { aR: [.31, .88, .37], fR: [.06, .97, .23], hR: [-.04, .99, .14] }],
      [.62, { aR: [.30, -.17, .94], fR: [.21, .14, .97], hR: [.32, .84, .44], aL: [.40, .12, .91], fL: [-.30, .44, .85] }],
      [1.04, { aR: [.53, -.72, .45], fR: [.49, -.38, .79], hR: [.16, .98, -.08], aL: [.57, -.65, .51], fL: [.40, -.09, .91] }]]),
    // seven of them by the tails, swung once round along the floor, and let go: the curl of it stops where they are
    Pandemic: cz(1.08, 'round', [[.19, 'whoosh'], [.38, 'cast']], [
      [.14, { aR: [.70, -.60, -.38], fR: [.80, -.30, -.52], hR: [.80, 0, -.60], aL: [.50, -.70, .51], fL: [.10, 0, .99] }],
      [.26, { aR: [.86, -.50, .10], fR: [.90, -.36, .24], hR: [.90, -.30, .30] }],
      [.38, { aR: [.44, -.44, .78], fR: [.20, -.30, .93], hR: [.10, -.30, .95], aL: [.60, -.72, .34], fL: [.40, 0, .92] }],
      [.52, { aR: [.20, -.34, .92], fR: [-.24, -.10, .96], hR: [-.40, .06, .91], aL: [.62, -.70, .34], fL: [.44, 0, .90] }],
      [.68, { aR: [.34, -.40, .85], fR: [0, .10, .99], hR: [-.14, .60, .79], aL: [.56, -.76, .33], fL: [.34, 0, .94] }]], { back: .28 }),
    // the cage is open: she holds the crook out to them level, for something to sit on, and lifts it a little, please; the bird comes down on the curl of it, and it is heavier than it looks; and she has it up before her face, and the two of them have a word
    'Raven Familiar': cz(1.04, 'call', [[.21, 'whoosh'], [.42, 'cast']], [
      [.18, { aR: [.42, -.50, .76], fR: [.16, .10, .98], hR: [.02, .40, .92], aL: [.44, -.80, .41], fL: [.20, .10, .97] }],
      [.32, { aR: [.36, 0, .93], fR: [.12, .24, .96], hR: [0, .44, .90], aL: [.40, -.44, .80], fL: [.16, .50, .85] }],
      [.42, { aR: [.36, -.14, .93], fR: [.12, .10, .99], hR: [0, .22, .98], aL: [.40, -.40, .82], fL: [.16, .56, .81] }],
      [.52, { aR: [.38, -.34, .86], fR: [.12, -.04, .99], hR: [0, .10, .99], bow: [5, 0, 0] }],
      [.68, { aR: [.42, -.44, .79], fR: [.10, .44, .89], hR: [-.10, .70, .71], aL: [.40, -.50, .77], fL: [.10, .50, .86], bow: [0, 0, 0], eye: [0, 6, 8] }],
      [.82, { aR: [.42, -.40, .82], fR: [.10, .48, .87], hR: [-.10, .74, .67], eye: [0, 4, -4] }]]),
    // the nest is up there before her, and she stirs it round with the curl of the crook at arm's length until all of it comes out over them
    'Murder of Crows': cz(.92, 'sweep', [[.16, 'whoosh'], [.34, 'hit']], [
      [.14, { aR: [.60, .24, .76], fR: [.40, .60, .69], hR: [.40, .80, .44], aL: [.40, -.80, .44], fL: [.20, 0, .98] }],
      [.24, { aR: [.20, .30, .93], fR: [-.10, .56, .82], hR: [-.36, .76, .54] }],
      [.34, { aR: [.30, .16, .94], fR: [.10, .24, .97], hR: [.04, .34, .94], aL: [.50, -.76, .42], fL: [.40, .10, .91] }],
      [.46, { aR: [.60, .20, .77], fR: [.44, .40, .80], hR: [.46, .54, .71] }],
      [.58, { aR: [.44, .34, .83], fR: [.20, .60, .77], hR: [.06, .84, .54] }],
      [.70, { aR: [.44, -.20, .87], fR: [.24, .30, .92], hR: [.04, .74, .67], aL: [.46, -.80, .38], fL: [.30, -.10, .95] }]]),
    // the wedding flowers are held up over them; and then the head of them hangs, and it goes down through her shoulders too, but not the beak: that she must see
    'Withering Hex': cz(1.06, 'hurl', [[.17, 'whoosh'], [.34, 'cast']], [
      [.15, { aR: [.73, .34, .59], fR: [.49, .60, .64], hR: [.25, .92, .30], aL: [.62, -.69, .37], fL: [.48, -.19, .86], hL: [-.04, .85, .53] }],
      [.25, { hR: [.27, .53, .80] }],
      [.34, { aR: [.82, .18, .54], fR: [.59, .26, .77], hR: [.27, -.01, .96] }],
      [.46, { aR: [.84, .14, .53], fR: [.61, .09, .79], hR: [.27, -.40, .88], aL: [.46, -.86, .23], fL: [.36, -.55, .75] }],
      [.66, { aR: [.82, .06, .56], fR: [.59, .03, .80], hR: [.26, -.49, .83], aL: [.37, -.92, .15], fL: [.27, -.72, .64] }],
      [.94, { aR: [.65, -.51, .56], fR: [.50, -.23, .84], hR: [.27, .79, .55], aL: [.52, -.69, .50], fL: [.35, -.13, .93] }]]),
    // she takes the light to her heart, hand and all, and bends over it till it hurts, the crook out at the side to hold her up; and what it costs her they pay; then she looks up to see them pay it
    'Blood Hex': cz(.94, 'bless', [[.17, 'whoosh'], [.34, 'cast']], [
      [.14, { aR: [.60, -.60, .53], fR: [.56, .10, .82], hR: [.20, .97, .14], aL: [.60, -.50, .62], fL: [.30, .20, .93], bow: [-6, 0, 0] }],
      [.34, { aR: [.72, -.60, .35], fR: [.70, -.24, .67], hR: [.16, .98, .10], aL: [.36, -.88, .30], fL: [-.72, .62, .30], bow: [30, -10, -4], eye: [-8, 0, 0], root: [-.06, -.22, -.04] }],
      [.58, { aR: [.72, -.60, .35], fR: [.70, -.26, .66], hR: [.16, .98, .10], aL: [.36, -.88, .30], fL: [-.74, .62, .26], bow: [34, -12, -5], eye: [-8, 0, 0], root: [-.06, -.25, -.05] }],
      [.74, { bow: [8, -4, 0], eye: [-8, 0, 0], aL: [.36, -.88, .31], fL: [-.30, .10, .95], root: [-.05, -.15, 0] }]], { depth: .9 }),
    // the pole is lifted over her head, and put into the ground before them, her foot and her back behind it; then she shows them how he is to stand: arm out, hand hanging, and his head has come loose
    'Effigy Totem': cz(1.24, 'haul', [[.21, 'whoosh'], [.42, 'cast']], [...paces(.28, .42, .62, .82, { kL: [.03, 0, .46], root: [-.03, -.22, .18] }),
      [.18, { aR: [.44, .30, .85], fR: [.20, .84, .50], hR: [.06, .99, .10], aL: [.40, -.20, .89], fL: [-.30, .60, .74] }],
      [.32, { aR: [.42, .46, .78], fR: [.16, .92, .36], hR: [.04, .99, .06], aL: [.42, .06, .90], fL: [-.30, .76, .58] }],
      [.42, { aR: [.34, -.62, .71], fR: [.04, -.36, .93], hR: [0, .98, .20], aL: [.36, -.70, .62], fL: [-.20, -.16, .97], bow: [12, 0, 0] }],
      [.54, { aR: [.34, -.56, .75], fR: [.04, -.28, .96], hR: [0, .98, .20], aL: [.40, -.70, .59], fL: [0, -.10, .99], bow: [10, 0, 0] }],
      [.72, { aR: [.36, -.60, .71], fR: [.10, -.20, .97], hR: [.02, .98, .20], aL: [.95, .10, .30], fL: [.60, -.74, .30], bow: [0, 0, 6], eye: [6, 0, 12] }],
      [.86, { aL: [.95, .10, .30], fL: [.50, -.82, .26], bow: [0, 0, 6], eye: [8, 0, 16] }]], { steps: [[.27, .42, 'L', .16], [.62, .82, 'L', .08, 0, 'home']] }),
    // the foot of the crook scratches a ring in the floor, left to right, and knocks in the middle of it; and she steps back from what comes up, the crook held high over it, and carries the light round it once
    'Witchlight Zone': cz(1.06, 'swing', [[.2, 'whoosh'], [.4, 'cast']], [...paces(.40, .56, .80, .98, { kL: [.03, 0, -.40], root: [-.05, -.15, -.24] }),
      [.10, { aR: [-.10, -.64, .77], fR: [-.49, -.41, .77], hR: [.59, .78, .21], aL: [.88, -.48, -.01], fL: [.48, -.21, .85], hL: [-.16, .84, .52] }],
      [.21, { aR: [.53, -.53, .66], fR: [.26, -.38, .89], hR: [.12, .90, -.43] }],
      [.31, { aR: [.89, -.44, -.08], fR: [.94, -.26, .22], hR: [-.48, .87, .12] }],
      [.36, { aR: [.84, -.08, .53], fR: [.69, .10, .71], hR: [-.08, .99, -.10] }],
      [.41, { aR: [.63, -.22, .74], fR: [.43, -.02, .90], hR: [.07, .98, -.19] }],
      [.56, { aR: [.38, .35, .86], fR: [.18, .57, .80], hR: [.13, .84, .52], aL: [.83, -.26, .50], fL: [.65, .02, .76] }],
      [.70, { aL: [.61, -.34, .71], fL: [.46, -.10, .88] }],
      [.82, { aL: [.35, -.53, .77], fL: [.11, -.20, .97] }],
      [.95, { aR: [.68, -.73, -.11], fR: [.64, -.68, .37], hR: [.35, .93, -.09], aL: [.52, -.66, .54], fL: [.32, -.10, .94] }]], { steps: [[.40, .55, 'L', .10], [.80, .97, 'L', .08, 0, 'home']] }),
    // milking the moon: the crook is hooked over the edge of it as high as she reaches, and it is hauled down before her face with all her weight on it; once more, for the last of it; the light stands by low like a pail, and she looks to see what is in it
    'Blood Moon Hex': cz(1.08, 'haul', [[.17, 'whoosh'], [.34, 'cast']], [
      [.12, { aR: [.24, .61, .75], fR: [.04, .80, .60], hR: [-.34, .77, .55], aL: [.75, -.62, .23], fL: [.61, -.48, .63], hL: [-.05, .84, .54] }],
      [.23, { aR: [.32, .56, .76], hR: [-.32, .57, .76] }],
      [.34, { aR: [.77, -.38, .51], fR: [.45, -.14, .88], hR: [-.26, .40, .88], aL: [.71, -.68, .19], fL: [.67, -.50, .55] }],
      [.45, { aR: [.40, .21, .89], fR: [.11, .48, .87], hR: [-.31, .70, .64] }],
      [.56, { aR: [.85, -.48, .23], fR: [.61, -.32, .73], hR: [-.26, .17, .95] }],
      [.76, { aR: [.19, -.64, .75], fR: [-.05, -.28, .96], hR: [-.27, .83, .50], aL: [.79, -.50, .36], fL: [.56, -.42, .71] }],
      [.94, { aR: [.49, -.73, .48], fR: [.45, -.39, .80], hR: [.17, .99, -.03], aL: [.53, -.65, .55], fL: [.31, -.10, .94] }]]),
    // buried, with ropes: she hooks into the ground before her, hauls, hooks lower, sets a foot behind her and leans back from it with her whole weight till it comes
    'Grave Moon Rising': cz(1.14, 'lift', [[.18, 'whoosh'], [.36, 'cast']], [...paces(.24, .38, .74, .94, { kR: [.02, 0, -.56], root: [-.04, -.20, -.22] }),
      [.12, { aR: [.58, -.38, .72], fR: [.37, -.29, .88], hR: [.25, -.30, .92], aL: [.47, -.53, .70], fL: [.04, -.29, .96], hL: [.06, .85, .52] }],
      [.20, { aR: [.81, -.50, .30], fR: [.70, -.13, .70], hR: [.43, -.15, .89], aL: [.50, -.62, .61], fL: [.12, -.12, .99] }],
      [.27, { aR: [.47, -.35, .81], fR: [.24, -.30, .92], hR: [.12, -.31, .94], aL: [.46, -.56, .69], fL: [.02, -.34, .94] }],
      [.36, { aR: [.77, -.47, .43], fR: [.70, .05, .72], hR: [.39, .25, .89], aL: [.57, -.44, .69], fL: [.14, .10, .99] }],
      [.52, { aR: [.89, -.08, .45], fR: [.75, .45, .48], hR: [.46, .67, .58], aL: [.65, -.06, .76], fL: [-.03, .43, .90] }],
      [.88, { aR: [.60, -.43, .68], fR: [.48, -.08, .87], hR: [.16, .97, .18], aL: [.53, -.66, .53], fL: [.34, -.20, .92] }],
      [1.02, { aR: [.49, -.81, .33], fR: [.48, -.44, .76] }]], { steps: [[.24, .38, 'R', .09], [.76, .94, 'R', .08, 0, 'home']] }),
  },
  // ---- her two signs
  signs: {
    // the Squeeze: the poppet is hoisted by its string, higher than she is; down with it before her breastbone, fist against fist, and it is wrung like a floorcloth, the crook the lever that is laid over at them and goes round by a notch each time: once, and again, and then with all her weight; then the hand springs open and she shakes off what is left in it
    signature: cz(1.44, ['magic/2h-attack3', [[0, .30], [.22, .66], [.34, .98], [1.0, 2.10], [1.44, 3.40]]], [[.20, 'whoosh'], [.34, 'cast']], [
      [.10, { aR: [.46, -.70, .55], fR: [.20, .10, .97], hR: [.06, .97, .24], aL: [.36, -.50, .79], fL: [0, .30, .95] }],
      [.22, { aR: [.50, -.50, .71], fR: [.20, .40, .89], hR: [.10, .96, .26], aL: [.44, .66, .61], fL: [.14, .97, .20], bow: [-6, 0, 0], eye: [-10, 0, 0] }],
      [.34, { aR: [.44, -.62, .65], fR: [-.40, .16, .90], hR: [-.14, .60, .79], aL: [.44, -.62, .65], fL: [-.62, .10, .78], bow: [6, 8, 0], eye: [4, 0, 0] }],
      [.44, { hR: [-.20, .64, .74], bow: [2, 12, 0] }],
      [.52, { aR: [.44, -.70, .56], fR: [-.40, .06, .91], hR: [.30, .36, .88], aL: [.40, -.60, .69], fL: [-.66, .16, .73], bow: [8, -8, 6], eye: [2, 0, -6] }],
      [.62, { hR: [-.14, .54, .83], bow: [3, 10, 0] }],
      [.70, { aR: [.48, -.72, .50], fR: [-.34, 0, .94], hR: [.40, .22, .89], aL: [.36, -.58, .73], fL: [-.68, .20, .70], bow: [9, -12, 8], eye: [2, 0, -8] }],
      [.80, { hR: [-.10, .48, .87], bow: [3, 12, 0] }],
      [.90, { aR: [.60, -.62, .50], fR: [-.10, 0, .99], hR: [.24, .26, .94], aL: [.32, -.54, .78], fL: [-.70, .24, .67], bow: [11, -18, 10], eye: [0, 0, -10] }],
      [1.02, { aR: [.54, -.70, .47], fR: [.24, .10, .97], hR: [.10, .64, .76], aL: [.60, -.30, .74], fL: [.30, .10, .95], bow: [2, 0, 0], eye: [0, 0, 0] }],
      [1.10, { aL: [.66, -.10, .74], fL: [.50, .20, .84] }], [1.17, { aL: [.60, -.34, .72], fL: [.40, -.20, .89] }]], { back: .35, homeward: 1.02, out: .36 }),
    // the Feast of Crows: she calls them by being the first of them. Both wings go up, crook out for the one and the light for the other, she rises on her toes, and they beat down: she stands over the dish with the curl of the crook on it and one wing spread behind it, so that nobody else shall have any, and pecks: a look along the wing, and down with the beak; a look the other way, and again
    great: cz(1.86, ['strike/attack-two-handed-overhead-slam', [[0, 0], [.42, .34], [.62, .50], [.76, .72], [.98, .96], [1.36, 1.12], [1.86, 1.66]]], [[.30, 'whoosh'], [.42, 'roar'], [.68, 'whoosh'], [.76, 'cast']], [
      [.16, { aR: [.60, -.76, .24], fR: [.50, -.20, .84], hR: [.20, .96, .18], aL: [.60, -.76, .24], fL: [.50, -.20, .84], bow: [6, 0, 0] }],
      [.42, { aR: [.80, .54, .26], fR: [.66, .72, .22], hR: [.50, .84, .22], aL: [.80, .54, .26], fL: [.76, .60, .24], bow: [-2, 0, 0], eye: [-8, 0, 0] }],
      [.62, { aR: [.70, .62, .36], fR: [.50, .80, .33], hR: [.40, .84, .36], aL: [.80, .56, .20], fL: [.80, .56, .20] }],
      [.76, { aR: [.44, -.34, .83], fR: [.24, -.24, .94], hR: [.06, -.20, .98], aL: [.90, -.30, .32], fL: [.94, -.10, .32] }],
      [.90, { aR: [.44, -.40, .80], fR: [.24, -.30, .92], hR: [.06, -.34, .94], aL: [.90, -.10, .42], fL: [.94, .06, .32] }],
      [1.02, { aR: [.46, -.20, .86], fR: [.30, .10, .95], hR: [.14, .30, .94], aL: [.94, .10, .32], fL: [.94, .24, .24], bow: [-4, 16, 0], eye: [0, 14, 0] }],
      [1.12, { aR: [.44, -.40, .80], fR: [.24, -.30, .92], hR: [.04, -.36, .93], aL: [.90, -.20, .38], fL: [.94, 0, .34], bow: [4, 0, 0], eye: [4, 0, 0] }],
      [1.24, { aR: [.46, -.16, .87], fR: [.30, .16, .94], hR: [.14, .36, .92], aL: [.90, 0, .43], fL: [.92, .20, .33], bow: [-4, -14, 0], eye: [0, -14, 0] }],
      [1.34, { aR: [.44, -.40, .80], fR: [.24, -.30, .92], hR: [.04, -.30, .95], aL: [.84, -.40, .37], fL: [.86, -.10, .50], bow: [4, 0, 0], eye: [4, 0, 0] }],
      [1.56, { aR: [.46, -.60, .65], fR: [.40, 0, .92], hR: [.12, .66, .74], aL: [.60, -.70, .38], fL: [.44, -.10, .89], bow: [0, 0, 0], eye: [0, 0, 0] }]], { back: .3, homeward: 1.4, full: true, out: .38, steps: [[.62, .76, 'R', .10, 10], [1.44, 1.62, 'R', .05, 0, 'home']] }),
  },
};
