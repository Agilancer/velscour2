// How Averil Stroud moves. Sixty, tired, and nothing is wasted: the sword hangs until it is wanted, the weight is on the back foot, the briar arm is held a little away from her because it is alive.
// Each blow stops at the top for as long as an honest person would stop. The moments (hit, cast) are those of data/averil.js; words and channels: quickfolk.js.
import { people, deed } from './quickfolk.js';
const N = [0, 0, 0], HOME = { aR: [.36, -.90, .16], fR: [.16, -.58, .80], hR: [.22, -.70, .68], aL: [.46, -.86, .22], fL: [.10, -.30, .95], hL: [.04, -.24, .97] }, BACK = { ...HOME, root: N, hips: N, spine: N, chest: N, eyes: N, kL: N, kR: N };
export const AVERIL_MOVES = people({
  averil: {
    gait: 'stride', idle: 'great/idle5', R: 'sword', weight: 1, feel: 'calm', steel: 1, hurts: 'stiff', rise: 'heave/2.1', falls: 'B4 B2,F2 F5,S2 S3', atk2: null, limp: .03, add: { chest: [3, 0, 0], head: [2, 0, 0] },
    own: {
      stance: { aR: HOME.aR, fR: HOME.fR, hR: HOME.hR, aL: HOME.aL, fL: HOME.fL, hL: HOME.hL },
      clips: {
        // from the shoulder down across him. The blade goes up, waits there, and then the whole of her is behind it
        atk: deed(1.55, [[.60, 'whoosh'], [.70, 'hit']], [
          [.30, { root: [0, -.03, -.10], hips: [0, -16, 0], spine: [-3, -14, 0], chest: [-8, -26, 3], eyes: [2, 0, 0], aR: [.74, .56, -.20], fR: [.28, .92, -.10], hR: [.34, .70, -.62], aL: [.24, -.42, .88], fL: [-.16, .10, .98], hL: [-.10, .20, .97], kR: [.05, 0, -.18], kL: [.02, 0, .08] }, 'o'],
          [.58, { root: [0, -.09, -.13], hips: [0, -20, 0], chest: [-11, -33, 3], aR: [.74, .60, -.22], fR: [.24, .94, -.16], hR: [.36, .62, -.70] }],
          [.70, { root: [0, -.12, .20], hips: [6, 14, 0], spine: [8, 10, 0], chest: [14, 18, -4], eyes: [4, 0, 0], aR: [.12, -.24, .96], fR: [-.24, -.22, .94], hR: [-.30, -.18, .94], aL: [.66, -.60, -.30], fL: [.36, -.52, .60], hL: [.3, -.5, .7], kL: [.03, 0, .34], kR: [.04, 0, -.24] }, 'i'],
          [.84, { root: [0, -.15, .22], hips: [7, 20, 0], chest: [20, 32, -6], aR: [-.30, -.66, .68], fR: [-.62, -.62, .46], hR: [-.72, -.62, .22] }, 'o'],
          [1.04, { root: [0, -.14, .20], chest: [18, 30, -6], aR: [-.26, -.70, .64], fR: [-.58, -.66, .46], hR: [-.68, -.66, .26] }],
          [1.50, BACK]]),
        // the point: hilt drawn back beside the cheek, the briar hand laid forward to measure with; then one long line from the back heel to the tip
        thrust: deed(1.60, [[.68, 'whoosh'], [.76, 'hit']], [
          [.34, { root: [0, -.10, -.18], hips: [0, -30, 0], spine: [0, -14, 0], chest: [-2, -26, 2], eyes: [2, 0, 0], aR: [.72, .10, -.60], fR: [.10, .30, .94], hR: [-.06, .04, 1.0], aL: [.12, -.12, .98], fL: [.02, .04, 1.0], hL: [0, .10, .99], kR: [.06, 0, -.30], kL: [.02, 0, .14] }, 'o'],
          [.66, { root: [0, -.12, -.22], hips: [0, -33, 0], chest: [-3, -28, 2], aR: [.72, .12, -.66], fR: [.12, .32, .94], hR: [-.04, .02, 1.0] }],
          [.70, { kL: [.02, .11, .40], kR: [.06, 0, -.32] }],
          [.76, { root: [0, -.20, .42], hips: [10, 26, 0], spine: [6, 12, 0], chest: [10, 24, -2], eyes: [2, 0, 0], aR: [.06, .02, 1.0], fR: [-.04, .02, 1.0], hR: [-.02, .02, 1.0], aL: [.70, -.40, -.58], fL: [.60, -.36, -.40], hL: [.7, -.3, -.4], kL: [.02, 0, .58], kR: [.05, .05, -.36] }, 'i'],
          [1.00, { root: [0, -.20, .43], hips: [10, 27, 0], chest: [11, 25, -2], aR: [.06, 0, 1.0], fR: [-.04, 0, 1.0], hR: [-.02, -.04, 1.0] }],
          [1.22, { root: [0, -.10, .10], hips: [4, 4, 0], chest: [4, 4, 0], aR: [.44, -.70, .36], fR: [.16, -.40, .90], hR: [.20, -.42, .88] }],
          [1.55, BACK]]),
        // at the legs: she sits down on the back knee, and the sword goes round a hand's breadth over the floor
        reap: deed(1.85, [[.70, 'whoosh'], [.80, 'hit']], [
          [.36, { root: [0, -.32, -.08], hips: [10, -26, 0], spine: [8, -18, 0], chest: [14, -32, 6], eyes: [6, 0, 0], aR: [.72, -.62, -.34], fR: [.66, -.66, -.38], hR: [.62, -.46, -.64], aL: [.30, -.64, .70], fL: [-.10, -.20, .97], hL: [-.1, -.1, .98], kR: [.12, 0, -.28], kL: [.06, 0, .22] }, 'o'],
          [.68, { root: [0, -.38, -.10], hips: [11, -30, 0], chest: [16, -38, 6], aR: [.72, -.64, -.40], fR: [.66, -.68, -.44], hR: [.60, -.46, -.70] }],
          [.80, { root: [0, -.53, .08], hips: [14, 4, 0], spine: [14, 4, 0], chest: [28, 4, 0], eyes: [8, 0, 0], aR: [.36, -.80, .48], fR: [.22, -.90, .36], hR: [.10, -.30, .95], aL: [.80, -.36, -.40], fL: [.70, -.20, -.30], hL: [.7, 0, -.3], kL: [.05, 0, .30], kR: [.10, .02, -.34] }, 'i'],
          [.93, { root: [0, -.54, .10], hips: [14, 28, 0], spine: [14, 16, 0], chest: [30, 34, -6], aR: [-.24, -.84, .48], fR: [-.44, -.86, .26], hR: [-.90, -.28, .30] }, 'o'],
          [1.12, { root: [0, -.50, .08], hips: [14, 28, 0], chest: [28, 36, -6], aR: [-.26, -.84, .46], fR: [-.48, -.84, .26], hR: [-.92, -.24, .26] }],
          [1.78, BACK]]),
        // the guard. Nothing happens, and it is the most dangerous thing she does
        waits: deed(1.95, [[.32, 'cast']], [
          [.30, { root: [0, -.08, -.10], hips: [0, 18, 0], spine: [0, 8, 0], chest: [2, 14, 0], eyes: [3, 0, -4], aR: [.30, -.34, .88], fR: [-.44, .52, .72], hR: [-.78, .60, .14], aL: [.70, -.64, .32], fL: [.30, -.46, .83], hL: [.2, -.3, .93], kR: [.05, 0, -.20], kL: [.03, 0, .16] }, 'o'],
          [.65, { root: [0, -.10, -.04], chest: [3, 17, 0], eyes: [2, 0, -6], hR: [-.72, .64, .24] }],
          [.98, { root: [0, -.12, .03], chest: [4, 13, 0], eyes: [2, 0, -5], aR: [.30, -.38, .88], fR: [-.42, .46, .76], hR: [-.80, .52, .20] }],
          [1.45, { root: [0, -.09, -.10], chest: [2, 15, 0], eyes: [3, 0, -4], aR: [.30, -.34, .88], fR: [-.44, .52, .72], hR: [-.84, .56, .06] }],
          [1.90, BACK]]),
        // what comes out of the guard: his blade is turned away to the left, and hers comes back along the same road
        answer: deed(1.40, [[.52, 'whoosh'], [.62, 'hit']], [
          [.14, { root: [0, -.08, -.06], hips: [0, 24, 0], spine: [0, 12, 0], chest: [4, 26, 0], eyes: [2, 0, 0], aR: [-.10, -.10, .98], fR: [-.70, .40, .56], hR: [-.90, .30, -.26], aL: [.50, -.62, .50], fL: [.20, -.10, .97], hL: [.2, 0, .97], kR: [.05, 0, -.16], kL: [.03, 0, .16] }, 'o'],
          [.50, { root: [0, -.10, -.10], hips: [0, 30, 0], chest: [4, 36, 0], aR: [-.26, .06, .96], fR: [-.84, .36, .30], hR: [-.86, .26, -.44] }],
          [.62, { root: [0, -.12, .16], hips: [6, -8, 0], spine: [4, -8, 0], chest: [8, -8, 0], aR: [.34, .04, .94], fR: [.30, .06, .95], hR: [.24, .06, .97], aL: [.60, -.66, -.30], fL: [.30, -.60, .60], hL: [.3, -.5, .7], kL: [.03, 0, .30], kR: [.05, 0, -.22] }, 'i'],
          [.76, { root: [0, -.12, .17], hips: [6, -20, 0], chest: [8, -28, 0], aR: [.90, .08, .34], fR: [.94, .10, .20], hR: [.94, .16, -.20] }, 'o'],
          [.94, { root: [0, -.11, .15], chest: [7, -27, 0], aR: [.90, .04, .34], fR: [.94, .06, .20], hR: [.94, .10, -.18] }],
          [1.35, BACK]]),
        // she looks at where she is going to be, puts her weight there, and goes. Two pictures and nothing between
        steps: deed(1.75, [[.62, 'cast'], [1.00, 'whoosh']], [
          [.34, { root: [0, -.16, -.10], hips: [10, -10, 0], spine: [6, -8, 0], chest: [10, -18, 0], eyes: [0, 0, 6], aR: [.50, -.72, -.48], fR: [.34, -.66, -.66], hR: [.26, -.36, -.90], aL: [.34, -.60, .72], fL: [-.10, -.10, .98], hL: [-.1, 0, .99], kR: [.05, 0, -.30], kL: [.03, 0, .20] }, 'o'],
          [.56, { root: [0, -.26, -.13], hips: [14, -16, 0], chest: [15, -26, 0], aR: [.50, -.70, -.52], fR: [.34, -.64, -.70], hR: [.26, -.30, -.92] }],
          [.64, { root: [0, -.24, .26], hips: [22, 0, 0], spine: [8, 0, 0], chest: [12, -14, 0], eyes: [-2, 0, 0], aR: [.46, -.50, -.74], fR: [.40, -.46, -.80], hR: [.36, -.20, -.92], kL: [.03, .14, .45], kR: [.04, .03, -.42] }, 'i'],
          [.71, { root: [0, -.24, .28], kL: [.03, .08, .54], kR: [.04, .12, -.50] }],
          [.77, { root: [0, -.25, .22], hips: [18, -4, 0], chest: [10, -18, 0], aR: [.60, -.30, -.70], fR: [.52, -.20, -.80], hR: [.48, 0, -.88], kL: [.03, 0, .46], kR: [.05, .07, -.40] }],
          [.86, { root: [0, -.12, .06], hips: [4, -16, 0], spine: [0, -12, 0], chest: [0, -28, 0], eyes: [2, 0, 0], aR: [.86, .30, -.30], fR: [.70, .56, -.36], hR: [.60, .46, -.66], aL: [.30, -.50, .80], fL: [-.20, 0, .98], hL: [-.2, 0, .98], kL: [.03, 0, .22], kR: [.05, 0, -.20] }, 'o'],
          [1.00, { chest: [0, -31, 0], aR: [.86, .32, -.34], fR: [.70, .58, -.42], hR: [.58, .44, -.70] }],
          [1.10, { root: [0, -.14, .16], hips: [6, 14, 0], spine: [4, 10, 0], chest: [8, 26, 0], aR: [.04, .02, 1.0], fR: [-.46, 0, .88], hR: [-.62, 0, .78], aL: [.66, -.60, -.30], fL: [.40, -.50, .50], hL: [.4, -.4, .6], kL: [.03, 0, .30], kR: [.05, 0, -.22] }, 'i'],
          [1.26, { chest: [8, 36, 0], aR: [-.42, -.10, .90], fR: [-.86, -.10, .46], hR: [-.96, -.08, .10] }, 'o'],
          [1.70, BACK]]),
        // struck: she gives a step and nothing else
        hurt: deed(.52, [], [
          [.08, { root: [0, -.03, -.12], hips: [0, 6, 0], chest: [-12, 8, 3], eyes: [8, 0, 4], hR: [.24, -.86, .44], kR: [.05, .05, -.10] }, 'o'], [.20, { root: [0, -.06, -.12], chest: [-6, 5, 2], eyes: [4, 0, 2], hR: [.24, -.90, .36], kR: [.05, 0, -.20], kL: [.02, 0, .04] }], [.46, BACK]]),
        // beaten: the knee gives, the point of the sword finds the floor and carries her, and then she only breathes
        yields: deed(2.6, [], [
          [.12, { root: [0, -.04, -.10], chest: [-10, 6, 3], eyes: [6, 0, 5], aR: [.44, -.70, .40] }, 'o'],
          [.50, { root: [0, -.47, .02], hips: [8, -6, 0], spine: [6, 0, 0], chest: [14, -8, 0], eyes: [10, 0, 0], aR: [.34, -.30, .89], fR: [.04, .06, 1], hR: [.10, -.70, .70], aL: [.44, -.86, .26], fL: [.10, -.62, .78], hL: [.1, -.7, .7], kR: [.05, .02, -.46], kL: [.05, 0, .30] }, 'i'],
          [.92, { root: [0, -.50, .03], chest: [20, -6, 0], eyes: [24, 0, 2] }],
          [1.50, { root: [0, -.45, .01], chest: [9, -6, 0], eyes: [16, 0, 2] }], [1.95, { root: [0, -.50, .03], chest: [21, -6, 0], eyes: [25, 0, 2] }], [2.5, { root: [0, -.47, .02], chest: [13, -6, 0], eyes: [19, 0, 2] }]], { hold: true }),
      },
    },
  },
});
/** The same woman when nobody has drawn: straight on one leg, the living arm a little away from her, and she walks like somebody with a long way behind her. def: what townspeople have (live/folk.js, DEF). */
export const AVERIL_TALKS = (def) => ({ ...def, gait: { ...def.gait, walk: 1.25, stride: 1.42, armSwing: .18, bob: .5, sway: .4, runAt: 9 }, moves: { ...def.moves, idle: ['plain/idle'], walk: { f: 'plain/walking' }, run: { f: 'plain/walking' }, rest: .9, fidget: 0, add: { hips: [2, 0, 0], chest: [-3, 0, 0], neck: [0, 0, 0] } } });
