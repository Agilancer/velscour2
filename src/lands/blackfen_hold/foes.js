// Who keeps Blackfen Hold: a bare draft, three and the lamp that breathed.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, worm } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  moat_bowl: { shape: 'dash', of: 'moss', l: 6.5, w: 1.1, v: 9, tell: 1.0, dmg: .65, knock: 5 },                                 // round as he is, he comes rolling
  moat_spit: { shape: 'bolt', of: 'water', n: 2, fan: 24, v: 8, l: 10, tell: 1.0, dmg: .5, slow: 25 },
  moat_snuff: { shape: 'spot', of: 'shadow', r: 1.7, tell: .95, dmg: .6 },
  moat_out: { shape: 'cone', of: 'fire', r: 6.5, dur: 1.2, tell: 1.25, dmg: 1.0, clip: 'cast', c: [1.9, .16, .24], d: [.5, .02, .05] },        // out
  moat_in: { shape: 'suck', of: 'void', r: 7.5, dur: 1.6, pull: 3, tell: 1.2, dmg: .8, c: [.8, .10, .16], d: [.10, .02, .04] },   // in
  moat_thread: { shape: 'beam', of: 'blood', l: 9, sweep: 100, dur: 1.8, tell: 1.3, dmg: .9 },                                   // it holds its breath, and there is one red thread
});
export const FOES = foes({
  v_moat_knight_m: { name: 'Mossed Knight', role: 'heavy', acts: ['moat_bowl'], voice: 'moat_knight', blow: .55, r: .7, blood: .8 },
  v_moat_eel: { name: 'Moat Eel', role: 'caster', acts: ['moat_spit'], voice: 'moat_eel', blow: .52, r: .55 },
  v_moat_snuffer: { name: 'Snuffer', role: 'grunt', acts: ['moat_snuff'], voice: 'moat_snuffer', blow: .52, r: .48 },
  v_moat_lantern: { name: 'The Lantern That Breathed', title: 'It was hung in the window to light the boats home', role: 'guardian', acts: ['moat_out', 'moat_in', 'moat_thread'], stages: [0, 1, 2], r: 1.1, voice: 'moat_lantern', glow: ['fire', .3], stands: 17.5, blow: .85 },
}, DEEDS);
export const moves = people({
  v_moat_knight_m: { gait: 'burden', idle: 'heavy', R: 'swing', L: 'shield', atk: 'chop', atk2: 'bash', cast: 'stir', weight: 2, feel: 'iron', hurts: 'load', rise: 'heave' },
  v_moat_snuffer: { gait: 'glide', idle: 'calm', R: 'staff', L: 'lamp', atk: 'thrust', atk2: 'sweep', cast: 'raise', weight: 0, feel: 'ghost', skirt: 1, hurts: 'stiff' },
  v_moat_lantern: { gait: 'drag', idle: 'sag', R: 'lamp', L: 'swing', atk: '~hew', atk2: '~sweep', cast: 'spread', weight: 2, feel: 'heavy', skirt: 1, boss: 1, rise: 'plank', hurts: 'heavy' },
}, quick({ v_moat_eel: worm({ like: 'eel', up: true, temper: 'calm', speed: 2.8, atk: 'bite', atk2: 'lash', cast: 'gape' }) }));
export const VOICES = voices({ moat_knight: 'giant deep hollow slow metal', moat_eel: 'snake wet deep water', moat_snuffer: 'man high soft breath bell', moat_lantern: 'giant deep slow loud breath glass' });
export const ONLY = rule({ breath: { kind: 'dark', of: 'water', every: 36, says: ['The hold breathes in. To a light!', 'The moat is over the wall', 'It breathes out'] } }, { says: ['It has taken its lung in its hand', 'It holds its breath'] });
