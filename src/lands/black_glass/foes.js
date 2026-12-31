// Who is about in the Black Glass Desert: a bare draft, three and the guard who was on watch when it fell.
import { M } from '../../render/fx.js'; import { MAKE } from '../../anim/beasts.js'; import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, worm } from '../../anim/quickbeasts.js';
const GREEN = { c: [.70, 1.35, .85], d: [.10, .24, .15], edge: [1.3, 2.4, 1.6] }, WHITE = { c: [1.4, 1.6, 1.45], d: [.30, .40, .34], edge: [2.2, 2.4, 2.2] };
export const DEEDS = acts({
  crater_sting: { shape: 'line', of: 'glass', l: 5.5, w: .5, v: 16, tell: .9, dmg: .8, bleed: .5, ...GREEN },
  crater_drive: { shape: 'wall', of: 'ash', w: 3.4, thick: .8, v: 5, far: 7, tell: 1.05, dmg: .75, burn: .4 },                       // he drives what is no longer there, and it comes
  crater_burst: { shape: 'spots', of: 'ice', how: 'strew', n: 5, R: 3.0, r: 1.1, gap: .12, tell: 1.05, dmg: .7, freeze: 0, slow: 20, ...GREEN },       // touch the tail, and it is everywhere
  crater_split: { shape: 'trio', of: 'glass', l: 9, w: .8, fan: 40, tell: 1.2, dmg: .85, clip: 'cast', ...GREEN },
  crater_seven: { shape: 'bolt', of: 'nails', n: 7, fan: 150, waves: 2, gap: .5, v: 9, l: 10, tell: 1.2, dmg: .7, clip: 'cast', ...GREEN },
  crater_tick: { shape: 'ring', of: 'light', r: 9, v: 6, gaps: 3, wide: 50, tell: 1.3, dmg: .9, clip: 'cast', ...WHITE },                   // the white ring is in him now
});
export const FOES = foes({
  v_crater_scorpion: { name: 'Glass Scorpion', role: 'runner', acts: ['crater_sting'], voice: 'crater_scorpion', blow: .48, r: .7, blood: .6 },
  v_crater_drover: { name: 'Cinder Drover', role: 'caster', acts: ['crater_drive'], voice: 'crater_drover', blow: .5, r: .5, blood: .6 },
  v_crater_tear: { name: 'Glass Tear', role: 'heavy', acts: ['crater_burst'], voice: 'crater_tear', blow: .54, r: .8, blood: .5 },
  v_crater_guard: { name: 'The Obsidian Guard', title: 'He was on watch when it fell', role: 'guardian', acts: ['crater_split', 'crater_seven', 'crater_tick'], stages: [0, 1, 2], r: 1.2, voice: 'crater_guard', stands: 18, blow: .68, blood: .8 },
}, DEEDS);
// the tail comes over the whole of it and unrolls: the sting is what arrives first
const STING = MAKE.K([[0, {}], [.24, { root: [0, -.06, -.16], hips: [-5, 0, 0], tail1: [-16, 0, 0], tail2: [-12, 0, 0], tail3: [-10, 0, 0], jaw: 16, pF: [.34, .34, .02] }, 'o'], [.40, { root: [0, -.10, -.22], hips: [-6, 0, 3], tail1: [-22, 0, 0], tail2: [-16, 0, 0], tail3: [-12, 0, 0], jaw: 26, pF: [.46, .42, .04] }], [.50, { root: [0, -.12, .18], hips: [13, 0, 0], tail1: [44, 0, 0], tail2: [4, 0, 0], tail3: [-22, 0, 0], tail4: [-40, 0, 0], jaw: 40, pF: [.50, .10, .20] }, 'i'], [.60, { root: [0, -.13, .19], hips: [14, 0, 0], tail1: [46, 0, 0], tail2: [6, 0, 0], tail3: [-24, 0, 0], tail4: [-36, 0, 0], jaw: 34, pF: [.48, .08, .20] }], [.84, { root: [0, -.10, .06], hips: [5, 0, 0], tail1: [18, 0, 0], tail2: [4, 0, 0], tail3: [-8, 0, 0], tail4: [-14, 0, 0], jaw: 16, pF: [.28, .10, .10] }], [1.25, {}]], { ev: [[.42, 'whoosh'], [.50, 'cast']] });
export const moves = people({
  v_crater_drover: { gait: 'stagger', idle: 'weary', R: 'swing', atk: 'lash', atk2: 'backhand', cast: 'throw', weight: 0, feel: 'loose', skirt: 1, hurts: 'whip', die: 'slow' },
  v_crater_guard: { gait: 'march', idle: 'guard', R: 'greatsword', atk: 'hew', atk2: 'sweep', cast: 'slam', weight: 2, feel: 'iron', skirt: 1, boss: 1, rise: 'plank', hurts: 'guard' },
}, quick({ v_crater_scorpion: crawler({ like: 'crab', temper: 'twitchy', speed: 4.4, atk: 'stab', atk2: 'sweep', cast: 'tailsting', clips: { cast: STING } }), v_crater_tear: worm({ like: 'leech', temper: 'heavy', atk: 'crush', atk2: 'lash', cast: 'spit' }) }));
export const VOICES = voices({ crater_scorpion: 'insect high clean glass quick', crater_drover: 'man hollow dry old fire', crater_tear: 'slime low clean slow glass', crater_guard: 'giant deep hollow slow glass metal' });
/** The tick: every twelve seconds one white ring runs outwards under the glass. It hurts nobody; it only says what time it is. */
const tick = (R, dt) => {
  const { G } = R, h = G.hero; R.next = (R.next ?? 5) - dt; if (R.next <= 0) { R.next = 12; const m = G.fx.m.add({ type: M.ring, x: h.x, z: h.z - .01, y: .05, r: .6, c: [1.0, 1.2, 1.08], a: .7, life: 2.6, fout: .9 }); if (m) R.white = { m, t: 0 }; }
  if (R.white) { R.white.t += dt; R.white.m.r = .6 + R.white.t * 5.2; if (R.white.t > 2.5) R.white = null; }
};
export const ONLY = rule({ crack: { kind: 'toll', of: 'glass', every: 44, first: .6, n: 2, gaps: 3, wide: 60, dmg: .5, says: ['It ticks. Stand on what is whole', 'The ring comes up through the cracks', 'It counts again'], ...WHITE } }, { more: tick, stages: { 2: ['crack'] }, says: ['He is three now', 'The tick calls them together'] });
