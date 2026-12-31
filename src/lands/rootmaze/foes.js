// Who lives in the roots: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people, deed } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, rooted, worm } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  root_weft: { shape: 'hook', of: 'roots', l: 6.5, w: .5, tell: .95, dmg: .75, clip: 'cast', c: [.84, .76, .60], d: [.34, .27, .19] },                                                  // a strand out of his own sleeve, and you are woven in
  root_burrow: { shape: 'dive', of: 'stone', r: 1.7, v: 5.4, under: 1.8, tell: 1.05, dmg: 1.2, knock: 8, quake: .7, clip: 'cast', c: [.52, .40, .31], d: [.17, .11, .08] },              // first the wind. Then it is where you are
  root_borrow: { shape: 'swap', of: 'shadow', r: 1.5, delay: .85, tell: 1.05, dmg: .8, clip: 'cast', c: [.80, .92, .78], d: [.10, .09, .10] },                                          // it calls you with a voice you know. Now it stands there and you stand here
  root_furrow: { shape: 'path', of: 'mud', l: 9, w: 1.0, v: 6.5, bend: 1.1, stay: 3.2, tell: 1.1, dmg: 1.2, slow: 35, clip: 'dig', c: [.42, .27, .18], d: [.13, .08, .05] },             // two hands made for a grave, and the ground opens as far as you
  root_sow: { shape: 'lob', of: 'spores', n: 3, r: 1.1, R: 2.8, high: 3.2, tell: 1.15, dmg: .85, poison: true, end: 'seeds', clip: 'cast', c: [.80, .92, .66], d: [.24, .27, .15] },
  root_lines: { shape: 'trio', of: 'chains', l: 10, w: .5, v: 17, fan: 33, tell: 1.15, dmg: 1.1, bleed: true, clip: 'measure', c: [.66, .62, .56], d: [.18, .17, .16] },               // three lines, none of them straight
  root_plumb: { shape: 'rain', of: 'metal', n: 8, r: 1.2, R: 5.2, gap: .2, tell: 1.15, dmg: 1.2, quake: .4, clip: 'plumb', c: [.50, .50, .54], d: [.14, .14, .16] },                      // what hangs straight comes down straight
  root_row: { shape: 'wall', of: 'roots', w: 4.4, thick: .8, v: 3.4, far: 9, tell: 1.35, dmg: 1.2, knock: 7, clip: 'plant', c: [.44, .29, .18], d: [.14, .085, .05] },                  // he plants a hedge, and it comes to you
  root_voices: { shape: 'call', of: 'cloth', call: ['v_root_lost', 2], most: 2, tell: 1.0, clip: 'cast' },
  root_arc: { shape: 'beam', of: 'light', l: 8.5, w: .7, sweep: 230, dur: 2.7, tell: 1.4, dmg: .75, clip: 'arc', c: [1.15, 1.45, 1.05], d: [.34, .42, .30] },                             // with the dividers, all the way round
});
export const FOES = foes({
  v_root_monk: { name: 'Rootweft Monk', role: 'grunt', acts: ['root_weft'], voice: 'root_monk', hits: ['atk', 'atk2'] },
  v_root_worm: { name: 'Corridor Worm', role: 'heavy', acts: ['root_burrow'], voice: 'root_worm', r: .8, pace: 0, tall: 1.0 },
  v_root_lost: { name: 'Lost One', role: 'runner', acts: ['root_borrow'], voice: 'root_lost', r: .6, life: 1.1, blow: .75 },
  v_root_mole: { name: 'Blind Mole Deacon', role: 'heavy', acts: ['root_furrow'], voice: 'root_mole', r: .8 },
  v_root_spit: { name: 'Seed Spitter', role: 'caster', acts: ['root_sow'], voice: 'root_spit', r: .7, pace: 0, life: 1.15 },
  v_root_sexton: { name: 'The Sexton of False Angles', title: 'He has measured you. It will not fit', role: 'guardian', acts: ['root_lines', 'root_plumb', 'root_row', 'root_voices', 'root_arc'], stages: [0, 0, 1, 1, 2], tall: 1.4, r: 1.0, voice: 'root_sexton', stands: 30 },
}, DEEDS);
// ---- by hand: how the deacon digs; and the sexton's four trades: he snaps the chain, he lets the plumb line fall, he plants, he draws a circle
const O = [0, 0, 0];
const dig = deed(1.9, [[.62, 'whoosh'], [1.08, 'cast'], [1.10, 'thud']], [
  [.30, { root: [0, .02, -.06], hips: [-8, 0, 0], spine: [-6, 0, 0], chest: [-12, 0, 0], neck: [-10, 0, 0], head: [-14, 0, 0], arms: [.62, .62, .42], fores: [.20, .92, .30], hands: [-.1, .6, .8] }, 'o'],
  [.80, { root: [0, .04, -.10], hips: [-12, 0, 0], spine: [-8, 0, 0], chest: [-16, 0, 0], neck: [-10, 0, 0], head: [-18, 0, 0], arms: [.50, .80, .20], fores: [.12, .96, .10], hands: [-.2, .5, .8] }],
  [1.08, { root: [0, -.34, .22], hips: [34, 0, 0], spine: [18, 0, 0], chest: [20, 0, 0], neck: [-12, 0, 0], head: [-16, 0, 0], arms: [.40, -.70, .60], fores: [.10, -.80, .60], hands: [0, -.6, .8], kL: [.08, 0, .30], kR: [.10, 0, -.26] }, 'i'],
  [1.34, { root: [0, -.30, .12], hips: [26, 0, 0], spine: [12, 0, 0], chest: [10, 0, 0], neck: [-10, 0, 0], head: [-10, 0, 0], arms: [.92, -.36, .20], fores: [.90, -.10, .40], hands: [.6, .1, .8], kL: [.08, 0, .28], kR: [.10, 0, -.24] }, 'o'],
]);
const measure = deed(1.8, [[.9, 'whoosh'], [1.12, 'cast']], [
  [.34, { root: [0, -.06, -.06], hips: [4, -24, 0], chest: [8, -26, 0], head: [6, 26, 8], aR: [.70, -.10, .70], fR: [-.50, .10, .86], aL: [.55, -.10, .82], fL: [-.62, .10, .78] }, 'o'],
  [.84, { root: [0, -.12, -.14], hips: [6, -38, 0], chest: [10, -40, 0], neck: [0, 22, 0], head: [4, 40, 12], aR: [.96, .10, -.26], fR: [.90, .30, -.30], aL: [.40, .05, .92], fL: [.05, .10, .99] }],
  [1.10, { root: [0, -.16, .26], hips: [14, 30, 0], chest: [18, 34, 0], neck: [0, -16, 0], head: [6, -20, -10], aR: [.10, .10, .99], fR: [-.10, .06, .99], aL: [.96, -.06, -.26], fL: [.92, .20, -.34], kL: [.05, 0, -.34], kR: [.06, 0, .44] }, 'i'],
  [1.36, { root: [0, -.14, .24], hips: [12, 28, 0], chest: [16, 32, 0], head: [6, -18, -10], aR: [.16, .02, .98], fR: [-.04, .02, .99], aL: [.94, -.12, -.30], fL: [.90, .14, -.40], kL: [.05, 0, -.32], kR: [.06, 0, .42] }],
]);
const plumb = deed(2.0, [[.95, 'whoosh'], [1.15, 'cast']], [
  [.40, { root: [0, .02, 0], hips: [-4, 0, 0], chest: [-10, 0, 0], neck: [-12, 0, 0], head: [-18, 0, 14], aL: [.46, .74, .48], fL: [.10, .96, .24], aR: [.60, -.60, .40], fR: [.10, -.40, .90] }, 'o'],
  [.96, { root: [0, .05, 0], hips: [-6, 0, 0], chest: [-14, 6, 0], neck: [-14, 0, 0], head: [-22, 0, -16], aL: [.30, .90, .30], fL: [.02, .99, .10], aR: [.66, -.56, .34], fR: [.16, -.40, .88] }],
  [1.15, { root: [0, -.12, .04], hips: [8, 0, 0], chest: [14, 0, 0], neck: [6, 0, 0], head: [16, 0, 0], aL: [.70, .10, .70], fL: [.50, -.40, .76], aR: [.70, -.50, .30], fR: [.30, -.40, .84] }, 'i'],
  [1.50, { root: [0, -.10, .03], hips: [6, 0, 0], chest: [10, 0, 0], head: [12, 0, 6], aL: [.72, .02, .68], fL: [.54, -.44, .70] }],
]);
const plant = deed(2.0, [[.9, 'whoosh'], [1.24, 'cast'], [1.26, 'thud']], [
  [.42, { root: [0, .02, -.08], hips: [-6, 10, 0], chest: [-12, 14, 0], head: [-6, 0, 0], aR: [.40, .74, .50], fR: [-.10, .92, .36], hR: [0, -.95, .3], aL: [.36, .60, .70], fL: [-.40, .70, .56] }, 'o'],
  [.96, { root: [0, .05, -.10], hips: [-8, 10, 0], chest: [-16, 14, 0], head: [-10, 0, 0], aR: [.36, .84, .36], fR: [-.14, .96, .20], hR: [0, -.98, .2], aL: [.30, .70, .62], fL: [-.42, .80, .42] }],
  [1.24, { root: [0, -.30, .20], hips: [26, 0, 0], spine: [10, 0, 0], chest: [22, 0, 0], head: [-10, 0, 0], aR: [.30, -.40, .86], fR: [-.10, -.60, .78], hR: [0, -1, .1], aL: [.28, -.36, .88], fL: [-.40, -.50, .76], kL: [.06, 0, .36], kR: [.08, 0, -.28] }, 'i'],
  [1.56, { root: [0, -.28, .18], hips: [24, 0, 0], spine: [8, 0, 0], chest: [20, 0, 0], head: [-6, 0, 0], aR: [.30, -.42, .84], fR: [-.10, -.62, .76], hR: [0, -1, .1], aL: [.28, -.38, .86], fL: [-.40, -.52, .74], kL: [.06, 0, .34], kR: [.08, 0, -.26] }],
]);
const arc = deed(4.6, [[1.2, 'whoosh'], [1.4, 'cast'], [2.4, 'whoosh'], [3.4, 'whoosh']], [
  [.6, { root: [0, -.10, -.06], hips: [6, -30, 0], chest: [10, -30, 0], head: [8, 20, 0], aR: [.90, .20, .30], fR: [.70, .50, .50], aL: [.80, .10, .60], fL: [.50, .10, .86] }, 'o'],
  [1.35, { root: [0, -.12, .02], hips: [8, -34, 0], chest: [12, -34, 0], neck: [0, 14, 0], head: [8, 18, 0], aR: [.96, .16, .10], fR: [.92, .30, .20], aL: [.40, .05, .92], fL: [.05, .02, 1] }, 'i'],
  [2.7, { root: [0, -.12, .04], hips: [8, 0, 0], chest: [12, 0, 0], head: [8, 0, 10], aR: [.96, .10, -.10], fR: [.94, .26, .05], aL: [.20, .05, .98], fL: [0, .02, 1] }, 'l'],
  [4.0, { root: [0, -.12, .02], hips: [8, 34, 0], chest: [12, 34, 0], neck: [0, -14, 0], head: [8, -18, 0], aR: [.92, .10, -.30], fR: [.90, .26, -.20], aL: [.16, .05, .98], fL: [0, .02, 1] }, 'l'],
]);
export const moves = people({
  v_root_monk: { gait: 'shuffle', idle: 'pray', R: 'sickle', atk: 'hew', atk2: 'sweep', cast: 'throw', weight: 1, feel: 'lax', skirt: 1, hurts: 'crawl', rise: 'claw', die: 'knees' },
  v_root_mole: { gait: 'wade', idle: 'weary', atk: 'maul', atk2: 'claw', cast: 'push', dig, weight: 2, feel: 'fat', skirt: 1, hurts: 'heavy', rise: 'heave', die: 'front' },
  v_root_sexton: { gait: 'stride', idle: 'watch', R: 'shovel', L: 'free', atk: '~knee+~war2@.83', atk2: 'thrust', cast: '~gather+~exalt@.93', measure, plumb, plant, arc, arms2: 1, boss: 1, weight: 1, feel: 'loose', hurts: 'stiff', rise: 'throne', falls: 'S2 S2,F F2,S2 S2', die: 'slow' },
}, quick({ v_root_worm: worm({ up: true, temper: 'heavy', weight: .9, atk: 'smash', atk2: 'bite', cast: 'gape', rise: 'ground' }), v_root_lost: crawler({ like: 'spider', temper: 'twitchy', atk: 'stab', atk2: 'pounce', cast: 'drum', rise: 'ground' }), v_root_spit: rooted({ like: 'pod', temper: 'calm', atk: 'lash', cast: 'spore', rise: 'ground' }) }));
export const VOICES = voices({ root_monk: 'man low hollow slow soft wood breath', root_worm: 'beast deep wet slow loud stone', root_lost: 'woman clean soft slow sobbing wood', root_mole: 'boar low wet quick breath', root_spit: 'toad wet quick wood', root_sexton: 'man high dry slow old metal chain' });
