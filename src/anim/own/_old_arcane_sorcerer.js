import { fall, O3, act, deed, late, poise, rec , cast, warded } from './kit.js'; import WARD from './arcane_sorcerer_ward.js';
import { aloft } from './line.js';
import { borne } from './borne.js';

// arcane_sorcerer: he conducts: chin up, chest out, feet like a dancer's; one long line from the orb held high on the left to the wand held low on the right, and every spell turns that line over
const AS = { aL: [.93, -.36, .06], fL: [.80, .26, .54], hL: [0, .5, .8], aR: [.58, -.80, -.14], fR: [.56, -.60, .57], hR: [.70, -.40, .59] }, as0 = deed({ ...AS, aL: [.14, -.87, .47], fL: [.53, .47, .69], hL: [0, .98, .20], aR: [.24, -.97, .09], fR: [.18, -.42, .89], hR: [.29, .17, .94] });          // a deed goes home into the arms he really stands with: the orb before his breast
// whoever conducts does not look at his boots: where he bends in a deed, his chin is ten degrees further up from the blow on, and he is seen from above
const up = (dur, ev, rows) => { const hit = ev.find((e) => /^(cast|hit|throw|jump)/.test(e[1]))?.[0] ?? 99, at = {}; return rows.map(([t, v, e]) => { let p = 0; for (const c of ['hips', 'spine', 'chest']) p += at[c] = v[c]?.[0] ?? at[c] ?? 0; return t >= hit - .03 && t < dur - .14 && v.head && p > 4 ? [t, { ...v, head: [v.head[0] - 10, v.head[1], v.head[2]] }, e] : [t, v, e]; }); };
const as = (dur, ev, rows, o) => late(as0(dur, ev, [], o), () => as0(dur, ev, up(dur, ev, rows()), o).keys);
// for the one great turn he makes: the same stance as the floor sees it, and this skeleton (line.js: aloft)
const AF = { hips: [0, -18, 3], spine: [-4, -2, 0], chest: [-6, 2, -5], look: [-9, 0, 0], root: [.01, .01, -.02], kL: [-.03, 0, .12], kR: [-.01, 0, -.05], aL: [.83, -.38, .40], fL: [.62, .32, .72], hL: [-.20, .63, .67], aR: [.58, -.79, -.19], fR: [.76, -.47, .45], hR: [.88, -.27, .39] };
const af = aloft(AF, { hips: [0, 1.310, -.019], L: { h: [.152, 1.182, -.019], f: [.259, .193, .006] }, R: { h: [-.152, 1.182, -.019], f: [-.259, .193, -.006] } }, {}, true);
// Five of his moves are free recordings (Mesh2Motion, CC0) on his own bones, brought there with Rokoko in Blender: assets/motion/arcanesorcerer.bin. Wand and orb were not in them: both hands are written here.
const U = (mo, at, ev, { keys, ...o } = {}) => { const c = act('arcanesorcerer/' + mo, at, ev, { out: .30, fade: .08, ...o }); return keys ? late(c, keys) : c; };
// how he stands: the arm with the wand by the floor, the arm with the orb by his breast, which looks 31 degrees to his right (borne.js); legs, hips and breast come out of recordings
const az = borne({ yaw: -31, aR: [.25, -.97, -.05], fR: [.61, -.42, .67], hR: [.73, .17, .66], aL: [.14, -.87, .47], fL: [.53, .47, .69], hL: [0, .98, .20] });
// The recorded legs stay on their spot; his go somewhere: a boot, or both, and the hips over it set out at a, are there at b, still there at c, home at d; in leg lengths, as in the stance
const ST = { root: [.01, .01, -.02], kL: [-.03, 0, .12], kR: [-.01, 0, -.05] }, paces = (a, b, c, d, to) => { const at = (P) => Object.fromEntries(['kL', 'kR', 'root'].map((k) => [k, P[k] || ST[k]])); return [[a, at(ST)], [b, at(to)], [c, at(to)], [d, at(ST)]]; };
export default warded({
  // light on one leg, the shoulder of the hand that leads comes forward
  poise: poise(8.4, { root: [-.225, 0, .01], hips: [2, -4, -16], spine: [-3, 2, 12], chest: [-6, 11, 17], neck: [-3, -3, 0], head: [-4, -6, -11], kL: [.06, 0, .06] }, { root: [-.15, .006, .02], hips: [1, -2, -11], spine: [-3, 2, 8], chest: [1, 8, 12], head: [-6, 8, -6] }),
  stance: { ...AS, hips: [0, -18, 3], spine: [-4, -2, 0], chest: [-6, 2, -5], neck: [0, 6, 0], head: [-10, 12, 2], kL: [-.03, 0, .12], kR: [-.01, 0, -.05], root: [.01, .01, -.02] },
  runPose: { aR: [.62, -.76, -.14], fR: [.74, -.42, .52], hR: [.93, -.26, .26], aL: [.95, -.30, -.10], fL: [.93, .18, .30], chest: [2, 0, 0], head: [-8, 0, 0] },
  gait: { step: 1.0, carry: { L: [5, 8], R: [13, 24], turn: [22, 7], late: .09 }, walk: 2.2, lean: -2, runLean: 10, bob: 1.1, twist: .6, weave: .02, armSwing: .08 },
  moves: { ward: true, gaze: { by: .7, most: 40, up: 30, low: 18, nape: 26, flinch: 6 }, idle: ['magic/idle2'], walk: { f: 'plain/walkingb', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, keep: { hips: [.8, 0, 0], spine: [.8, .4, 0], chest: [.8, .5, .2], neck: [.8, .5, .2], head: [.6, .5, .2], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [.9, .9, .9], right: [.9, .9, .9] }, add: { chest: [-3, 0, 0], head: [-10, 0, 0] }, rest: .9 },
  clips: {
    // the upbeat: he turns his shoulder to them with the orb behind his ear, and front boot, hip, shoulder and wrist go off one after the other; the flat of the hand is behind the orb, his face free above it, and the wand stays at his hip and says where
    swing1: az(.60, ['magic/2h-attack2', [[0, .96], [.08, 1.08], [.19, 1.28], [.32, 1.44], [.60, 2.20]]], cast(.19), [...paces(.03, .17, .30, .46, { kL: [-.02, 0, .46], root: [.02, -.06, .22] }),
      [.08, { aR: [.34, -.80, .49], fR: [.10, -.10, .99], hR: [.10, .10, .99], aL: [.62, -.52, -.10], fL: [.20, .86, .47], hL: [-.10, .90, .42] }],
      [.19, { aR: [.46, -.86, .20], fR: [.30, -.20, .93], hR: [.10, .06, .99], aL: [.20, -.42, .89], fL: [.04, -.02, 1], hL: [0, .42, .91], bow: [2, 0, 0] }],
      [.34, { aR: [.44, -.90, .02], fR: [.34, -.30, .89], hR: [.16, -.06, .98], aL: [.14, -.36, .92], fL: [-.04, .06, 1], hL: [0, .42, .91], bow: [6, -7, 0] }],
      [.46, { aR: [.42, -.90, .14], fR: [.24, -.26, .94], hR: [.10, 0, .99], aL: [.18, -.74, .65], fL: [.08, .02, 1], hL: [0, .50, .87], bow: [1, -2, 0] }]], { full: true, back: .3, out: .26, steps: [[.03, .17, 'L', .10], [.30, .46, 'L', .09, 0, 'home']] }),
    // the downbeat: a fencer's thrust: wand, arm and the right boot under them go out in one line, and the orb stays low on the other side, the other end of it
    swing2: az(.66, ['rokoko/attack-single', [[0, .16], [.10, .32], [.23, .485], [.36, .51], [.40, 1.10, 'rokoko/attack-single', .515, .13], [.66, 1.60]]], cast(.23), [...paces(.04, .20, .37, .54, { kR: [.01, 0, 1.0], root: [0, -.10, .36] }),
      [.11, { aR: [.44, -.84, -.30], fR: [.30, .10, .95], hR: [.10, .10, .99], aL: [.40, -.88, .26], fL: [.40, .20, .90] }],
      [.23, { aR: [.20, -.04, .98], fR: [.02, .02, 1], hR: [-.03, .03, 1], aL: [.52, -.84, -.16], fL: [.60, -.06, .80] }],
      [.38, { aR: [.20, -.06, .98], fR: [.02, .03, 1], hR: [-.02, .05, 1], aL: [.52, -.84, -.18], fL: [.60, -.04, .80] }],
      [.52, { aR: [.28, -.84, .46], fR: [.30, -.30, .90], hR: [.36, .12, .92], aL: [.34, -.88, .30], fL: [.50, .20, .84] }]], { full: true, out: .26, steps: [[.05, .21, 'R', .11], [.37, .54, 'R', .09, 0, 'home']] }),
    // the last chord: both arms are crossed before his breast, and he turns and opens them: the wand to them, straight from the shoulder, the orb as far out on the other side as the arm goes, palm up all the way
    swing3: az(.80, ['magic/1h-attack2', [[0, .16], [.14, .28], [.30, .60], [.46, .84], [.80, 1.62]]], cast(.30, .14), [
      [.15, { aR: [.20, -.72, .66], fR: [-.52, .50, .69], hR: [-.46, .82, .34], aL: [.16, -.84, .52], fL: [-.44, .44, .78] }],
      [.23, { aR: [.44, -.40, .80], fR: [.10, .40, .91], hR: [.04, .60, .80], aL: [.56, -.60, .57], fL: [.30, .44, .85] }],
      [.30, { aR: [.34, -.10, .94], fR: [.14, .02, .99], hR: [-.02, .02, 1], aL: [.88, -.36, .30], fL: [.82, .26, .51] }],
      [.44, { aR: [.36, -.12, .92], fR: [.18, .04, .98], hR: [0, .06, 1], aL: [.90, -.28, .20], fL: [.88, .32, .35] }],
      [.60, { aR: [.32, -.74, .59], fR: [.34, -.20, .92], hR: [.40, .20, .90], aL: [.60, -.72, .35], fL: [.62, .36, .70] }]], { full: true, out: .28, open: true, still: true }),
    // the high note: he goes up along it, the hip thrown out one way and the wand held on them from over his head, the orb kept down behind him where nobody shall look; and he lets himself down off it through the knees
    swing4: U('attack-high-note', [[0, 0], [.10, .17], [.22, .47], [.38, .63], [.56, .82], [.80, .93]], [[.12, 'whoosh'], [.22, 'cast']], { out: .46, steps: [[.05, .19, 'L', .10], [.46, .62, 'L', .07, 0, 'home'], [.62, .75, 'R', .05, 0, 'home']], keys: () => [
      [.10, { aL: [.80, -.58, .10], fL: [.66, -.30, .69], hL: [0, .5, .8] }], rec(.20, 'head'),
      [.22, { neck: [-4, 0, 0], head: [-14, -22, -4], aL: [.80, -.52, -.30], fL: [.80, -.20, -.56] }, 'l'], [.40, { neck: [-4, 0, 0], head: [-16, -24, -4], aL: [.76, -.62, -.20], fL: [.84, -.36, -.40] }], rec(.44, 'R'),
      [.64, { neck: O3, head: [-6, -6, 0], aR: [.60, -.60, .53], fR: [.24, .10, .96], hR: [.30, .40, .87], aL: [.88, -.44, .0], fL: [.78, .10, .40] }]] }),
    // tutti: the orb goes up like a hand that has found the last row of the gallery; one breath with both arms as wide as he goes, up on his toes; and then the whole orchestra, down and forward on to the front boot, wand and orb side by side, at them; and he lets it hang between his hands, open once more
    swing5: act('arcanesorcerer/attack-tutti', [[0, .43], [.13, .75], [.25, 1.60], [.34, 1.90], [.42, 2.26], [.58, 2.40], [.98, 2.90]], [[.34, 'whoosh'], [.42, 'cast']], { out: .34, fade: .08, steps: [[.03, .16, 'R', .10], [.33, .43, 'L', .09], [.62, .78, 'R', .08, 0, 'home'], [.76, .92, 'L', .07, 0, 'home']], keys: [
      [.13, { hips: [-2, 4, 6], spine: [-4, 0, -2], chest: [-6, 6, -4], neck: O3, head: [-6, 0, 0], root: [.04, .0, -.02], kL: O3, kR: [.18, 0, -.06], hL: [0, .5, .8] }],
      [.25, { chest: [-6, 8, -6], root: [.05, .03, -.03] }],
      [.33, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-8, 0, 0], head: [-4, 0, 0], root: [.03, .02, 0], kL: [.06, 0, .10] }, 'l'],
      [.43, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [6, 0, 0], neck: O3, head: [-12, 0, 0], root: [.02, -.16, .20], kL: [.04, 0, .52] }, 'l'],
      [.52, { hips: [5, 0, 0], spine: [5, 0, 0], chest: [4, 0, 0], head: [-10, 0, 0], root: [.02, -.15, .20] }],
      [.68, { hips: O3, spine: O3, chest: [-6, 0, 0], neck: O3, head: [-4, 0, 0], root: [0, -.04, .06], kL: [0, 0, .40], kR: [.06, 0, -.05] }],
      [.86, { chest: O3, head: O3, root: O3, kL: O3, kR: O3 }]], aim: [
      [.13, { aL: [.66, .72, .06], fL: [.40, .90, .10], aR: [.76, -.60, .24], fR: [.60, -.30, .74], hR: [.50, .10, .86] }], [.25, { aL: [.66, .66, .14], fL: [.50, .84, .20], aR: [.84, -.30, .30], fR: [.76, .10, .64], hR: [.60, .40, .69] }],
      [.33, { aL: [.90, .20, .38], fL: [.84, .44, .32], aR: [.90, .14, .40], fR: [.80, .42, .42], hR: [.60, .60, .53] }], [.41, { aL: [.42, -.52, .74], fL: [.20, -.10, .97], aR: [.30, -.18, .94], fR: [.06, .0, 1], hR: [-.03, .02, 1] }],
      [.52, { aL: [.44, -.54, .72], fL: [.22, -.08, .97], aR: [.32, -.22, .92], fR: [.08, .02, 1], hR: [-.02, .04, 1] }], [.68, { aL: [.86, -.30, .40], fL: [.78, .34, .52], aR: [.84, -.36, .40], fR: [.74, .10, .66], hR: [.60, .24, .76] }],
      [.86, { aL: [.40, -.84, .36], fL: [.54, .42, .73], aR: [.36, -.92, .12], fR: [.52, -.40, .76], hR: [.62, .10, .78] }]] }),
    // struck in the breast, he is a man on a wire: the blow goes back through him, and he hangs over nothing with wand and orb for the two ends of the pole, one down, one up, the other down, until he has himself again
    hurt4: U('impact-wire', [[0, 1.30], [.07, 1.42], [.16, 1.60], [.28, 1.80], [.42, 2.00], [.60, 2.25]], [], { out: .34, keys: () => [
      [.06, { hips: [-8, 0, 0], spine: [-10, 0, 0], chest: [-14, 6, 0], neck: [-2, 0, 0], head: [2, 0, 0], root: [0, -.06, -.16], aR: [.80, -.20, .56], fR: [.76, .30, .58], hR: [.70, .60, .40], aL: [.84, -.10, .53], fL: [.76, .40, .50], hL: [0, .5, .8] }, 'o'],
      [.18, { hips: null, spine: null, chest: [2, 0, -8], neck: O3, head: [-10, 0, 6], root: [-.05, -.10, -.10], aR: [.90, -.40, .10], fR: [.88, -.40, .24], hR: [.88, -.36, .30], aL: [.86, .48, .10], fL: [.80, .58, .10] }],
      [.31, { chest: [0, 0, 9], head: [-10, 0, -6], root: [.05, -.12, -.08], aR: [.86, .48, .10], fR: [.82, .54, .14], hR: [.80, .56, .20], aL: [.92, -.38, .10], fL: [.90, -.20, .36] }],
      [.44, { hips: O3, spine: O3, chest: [0, 0, -3], neck: O3, head: [-6, 0, 2], root: [-.01, -.06, -.03], aR: [.80, -.50, .20], fR: [.74, -.40, .54], hR: [.76, -.30, .58], aL: [.94, -.20, .10], fL: [.84, .26, .46] }]] }),
    // he has always meant to look at them from below: a hand goes to the belly, he sits down as if somebody had pushed a chair under him, looks up, and lies back, and one leg after the other lets go; the orb rolls out of his hand, and he has the whole sky
    die2: U('death-stargazer', [[0, 0], [.10, .13], [.42, .85], [.90, 1.10], [1.28, 1.33], [1.54, 1.55], [2.0, 1.95]], [[1.28, 'fall']], { hold: true, full: true, drops: .66, keys: () => [
      [.10, { aL: [.60, -.70, .38], fL: [-.60, .0, .80], hL: [0, .5, .8] }], [.50, { aL: [.60, -.72, .34], fL: [-.70, .06, .71] }], [.70, { aL: [.80, -.40, .44], fL: [.30, .20, .93] }], [.98, { aL: null, fL: null, hL: null, kL: null, kR: null }], [1.36, { kL: [-.02, .10, .38], kR: [.28, .16, .10] }], [1.62, { kL: [-.02, .02, .40], kR: [.30, .02, .16] }]] }),
    // the orb itself is pressed at them on the flat of the hand; the wand goes up over his head and lies along it, like a bow over strings
    cast: az(.64, 'push', [[.12, 'whoosh'], [.24, 'cast']], [
      [.13, { aR: [.60, -.40, .20], fR: [.20, .60, .77], hR: [.06, .60, .80], aL: [.30, -.90, -.10], fL: [.10, .50, .86] }],
      [.24, { aR: [.72, .24, .40], fR: [.10, .80, .59], hR: [-.10, .16, .98], aL: [.12, -.14, .98], fL: [0, .16, .99] }],
      [.40, { aR: [.72, .30, .36], fR: [.12, .82, .56], hR: [-.10, .10, .99], aL: [.12, -.08, .99], fL: [0, .12, .99] }]], { open: true, both: true }),
    // a bowl along the green: from behind the hip, low, straight through under the shoulder, and the hand stays up where it let go
    throw: az(.54, 'spear', [[.10, 'whoosh'], [.22, 'throw']], [
      [.11, { aR: [.44, -.84, -.30], fR: [.34, -.80, -.30], hR: [.30, -.90, .10], aL: [.24, -.80, .55], fL: [.10, .20, .97] }],
      [.22, { aR: [.24, -.44, .87], fR: [.02, -.04, 1], hR: [0, .14, .99], aL: [.40, -.86, .20], fL: [.40, .30, .87] }],
      [.33, { aR: [.26, .14, .96], fR: [.04, .50, .86], hR: [0, .70, .71], aL: [.42, -.86, .16], fL: [.44, .34, .83] }]]),
    // the arm that carries the orb gives way, and he goes after it: a sway, the knee on that side, the hip, and then at full length along that arm, one line from the heel to the fingers it has rolled away from
    die: as(2.1, [[1.26, 'fall']], () => [
      [.10, { hips: [-6, -4, 0], spine: [-8, 0, 0], chest: [-12, -6, 6], neck: O3, head: [4, 6, 6], root: [-.03, -.03, -.10], kL: O3, kR: O3, aL: [.92, -.20, .30], fL: [.86, .20, .46], hL: [0, .5, .8], aR: [.80, -.20, .56], fR: [.70, .30, .64], hR: [.70, .50, .50] }, 'o'],
      [.40, { hips: [2, 6, -4], spine: [2, 4, -6], chest: [4, 12, -14], neck: O3, head: [-4, 20, -4], root: [.10, -.12, .02], aL: [.96, -.26, .10], fL: [.98, -.20, .06], aR: [.70, -.60, .30], fR: [.40, .10, .90], hR: [.40, .60, .69] }],
      [.76, { hips: [6, 16, -8], spine: [6, 4, -6], chest: [6, 14, -16], head: [-8, 20, 0], root: [.15, -.56, .06], kL: [.06, .02, -.40], kR: [.06, 0, .16], aL: [.94, -.32, .12], fL: [.96, -.26, .10], aR: [.80, -.40, .40], fR: [.60, .20, .77], hR: [.50, .60, .62] }, 'i'],
      [.98, { hips: [0, 10, -22], spine: [2, 0, -10], chest: [0, 12, -12], head: [-6, 8, 12], root: [.28, -.91, -.08], kL: [.04, .02, -.14], kR: [.12, 0, .26], aL: [.90, -.30, .20], fL: [.94, -.24, .16], aR: [.86, .10, .40], fR: [.70, .60, .30] }],
      [1.14, { hips: [-18, 2, -46], spine: [0, 2, -10], chest: [-4, 16, -14], neck: O3, head: [-6, 0, 16], root: [.34, -.93, -.05], kL: [-.34, .04, -.10], kR: [.10, .02, .40], aL: [.84, .30, .16], fL: [.80, .40, .10] }],
      [1.28, { hips: [-34, -4, -66], spine: [-4, 6, -4], chest: [-10, 20, -4], neck: O3, head: [2, -16, 0], root: [.36, -.93, -.02], kL: [-.74, .02, -.06], kR: [.18, .04, .54], aL: [.80, .58, .10], fL: [.70, .70, .06], aR: [.94, -.10, .10], fR: [.96, .10, .10], hR: [.80, .50, .20] }, 'i'],
      [1.44, { head: [14, -18, 0], chest: [-12, 22, -4] }, 'o'], [1.80, { head: [10, -24, 0], root: [.37, -.94, -.02] }]], { fade: .12, hold: true, full: true }),
    // to his own health: the orb goes down to the hip, where it is out of the way, and the other hand comes up to his lips with the wrist bent and the little finger out, the wand pointing away over his shoulder like a spoon one has finished with
    drink: az(.80, 'aria', [[.32, 'cast']], [
      [.16, { aR: [.52, -.76, .39], fR: [-.10, .60, .79], hR: [.70, .62, .36], aL: [.36, -.92, .14], fL: [.40, -.56, .73], eye: [4, 0, 0] }],
      [.32, { aR: [.54, -.44, .72], fR: [-.52, .74, .42], hR: [.92, .38, -.10], aL: [.38, -.92, .06], fL: [.40, -.66, .64], eye: [-9, -4, 0] }],
      [.52, { aR: [.54, -.38, .75], fR: [-.54, .74, .40], hR: [.93, .36, -.12], aL: [.38, -.92, .06], fL: [.40, -.66, .64], eye: [-14, -4, 0] }],
      [.66, { aR: [.44, -.84, .32], fR: [.40, -.10, .91], hR: [.74, .24, .63], aL: [.22, -.90, .37], fL: [.48, .10, .87], eye: [0, 0, 0] }]]),
    // the held note: gathered at the breast, opened as wide as he goes; and cut off
    roar: az(1.05, 'tutti', [[.18, 'roar'], [.32, 'cast']], [
      [.17, { aR: [.30, -.80, .52], fR: [-.60, .40, .69], hR: [-.60, .70, .40], aL: [.20, -.84, .50], fL: [-.50, .46, .73] }],
      [.32, { aR: [.78, -.16, .60], fR: [.66, .36, .66], hR: [.46, .70, .54], aL: [.76, -.20, .62], fL: [.62, .46, .64] }],
      [.66, { aR: [.80, .16, .57], fR: [.60, .66, .45], hR: [.48, .78, .40], aL: [.78, .12, .61], fL: [.54, .70, .47] }]], { open: true, homeward: .48 }),
    // as above, so below: the orb goes up as far as an arm goes, the wand points at the ground it shall come down on
    raise: az(.82, 'rise', [[.22, 'whoosh'], [.36, 'cast']], [
      [.14, { aR: [.42, -.71, .57], fR: [.05, -.01, 1], hR: [.05, .45, .89], aL: [.31, -.94, .17], fL: [.47, -.15, .87], hL: [0, .72, .69] }],
      [.26, { aR: [.82, -.43, .39], fR: [.78, -.21, .59], hR: [.81, .09, .58], aL: [.56, -.42, .72], fL: [.44, .65, .62] }],
      [.37, { aR: [.28, -.96, -.02], fR: [.35, -.93, .12], hR: [.28, -.95, .14], aL: [-.40, .11, .91], fL: [0, .88, .48] }],
      [.56, { hR: [.28, -.96, -.08], aL: [-.37, .16, .91], fL: [.05, .90, .44] }],
      [.70, { aR: [.47, -.84, -.26], fR: [.68, -.72, .15], hR: [.79, -.59, .14], aL: [.61, -.50, .61], fL: [.53, .51, .68] }]]),
    // one single sweep: the front knee gives for a blink, the back stays straight as a candle, and the point of the wand goes down before their feet
    slam: az(.86, 'drop', [[.2, 'whoosh'], [.345, 'cast']], [
      [.15, { aR: [.36, .64, -.68], fR: [.10, .82, -.57], hR: [-.05, .80, -.59], aL: [.58, -.64, .51], fL: [.45, .45, .77], hL: [-.05, .87, .49] }],
      [.24, { aR: [.92, .29, .27], fR: [.82, .39, .43], hR: [.77, .45, .46] }],
      [.30, { aR: [.60, -.47, .65], fR: [.44, -.45, .77], hR: [.45, -.36, .82] }],
      [.35, { aR: [.26, -.87, .42], fR: [.12, -.92, .37], hR: [.11, -.94, .31], aL: [.88, -.41, .25], fL: [.62, .62, .48] }],
      [.54, { aR: [.22, -.88, .42], aL: [.88, -.33, .34], fL: [.56, .64, .52] }],
      [.70, { aR: [.55, -.83, .12], fR: [.61, -.64, .47], hR: [.72, -.55, .42], aL: [.68, -.62, .39], fL: [.61, .48, .64] }]]),
    // the curtain: both hands from the breast, out at them, and apart
    push: az(.66, 'hold', [[.14, 'whoosh'], [.25, 'cast']], [
      [.14, { aR: [.50, -.64, .58], fR: [-.50, .40, .77], hR: [-.44, .70, .56], aL: [.40, -.72, .57], fL: [-.40, .50, .77] }],
      [.25, { aR: [.24, -.14, .96], fR: [0, .04, 1], hR: [0, .20, .98], aL: [.22, -.20, .95], fL: [0, .10, .99] }],
      [.42, { aR: [.56, -.14, .82], fR: [.48, .04, .88], hR: [.42, .20, .89], aL: [.54, -.18, .82], fL: [.50, .14, .85] }]], { open: true }),
    // a parry in quarte: the wand across before him, point up, the orb taken out of the way behind his hip
    guard: az(.41, ['magic/block-react-large', [[0, .04], [.41, .70]]], [], [
      [.06, { aR: [.40, -.40, .82], fR: [-.40, .60, .69], hR: [-.64, .76, .10], aL: [.44, -.88, -.10], fL: [.44, .30, .85] }],
      [.30, { aR: [.42, -.50, .76], fR: [-.36, .54, .76], hR: [-.60, .79, .10], aL: [.42, -.88, 0], fL: [.46, .34, .82] }]], { fade: .05, out: .32 }),
    // a bow such as was made at courts that are dust: one leg back, the orb left up behind him, the back long and not folded, and he stays in it a while
    pray: as(2.4, [[.9, 'cast']], () => [
      [.50, { hips: [14, 0, 0], spine: [6, 6, 0], chest: [8, 10, 0], neck: [2, 0, 0], head: [6, -6, 0], root: [0, -.12, -.08], kL: [0, 0, .10], kR: [.02, 0, -.26], aL: [.86, .34, -.14], fL: [.66, .70, .10], hL: [0, .5, .8], aR: [.30, -.76, .58], fR: [-.70, -.30, .64], hR: [-.80, -.10, .59] }],
      [.95, { spine: [9, 8, 0], chest: [11, 12, 0], head: [10, -8, 0], root: [0, -.14, -.09], aL: [.84, .42, -.10], fL: [.56, .80, .10] }], [1.45, { spine: [7, 6, 0], chest: [8, 8, 0], head: [6, -4, 0], root: [0, -.12, -.09], aL: [.86, .36, -.10] }], [1.72, { chest: [9, 10, 0], head: [8, -6, 0] }],
      [2.08, { hips: [2, 0, 0], spine: O3, chest: [-2, 0, 0], neck: O3, head: [-4, 0, 0], root: [0, -.03, 0], kL: [0, .01, .04], kR: [0, .01, -.06], aL: [.90, .04, .24], fL: [.74, .46, .48], aR: [.70, -.66, .20], fR: [.40, -.30, .86], hR: [.60, 0, .80] }]]),
    // on one knee, brow on the wrist of the wand hand; up in one turn like smoke, and two small beats of the wand: whenever you are ready
    wake: { ...as(2.7, [], () => [
      [0, { hips: [8, 10, 0], spine: [16, 0, 0], chest: [20, 6, 0], neck: [10, 0, 0], head: [26, -10, 0], root: [0, -.50, 0], kL: [.02, 0, .24], kR: [.03, .08, -.36], aR: [.24, -.50, .84], fR: [-.40, .60, .69], hR: [-.60, .60, .50], aL: [.66, -.74, .10], fL: [.60, -.30, .74], hL: [0, .5, .8] }],
      [.24, { root: [0, -.51, 0] }], [.52, { chest: [18, 4, 0], neck: [0, 0, 0], head: [-26, 8, 4], root: [0, -.49, 0] }], [.72, { head: [-24, -14, -4] }],
      [.94, { hips: [8, 18, 0], spine: [8, 4, 0], chest: [6, 16, 0], head: [-18, -20, 0], root: [.01, -.45, .03], aL: [.88, -.40, .24], fL: [.70, .10, .70] }],
      [1.20, { hips: [4, 24, 0], spine: [4, 8, 0], chest: [2, 14, 0], neck: O3, head: [-4, -20, 0], root: [.02, -.26, .06], kL: [.01, 0, .20], kR: [.02, .03, -.16], aR: [.60, -.70, .38], fR: [.40, -.30, .86], hR: [.50, 0, .86], aL: [.92, -.04, .20], fL: [.70, .50, .50] }],
      [1.70, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-8, -6, 0], head: [-6, 0, 0], root: [0, .05, 0], kL: [0, .01, .04], kR: [0, .01, -.02], aR: [.70, .10, .70], fR: [.50, .60, .62], hR: [.40, .80, .44], aL: [.90, .30, .20], fL: [.70, .70, .10] }],
      [1.90, { chest: [0, 0, 0], head: [4, 0, 0], root: [0, -.02, 0], aR: [.60, -.10, .79], fR: [.40, .10, .91], hR: [.30, .20, .93] }, 'o'], [2.03, { chest: [-2, 0, 0], fR: [.40, .40, .82], hR: [.30, .74, .60] }], [2.15, { chest: [2, 0, 0], head: [6, 0, 0], fR: [.40, .06, .91], hR: [.30, .10, .95] }, 'o'], [2.40, { chest: O3, head: O3, root: O3, aR: [.66, -.60, .44], fR: [.60, -.24, .76], hR: [.66, 0, .75] }]]), out: .5, full: true, fade: .1 },
    // a dancer's leap: one long line from toe to toe, orb before and wand behind, and he is down again in the deepest of bends, back quite straight
    leap: as(.96, [[.10, 'jump'], [.58, 'hit']], () => [
      [.10, { hips: [6, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: O3, head: [-6, 10, 0], root: [0, -.30, 0], kL: [.04, 0, .10], kR: [.04, 0, -.10], aL: [.60, -.76, .24], fL: [.40, -.40, .82], hL: [0, .5, .8], aR: [.60, -.76, -.24], fR: [.50, -.80, .30], hR: [.60, -.50, .62] }, 'o'],
      [.25, { hips: [6, 0, 0], spine: [-6, 0, 0], chest: [-12, 6, 0], head: [-2, 0, 0], root: [0, .10, .10], kL: [0, .40, .56], kR: [0, .36, -.56], aL: [.46, .36, .81], fL: [.30, .56, .77], aR: [.80, .16, -.58], fR: [.76, .20, -.62], hR: [.70, .20, -.68] }],
      [.42, { chest: [-14, 8, 0], root: [0, .14, .10], kL: [0, .34, .60], kR: [0, .46, -.60], aL: [.50, .44, .75], fL: [.36, .66, .66] }],
      [.52, { hips: [2, 0, 0], spine: [-2, 0, 0], chest: [-6, 4, 0], root: [0, -.02, .08], kL: [.02, .10, .30], kR: [.02, .26, -.30], aL: [.76, .10, .64], fL: [.60, .36, .71], aR: [.86, .06, -.30], fR: [.84, .10, .20], hR: [.86, .10, .30] }, 'l'],
      [.585, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], head: [-6, 4, 0], root: [0, -.38, .08], kL: [.08, 0, .24], kR: [.08, 0, -.14], aL: [.94, -.20, .28], fL: [.86, .06, .50], aR: [.94, -.24, .10], fR: [.90, -.10, .42], hR: [.88, -.10, .46] }, 'l'],
      [.69, { root: [0, -.43, .08], chest: [6, 0, 0], head: [-10, 4, 0], aL: [.90, -.38, .20], aR: [.90, -.42, .06] }, 'o'],
      [.84, { hips: O3, spine: O3, chest: [-2, 0, 0], head: O3, root: [0, -.10, .03], kL: [.02, 0, .12], kR: [.02, 0, -.06], aL: [.93, -.32, .16], fL: [.80, .24, .55], aR: [.66, -.72, .20], fR: [.60, -.50, .62], hR: [.70, -.36, .62] }]], { full: true }),
    // the fencer's flight: the wand's arm is the first thing there and all of him runs after it, breast ahead of the hips, one stride as long as he is tall, the orb drawn in to the ribs out of the wind
    dash: az(.42, ['magic/sprint-forward', [[0, .02], [.42, .56]]], [[.02, 'whoosh']], [
      [.08, { aR: [.30, -.26, .92], fR: [.08, .02, 1], hR: [0, .04, 1], aL: [.26, -.92, -.28], fL: [.10, .10, .99] }],
      [.32, { aR: [.30, -.22, .93], fR: [.08, .04, 1], hR: [0, .06, 1], aL: [.26, -.92, -.30], fL: [.10, .10, .99] }]], { fade: .05, full: true, back: .5 }),
    // round on the ball of one foot, the other drawn up to the knee; arms wide, orb and wand at the two ends of one line; and closed, and wide again
    whirl: { ...as(.84, [], () => [
      [.01, { hips: [0, 0, 0], spine: [-2, 0, 2], chest: [-6, 0, 6], neck: O3, head: [0, -16, -6], root: [0, .05, 0], kL: [-.04, 0, 0], kR: [.08, .48, .16], aR: [.95, -.20, .20], fR: [.94, -.14, .30], hR: [.92, -.16, .34], aL: [.94, .30, .14], fL: [.86, .44, .24], hL: [0, .5, .8] }],
      [.21, { spine: [0, 0, 0], chest: [0, 0, 0], head: [2, -18, 0], root: [0, -.08, 0], kL: [-.02, 0, 0], kR: [.08, .14, .04], aR: [.86, .10, .50], fR: [.66, .16, .73], hR: [.80, .20, .56], aL: [.86, -.10, .50], fL: [.60, 0, .80] }],
      [.42, { hips: [2, 0, 0], spine: [2, 0, -2], chest: [2, 0, -6], head: [2, -20, 6], root: [0, -.22, 0], kL: [.10, 0, .04], kR: [.10, 0, -.04], aR: [.94, .30, .14], fR: [.88, .44, .16], hR: [.86, .44, .24], aL: [.94, -.30, .14], fL: [.90, -.10, .42] }],
      [.63, { spine: [0, 0, 0], chest: [-2, 0, 0], head: [2, -18, 0], root: [0, -.06, 0], kL: [0, 0, 0], kR: [.08, .16, .04], aR: [.88, .06, .46], fR: [.70, .10, .70], hR: [.80, .10, .59], aL: [.88, .06, .46], fL: [.66, .20, .72] }],
      [.84, { hips: [0, 0, 0], spine: [-2, 0, 2], chest: [-6, 0, 6], head: [0, -16, -6], root: [0, .05, 0], kL: [-.04, 0, 0], kR: [.08, .48, .16], aR: [.95, -.20, .20], fR: [.94, -.14, .30], hR: [.92, -.16, .34], aL: [.94, .30, .14], fL: [.86, .44, .24] }]], { loop: true, hold: true, slide: true, fade: .16 }), hold: false },
    // a long held note: the orb keeps it on them at the end of a straight arm, swells and sinks with it, and he with the orb from the back boot to the front one; and the wand beats time over it beside his temple
    channel: az(.90, ['magic/2h-attack3', [[0, 1.55], [.45, 2.05], [.90, 1.55]]], [[.10, 'cast']], [
      [0, { aR: [.66, -.50, .56], fR: [.10, .92, .38], hR: [-.04, .60, .80], aL: [.24, -.56, .79], fL: [.04, -.04, 1], bow: [6, 0, 0], root: [0, -.07, .08] }],
      [.22, { aR: [.68, -.40, .61], fR: [.12, .80, .59], hR: [-.04, .28, .96], aL: [.24, -.46, .85], fL: [.04, .04, 1], bow: [0, 0, 0], root: [0, -.02, 0] }],
      [.45, { aR: [.66, -.50, .56], fR: [.10, .92, .38], hR: [-.04, .60, .80], aL: [.24, -.36, .90], fL: [.04, .12, .99], bow: [-2, 0, 0], root: [0, .0, -.04] }],
      [.67, { aR: [.68, -.40, .61], fR: [.12, .80, .59], hR: [-.04, .28, .96], aL: [.24, -.50, .83], fL: [.04, 0, 1], bow: [3, 0, 0], root: [0, -.04, .03] }],
      [.90, { aR: [.66, -.50, .56], fR: [.10, .92, .38], hR: [-.04, .60, .80], aL: [.24, -.56, .79], fL: [.04, -.04, 1], bow: [6, 0, 0], root: [0, -.07, .08] }]], { loop: true, fade: .14, open: true }),
  },
  // ---- what he does with his skills: a man who conducts them, or shows an audience how it is done
  skills: {
    // the great model is lifted over his head on both hands, and let roll off them
    'Arcane Orb': az(.66, 'fling', [[.08, 'whoosh'], [.22, 'cast']], [
      [.06, { aR: [.99, .01, .17], fR: [.87, .44, .21], hR: [.85, .50, .18], aL: [.64, -.42, .64], fL: [.48, .61, .63] }],
      [.11, { aR: [.60, .60, -.53], fR: [.03, .76, -.65], hR: [.01, .73, -.68], aL: [.96, -.06, .27], fL: [.23, .96, .13], hL: [-.07, .88, .47] }],
      [.17, { aR: [.75, .62, .25], fR: [.37, .85, .36], hR: [.37, .85, .36], aL: [.48, -.19, .86], fL: [.25, .72, .65] }],
      [.23, { aR: [.75, -.13, .65], fR: [.59, -.11, .80], hR: [.62, .01, .79], aL: [.27, -.62, .73], fL: [.34, .19, .92] }],
      [.36, { aR: [.80, -.49, .35], fR: [.75, -.44, .49], hR: [.90, -.19, .40], aL: [.29, -.79, .54], fL: [.47, .03, .88] }],
      [.52, { aR: [.70, -.70, .12], fR: [.80, -.44, .41], hR: [.92, -.14, .36], aL: [.52, -.67, .53], fL: [.56, .34, .76] }]]),
    // the long glass: the orb held out before him for a lens, and the wand laid over it from beside his eye like the barrel, the point on them; then he leans into it and follows them along it, and the arm that holds the lens shakes
    Disintegrate: az(2.1, 'hold', [[.14, 'whoosh'], [.30, 'hit']], [
      [.16, { aR: [.82, -.16, .30], fR: [-.40, .60, .69], hR: [-.04, .30, .95], aL: [.24, -.80, .55], fL: [-.10, .30, .95] }],
      [.30, { aR: [.80, -.10, .59], fR: [-.50, .30, .81], hR: [-.06, -.04, 1], aL: [.14, -.44, .89], fL: [-.06, .10, .99] }],
      [.70, { aR: [.80, -.14, .58], fR: [-.48, .28, .83], hR: [-.02, -.08, 1], aL: [.16, -.50, .85], fL: [-.04, .06, 1] }],
      [1.05, { aR: [.80, -.08, .59], fR: [-.50, .32, .80], hR: [-.10, -.02, .99], aL: [.12, -.42, .90], fL: [-.08, .12, .99] }],
      [1.40, { aR: [.80, -.14, .58], fR: [-.48, .28, .83], hR: [-.02, -.06, 1], aL: [.16, -.50, .85], fL: [-.04, .06, 1] }],
      [1.72, { aR: [.80, -.12, .59], fR: [-.48, .30, .82], hR: [-.06, -.02, 1], aL: [.14, -.46, .88], fL: [-.06, .10, .99] }]], { open: true, strain: .36 }),
    // small, all of him shut round the one point; then he straightens his back, breast and chin up, and both hands are thrown down and away from him, like a man whom it lifts by the shirt
    Supernova: az(1, 'burst', [[.2, 'whoosh'], [.39, 'cast']], [
      [.16, { aR: [.43, -.89, -.15], fR: [-.44, -.26, .86], hR: [-.32, .36, .87], aL: [.27, -.96, .06], fL: [.05, .01, 1], hL: [.06, .63, .77] }],
      [.40, { aR: [.59, -.77, .25], fR: [.56, -.79, .25], hR: [.59, -.77, .25], aL: [.52, -.83, .19], fL: [.93, -.03, .38] }],
      [.62, { aR: [.64, -.76, .11], fR: [.62, -.78, .12], hR: [.65, -.75, .12], aL: [.56, -.81, .14], fL: [.95, .05, .31] }],
      [.84, { aR: [.59, -.77, -.24], fR: [.78, -.59, .20], hR: [.92, -.34, .19], aL: [.64, -.71, .27], fL: [.65, .40, .65] }]]),
    // one, and one, and one: the wand is the arm of a metronome, over to the one side and over to the other of them and never off them, and the whole of him the clockwork under it; the one foot and the other, up between the beats and down upon them; it has never been late
    Pulsar: az(4, 'hold', [[.14, 'whoosh'], [.3, 'hit']], [
      ...Array.from({ length: 18 }, (_, i) => { const s = i % 4, o = i % 2, z = s === 0 ? -1 : 1, t = +(.30 + i * .20).toFixed(2); return [t, o ? { aR: [.46, -.36, .81], fR: [.12, .40, .91], hR: [.04 * z, .62, .78], fL: [.58, .36, .73], root: [0, -.02, .02] } : { aR: [.40 + .08 * z, -.46, .80], fR: [.10 + .16 * z, .04, .98], hR: [.26 * z, .02, .97], fL: [.63, .14, .76], root: [.07 * z, -.07, .04] }]; }),
      [.15, { aR: [.60, -.30, .74], fR: [.30, .60, .74], hR: [.10, .92, .38], aL: [.58, -.73, .35], fL: [.60, .29, .75], hL: [-.03, .80, .60] }],
      [3.82, { aR: [.50, -.78, .37], fR: [.50, -.10, .86], hR: [.50, .30, .81], aL: [.40, -.80, .45], fL: [.56, .38, .74], root: ST.root }]], { steps: Array.from({ length: 9 }, (_, i) => [+(.14 + i * .4).toFixed(2), +(.30 + i * .4).toFixed(2), 'RL'[i % 2], .15, ...(i > 6 ? [0, 'home'] : [])]) }),
    // somebody puts the key in his back: three turns, and at the fourth the spring lifts him off the floor
    'Cosmic Ascension': U('rise', [[0, 0], [.34, 0], [.44, .50], [.62, .95], [.80, 1.40], [.94, .12], [1.16, 0]], [[.20, 'whoosh'], [.42, 'cast']], { fade: .08, loose: true, keys: () => [
      [.12, { hips: [0, 10, 0], spine: [6, 4, 0], chest: [10, 8, 0], neck: O3, head: [16, 0, 0], root: [0, -.08, 0], kL: O3, kR: O3, aR: [.50, -.84, .20], fR: [.40, -.60, .69], hR: [.50, -.30, .80], aL: [.60, -.76, .24], fL: [.50, -.20, .84], hL: [0, .5, .8] }],
      [.17, { hips: [0, 0, 0], chest: [6, -12, 0], head: [12, -4, 0], root: [0, -.12, 0], aL: [.70, -.60, .38], aR: [.60, -.76, .24] }, 'o'], [.23, { hips: [0, 8, 0], chest: [4, 8, 0], root: [0, -.10, 0] }], [.28, { hips: [0, -4, 0], chest: [2, -16, 0], head: [6, -4, 0], root: [0, -.15, 0], aL: [.80, -.40, .44], aR: [.70, -.60, .38] }, 'o'], [.34, { hips: [0, 6, 0], chest: [0, 6, 0], root: [0, -.16, 0] }],
      [.43, { hips: null, root: null, kL: null, kR: null, spine: [-8, 0, 0], chest: [-14, 0, 0], neck: [-6, 0, 0], head: [-18, 0, 0], aR: [.80, .30, .50], fR: [.70, .50, .50], hR: [.66, .70, .26], aL: [.80, .30, .50], fL: [.70, .56, .44] }],
      [.64, { chest: [-16, 0, 0], aR: [.90, .36, .20], fR: [.84, .50, .20], aL: [.90, .36, .20], fL: [.84, .50, .20] }], [.82, { chest: [-12, 0, 0] }],
      [.96, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: O3, head: [4, 0, 0], root: [0, -.12, 0], kL: O3, kR: O3, aR: [.80, -.40, .44], fR: [.70, -.20, .68], hR: [.74, 0, .67], aL: [.92, -.20, .30], fL: [.80, .30, .52] }]] }),
    // an egg: a tap on it; he shuts himself round it, arms, chin and all; and it goes off, and his arms with it
    'Big Bang': az(1.16, 'drop', [[.24, 'whoosh'], [.46, 'cast']], [
      [.12, { aR: [.68, -.60, .42], fR: [.37, .02, .93], hR: [.35, .24, .91], aL: [.25, -.77, .58], fL: [.27, .24, .93], hL: [.01, .73, .68] }],
      [.18, { aR: [.61, -.67, .43], fR: [.11, -.18, .98], hR: [.06, -.07, 1] }],
      [.34, { aR: [.59, -.73, -.34], fR: [-.19, -.81, .56], hR: [.53, -.84, .09], aL: [.10, -.99, .04], fL: [-.04, -.16, .99] }],
      [.47, { aR: [.98, -.21, .01], fR: [.99, .03, .17], hR: [.99, .12, .12], aL: [.66, -.53, .54], fL: [.61, .46, .65] }],
      [.53, { aR: [.93, -.05, -.36], fR: [.91, -.01, -.42], hR: [.90, .05, -.44], aL: [.88, -.37, .29], fL: [.71, .62, .33] }],
      [.66, { aR: [.95, -.07, -.29], fR: [.98, .03, -.22], aL: [.76, -.51, .40], fL: [.72, .46, .52] }],
      [1, { aR: [.64, -.75, -.18], fR: [.80, -.53, .27], hR: [.91, -.36, .22], aL: [.64, -.70, .31], fL: [.64, .40, .66] }]]),
    // the tide: it draws off to one side, both arms and all of him with it; it comes in along the floor and carries orb and wand across him to the other, and stands up there like a wave; and it runs out again under his hands
    'Lunar Tide': az(1.10, 'sweep', [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { aR: [.36, .30, -.89], fR: [.40, .57, -.71], hR: [.28, .64, -.71], aL: [.05, -.62, .79], fL: [-.10, .35, .93], hL: [-.02, .84, .54] }],
      [.27, { aR: [.59, -.79, .16], fR: [.47, -.75, .46], hR: [.48, -.54, .70], aL: [.30, -.88, .38], fL: [.39, -.08, .92] }],
      [.37, { aR: [-.48, -.59, .65], fR: [-.78, -.33, .53], hR: [-.89, -.13, .44], aL: [.63, -.67, .39], fL: [.69, .25, .68] }],
      [.54, { aR: [-.49, .02, .87], fR: [-.65, .46, .61], hR: [-.53, .77, .35], aL: [.76, -.35, .55], fL: [.50, .67, .55] }],
      [.80, { aR: [.65, -.66, -.38], fR: [.83, -.55, -.09], hR: [.93, -.35, -.15], aL: [.26, -.80, .55], fL: [.25, .13, .96] }],
      [.96, { aR: [.63, -.77, -.06], fR: [.80, -.50, .34], hR: [.92, -.25, .31], aL: [.62, -.71, .35], fL: [.61, .37, .70] }]]),
    // the plate goes up its arc on the end of the long arm, and stops; exactly there. Everything stops
    Eclipse: az(.98, 'twist', [[.16, 'whoosh'], [.34, 'cast']], [
      [.13, { aR: [.22, .02, .98], fR: [.09, .16, .98], hR: [-.01, .30, .95], aL: [.80, -.58, .16], fL: [.77, .53, .35], hL: [-.09, .76, .64] }],
      [.22, { aR: [.63, .04, .77], fR: [.50, .10, .86], aL: [.77, -.13, .63], fL: [.46, .74, .49] }],
      [.28, { aL: [.30, -.25, .92], fL: [.30, .61, .73] }],
      [.34, { aR: [.86, -.33, -.40], fR: [.97, -.05, -.24], hR: [.88, .37, -.29], aL: [-.01, -.52, .85], fL: [.13, .34, .93] }],
      [.80, { aR: [.67, -.74, -.08], fR: [.87, -.41, .29], hR: [.97, -.12, .22], aL: [.49, -.53, .69], fL: [.51, .42, .75] }]]),
    // the chain, hand under hand, a notch, a notch, a notch; and he opens the hand
    'Sun Slam': az(1.12, 'fell', [[.24, 'whoosh'], [.44, 'hit']], [
      [.13, { aR: [.37, .91, -.16], fR: [.20, .98, -.07], hR: [.30, .90, .33], aL: [.63, -.60, .48], fL: [.62, .43, .65], hL: [-.03, .85, .52] }],
      [.19, { aR: [.65, .71, .27], fR: [.23, .97, .04] }],
      [.30, { aR: [.74, .39, .54], fR: [.24, .95, .20] }],
      [.36, { aR: [.60, .47, .64], fR: [.25, .81, .54], hR: [.24, .44, .86], aL: [.63, -.73, .27], fL: [.76, .33, .56] }],
      [.40, { aR: [.50, -.12, .86], fR: [.30, -.12, .94], hR: [.20, -.51, .84] }],
      [.45, { aR: [.24, -.76, .60], fR: [.08, -.94, .33], hR: [.05, -.99, -.11], aL: [.58, -.80, -.12], fL: [.90, .45, -.03] }],
      [.58, { aR: [.23, -.81, .54], fR: [.07, -.97, .23], aL: [.61, -.77, -.18], fL: [.82, .58, -.01] }],
      [.68, { hR: [.09, -1, -.03] }],
      [.90, { aR: [.63, -.77, .06], fR: [.70, -.59, .40], hR: [.80, -.41, .44], aL: [.68, -.66, .31], fL: [.64, .40, .65] }]]),
    // one palm takes the weight of her high up and lets her down as slowly as an arm can, and his knees and his back go down with her, forwards, over his front boot; the wand goes up for it on the other side, like the empty pan of a pair of scales
    Moonfall: az(1.24, 'stir', [[.26, 'whoosh'], [.48, 'cast']], [
      [.20, { aR: [.75, -.43, .51], fR: [-.41, .04, .91], hR: [-.62, .23, .75], aL: [.90, -.08, .42], fL: [.38, .86, .35], hL: [.03, .89, .46], root: [.01, .02, -.02], bow: [-3, 0, 0] }],
      [.48, { aR: [.62, -.74, .25], fR: [.02, -.19, .98], hR: [-.13, .10, .99], aL: [.74, -.40, .54], fL: [.52, .44, .73], root: [.02, -.05, .04], bow: [5, 0, 0], eye: [-2, 0, 0] }],
      [.88, { aR: [.97, -.09, .21], fR: [.96, .04, .27], hR: [.95, .11, .31], aL: [.54, -.76, .35], fL: [.61, -.09, .79], hL: [-.12, .65, .75], root: [.02, -.15, .10], bow: [12, 0, 0], eye: [-6, 0, 0] }],
      [1.12, { aR: [.70, -.69, -.19], fR: [.83, -.51, .22], hR: [.92, -.35, .18], aL: [.59, -.73, .33], fL: [.61, .30, .74], root: ST.root, bow: [0, 0, 0], eye: [0, 0, 0] }]]),
    // the plumb line: the arm goes up with it and out straight, the wrist breaks, and the bob on the line draws the wand down after it, the orb held out on the other side for the balance
    'Gravity Bolt': az(.68, 'chop', [[.08, 'whoosh'], [.22, 'cast']], [
      [.12, { aR: [.82, .57, .09], fR: [.57, .81, .11], hR: [.42, .91, .01], aL: [.48, -.87, .07], fL: [.98, .14, -.17], hL: [-.04, .84, .54] }],
      [.23, { aR: [.97, -.03, .23], fR: [.92, -.10, .39], hR: [.07, -1, -.04], aL: [.40, -.92, -.04], fL: [.82, .46, -.34] }],
      [.31, { aR: [.83, -.54, .09], fR: [.66, -.74, .13], hR: [-.13, -.93, -.35] }],
      [.42, { aR: [.80, -.57, .20], fR: [.61, -.76, .23] }],
      [.55, { aR: [.77, -.61, .21], fR: [.80, -.48, .36], hR: [.83, -.52, .22], aL: [.63, -.73, .26], fL: [.67, .30, .68] }]]),
    // the belt is let out: wound up to the left with both arms round him, he turns on the spot with one step round, his back straight as a spindle, and it flies off him, flat; and he looks at them all the while
    Repulse: az(.88, 'round', [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { aR: [-.29, -.81, .51], fR: [-.97, -.22, -.11], hR: [-.98, .01, -.19], aL: [.59, -.81, .05], fL: [.88, .46, -.14], hL: [-.01, .73, .68] }],
      [.22, { aR: [-.02, -.73, .68], fR: [-.81, -.28, .51], hR: [-.85, -.08, .51], aL: [.61, -.79, .08], fL: [.92, .39, -.04] }],
      [.27, { aR: [.60, -.58, .55], fR: [.18, -.25, .95], hR: [.19, -.05, .98], aL: [.65, -.75, .13], fL: [.93, .34, .10], root: ST.root }],
      [.32, { aR: [.88, -.39, -.27], fR: [.98, -.19, .05], hR: [1, -.05, .02], aL: [.68, -.70, .22], fL: [.91, .34, .25] }],
      [.37, { aR: [.91, -.17, -.37], fR: [.96, -.02, -.30], hR: [.94, .06, -.33], aL: [.85, -.44, .29], fL: [.77, .56, .29], root: [.01, .09, 0] }],
      [.43, { aR: [.67, -.26, -.70], fR: [.70, -.16, -.69], hR: [.70, -.15, -.70], aL: [.70, -.72, -.03], fL: [.94, .34, .07] }],
      [.54, { aR: [.49, -.25, -.84], fR: [.45, -.16, -.88], hR: [.45, -.14, -.88], aL: [.64, -.77, .02], fL: [.97, .23, .11], root: [.01, .10, 0] }],
      [.72, { aR: [.62, -.68, -.39], fR: [.86, -.51, -.03], hR: [.94, -.31, -.11], aL: [.63, -.70, .35], fL: [.66, .37, .66], root: ST.root }]], { back: .08 }),
    // a high-diver: the hands joined over his head, and in, arms first
    Wormhole: az(.54, 'stab', [[.08, 'whoosh'], [.22, 'cast']], [
      [.06, { aR: [.98, 0, .20], fR: [.93, .31, .22], hR: [.84, .52, .16], aL: [.68, -.47, .57], fL: [.60, .58, .55] }],
      [.12, { aR: [.56, .83, -.01], fR: [-.02, .99, -.10], hR: [-.02, 1, -.06], aL: [.66, .12, .74], fL: [.07, .89, .45], hL: [-.05, .87, .49] }],
      [.17, { aR: [.64, .55, .53], fR: [.10, .70, .71], aL: [.37, -.30, .88], fL: [.17, .64, .75] }],
      [.33, { aR: [.95, -.18, .27], fR: [.84, -.29, .46], hR: [.90, -.24, .37], aL: [.55, -.78, .31], fL: [.74, .07, .67] }],
      [.44, { aR: [.73, -.68, -.03], fR: [.83, -.42, .36], hR: [.94, -.13, .31], aL: [.64, -.67, .38], fL: [.63, .40, .67] }]]),
    // the rack: the wand is run out over the front knee, and the arm with the orb turns the crank for it, four times
    'Graviton Lance': az(2.10, 'spear', [[.14, 'whoosh'], [.3, 'cast']], [
      [.14, { aR: [-.05, -.41, -.91], fR: [.94, -.21, .27], hR: [.89, -.04, .46], aL: [.52, -.73, .45], fL: [.51, .39, .77], hL: [-.02, .79, .61] }],
      [.30, { aR: [.13, -.43, .89], fR: [-.02, -.35, .94], hR: [-.06, -.29, .95], aL: [.59, -.68, .44], fL: [.52, .44, .73] }],
      [.52, { aL: [.53, -.80, .29], fL: [.56, .04, .83] }],
      [.74, { aL: [.61, -.54, .58], fL: [.50, .54, .68] }],
      [.96, { aL: [.53, -.79, .31], fL: [.56, .06, .83] }],
      [1.18, { aL: [.62, -.52, .59], fL: [.49, .56, .67] }],
      [1.40, { aL: [.53, -.78, .32], fL: [.55, .09, .83] }],
      [1.62, { aL: [.62, -.51, .59], fL: [.49, .58, .65] }],
      [1.86, { aR: [.66, -.70, .27], fR: [.75, -.43, .51], hR: [.84, -.23, .49], aL: [.62, -.71, .34], fL: [.66, .35, .66] }]]),
    // it is fed out of his pockets: one from the belt, one from the breast, the last from behind the ear, each dropped in from above
    Singularity: az(1.04, 'stir', [[.2, 'whoosh'], [.36, 'cast']], [
      [.11, { aR: [.43, -.81, -.41], fR: [-.12, -.55, .82], hR: [-.18, .14, .97], aL: [.26, -.90, .35], fL: [.33, .12, .94], hL: [-.01, .76, .64] }],
      [.17, { aR: [.36, -.58, .73], fR: [-.41, .13, .90], hR: [-.46, -.63, .63] }],
      [.23, { aR: [.60, -.70, .39], fR: [-.53, .26, .81], hR: [-.42, .56, .71] }],
      [.29, { aR: [.40, -.45, .80], fR: [-.26, .17, .95], hR: [-.34, -.69, .64] }],
      [.35, { aR: [.94, .10, .34], fR: [.14, .89, .43], hR: [.06, .91, -.42] }],
      [.42, { aR: [.50, -.27, .82], fR: [-.13, .15, .98], hR: [-.22, -.75, .62] }],
      [.60, { aR: [.98, -.21, .03], fR: [.90, .43, .02], hR: [.67, .73, -.15], aL: [.56, -.48, .67], fL: [.49, .48, .73] }],
      [.92, { aR: [.73, -.68, .02], fR: [.83, -.40, .39], hR: [.94, -.11, .32], aL: [.61, -.68, .41], fL: [.63, .40, .67] }]]),
    // hitched to a star: the wand has him by the wrist, and the rest of him comes along behind it as well as it can
    'Shooting Star': { ...as(.86, [[.08, 'whoosh'], [.24, 'jump']], () => [
      [.12, { hips: [2, -10, 0], spine: [2, -6, 0], chest: [4, -14, 0], neck: O3, head: [-4, 24, 0], root: [0, -.24, -.10], kL: [.02, 0, .10], kR: [.02, 0, -.06], aR: [.40, .10, .91], fR: [.20, .30, .93], hR: [.10, .30, .95], aL: [.90, -.10, .20], fL: [.80, .30, .50], hL: [0, .5, .8] }],
      [.24, { hips: [34, 14, 0], spine: [6, 6, 0], chest: [4, 14, 0], neck: [-10, 0, 0], head: [-26, -20, 0], root: [0, .02, .26], kL: [0, .10, -.10], kR: [0, .24, -.50], aR: [.10, .66, .74], fR: [.02, .70, .71], hR: [0, .70, .71], aL: [.80, -.40, -.44], fL: [.70, -.30, -.64] }],
      [.33, { hips: [36, 16, 0], chest: [2, 16, 0], root: [0, .06, .30], kL: [.02, .20, .10], kR: [0, .34, -.62] }],
      [.41, { hips: [22, 8, 0], root: [0, -.16, .20], kL: [.02, 0, .40], kR: [.01, .26, -.40] }, 'l'],
      [.56, { hips: [10, 0, 0], spine: [4, 0, 0], chest: [4, 0, 0], neck: O3, head: [-6, 0, 0], root: [0, -.30, .10], kL: [.02, 0, .34], kR: [.02, .04, -.20], aR: [.50, .10, .86], fR: [.40, .10, .91], hR: [.44, .20, .87], aL: [.90, .20, -.20], fL: [.80, .60, 0] }],
      [.74, { hips: O3, spine: O3, chest: [-2, 0, 0], head: O3, root: [0, -.04, .03], kL: [0, 0, .10], kR: [0, .02, -.04], aR: [.66, -.60, .44], fR: [.60, -.30, .74], hR: [.70, 0, .71], aL: [.93, -.24, .16], fL: [.84, .26, .48] }]]), full: true },
    // five posts, set with the tip of the wand from the left to the right, and a long line drawn back through them all
    Starlines: az(1, 'note', [[.22, 'whoosh'], [.42, 'cast']], [
      [.11, { aR: [-.51, -.08, .86], fR: [-.73, .26, .64], hR: [-.71, .36, .61], aL: [.70, -.69, .18], fL: [.71, .38, .59], hL: [-.01, .76, .65] }],
      [.16, { aR: [-.25, -.21, .95], fR: [-.46, -.20, .86], hR: [-.44, -.30, .85] }],
      [.20, { fR: [.06, .07, 1], hR: [.09, .22, .97] }],
      [.23, { aR: [.47, -.19, .86], fR: [.32, -.19, .93], hR: [.34, -.29, .89] }],
      [.27, { fR: [.77, .08, .64], hR: [.79, .22, .57] }],
      [.30, { aR: [.91, -.19, .36], fR: [.87, -.19, .46], hR: [.87, -.29, .39] }],
      [.34, { fR: [1, .07, -.07], hR: [.97, .21, -.15] }],
      [.37, { aR: [.95, -.18, -.26], fR: [.96, -.18, -.21], hR: [.92, -.27, -.28] }],
      [.41, { fR: [.90, .08, -.43], hR: [.84, .20, -.50] }],
      [.44, { aR: [.65, -.13, -.75], fR: [.65, -.13, -.75], hR: [.59, -.19, -.78] }],
      [.66, { aR: [-.01, .10, .99], fR: [-.20, .22, .95], hR: [-.20, .22, .95] }],
      [.86, { aR: [.74, -.60, .31], fR: [.80, -.31, .51], hR: [.89, -.12, .44], aL: [.64, -.72, .27], fL: [.66, .37, .66] }]], { still: true }),
    // half a sun in one hand, half a moon in the other, carried in from as far as his arms go and fitted together over his brow; and before what looks out of it even he bows his head, and is a long time lifting it
    'Grand Conjunction': az(1.72, 'lift', [[.2, 'whoosh'], [.42, 'cast']], [
      [.18, { aR: [.75, -.17, -.64], fR: [.78, -.05, -.63], hR: [.81, .22, -.55], aL: [.81, -.58, .09], fL: [.80, .52, .30], hL: [-.05, .85, .52] }],
      [.32, { aR: [.90, .42, .06], fR: [.64, .76, .07], hR: [.44, .88, -.17], aL: [.62, -.21, .75], fL: [.36, .74, .57] }],
      [.43, { aR: [.68, .73, .09], fR: [-.05, .97, .24], hR: [.24, .94, -.24], aL: [.83, -.10, .55], fL: [.27, .88, .39] }],
      [.68, { aR: [1, .09, -.01], fR: [.95, .29, .14], hR: [.90, .39, .18], aL: [.65, -.49, .58], fL: [.60, .44, .67] }],
      [.84, { aR: [.78, -.32, -.54], fR: [.85, -.33, -.41], hR: [.89, -.36, -.29], aL: [.51, -.85, .11], fL: [.81, -.06, .58] }],
      [1.04, { aR: [.83, -.26, -.49], aL: [.56, -.81, .16] }],
      [1.30, { aR: [.78, -.60, -.14], fR: [.87, -.49, .08], hR: [.91, -.39, .14], aL: [.62, -.71, .34], fL: [.63, .37, .69] }],
      [1.54, { aR: [.49, -.82, -.30], fR: [.73, -.65, .23], hR: [.86, -.48, .19], aL: [.63, -.72, .28], fL: [.63, .40, .67] }]]),
    // two of them, off the wrist, no more than one gives to a drop of ink; the second with a hop of the heel
    Twinkle: az(.52, 'stab', [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { aR: [.63, -.40, -.67], fR: [.60, .69, -.41], hR: [-.19, .82, -.54], aL: [.70, -.69, .18], fL: [.67, .41, .62], hL: [-.01, .79, .61] }],
      [.17, { fR: [.89, .46, -.04], hR: [.43, .85, -.30] }],
      [.22, { aR: [.93, -.34, .14], fR: [.86, .12, .50], hR: [.84, -.02, .55] }],
      [.29, { aR: [.61, -.44, .66], fR: [.32, .41, .86], hR: [.19, .88, .43] }],
      [.35, { aR: [.14, -.31, .94], fR: [-.21, .09, .97], hR: [-.27, -.01, .96] }],
      [.44, { aR: [.70, -.63, .35], fR: [.73, -.19, .65], hR: [.84, 0, .54] }]], { still: true }),
    // the sheet is pulled open between his two hands, corner from corner; a look; and the point of the wand goes down upon the very place
    'Star Chart': az(.94, 'thump', [[.14, 'whoosh'], [.32, 'cast']], [
      [.10, { aR: [.60, -.76, .25], fR: [.23, -.07, .97], hR: [.37, .02, .93], aL: [.27, -.82, .50], fL: [.21, .23, .95], hL: [.01, .73, .68] }],
      [.20, { aR: [.71, -.70, -.05], fR: [.89, -.43, .16], hR: [.98, -.14, .17], aL: [.56, -.37, .75], fL: [.47, .59, .65] }],
      [.27, { aR: [.81, -.14, .57], fR: [.58, .37, .73], hR: [.50, .58, .64] }],
      [.33, { aR: [.30, -.84, .45], fR: [-.04, -.81, .58], hR: [-.03, -.99, -.12], aL: [.75, -.42, .52], fL: [.55, .64, .54] }],
      [.50, { hR: [.08, -.99, -.10], fL: [.50, .69, .52] }],
      [.56, { hR: [-.16, -.99, .01] }],
      [.78, { aR: [.70, -.68, .20], fR: [.81, -.30, .51], hR: [.91, -.04, .42], aL: [.66, -.69, .30], fL: [.65, .40, .65] }]], { still: true }),
    // seven strokes of the wand up there; then the bear gets up: on its hind legs, one paw, back beyond its own balance; and the paw comes down
    'Ursa Major': az(1.24, 'rise', [[.21, 'whoosh'], [.42, 'cast']], [
      [.08, { aR: [.86, .40, -.33], fR: [.64, .63, -.43], hR: [.60, .65, -.47], aL: [.57, -.78, .25], fL: [.44, .28, .85], hL: [-.05, .84, .54] }],
      [.13, { aR: [.90, .44, .05], fR: [.72, .70, .04], hR: [.71, .68, .19] }],
      [.18, { aR: [.79, .59, .19], fR: [.49, .86, .15], hR: [.39, .91, .14] }],
      [.23, { aR: [.58, .45, .68], fR: [.35, .63, .69], hR: [.16, .65, .75] }],
      [.32, { aR: [.59, -.79, .15], fR: [.32, -.85, .42], hR: [.43, -.63, .64], aL: [.45, -.89, .06], fL: [.45, -.12, .89] }],
      [.43, { aR: [.03, .06, -1], fR: [.20, .70, -.69], hR: [.61, .72, -.33], aL: [.57, -.68, .46], fL: [.29, .42, .86] }],
      [.56, { aR: [.14, .23, -.96] }],
      [.68, { aR: [.34, -.61, .72], fR: [.15, -.79, .60], hR: [.05, -.77, .63], aL: [.58, -.81, -.03], fL: [.59, .04, .81] }],
      [.82, { aR: [.13, -.76, .64], fR: [-.06, -.84, .54] }],
      [1.06, { aR: [.63, -.77, .07], fR: [.76, -.53, .37], hR: [.89, -.30, .35], aL: [.63, -.70, .33], fL: [.63, .37, .68] }]], { still: true }),
    // the glass hangs beside him: he looks himself over, one eyebrow, the collar; and gives the gentleman in there a nod, without taking his eyes off him
    'Celestial Mirror': az(1.12, 'bless', [[.21, 'whoosh'], [.42, 'cast']], [
      [.14, { aR: [.51, -.67, .54], fR: [-.37, .35, .86], hR: [.27, .59, .76], aL: [.55, -.70, .45], fL: [.56, .35, .75], hL: [-.05, .86, .52] }],
      [.27, { fR: [-.25, .36, .90] }],
      [.43, { aR: [.59, .17, -.79], fR: [.60, .44, -.67], hR: [.57, .54, -.63], aL: [.28, -.89, .37], fL: [-.10, .19, .98] }],
      [.58, { aR: [.60, .35, -.72], fR: [.61, .59, -.53] }],
      [.80, { aR: [.62, -.66, -.41], fR: [.90, -.42, .15], hR: [.92, -.28, .28], aL: [.56, -.67, .49], fL: [.45, .43, .78] }],
      [.96, { aR: [.49, -.81, -.33], fR: [.74, -.64, .23], hR: [.86, -.47, .22], aL: [.62, -.73, .30], fL: [.63, .38, .68] }]]),
    // a water-carrier's jar, as heavy as he is: off the shoulder, over the arm, and out with it; and the last drops are shaken from it
    'Arcane Torrent': az(1.20, 'hurl', [[.22, 'whoosh'], [.44, 'cast']], [
      [.18, { aR: [.58, .50, -.64], fR: [-.33, .90, -.28], hR: [-.54, .44, -.72], aL: [.10, -.54, .84], fL: [-.01, .57, .82], hL: [.03, .88, .47] }],
      [.30, { aR: [.48, .71, -.51] }],
      [.38, { aR: [.83, .35, .44], fR: [.68, .45, .58], hR: [.69, .23, .68], aL: [.16, -.61, .77], fL: [.13, .26, .96] }],
      [.45, { aR: [.42, -.23, .88], fR: [.21, -.47, .86], hR: [.11, -.80, .59], aL: [.21, -.74, .64], fL: [.21, -.02, .98] }],
      [.64, { aR: [.23, -.49, .84], fR: [.02, -.78, .63], hR: [-.02, -.99, .16] }],
      [.72, { aR: [.30, -.24, .92], fR: [.07, -.52, .85] }],
      [.79, { aR: [.29, -.45, .84], fR: [.07, -.75, .66] }],
      [.86, { aR: [.46, -.19, .87], fR: [.24, -.46, .86] }],
      [1.04, { aR: [.70, -.69, .20], fR: [.76, -.51, .40], hR: [.85, -.41, .33], aL: [.58, -.71, .40], fL: [.57, .35, .74] }]]),
    // there is one hanging loose up there: he saws it round with the point of the wand, hooks it, and tugs: a long step back and the whole arm down before him, the point still on them for whom it is; and he looks on, with the orb held up out of harm's way
    'Falling Star': az(1.02, 'chop', [[.16, 'whoosh'], [.32, 'hit']], [...paces(.18, .34, .66, .88, { kR: [.02, 0, -.56], root: [0, -.10, -.20] }),
      [.09, { aR: [.61, .79, -.02], fR: [.28, .96, -.09], hR: [.30, .94, -.14], aL: [.67, -.62, .40], fL: [.55, .48, .68], hL: [-.07, .89, .45] }],
      [.14, { fR: [.32, .80, -.50] }],
      [.20, { fR: [.17, .97, .18] }],
      [.26, { aR: [.46, .70, .55], fR: [.16, .84, .52], hR: [.10, .60, .79] }],
      [.32, { aR: [.36, -.20, .91], fR: [.12, .04, .99], hR: [.06, -.10, .99] }],
      [.46, { aR: [.44, -.86, .26], fR: [.24, -.34, .91], hR: [.14, -.30, .94], aL: [.78, -.61, -.14], fL: [.62, .73, .29] }],
      [.62, { fL: [.55, .78, .30] }],
      [.74, { aR: [.42, -.88, .22], fR: [.30, -.36, .88], hR: [.26, -.10, .96], aL: [.82, -.52, .24], fL: [.57, .67, .48] }],
      [.90, { aR: [.30, -.94, .10], fR: [.54, -.44, .72], hR: [.66, .10, .74], aL: [.50, -.76, .42], fL: [.54, .44, .72] }]], { steps: [[.18, .34, 'R', .09], [.70, .88, 'R', .08, 0, 'home']] }),
    // the discus: wound up to the back foot, and all of him goes after it, the right boot first, the hand across after it
    Comet: az(.86, 'hurl', [[.1, 'whoosh'], [.22, 'cast']], [...paces(.07, .22, .44, .66, { kR: [.02, 0, .90], root: [0, -.11, .34] }),
      [.10, { aR: [-.63, .17, -.76], fR: [-.71, .32, -.63], hR: [-.78, .34, -.52], aL: [.21, -.64, .74], fL: [.20, .27, .94], hL: [.07, .77, .64] }],
      [.16, { aR: [.84, .01, -.55], fR: [.90, .09, -.43], hR: [.95, .07, -.30], aL: [.50, -.67, .55] }],
      [.22, { aR: [.27, -.21, .94], fR: [.12, -.15, .98], hR: [.06, -.11, .99], aL: [.78, -.62, .08], fL: [.79, .51, .33] }],
      [.34, { aR: [-.40, -.42, .81], fR: [-.52, -.24, .82], hR: [-.50, -.10, .86], aL: [.89, -.39, .25] }],
      [.68, { aR: [.62, -.63, .47], fR: [.56, -.54, .63], hR: [.68, -.35, .65], aL: [.66, -.70, .29], fL: [.64, .35, .69] }]], { steps: [[.07, .23, 'R', .11], [.46, .64, 'R', .09, 0, 'home']] }),
    // rays, plucked from it one by one like the petals of a daisy, and flicked at them: loves me; loves me not
    'Solar Wind': az(.86, 'swing', [[.1, 'whoosh'], [.22, 'hit']], [
      [.10, { aR: [-.43, -.57, .70], fR: [-.98, .01, .18], hR: [-.80, .38, .47], aL: [.32, -.78, .54], fL: [.35, .22, .91], hL: [-.02, .73, .68] }],
      [.16, { aR: [.44, -.30, .85], fR: [.10, .44, .89], hR: [.10, .80, .59] }],
      [.22, { aR: [.60, -.14, .79], fR: [.50, -.04, .86], hR: [.34, -.06, .94] }],
      [.35, { aR: [-.40, -.57, .72], fR: [-.98, .01, .22], hR: [-.78, .38, .49] }],
      [.41, { aR: [.27, -.18, .95], fR: [-.19, .36, .91], hR: [-.14, .75, .65] }],
      [.47, { aR: [.40, -.28, .87], fR: [.10, -.16, .98], hR: [-.04, -.20, .98] }],
      [.70, { aR: [.69, -.69, .23], fR: [.76, -.51, .42], hR: [.87, -.31, .39], aL: [.58, -.73, .37], fL: [.57, .37, .74] }]]),
    // it wants turning on: a wheel as large as he is, hand over hand, stiff; the last quarter with his whole back; and then the steam
    'Meteor Shower': az(1.22, 'call', [[.22, 'whoosh'], [.44, 'cast']], [
      [.10, { aR: [.70, .12, .70], fR: [.39, .45, .80], hR: [.81, .55, .18], aL: [.38, -.75, .54], fL: [.35, .06, .94], hL: [-.07, .78, .62] }],
      [.21, { aR: [.87, -.49, -.07], fR: [.84, -.38, .38], hR: [.99, .14, -.08], aL: [.39, -.51, .76], fL: [.32, .45, .83] }],
      [.33, { aR: [.66, .29, .70], fR: [.30, .62, .72], hR: [.77, .60, .22], aL: [.44, -.73, .52], fL: [.40, .08, .91] }],
      [.45, { aR: [.89, -.43, -.15], fR: [.85, -.47, .23], hR: [1, -.01, -.07], aL: [.35, -.53, .78], fL: [.28, .43, .86] }],
      [.66, { aR: [.29, -.49, -.82], fR: [.77, .01, -.64], hR: [.77, .12, -.62], aL: [.71, -.22, .67], fL: [.27, .87, .42] }],
      [1.02, { aR: [.54, -.79, -.29], fR: [.77, -.60, .20], hR: [.88, -.45, .13], aL: [.57, -.69, .45], fL: [.54, .39, .74] }]]),
    // the lamplighter: right, before them, left, a touch of the taper low down each time; and then the great light itself is carried round behind his head, with the wand gone behind his hip
    Corona: az(1.14, 'power', [[.2, 'whoosh'], [.4, 'cast']], [
      [.09, { aR: [.46, -.39, -.80], fR: [.69, -.38, -.61], hR: [.70, -.52, -.49], aL: [.61, -.79, .12], fL: [.72, .28, .64], hL: [.06, .74, .67] }],
      [.15, { fR: [.96, -.29, .07], hR: [.96, -.15, .21] }],
      [.21, { aR: [.70, -.69, .15], fR: [.59, -.72, .36], hR: [.39, -.83, .40] }],
      [.27, { fR: [.08, -.43, .90], hR: [-.07, -.27, .96] }],
      [.32, { aR: [-.14, -.78, .60], fR: [-.51, -.73, .46], hR: [-.62, -.74, .25] }],
      [.41, { aR: [.62, -.78, .11], fR: [.66, -.60, .45], hR: [.79, -.41, .46], aL: [.43, -.68, .59], fL: [.43, .28, .86] }],
      [.52, { aR: [.52, -.78, -.34], fR: [.44, -.87, -.22], hR: [.33, -.67, -.67], aL: [.68, -.37, .63], fL: [.51, .69, .52] }],
      [.62, { fR: [.34, -.82, -.46], hR: [.28, -.46, -.84], aL: [.91, -.09, .40], fL: [.29, .90, .33] }],
      [.74, { aL: [.75, -.04, .66], fL: [.18, .89, .42] }],
      [.84, { fR: [.48, -.85, -.19], hR: [.72, -.68, -.08], aL: [.68, -.34, .64], fL: [.47, .68, .56] }],
      [.96, { aR: [.48, -.83, -.29], fR: [.71, -.66, .24], hR: [.85, -.48, .22], aL: [.63, -.68, .36], fL: [.59, .45, .67] }]]),
    // the sky is a net under him: he bends over it to set one ball of lead on it, and when he is up again everything slopes
    'Gravity Well': az(1.18, 'bless', [[.16, 'whoosh'], [.32, 'cast']], [
      [.14, { aR: [.64, -.74, .22], fR: [.46, -.34, .82], hR: [.80, .09, .59], aL: [.23, -.79, .56], fL: [.19, .19, .96], hL: [0, .74, .67] }],
      [.32, { aR: [.88, .41, -.26], fR: [.81, .56, -.14], hR: [.78, .60, -.20], aL: [.17, -.95, .26], fL: [.42, -.43, .80], hL: [0, .36, .93] }],
      [.42, { fL: [.49, -.34, .81] }],
      [.60, { aR: [.91, -.29, -.29], fR: [.97, -.12, -.22], hR: [.98, -.18, -.12], aL: [.75, -.41, .52], fL: [.65, .43, .62], hL: [-.20, .73, .66] }],
      [.78, { aR: [.97, .10, -.22], fR: [.99, .11, -.01], hR: [.98, .18, .02], aL: [.74, -.54, .40], fL: [.75, .46, .47] }],
      [.92, { aL: [.72, -.55, .42], fL: [.62, .43, .66] }],
      [1.05, { aR: [.52, -.78, -.34], fR: [.76, -.62, .22], hR: [.86, -.46, .19], aL: [.64, -.71, .29], fL: [.63, .39, .68] }]]),
    // the spinning plate: up on the point of the wand with it, a slap of the flat hand under the rim, another, and he hardly dares to breathe under it
    'Accretion Disk': az(1.10, 'lift', [[.17, 'whoosh'], [.34, 'cast']], [
      [.10, { aR: [.81, .54, -.23], fR: [.33, .93, -.18], hR: [.36, .90, -.23], aL: [.80, -.59, .10], fL: [.81, .46, .36], hL: [-.03, .84, .54] }],
      [.16, { fR: [.29, .95, -.11], hR: [.24, .95, .18] }],
      [.22, { fR: [.15, .98, -.15], hR: [-.32, .95, -.06] }],
      [.28, { fR: [.18, .95, -.26], hR: [-.10, .86, -.50], aL: [.81, -.55, .17] }],
      [.34, { fR: [.40, .92, .02], hR: [.54, .84, -.04], aL: [.48, -.33, .82], fL: [.39, .52, .76] }],
      [.40, { hR: [.13, .95, .29], aL: [.11, -.35, .93], fL: [.05, .51, .86] }],
      [.52, { hR: [-.11, .99, .01], aL: [.75, -.51, .42], fL: [.71, .44, .55] }],
      [.62, { hR: [.31, .88, -.36], aL: [.21, -.33, .92], fL: [.15, .52, .84] }],
      [.78, { aR: [.83, .55, .01], hR: [.40, .91, -.13], aL: [.70, -.54, .47], fL: [.63, .36, .69] }],
      [.94, { aR: [.84, -.50, .21], fR: [.87, -.10, .49], hR: [.93, .20, .32], aL: [.64, -.70, .31], fL: [.63, .40, .67] }]]),
    // something has hold of the other end of the wand: both hands to the breast he sits back against it, is dragged a step, sits back, is dragged another; and gets it out
    'Black Hole': az(1.20, 'push', [[.16, 'whoosh'], [.32, 'cast']], [
      [.12, { aR: [.94, -.03, .34], fR: [.85, .05, .52], hR: [.79, .06, .60], aL: [.46, -.74, .49], fL: [.38, .26, .89], hL: [-.03, .81, .58], root: ST.root, kL: ST.kL, kR: ST.kR }],
      [.22, { aR: [.53, -.12, .84], fR: [.42, -.16, .89], hR: [.38, -.20, .90], root: [0, -.03, .10], kL: [-.02, 0, .30] }],
      [.33, { aR: [.68, -.49, .55], fR: [.61, -.06, .79], hR: [.69, .08, .72], aL: [.48, -.69, .54], fL: [.13, .31, .94], root: [0, -.12, -.06] }],
      [.45, { aR: [.48, -.23, .85], fR: [.37, -.12, .92], aL: [.29, -.81, .51], fL: [.14, .15, .98], root: [0, -.05, .24], kR: [.01, 0, .10] }],
      [.57, { aR: [.66, -.57, .49], fR: [.63, 0, .78], aL: [.55, -.69, .47], fL: [.10, .28, .95], root: [0, -.14, .06], kL: [-.02, 0, .30] }],
      [.68, { aR: [.63, -.12, .77], fR: [.50, .02, .86], aL: [.35, -.77, .54], fL: [.12, .23, .96], root: [0, -.07, .38], kL: [-.02, 0, .58] }],
      [.80, { aR: [.65, -.02, -.76], fR: [.54, .44, -.72], hR: [.35, .65, -.68], aL: [.84, -.53, -.11], fL: [.71, .68, .18], root: [0, -.10, .12], kL: [-.02, 0, .58], kR: [.01, 0, .10] }],
      [1.02, { aR: [.67, -.74, -.03], fR: [.79, -.54, .28], hR: [.90, -.35, .24], aL: [.66, -.70, .27], fL: [.64, .39, .66], root: ST.root, kL: ST.kL, kR: ST.kR }]], { steps: [[.12, .23, 'L', .08], [.35, .46, 'R', .08], [.58, .69, 'L', .08], [.82, .96, 'R', .08, 0, 'home'], [.95, 1.09, 'L', .07, 0, 'home']] }),
    // it is no bigger than a pea and he can hardly carry it: both arms hang down to it, straight, before his thighs; he swings it once from the hips and lets it down at their feet; and his fingers have to be shaken straight again
    'Neutron Star': az(1.24, 'chop', [[.20, 'whoosh'], [.40, 'cast']], [
      [.20, { aR: [.30, -.94, -.10], fR: [-.20, -.90, .38], hR: [-.20, -.80, .56], aL: [.14, -.96, .20], fL: [-.24, -.70, .67] }],
      [.40, { aR: [.20, -.72, .66], fR: [-.10, -.46, .88], hR: [-.06, -.50, .86], aL: [.12, -.74, .66], fL: [-.10, -.10, .99] }],
      [.62, { aR: [.20, -.78, .59], fR: [-.10, -.56, .82], hR: [-.06, -.60, .80], aL: [.12, -.80, .59], fL: [-.10, -.14, .98] }],
      [.80, { aR: [.44, -.66, .61], fR: [.20, -.10, .97], hR: [.40, .20, .89], aL: [.30, -.76, .57], fL: [.20, .30, .93] }],
      [.94, { aR: [.42, -.74, .52], fR: [.24, -.30, .92], hR: [.10, -.30, .95], aL: [.24, -.80, .55], fL: [.20, .34, .92] }]]),
    // he is the hands of the clock: twelve, a quarter, half past, click; and on to the hour, click; and all of him goes with it like the pendulum
    'Zodiac Wheel': az(1.12, 'sweep', [[.18, 'whoosh'], [.36, 'cast']], [
      [.10, { aR: [.37, .93, -.03], fR: [.21, .98, -.06], hR: [.21, .98, -.06], aL: [.24, -.91, .33], fL: [.53, -.34, .78], hL: [.07, .43, .90] }],
      [.18, { aR: [.75, .62, -.25], fR: [.72, .64, -.27], hR: [.72, .64, -.27], aL: [.47, -.82, .31], fL: [.77, -.07, .63], hL: [0, .70, .72] }],
      [.25, { aR: [.95, -.12, -.29], fR: [.95, -.12, -.29], hR: [.95, -.12, -.29], aL: [.74, -.54, .39], fL: [.77, .36, .52], hL: [-.02, .83, .56] }],
      [.31, { aR: [.71, -.69, -.15], fR: [.69, -.71, -.14], hR: [.69, -.71, -.14], aL: [.78, -.19, .60], fL: [.56, .66, .50] }],
      [.37, { aR: [.19, -.98, -.06], fR: [.16, -.99, -.02], hR: [.16, -.99, -.02], aL: [.41, .11, .91], fL: [.28, .82, .50] }],
      [.50, { aR: [.01, -1, -.06], fR: [-.02, -1, -.02], hR: [-.04, -1, -.02], aL: [.15, .14, .98], fL: [.18, .84, .51] }],
      [.62, { aR: [.46, .89, -.06], fR: [.38, .92, -.05], hR: [.38, .92, -.05], aL: [.28, -.92, .26], fL: [.67, -.25, .70], hL: [-.02, .74, .67] }],
      [.74, { aR: [.35, .93, -.12], fR: [.26, .96, -.07], hR: [.26, .96, -.07], aL: [.24, -.93, .26], fL: [.64, -.28, .72] }],
      [.96, { aR: [.68, -.69, -.26], fR: [.82, -.55, .18], hR: [.91, -.37, .20], aL: [.62, -.74, .27], fL: [.65, .37, .67] }]]),
    // the scorpion: one claw out, and the tail comes over his own back from behind, and once more
    Constellation: az(1.06, 'claw', [[.18, 'whoosh'], [.32, 'hit']], [
      [.13, { aR: [.19, .87, -.45], fR: [.36, .90, -.24], hR: [.62, .72, .31], aL: [.38, -.71, .59], fL: [.23, .19, .95], hL: [.08, .66, .74] }],
      [.23, { aR: [.16, .91, -.38], fR: [.14, .99, -.05], hR: [-.40, .91, -.15], aL: [.57, -.63, .53], fL: [.49, .25, .83] }],
      [.28, { aR: [.54, .83, .13], fR: [.30, .72, .63], hR: [.56, .21, .80] }],
      [.33, { aR: [.31, .91, .27], fR: [-.06, .32, .94], hR: [.12, -.64, .76], aL: [.62, -.73, .31], fL: [.73, .15, .67] }],
      [.40, { aR: [.35, .87, .35], fR: [.01, .14, .99], hR: [.12, -.79, .60] }],
      [.50, { aR: [.41, .91, -.11], fR: [.37, .81, .45], hR: [.66, .14, .74], aL: [.60, -.66, .44], fL: [.60, .26, .76] }],
      [.60, { aR: [.32, .92, .24], fR: [-.03, .31, .95], hR: [.13, -.65, .75], aL: [.62, -.73, .29], fL: [.74, .15, .65] }],
      [.78, { aR: [.95, .13, .29], fR: [.81, .20, .56], hR: [.81, .09, .58], aL: [.58, -.70, .42], fL: [.61, .27, .75] }],
      [.94, { aR: [.66, -.74, .10], fR: [.75, -.56, .34], hR: [.87, -.39, .31], aL: [.62, -.71, .35], fL: [.61, .38, .69] }]]),
    // the globe is set down low before him on the flat of the hand, the wand laid level over it, and the sky drawn across it like a cloth, from his left hand slowly round to where they stand, he leaning after it as it grows heavy; and one tap, to hold it down
    "Heaven's Map": az(1.26, 'aria', [[.16, 'whoosh'], [.32, 'cast']], [
      [.15, { aR: [.25, .49, .83], fR: [-.41, .80, .43], hR: [-.79, .60, .14], aL: [.50, -.78, .38], fL: [.44, .23, .87], hL: [-.05, .81, .58] }],
      [.32, { aR: [-.15, -.15, .98], fR: [-.80, .01, .61], hR: [-1, .07, .02], aL: [.42, -.88, .22], fL: [.41, -.04, .91] }],
      [.58, { aR: [.61, -.19, .77], fR: [.15, -.14, .98], hR: [-.26, -.11, .96], aL: [.43, -.88, .20], fL: [.45, -.07, .89] }],
      [.84, { aR: [.91, -.22, .36], fR: [.71, -.18, .68], hR: [.44, -.17, .88], aL: [.43, -.88, .20], fL: [.48, -.07, .87] }],
      [.92, { aR: [.85, -.38, .36], fR: [.64, -.41, .65], hR: [.34, -.50, .79] }],
      [1.10, { aR: [.70, -.70, .15], fR: [.77, -.49, .41], hR: [.88, -.34, .33], aL: [.60, -.72, .34], fL: [.57, .34, .75] }]]),
  },
  // ---- his two signs
  signs: {
    // Conjunction: the wand draws the line they are to stand on, from the floor on his left over his head to as far as he reaches on his right, and he goes up on his toes along with it; and then they come down to the stamp of his heels, one, and one, and one, like a dancer from the hot countries, knee up past the skirt of the coat, the wand a step lower with every heel and nodding to it, his chin on his shoulder; and at the last he throws both arms down before him for the sun, and stays down under its weight
    signature: as(1.80, [[.20, 'whoosh'], [.90, 'cast'], [1.34, 'whoosh'], [1.42, 'cast']], () => [
      [.13, { hips: [6, 22, -4], spine: [4, 12, 0], chest: [8, 26, 8], neck: O3, head: [2, -24, 0], root: [.09, -.22, -.02], kL: [.05, 0, .02], kR: [0, .05, .02], aR: [-.16, -.56, .81], fR: [-.60, -.36, .71], hR: [-.60, -.36, .71], aL: [.82, -.50, -.26], fL: [.80, .10, -.40], hL: [0, .5, .8] }],
      [.21, { hips: [0, 6, 0], chest: [-2, 6, 0], root: [.02, -.10, .02], kR: [.10, .09, .02], aR: [.10, .30, .95], fR: [-.10, .60, .80], hR: [-.20, .74, .64], aL: [.80, -.60, .10], fL: [.70, -.20, .60] }, 'l'],
      [.31, { hips: [-4, -20, 6], spine: [-6, -12, 6], chest: [-12, -22, 14], neck: [-2, 8, 0], head: [-6, 38, -6], root: [-.15, -.02, .02], kL: [.05, .01, 0], kR: [.17, 0, .04], aR: [.70, .70, .12], fR: [.56, .82, -.06], hR: [.86, .50, -.12], aL: [.66, -.74, -.10], fL: [.60, -.60, .52] }, 'l'],
      [.46, { hips: [-6, -12, 2], chest: [-20, -20, 10], head: [-2, 36, -8], root: [-.07, .13, .02], aR: [.50, .86, .06], fR: [.20, .97, .04], hR: [.44, .88, .10], aL: [.76, -.60, .10], fL: [.70, -.30, .60] }, 'o'],
      // a world falls every .13 s: every other one is his
      ...[0, 1, 2].flatMap((i) => { const o = i % 2 ? 1 : -1, t = .64 + i * .26, e = [56, 34, 10][i], D = i === 1 ? -.36 : -.27, arm = (g, z = .16) => { const a = Math.cos(g / 57.3), b = Math.sin(g / 57.3); return [a * .92, b, z]; }, up = i % 2 ? { kL: [.12, .38, .20], kR: [.12, 0, .03] } : { kR: [.20, .38, .20], kL: [.04, 0, .02] }, dn = { kL: [.06, 0, .03], kR: [.15, 0, .02] }; return [
        [t - .085, { ...up, root: [.05 * o, .03, .01], hips: [-2, -16 + 8 * i, 3 * o], chest: [-12 + 3 * i, -20 + 9 * i, -6 * o], head: [-6, 34 - 12 * i, 4 * o], aR: arm(e + 12), fR: arm(e + 24), hR: arm(e + 16) }],
        [t, { ...dn, hips: [4, -18 + 8 * i, -6 * o], root: [-.12 * o, D, .03], chest: [4, -14 + 8 * i, 14 * o], head: [-10, 32 - 13 * i, -10 * o], aR: arm(e - 8, .30), fR: arm(e + 14, .40), hR: arm(e - 14, .46), aL: [.78, -.58 + .26 * i, .10], fL: [.68, -.30 + .40 * i, .44] }, 'l'],
        [t + .075, { root: [-.09 * o, D * .62, .02], chest: [0, -14 + 8 * i, 8 * o], aR: arm(e + 4), fR: arm(e + 18, .2), hR: arm(e + 8, .24) }, 'o']]; }),
      [1.32, { hips: [-6, 0, 0], spine: [-8, 0, 0], chest: [-16, 0, 0], neck: O3, head: [-10, 0, 0], root: [0, .10, -.02], kL: [.05, .02, .02], kR: [.10, .02, .02], aR: [.60, .78, .10], fR: [.40, .90, .10], hR: [.50, .86, 0], aL: [.60, .78, .10], fL: [.40, .90, .10] }],
      [1.425, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], neck: [-6, 0, 0], head: [-18, 10, 0], root: [0, -.45, .02], kL: [.16, 0, .16], kR: [.22, 0, -.08], aR: [.86, -.40, .32], fR: [.88, -.34, .34], hR: [.94, -.20, .28], aL: [.94, -.32, -.06], fL: [.98, -.04, .08] }, 'l'],
      [1.54, { chest: [2, 0, 0], head: [-20, 12, 0], root: [0, -.50, .02], aR: [.90, -.30, .30], fR: [.92, -.24, .30], aL: [.96, -.22, -.12], fL: [.98, .10, .02] }, 'o'],
      [1.66, { hips: [2, -8, 2], spine: [2, 0, 0], chest: [4, 0, -2], neck: O3, head: [-10, 6, 0], root: [0, -.22, .03], kL: [.06, 0, .14], kR: [.08, 0, -.06], aR: [.70, -.64, .16], fR: [.66, -.46, .60], hR: [.78, -.34, .52], aL: [.88, -.42, .20], fL: [.78, .06, .60] }]]),
    // Astral Collapse: he heaves it up out of the floor with both arms, winds himself away under it with orb and wand flying out at the two ends of him, and comes about; the middle gives, and both hands drive it into them. And then it bursts open, and he with it, on his feet
    great: az(1.90, ['axe/backhand', [[0, 0], [.16, .10], [.44, .44], [.60, .62], [.76, .93], [.94, 1.04], [1.30, .98], [1.90, .80]]], [[.16, 'whoosh'], [.44, 'whoosh'], [.76, 'cast']], [
      [.14, { aR: [.44, -.80, .41], fR: [.20, -.60, .77], hR: [.10, -.50, .86], aL: [.34, -.84, .42], fL: [.20, -.20, .96] }],
      [.42, { aR: [.70, .46, .30], fR: [.50, .80, .30], hR: [.30, .90, .30], aL: [.60, .20, .77], fL: [.40, .70, .59] }],
      [.60, { aR: [.78, .26, .20], fR: [.44, .70, .56], hR: [.20, .86, .47], aL: [.50, -.10, .86], fL: [.20, .50, .84] }],
      [.76, { aR: [.30, -.06, .95], fR: [.06, -.06, 1], hR: [0, 0, 1], aL: [.28, -.20, .94], fL: [.06, .10, .99] }],
      [.98, { aR: [.70, -.10, .71], fR: [.64, .20, .74], hR: [.50, .50, .71], aL: [.66, -.10, .74], fL: [.60, .34, .72] }],
      [1.24, { aR: [.72, -.24, .65], fR: [.62, .10, .78], hR: [.54, .30, .79], aL: [.66, -.26, .71], fL: [.58, .30, .76] }]], { full: true, open: true, both: true, back: .3, out: .4 }),
  },
}, WARD);
