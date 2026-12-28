// Who is buried in the Serpent Sepulcher, and does not lie still: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, roller, worm } from '../../anim/quickbeasts.js';
const PALE = [.55, 1.15, .72], DEEP = [.05, .20, .12], RIM = [.9, 2.3, 1.3], ROSE = [.85, .30, .27], WINE = [.22, .04, .05];
export const DEEDS = acts({
  throat_spit: { shape: 'bolt', of: 'acid', n: 3, fan: 30, v: 8.5, l: 10, tell: .75, dmg: .58, c: PALE, d: DEEP, edge: RIM },                                                                             // two fangs and what is between them: three of them, spread
  throat_strike: { shape: 'hook', of: 'teeth', l: 6.5, w: .55, gap: .2, tell: .85, dmg: .78, c: [.30, .62, .42], d: [.05, .15, .10] },                                                                  // the man stands still; the snake does not
  throat_rattle: { shape: 'ward', of: 'bone', less: 30, stay: 4.5, n: 5, tell: .9, more: (G, f) => { for (const u of G.foes) if (!u.dead && !u.asleep && !u.F.boss && Math.hypot(u.x - f.x, u.z - f.z) < 9) u.bless?.('rattle', 'speed', 32, 4.5); } },          // she turns her hips, and they all hurry
  throat_bite: { shape: 'leap', of: 'stone', r: 1.75, l: 7, high: 2.6, tell: .95, dmg: 1.09, quake: .4, c: [.24, .58, .42], d: [.06, .18, .13], edge: RIM },                                              // it looks for its other half in the floor, and you are standing on it
  throat_roll: { shape: 'dash', of: 'glass', l: 9, w: 1.0, v: 11, tell: .85, dmg: .74, knock: 5, stay: 0, c: [.22, .60, .42], d: [.05, .18, .12], edge: RIM },                                             // a piece of the floor gets up, and rolls
  throat_five: { shape: 'cone', of: 'gas', l: 7, wide: 54, dur: 1.4, tell: 1.1, dmg: .86, c: PALE, d: DEEP, edge: RIM, clip: 'cast' },                                                                       // out of five throats
  throat_coil: { shape: 'orbit', of: 'thorns', n: 5, R: 6, stay: 5.5, tell: 1.15, dmg: .7, c: [.26, .62, .42], d: [.05, .17, .11], edge: RIM, clip: 'atk2' },                                              // all of her, along the wall
  throat_sweep: { shape: 'round', of: 'ribs', r: 4.4, hole: 1.5, tell: 1.15, dmg: 1.01, knock: 8, clip: 'atk2' },                                                                                         // the tail goes round; close to her it passes overhead
  throat_brood: { shape: 'egg', of: 'flesh', call: ['v_throat_coiled', 1], n: 3, stay: 5, tell: 1.0, c: ROSE, d: WINE, clip: 'cast' },                                                                       // she has always got some with her
  throat_frost: { shape: 'spots', of: 'ice', how: 'spiral', n: 9, r: 1.15, R: 6.5, gap: .13, tell: 1.05, dmg: .78, freeze: 1, stay: 2.4, clip: 'cast' },                                                      // the dead one has opened its eyes: the only frost in the Fen
});
export const FOES = foes({
  v_throat_priest: { name: 'Serpent Priest', role: 'caster', acts: ['throat_spit'], voice: 'throat_priest', blow: .85 },
  v_throat_coiled: { name: 'Coiled Dead', role: 'grunt', acts: ['throat_strike'], voice: 'throat_coiled', r: .46, pace: .9, blow: .9, blood: .7 },
  v_throat_widow: { name: 'Rattle Widow', role: 'healer', acts: ['throat_rattle'], voice: 'throat_widow', r: .56, life: 1.2, blood: .6 },
  v_throat_idol: { name: 'Fang Idol', role: 'heavy', acts: ['throat_bite'], voice: 'throat_idol', r: .70, life: .9, blow: .9, blood: .3 },
  v_throat_mason: { name: 'Scale Mason', role: 'runner', acts: ['throat_roll'], voice: 'throat_mason', r: .50, life: .9, blow: .8, blood: .6 },
  v_throat_sister: { name: "Rimefork's Elder Sister", title: 'One of her has been dead for nine hundred years', role: 'guardian', acts: ['throat_five', 'throat_coil', 'throat_sweep', 'throat_brood', 'throat_frost'], stages: [0, 1, 0, 1, 2], tall: 1.0, r: 1.35, voice: 'throat_sister', stands: 28 },
}, DEEDS);
export const moves = people({
  v_throat_priest: { gait: 'glide', idle: 'sway', R: 'claws', L: 'claws', atk: 'claw', atk2: 'lunge', cast: 'spread', weight: 1, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'plank', die: 'knees' },
  v_throat_coiled: { gait: 'puppet', idle: 'slack', R: 'claws', L: 'claws', atk: 'maul', atk2: 'headlong', cast: 'shoot', weight: 1, feel: 'lax', hurts: 'light', rise: 'drag', die: 'front' },
  v_throat_widow: { gait: 'glide', idle: 'proud', R: 'claws', L: 'claws', atk: 'backhand', atk2: 'claw', cast: 'raise', weight: 1, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'plank', die: 'slow' },
}, quick({ v_throat_idol: crawler({ like: 'chest', temper: 'heavy', atk: 'bite', atk2: 'slam', cast: 'drum' }), v_throat_mason: roller({ like: 'ball', temper: 'mad', atk: 'ram', atk2: 'crush', cast: 'shake' }), v_throat_sister: worm({ like: 'snake', temper: 'calm', weight: 1, speed: 3.0, rear: 1, atk: 'strike', atk2: 'lash', cast: 'spit' }) }));
export const VOICES = voices({ throat_priest: 'snake deep slow breath', throat_coiled: 'man dry hollow slow breath bone', throat_widow: 'crone high dry bone quick', throat_idol: 'stone deep loud teeth', throat_mason: 'stone high quick glass', throat_sister: { kind: 'snake', pitch: .45, slow: 1.5, loud: 1.4, with: ['breath', 'bone', 'stone'] } });
