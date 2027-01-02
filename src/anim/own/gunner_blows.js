// The Gunner: his five plain shots, one after the other (Burst Fire). What else everybody can do: gunner_rest.js; who he is: gunner.js; how act, shot and kick are meant: gunner_base.js.
import { act, kick, also, lend, turned, palm, fire, shot, far, hip, sky, low, m, R, L, REC, RECL, RECR, UP, DOWN, O3 } from './gunner_base.js';
const LEVEL = [-.02, -.03, 1];
/** The left arm waits as in his stand, the barrel at the floor: out of the recording of a man who stands at ease. */
export const waits = (s, from = 0, by = .12, to) => lend(s, m('idle'), [[0, .5]], to ? [[from, 0], [from + by, 1], [to, 1], [to + by, 0]] : [[from, 0], [from + by, 1]]);

export const clips = {
  // Pistol_Shoot (UAL): from the shoulder, as he was recorded; only the left hand does not hold on to it
  swing1: act('gun-shoot', [[0, .0], [.16, .10], [.36, .40], [.48, .60]], fire(.19), { R: [[0, UP], [.13, [-.22, -.14, .97]], [.22, [-.22, -.14, .97]], [.28, [-.05, -.10, 1]], [.38, [-.06, -.10, 1]], [.48, [-.10, -.08, 1]], [.60, UP]], f: also(waits('L', 0, .08), turned('R', [0, 1, 0], [[.06, 0], [.17, -3], [.40, -3], [.56, 0]])), g: kick('R', .19, 26), up: [[0, O3], [.10, [0, -6, 0], [0, 0, -.03]], [.19, [2, 6, 0], [0, 0, .05]], [.26, [-4, -4, 0], [0, 0, -.01]], [.5, O3]] }),
  // Punch_Cross (UAL): the hip drives, the fist goes no further than the belt: a shot from the hip
  swing2: act('punch-cross', [[0, .10], [.13, .22], [.24, .38], [.42, .62]], fire(.17), { up: [[0, O3], [.17, [-2, -8, 0], [.02, 0, .06]], [.24, [-5, -16, 2], [.02, 0, .02]], [.5, O3]], arms: [[.07, { ...hip('R', .1, .2), ...low('L') }], ...shot(.17, { ...hip('R', .02), ...low('L') }, 30)] }),
  // Spell_Simple_Shoot (UAL): its left arm goes straight out of the shoulder; the right one speaks with it from under it
  swing3: act('spell-in', [[0, .20], [.17, .44], [.17, .04, 'spell-shoot', .44, .07], [.36, .22], [.36, .05, 'spell-out', .22, .08], [.52, .22]], fire(.20), { L: [[0, DOWN], [.15, LEVEL], [.40, LEVEL], [.56, DOWN]], g: kick('L', .22, 24), up: [[0, O3], [.10, [0, 8, 0], [0, 0, -.04]], [.20, [3, -4, 0], [0, -.01, .09]], [.28, [-2, 2, 0], [0, 0, .04]], [.6, O3]], arms: [[.10, { ...hip('R', .1, .2), ...RECL }], ...shot(.20, { ...hip('R', .06), ...RECL }, 22)] }),
  // Melee_Hook (UAL): a long step in, and the barrel comes down out of the sky onto him
  swing4: act('hook', [[0, .08], [.15, .22], [.24, .28], [.42, .40]], fire(.23), { up: [[0, O3], [.10, [-4, -8, 0], [0, .02, -.04]], [.23, [2, 0, 0], [0, .03, .06]], [.32, [-4, -6, 0], [0, .03, .02]], [.62, O3]], arms: [[.10, { ...sky('R', .08), ...L([.50, -.84, -.24], [.24, -.50, .83]) }], ...shot(.23, far('R', -.04, .02), 34, .22).map(([t, p]) => [t, { ...p, ...L([.52, -.80, -.30], [.26, -.44, .86]) }])] }),
  // Shoulder to shoulder with the foe's line, side on, like a man in a duel: OneHandedSpell (Custom Kine) in a mirror
  swing5: act('~k-1-handed-spell-casting', [[0, .16], [.18, .40], [.28, .46], [.42, .52]], fire(.22), { arms: [[.07, { ...sky('R', .04), ...L([.80, -.58, -.10], [.64, -.36, .68]) }], [.17, { ...far('R', .05, -.02), ...L([.66, -.72, -.24], [.44, -.50, .75]) }], [.22, { ...far('R', .05, -.02), ...L([.66, -.72, -.24], [.44, -.50, .75]) }], [.265, { ...R([.36, -.32, .88], [.02, .28, .96], [.0, .50, .87]), ...L([.64, -.74, -.23], [.42, -.52, .75]) }], [.40, { ...R([.46, -.70, .42], [.06, .40, .91], [.05, .50, .86]), ...L([.58, -.80, -.20], [.34, -.56, .75]) }]], up: [[0, O3], [.20, [0, 26, 0], [0, -.01, .05]], [.28, [-8, 14, 0], [0, .01, -.05]], [.40, [-2, 8, 0], [0, 0, -.02]], [.58, O3]], L: [[0, DOWN]] }),
};
