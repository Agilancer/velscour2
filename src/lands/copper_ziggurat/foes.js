// Who works on the Ziggurat of the Sun: a bare draft, three and the seven poured into one.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, crawler } from '../../anim/quickbeasts.js';
const HOT = { c: [2.0, .82, .24], d: [.50, .16, .05], edge: [2.4, .8, .2] }, GREEN = { c: [.40, .95, .78], d: [.07, .22, .19] };
export const DEEDS = acts({
  zigg_shut: { shape: 'leap', of: 'metal', r: 1.4, l: 4.5, high: 1.2, tell: .9, dmg: .75, ...GREEN },
  zigg_charge: { shape: 'dash', of: 'bronze', l: 8, w: 1.2, v: 12, tell: 1.1, dmg: .8, knock: 5 },
  zigg_bow: { shape: 'pool', of: 'fire', r: 1.6, stay: 3, n: 1, tell: 1.05, dmg: .55, burn: .3, ...HOT },
  zigg_seven: { shape: 'spots', of: 'bronze', how: 'spiral', n: 7, r: 1.15, R: 4.5, gap: .2, tell: 1.15, dmg: .85, clip: 'cast', ...HOT },
  zigg_joints: { shape: 'cross', of: 'metal', l: 10, w: 1.0, n: 2, gap: .7, tell: 1.25, dmg: .9, burn: .4, clip: 'cast', ...HOT },
  zigg_cooling: { shape: 'ring', of: 'fire', r: 8.5, v: 5, gaps: 3, wide: 52, tell: 1.3, dmg: .9, clip: 'cast', ...HOT },
});
export const FOES = foes({
  v_zigg_cast: { name: 'Failed Cast', role: 'grunt', acts: ['zigg_shut'], voice: 'zigg_cast', blow: .55, r: .6, blood: .7 },
  v_zigg_bull: { name: 'Bronze Bull', role: 'heavy', acts: ['zigg_charge'], voice: 'zigg_bull', blow: .56, r: .9, blood: .8 },
  v_zigg_priest: { name: 'Crucible Priest', role: 'caster', acts: ['zigg_bow'], voice: 'zigg_priest', blow: .55, r: .5 },
  v_zigg_pharaoh: { name: 'The Copper Pharaoh', title: 'Seven kings, poured into one, and none of them agrees', role: 'guardian', acts: ['zigg_seven', 'zigg_joints', 'zigg_cooling'], stages: [0, 1, 2], r: 1.1, voice: 'zigg_pharaoh', stands: 17.5, blow: .74, glow: ['fire', .12] },
}, DEEDS);
export const moves = people({
  v_zigg_priest: { gait: 'shuffle', idle: 'pray', R: 'staff', atk: 'sweep', atk2: 'thrust', cast: 'kneel', weight: 0, feel: 'calm', skirt: 1, hurts: 'light' },
  v_zigg_pharaoh: { gait: 'march', idle: 'proud', R: 'low', L: 'swing', boss: 1, arms2: 1, atk: 'hew', atk2: 'backhand', cast: 'raise', weight: 2, feel: 'iron', hurts: 'stiff', rise: 'throne' },
}, quick({ v_zigg_bull: quad({ like: 'bull', temper: 'mad', weight: 1, speed: 3.8, atk: 'gore', atk2: 'ram', cast: 'stamp' }), v_zigg_cast: crawler({ like: 'hand', temper: 'heavy', speed: 3.4, atk: 'slam', atk2: 'stab', cast: 'drum' }) }));
export const VOICES = voices({ zigg_cast: 'engine low hollow slow metal', zigg_bull: 'beast deep hollow loud metal breath', zigg_priest: 'man rough low fire', zigg_pharaoh: 'choir deep hollow loud bell metal' });
export const ONLY = rule({ side: { kind: 'glare', of: 'metal', every: 36, dmg: .5, by: ['v_zigg_post', 'v_zigg_mould'], ...HOT, says: ['The sun comes round the corner. Into the shade', 'The metal burns', 'It is cold again'] } }, { says: ['He melts, and runs along the joints of the floor', 'Cast once more, and badly. Seven arms, and they are cooling'] });
