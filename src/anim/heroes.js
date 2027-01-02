// How the twenty classes stand, move and fight. Everything here is new since 29 December 2026: the owner had every older motion of the heroes taken out ("Start completely over"), and what they do now comes out of the two archives of the
// Universal Animation Library (tools/motion/ual_read.py) and out of their own hands. A hero is put together from three things:
//   what he holds and how (HOLDS, WHO: facts of his weapons, no poses)      ·      ual/base.js, a plain floor for whoever has not been made yet      ·      his own file, own/<class>.js, and his stands, stand/<class>.js, which leave nothing of the floor
// Channels are explained in rig.js.
//
// Weapons are modelled upright with the grip at the origin: +Y along the blade, -X the edge. `weapon.R` says which way +Y points while the hero
// stands in the pose the model was made in; from then on the channel hR steers the weapon itself.
import { STANDS } from './stand/index.js';
import { SKIRT } from './creatures.js';
import { MOUNTS } from './travel.js';
import { dodge } from './dodge.js'; import { OWN } from './own/all.js'; import { base } from './ual/base.js';
export { FOLK } from './folk.js';

const FING = ['fingL', 'tipL', 'fingR', 'tipR'], GRIP = { R: [.02, .14, .99], L: [.02, .14, .99] };
/** What the left hand does with what it has: 'shield' | 'float' (hovers over the palm or hangs from the fist) | 'twin' | 'both' (on the haft of the right one's) | 'bow' | 'lute'. grip2: where it takes the haft, in metres from the right one. */
const HOLDS = { shield: { left: 'shield' }, spear: { left: 'shield' }, off: { left: 'float' }, caster: { left: 'float' }, staff: { left: 'float' }, twin: { left: 'twin' }, great: { left: 'both', grip2: -.22 }, bow: { left: 'bow' }, guns: { left: 'twin' }, lute: { left: 'lute' }, fists: { left: 'float' }, duel: { left: 'float' }, iai: { left: 'both' } };
const SCARF = { bones: ['scarf0', 'scarf1', 'scarf2', 'scarf3'], len: .22, stiff: 3, grav: 9, drag: 2.4, wall: 'back', pad: .13, wind: 1.6, fly: 3.4 };
/** class -> how it holds its weapon, and what was measured on its gear: straps (buckles of the shield, buckle.js), hip, back, slung (where mace, board and scabbard hang), grip1 and grip2 (where the hands take the haft), chains (cloth of its own). */
const WHO = {
  paladin: ['shield', { straps: { arm: [.18, .055], at: [-.035, .008], deep: .095, way: 20 }, hangs: { back: { y: -.20, roll: 4 }, hip: { at: [-.02, .13], way: [-.95, -.05] } } }],
  dragon_knight: ['shield', { straps: { way: 20, at: [-.10, .05], deep: .095, arm: [.18, .055] } }], lancer: ['spear', { straps: { way: 48, at: [.06, .16], deep: .095, arm: [.18, .055] } }],
  ninja: ['iai', { chains: [...SKIRT, SCARF], hangs: { slung: { sheath: 'night_scabbard', tails: 'ninja_shadow', at: [-.2242, .2546, -.1902], q: [.956, .2877, .0165, .0548] } } }],
  dragoon: ['great', { grip1: -.12, grip2: .36, charm: [.115, -.085, -.14, 140] }], death_knight: ['great', { charm: [-.045, -.12, -.212, -167] }], barbarian: ['twin'], rogue: ['twin'], boomerang_knight: ['twin'], ranger: ['bow'], gunner: ['guns'], bard: ['lute'], monk: ['fists'], vampire: ['duel'], slime_lord: ['off'],
  wizard: ['staff'], totem_master: ['staff'], carrion_witch: ['staff'], necromancer: ['caster'], arcane_sorcerer: ['caster'],
};
// breath is a speed, not seconds: 6.28 divided by the seconds one breath lasts (1.8 is 3.5 s, .9 is 7 s); above 2.2 he pants (feet.mjs). A man walks or he runs: half of each at once is a lope with one leg left behind, so between walkTo and runAt it goes over quickly
const GAIT = { walk: 1.6, walkTo: 2.35, runAt: 3.1, stride: 1.6, runStride: 3.1, armSwing: .2, lean: 2, runLean: 9, crouch: 0, lift: .12, runLift: .28, twist: .8, weave: .02, breath: 1.4, breathe: 1.1, step: 1, leap: 1 };
// What every one of the twenty does, unless his own file says otherwise: a boot steps, it is not pushed (tread); he goes on two lines a hand apart and stands no wider than a man (track, leg lengths from the middle); the hips do not plunge on to the front boot (sink); and he looks at whoever he fights (gaze).
const EVERY = { tread: true, sink: [.055, 18], track: { stand: .17, walk: .11, run: .06, side: .20, toes: 34 }, gaze: { by: .7, most: 40, up: 16, low: 8, nape: 24, flinch: -4 }, give: [.03, 3], ankle: [40, 26, 40], lunge: [.62, .3], over: null };
/** Whoever is hit gives way with head, shoulders and back, not with the weapon: a flinch throws the right hand to the brow, and with a blade in it that is a blade at his own throat. So the weapon arm stays as he carries it and goes only where the ribs take it. */
const struck = (C, left) => { for (const n in C) if (/^hurt(\d?|[BLR])$/.test(n) && C[n]?.parts && C[n].keep === undefined && C[n].home === undefined) C[n] = { ...C[n], keep: left === 'bow' ? ['aL', 'fL', 'hL'] : left === 'twin' ? ['aR', 'fR', 'hR', 'aL', 'fL', 'hL'] : ['aR', 'fR', 'hR'], home: .16, most: .9 }; return C; };

const make = (k, [style, fit = {}]) => {
  const H = HOLDS[style], own = OWN[k], hangs = { ...(MOUNTS[k] && { mounts: MOUNTS[k] }), ...fit.hangs }, B = own ? null : base(k, style, MOUNTS[k]), W = own || B, S = STANDS[k];
  return { style, tall: 1, left: H.left, weapon: GRIP, grip1: W.grip1 ?? fit.grip1, grip2: W.grip2 ?? fit.grip2 ?? H.grip2, straps: fit.straps, charm: fit.charm, chains: fit.chains || SKIRT, extra: FING, ...(W.elbow && { elbow: W.elbow }), plain: !own,
    tempo: W.tempo || 1, soft: W.soft, poise: W.poise, stand: S?.armed, stance: W.stance, runPose: W.runPose || {}, gait: { ...GAIT, ...W.gait }, clips: struck({ ...W.clips, dodge: dodge(k, W.clips) }, H.left), skills: W.skills, kinds: W.kinds, signs: W.signs,
    peace: { ...hangs, ...W.peace, gait: { ...W.peace?.gait }, stand: S?.peace }, moves: { ...EVERY, ...W.moves, track: { ...EVERY.track, ...W.moves?.track }, gaze: { ...EVERY.gaze, ...W.moves?.gaze } } };
};
export const HEROES = Object.fromEntries(Object.entries(WHO).map(([k, w]) => [k, make(k, w)]));
