import { act, bent, fist, hit, cast, late, poise, O3 } from './kit.js';
import { aloft, plain, stand } from './line.js';

// ---- The ninja: a master, upright and side on, both hands on a hilt beside his cheek, the point at them over his forearm. Nothing about him is small, bent or hidden: he stands still because he can. What he is after and what must never come back: docs/briefs/ninja_state.md
// Everything is told by the floor (line.js): arms and blade [outwards, up, forwards], trunk and eyes [pitch, yaw, roll] in degrees, feet and hips in leg lengths from where a man stands at rest.
const S = { hips: [4, -50, 0], spine: [2, -2, 0], chest: [0, 2, 0], look: [3, 0, 0], root: [0, -.18, -.01], kL: [-.06, 0, .47], kR: [0, 0, -.47],
  aR: [.88, .22, .42], fR: [-.66, .56, .50], hR: [-.12, -.10, .99], aL: [.02, .10, .99], fL: [-.80, .40, -.45] };
const J = { hips: [0, 1.293, -.009], L: { h: [.154, 1.173, -.009], f: [.268, .198, -.03] }, R: { h: [-.163, 1.17, -.009], f: [-.282, .191, .03] } };
const N = plain(S, {}, true), A = aloft(S, J, {}, true);

export default {
  grip1: .085, grip2: -.055,
  soft: .22,          // no deed gives the body back to the stand faster than this
  poise: poise(9, { root: [0, -.01, .02], hips: [0, 1, 0], chest: [1, 0, 0], head: [0, 0, 0] }, { root: [0, .012, -.02], hips: [0, -2, 0], chest: [-1, -1, 0], head: [0, -4, 0] }),
  stance: stand(S, true),
  runPose: { ...bent(46, { aR: [.34, -.52, -.78], fR: [.22, -.30, -.93], hR: [.16, .02, -.99], aL: [.34, -.56, -.76], fL: [.20, -.34, -.92], hL: [.10, -.30, -.95] }), spine: [22, 0, 0], chest: [20, 0, 0], neck: [-16, 0, 0], head: [-32, 0, 0] },
  gait: { step: 1.1, leap: 1.15, carry: { L: [14, 16], R: [5, 7], turn: [8, 12], late: .08, hand: .5, nod: [1, 1] }, armSwing: .10, twist: .7, lean: 2, runLean: 32, bob: .8, weave: 0, crouch: 0, runCrouch: 0 },
  moves: { lone: true, idle: ['plain/idle'], walk: { f: 'magic/walk-forward', b: 'great/walk2', l: 'great/strafe', r: 'great/strafe2' }, run: { f: 'plain/runningb', b: 'plain/runningb', l: 'plain/left-strafe', r: 'plain/right-strafe' }, track: { stand: .17 },
    keep: { hips: [1, .6, 0], spine: [1, .7, 0], chest: [1, .8, 0], neck: [.9, .8, 0], head: [.9, .8, 0], root: [1, .3, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, 1, 1], right: [1, 1, 1] }, rest: .6 },
  // nobody about: the sword is on his back and he stands and goes like somebody nobody has ever stopped
  peace: {
    slung: { at: [-.12, .20], way: [.58, -.82] },
    stance: { hips: [0, -8, 0], spine: [0, 0, 0], chest: [-4, 2, 0], neck: [2, 2, 0], head: [6, 4, 0], root: [0, -.02, 0], kL: [-.02, 0, .10], kR: [0, 0, -.06], aR: [.36, -.92, .02], fR: [.12, -.94, .32], hR: [.04, -.96, .28], aL: [.36, -.92, .02], fL: [.12, -.94, .32], hL: [.04, -.96, .28], ...fist(30, 26) },
    poise: poise(11, { root: [-.08, 0, 0], hips: [0, 3, -3], chest: [-2, 2, 3], head: [0, -6, -1] }, { root: [-.05, -.005, 0], hips: [0, 1, -2], chest: [-1, -2, 1], head: [2, 10, 0] }),
    gait: { carry: null, step: 1.0, leap: 1.06, armSwing: .16, runLean: 20 },
    moves: { lone: false, idle: ['plain/idle'], walk: { f: 'plain/walkingb', b: 'magic/walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, fidget: .2 },
  },
  clips: {
    // from over the right shoulder down through them to the left hip, the right foot going in with it; there he stands for a breath, the blade behind his left side
    swing1: N(.62, hit(.19), [
      [.10, { root: [0, -.12, -.14], hips: [0, -66, 0], spine: [-2, -8, 0], chest: [-8, -8, 0], look: [2, 0, 0], kR: [0, .05, -.40], aR: [.66, .58, .10], fR: [-.10, .98, -.10], hR: [.30, .56, -.77] }],
      [.155, { root: [0, -.16, .12], hips: [8, -30, 0], kR: [.02, .12, .10], aR: [.48, .46, .74], fR: [-.10, .72, .68], hR: [.20, .80, .56] }],
      [.19, { root: [0, -.24, .34], hips: [14, 6, 0], spine: [8, 6, 0], chest: [8, 8, 0], kL: [-.04, 0, .06], kR: [.0, 0, .70], aR: [.24, -.14, .96], fR: [-.06, -.10, .99], hR: [-.10, .0, .99] }, 'l'],
      [.24, { root: [0, -.30, .40], hips: [16, 26, 0], spine: [10, 12, 0], chest: [10, 16, 0], look: [4, 0, 0], kR: [.0, 0, .72], aR: [-.20, -.66, .72], fR: [-.58, -.66, .48], hR: [-.76, -.56, .32] }, 'l'],
      [.40, { root: [0, -.32, .42], hips: [15, 32, 0], spine: [10, 14, 0], chest: [8, 20, 0], look: [2, 0, 0], kL: [-.04, 0, .06], kR: [.0, 0, .72], aR: [-.30, -.66, .68], fR: [-.72, -.54, .44], hR: [-.90, -.34, -.26] }, 'o'],
      [.50, { root: [0, -.20, .12], kR: [.02, .10, .10], kL: [-.05, 0, .26], hips: [6, -20, 0] }]], { out: .24 }),
    // the same steel straight on: he turns once round behind it, level with their belts, and is facing them again before the scarf has followed
    swing2: A(.68, hit(.27, .14), [
      [.09, { root: [0, -.24, .02], hips: [10, -14, 0], spine: [6, 14, 0], chest: [4, 18, 0], spin: [0], look: [2, 0, 0], kL: [-.05, 0, .34], kR: [0, 0, -.30], aR: [-.26, -.50, .82], fR: [-.86, -.14, .48], hR: [-.80, .02, -.60] }],
      [.17, { own: 1, root: [0, -.20, .06], spin: [-170], spine: [6, -4, 0], chest: [4, -6, 0], kL: [-.10, .10, -.16], kR: [-.02, 0, -.10, 20], aR: [.14, -.40, .91], fR: [-.34, -.10, .94], hR: [-.36, .02, .93], look: [0, -40, 0] }, 'l'],
      [.27, { own: 1, root: [0, -.24, .20], hips: [10, -14, 0], spin: [-332], spine: [6, -8, 0], chest: [4, -10, 0], look: [4, -10, 0], kL: [-.04, 0, .30], kR: [.02, .10, .02], aR: [.42, -.22, .88], fR: [.36, .02, .93], hR: [.44, .02, .90] }, 'l'],
      [.33, { own: 1, spin: [-372], root: [0, -.28, .28], kR: [.04, 0, .30], kL: [-.02, 0, .02], aR: [.80, -.24, .55], fR: [.86, .06, .50], hR: [.94, .10, .32] }, 'l'],
      [.46, { still: 1, own: 1, spin: [-380], root: [0, -.29, .28], aR: [.86, -.24, .44], fR: [.92, .08, .38], hR: [.98, .16, .10] }, 'o'],
      [.57, { spin: [-366], root: [0, -.20, .10], kR: [.02, .09, -.14], kL: [-.05, 0, .30] }]], { out: .24 }),
    // out of the deepest place he has, low behind the right heel, up through them and over his own head, till he stands on his toes under it
    swing3: N(.64, hit(.20), [
      [.10, { root: [0, -.34, -.10], hips: [14, -64, 0], spine: [12, -12, 0], chest: [10, -10, 0], look: [6, 0, 0], kL: [-.05, 0, .47], kR: [0, 0, -.47], aR: [.46, -.86, -.20], fR: [.20, -.92, .34], hR: [.48, -.44, -.76] }],
      [.16, { root: [0, -.26, .10], hips: [8, -34, 0], aR: [.40, -.80, .44], fR: [.10, -.62, .78], hR: [.20, -.66, .72] }],
      [.20, { root: [0, -.14, .22], hips: [2, -2, 0], spine: [2, 6, 0], chest: [-2, 8, 0], aR: [.20, -.10, .97], fR: [-.04, .22, .97], hR: [-.08, .30, .95], kR: [.02, .05, -.20] }, 'l'],
      [.26, { root: [0, -.02, .26], hips: [-4, 22, 0], spine: [-6, 8, 0], chest: [-12, 12, 0], look: [0, 0, 0], kL: [-.05, 0, .36], kR: [.02, .04, .0], aR: [-.02, .80, .60], fR: [-.44, .88, .16], hR: [-.60, .72, -.34] }, 'l'],
      [.42, { root: [0, .0, .26], hips: [-4, 26, 0], spine: [-6, 8, 0], chest: [-14, 14, 0], kL: [-.05, 0, .36], kR: [.02, .05, .02], aR: [-.06, .84, .54], fR: [-.50, .86, .04], hR: [-.56, .60, -.57] }, 'o'],
      [.52, { root: [0, -.10, .08], kR: [.02, .05, -.24], hips: [0, -20, 0] }]], { out: .24 }),
    // the point has been looking at them all the time; now it goes there. Everything behind it is one line, down to the back heel
    swing4: N(.56, hit(.17, .08), [
      [.09, { root: [0, -.22, -.16], hips: [2, -70, 0], spine: [2, -6, 0], chest: [0, -4, 0], look: [3, 0, 0], kL: [-.05, .04, .44], aR: [.84, .06, -.24], fR: [-.40, .30, .87], hR: [-.10, -.06, .99] }],
      [.17, { root: [0, -.32, .40], hips: [12, -14, 0], spine: [8, 8, 0], chest: [4, 10, 0], look: [0, 0, 0], kL: [-.02, 0, .90], kR: [.0, 0, -.40, 24], aR: [.10, .02, .99], fR: [-.08, .02, .99], hR: [-.02, .0, 1] }, 'l'],
      [.31, { root: [0, -.35, .46], hips: [13, -8, 0], spine: [8, 10, 0], chest: [4, 14, 0], kL: [-.02, 0, .90], kR: [.0, 0, -.38, 30], aR: [.06, .04, .99], fR: [-.06, .06, .99], hR: [-.02, .03, 1] }, 'o'],
      [.43, { root: [0, -.22, .10], kL: [-.05, .08, .62], kR: [0, 0, -.44], hips: [5, -44, 0], aR: [.80, -.10, .56], fR: [-.50, .30, .80], hR: [-.10, -.04, .99] }]], { out: .22 }),
    // one hand is enough: down on the left knee's bend and once round the other way, the blade a foot above the stones, the empty hand out behind him like a rudder
    swing5: A(.72, hit(.29, .14), [
      [.10, { root: [0, -.30, -.06], hips: [10, -70, 0], spine: [8, -14, 0], chest: [6, -12, 0], spin: [0], look: [4, 0, 0], kL: [-.05, 0, .40], kR: [0, 0, -.40], aR: [.74, -.48, -.46], fR: [.66, -.30, -.68], hR: [.60, -.10, -.80], aL: [.20, -.30, .93], fL: [-.30, .10, .95] }],
      [.19, { own: 1, root: [0, -.36, .02], hips: [14, -40, 0], spin: [150], spine: [10, 6, 0], chest: [6, 6, 0], look: [0, 50, 0], kL: [-.06, 0, .10, 24], kR: [.0, .10, .10], aR: [.84, -.50, .18], fR: [.86, -.40, .30], hR: [.90, -.26, .34], aL: [.86, -.40, -.30], fL: [.90, -.10, -.42] }, 'l'],
      [.29, { own: 1, root: [0, -.40, .16], hips: [16, -20, 0], spin: [330], spine: [12, 10, 0], chest: [6, 10, 0], look: [-8, 8, 0], kL: [.02, .10, .30], kR: [.02, 0, -.30], aR: [.46, -.56, .69], fR: [.36, -.40, .84], hR: [.26, -.22, .94], aL: [.80, -.30, -.52], fL: [.86, .06, -.50] }, 'l'],
      [.35, { own: 1, spin: [384], root: [0, -.42, .24], kL: [.04, 0, .62], kR: [.02, 0, -.32], aR: [-.16, -.52, .84], fR: [-.46, -.34, .82], hR: [-.74, -.16, .65], aL: [.84, -.10, -.53], fL: [.86, .20, -.46] }, 'l'],
      [.50, { still: 1, own: 1, spin: [392], root: [0, -.43, .25], aR: [-.24, -.50, .83], fR: [-.58, -.28, .76], hR: [-.88, -.06, .46] }, 'o'],
      [.61, { spin: [372], root: [0, -.26, .08], kL: [-.04, .05, .52], kR: [0, 0, -.44] }]], { out: .26, one: [[.10, .60]] }),
    // and the last word: off the ground with both hands behind his head, and down with all he weighs, into the stones if nobody stands there. He stays in it until it has stopped ringing
    swing6: A(1.02, hit(.42, .16), [
      [.12, { root: [0, -.36, -.04], hips: [16, -50, 0], spine: [10, -6, 0], chest: [6, -6, 0], look: [0, 0, 0], kL: [-.05, 0, .40], kR: [0, 0, -.36], aR: [.50, -.70, .50], fR: [-.40, .10, .91], hR: [-.10, .60, .79] }],
      [.25, { root: [0, .34, .10], hips: [-6, -30, 0], spine: [-8, 0, 0], chest: [-14, 0, 0], look: [10, 0, 0], lL: [.10, -.52, .50, 40], lR: [.12, -.66, -.40, 60], nL: [.1, .4, 1], aR: [.30, .94, .16], fR: [-.20, .60, -.77], hR: [.0, -.24, -.97] }],
      [.35, { root: [0, .30, .24], hips: [4, -20, 0], spine: [0, 4, 0], chest: [-6, 4, 0], look: [16, 0, 0], lL: [.06, -.60, .56, 30], lR: [.10, -.76, -.36, 60], aR: [.24, .96, .20], fR: [-.14, .94, -.30], hR: [.0, .60, -.80] }],
      [.42, { root: [0, -.30, .32], hips: [16, -10, 0], spine: [12, 6, 0], chest: [8, 6, 0], look: [6, 0, 0], kL: [.06, 0, .86], kR: [.06, 0, -.40], aR: [.18, -.10, .98], fR: [-.12, -.24, .96], hR: [-.04, .02, .99] }, 'l'],
      [.47, { root: [0, -.50, .32], hips: [22, -10, 0], spine: [16, 6, 0], chest: [10, 6, 0], look: [2, 0, 0], kL: [.06, 0, .88], kR: [.06, 0, -.44, 20], aR: [.10, -.66, .75], fR: [-.24, -.72, .65], hR: [-.06, -.40, .91] }, 'l'],
      [.72, { still: 1, root: [0, -.52, .31], hips: [21, -12, 0], look: [-4, 0, 0], aR: [.12, -.68, .72], fR: [-.26, -.70, .67], hR: [-.06, -.36, .93] }, 'o'],
      [.88, { root: [0, -.28, .06], kL: [-.04, .06, .58], kR: [0, 0, -.46], hips: [8, -40, 0], spine: [4, 0, 0], chest: [2, 0, 0], aR: [.70, -.30, .64], fR: [-.50, .30, .81], hR: [-.10, .10, .99] }]], { out: .30 }),
  },
  skills: {},
  signs: {},
};
