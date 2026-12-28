// Who is about in the Great Hunt: a bare draft, three and the beast.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, crawler } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  hunt_suck: { shape: 'spot', of: 'blood', r: 1.3, tell: .85, dmg: .7 },
  hunt_leap: { shape: 'leap', of: 'sand', r: 1.5, l: 7, high: 2, tell: .85, dmg: .8, c: [.84, .82, .72], d: [.34, .28, .36] },
  hunt_spear: { shape: 'line', of: 'bone', l: 8, w: .5, v: 16, tell: .95, dmg: .8 },
  hunt_gore: { shape: 'dash', of: 'moon', l: 11, w: 1.6, v: 11, tell: 1.3, dmg: 1.1, knock: 7, quake: .6, clip: 'cast' },
  hunt_crumbs: { shape: 'rain', of: 'stone', n: 9, r: 1.1, R: 6, gap: .16, tell: 1.15, dmg: .8, c: [.90, .88, .78], d: [.34, .30, .34] },
  hunt_howl: { shape: 'ring', of: 'shadow', r: 8, v: 5.5, gaps: 3, wide: 50, tell: 1.3, dmg: .9, clip: 'cast' },
});
export const FOES = foes({
  v_hunt_tick: { name: 'Moon Tick', role: 'swarm', acts: ['hunt_suck'], voice: 'hunt_tick', blow: .6, r: .5 },
  v_hunt_calf: { name: 'Brood Calf', role: 'runner', acts: ['hunt_leap'], voice: 'hunt_calf', blow: .62, r: .6 },
  v_hunt_hunter: { name: 'Carrion Hunter', role: 'bruiser', acts: ['hunt_spear'], voice: 'hunt_hunter', blow: .68, r: .55, blood: 1.2 },
  v_hunt_moon_eater: { name: 'The Moon-Eater', title: 'It has eaten the half of it, and it is not full', role: 'guardian', acts: ['hunt_gore', 'hunt_crumbs', 'hunt_howl'], stages: [0, 1, 2], r: 1.7, voice: 'hunt_beast', stands: 30, blow: .85 },
}, DEEDS);
export const moves = people({ v_hunt_hunter: { gait: 'stalk', idle: 'watch', R: 'spear', atk: 'thrust', atk2: 'sweep', cast: 'throw', weight: 1, feel: 'heavy', hurts: 'heavy' } }, quick({
  v_hunt_tick: crawler({ like: 'spider', temper: 'twitchy', speed: 4, atk: 'bite', atk2: 'stab', cast: 'spit' }), v_hunt_calf: quad({ like: 'stag', temper: 'mad', speed: 5, atk: 'gore', atk2: 'stomp', cast: 'stamp' }), v_hunt_moon_eater: quad({ like: 'stag', temper: 'heavy', weight: 1, speed: 3.8, atk: 'gore', atk2: 'stomp', cast: 'howl' }),
}));
export const VOICES = voices({ hunt_tick: 'insect high wet quick', hunt_calf: 'beast high wet sobbing', hunt_hunter: 'man deep rough dry bone', hunt_beast: 'beast deep hollow loud slow glass' });
export const ONLY = rule({ hunt: { kind: 'beast', of: 'moon', says: ['It stands there, and the moon is smaller', 'It knows that you are here', 'Off the trail!'] } }, { says: ['It has bitten off another piece', 'Now it is dark enough for it'] });
