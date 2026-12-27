// Who goes about in the Plague Sewers: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, blob, roller, worm } from '../../anim/quickbeasts.js'; import { MAKE } from '../../anim/beasts.js';
const { K } = MAKE;
export const DEEDS = acts({
  gully_drip: { shape: 'lob', of: 'wax', r: 1.15, n: 1, tell: .75, dmg: .6, slow: 35, end: 'pool', stay: 2.8, c: [1.0, .80, .46], d: [.40, .22, .08] },                              // he tips his candle at you, and what lands stays warm
  gully_knot: { shape: 'dash', of: 'hair', l: 8, w: 1.25, v: 9.5, tell: 1.0, dmg: 1.0, knock: 6, stay: .9, c: [.42, .30, .22], d: [.12, .08, .06] },                                  // seven noses, one way: over you
  gully_burst: { shape: 'cone', of: 'acid', l: 5, wide: 62, tell: 1.0, dmg: .85, stay: 1.6 },                                                                                      // he squeezes, and all of them look at you, and then they run out
  gully_rake: { shape: 'hook', of: 'iron', l: 7.5, w: .6, gap: .25, tell: 1.0, dmg: 1.0, slow: 35 },                                                                               // the grating goes out over the floor and comes home with you in it
  gully_cough: { shape: 'trio', of: 'smoke', r: 1.4, gap: .5, tell: .85, dmg: .85, stay: 1.6, c: [.62, .56, .30], d: [.20, .17, .07], edge: [1.2, 1.0, .35] },                    // one, two, three: they cough in turn
  gully_figure: { shape: 'path', of: 'fire', l: 11, w: 1.1, v: 9, bend: .8, tell: 1.05, dmg: 1.2, stay: 2.6, clip: 'walk8' },                                                      // it walks a figure, and where its candles went it burns
  gully_drum: { shape: 'ring', of: 'bone', r: 7.5, v: 5.6, gaps: 3, wide: 44, tell: 1.15, dmg: 1.1, waves: 2, clip: 'drum' },                                                      // the drum: two rings, each with holes to stand in
  gully_cross: { shape: 'cross', of: 'light', l: 9, w: 1.0, tell: 1.2, dmg: 1.5, knock: 6, c: [1.6, .86, .28], d: [.6, .2, .05], edge: [2.6, 1.3, .4], clip: 'drum' },              // cut through, it is two that cross
  gully_more: { shape: 'call', of: 'teeth', call: ['v_gully_rat', 2], most: 2, tell: 1.0, clip: 'drum' },                                                                          // two of the forty let go of the pall
  gully_dose: { shape: 'rain', of: 'glass', n: 8, r: 1.2, R: 6, gap: .18, tell: 1.0, dmg: 1.0, stay: 1.6, c: [.52, .72, .14], d: [.10, .15, .02], edge: [1.4, 2.0, .3], clip: 'dose' },   // the doctor throws what he had meant for them
});
export const FOES = foes({
  v_gully_rat: { name: 'Upright Rat', role: 'swarm', acts: ['gully_drip'], voice: 'gully_rat', r: .40, pace: 1.0, life: 1.1, glow: ['fire', .30], blow: .72, hits: ['atk', 'atk2'] },
  v_gully_king: { name: 'Rat King', role: 'bruiser', acts: ['gully_knot'], voice: 'gully_king', r: .74, blood: 1.4, life: 1.1, blow: .85 },
  v_gully_blister: { name: 'Blister-eyed Pilgrim', role: 'caster', acts: ['gully_burst'], voice: 'gully_blister', life: 1.05, blow: .85, blood: 1.2 },
  v_gully_heretic: { name: 'Canal Heretic', role: 'heavy', acts: ['gully_rake'], voice: 'gully_heretic', r: .60, pace: .95 },
  v_gully_blanket: { name: 'Three Under One Blanket', role: 'guard', acts: ['gully_cough'], voice: 'gully_blanket', r: .72, pace: .85 },
  v_gully_procession: { name: 'The Rat Procession', title: 'They came for the doctor. They have kept him fed', role: 'guardian', acts: ['gully_figure', 'gully_drum', 'gully_cross', 'gully_more', 'gully_dose'], stages: [0, 0, 1, 1, 2], tall: 1.05, r: 1.5, voice: 'gully_procession', stands: 28 },
}, DEEDS);
// ---- the pall: it never strikes, it walks. The drum, the long way round, and what comes out of the chair
const PALL = {
  drum: K([[0, {}], [.30, { rear: .10, neck: [-6, 0, 0], head: [-12, 0, 0] }, 'o'], [.52, { rear: -.06, neck: [4, 0, 0], head: [9, 0, 0] }, 'i'], [.74, { rear: .10, neck: [-6, 0, 3], head: [-12, 0, 4] }, 'o'], [.94, { rear: -.06, neck: [4, 0, 0], head: [9, 0, 0] }, 'i'], [1.18, { rear: .14, neck: [-9, 0, -3], head: [-16, 0, -4] }, 'o'], [1.40, { rear: -.10, root: [0, -.04, .05], neck: [6, 0, 0], head: [14, 0, 0] }, 'i'], [1.9, {}]], { ev: [[.52, 'thud'], [.94, 'thud'], [1.40, 'cast'], [1.40, 'thud']] }),
  walk8: K([[0, {}], [.34, { root: [0, 0, -.40], chest: [0, -16, 0], neck: [0, -14, 0], head: [0, -10, 0] }, 'o'], [.66, { root: [-.20, 0, -.30], spine: [0, 14, 0], chest: [0, 20, 0], neck: [0, 16, 0], head: [0, 12, 0] }], [.96, { root: [.10, 0, .70], spine: [0, -14, 0], chest: [0, -20, 0], neck: [0, -12, 0], head: [4, -10, 0] }, 'i'], [1.3, { root: [0, 0, .40], chest: [0, 10, 0] }, 'o'], [1.9, {}]], { ev: [[.66, 'whoosh'], [.94, 'cast'], [.94, 'hit']] }),
  dose: K([[0, {}], [.36, { rear: .12, neck: [-16, 0, 0], chest: [-5, 0, 0] }, 'o'], [.70, { rear: .16, neck: [-20, 0, 7], chest: [-6, 0, 0] }], [.92, { rear: -.05, neck: [13, 0, -3], chest: [4, 0, 0], head: [6, 0, 0] }, 'i'], [1.16, { neck: [-10, 0, -8] }, 'o'], [1.34, { neck: [11, 0, 4], head: [4, 0, 0] }, 'i'], [2.0, {}]], { ev: [[.70, 'whoosh'], [.92, 'cast'], [1.34, 'whoosh']] }),
};
export const moves = people({
  v_gully_rat: { gait: 'march', idle: 'pray', L: 'candle', R: 'claws', atk: 'bite', atk2: 'claw', cast: 'throw', weight: 0, feel: 'iron', skirt: 1, hurts: 'light', rise: 'claw', die: 'back' },
  v_gully_blister: { gait: 'limp', idle: 'lean', R: 'staff', atk: 'bash', atk2: 'lunge', cast: 'spread', weight: 1, feel: 'lax', skirt: 1, hurts: 'crawl', rise: 'heave', die: 'knees' },
  v_gully_heretic: { gait: 'stride', idle: 'proud', R: 'staff', atk: 'rake', atk2: 'sweep', cast: 'throw', weight: 1, feel: 'heavy', skirt: 1, hurts: 'stiff', rise: 'plank', die: 'front' },
}, quick({ v_gully_king: roller({ like: 'ball', temper: 'mad', atk: 'crush', atk2: 'ram', cast: 'shake' }), v_gully_blanket: blob({ temper: 'calm', speed: 2.4, atk: 'fall', atk2: 'slap', cast: 'boil' }), v_gully_procession: worm({ like: 'centipede', temper: 'heavy', weight: 1, speed: 3.4, rear: 0, sway: .02, atk: 'crush', atk2: 'strike', cast: 'rattle', rise: 'sleep', clips: PALL }) }));
export const VOICES = voices({ gully_rat: 'rat high dry quick teeth', gully_king: 'rat deep shrill wet loud blood teeth', gully_blister: 'man wet slow soft water breath', gully_heretic: 'man deep hollow loud metal chain', gully_blanket: 'crone wet dry slow breath sobbing', gully_procession: 'choir high rough loud slow teeth fire' });
