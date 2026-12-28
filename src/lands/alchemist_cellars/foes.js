// Who works in the Alchemists' Cellars: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler } from '../../anim/quickbeasts.js';
const BLUE = [.16, .34, 1.0], DEEP = [.03, .07, .32], RIM = [.6, 1.1, 2.8];
export const DEEDS = acts({
  retort_ladle: { shape: 'spots', of: 'oil', how: 'row', n: 4, r: 1.05, R: 5, gap: .16, tell: .8, dmg: .8, burn: 1, end: 'pool', stay: 2.4, c: [1.0, .46, .12], d: [.20, .07, .02], edge: [2.4, 1.0, .25] },          // a ladle of fire, thrown along the floor
  retort_uncork: { shape: 'round', of: 'gas', r: 3.1, hole: 1.15, tell: 1.15, dmg: 1.2, stay: 2.2, slow: 40, c: [.62, .34, .12], d: [.16, .07, .02], edge: [1.8, .9, .3], clip: 'cast' },                                       // he pulls the cork, and it goes over the heads of those who stand close to him
  retort_look: { shape: 'beam', of: 'light', l: 9, w: .42, sweep: 62, dur: 1.7, tell: .95, dmg: .85, c: BLUE, d: DEEP, edge: RIM },                                                                              // he holds one up, and where it looks it hurts
  retort_vat: { shape: 'wall', of: 'iron', w: 5.2, thick: .8, stay: 4.5, tell: .95, dmg: 1.0, knock: 4, c: [.34, .36, .42], d: [.10, .11, .14], clip: 'atk2' },                                                    // he sets it down. Nothing goes through lead
  retort_tip: { shape: 'pool', of: 'acid', r: 1.7, stay: 5, tell: .8, dmg: .8, slow: 25, c: BLUE, d: DEEP, edge: RIM, clip: 'cast' },                                                                                // the bench tips, and everything on it runs to you
  retort_damper: { shape: 'cross', of: 'stone', l: 8, w: 1.1, tell: 1.15, dmg: 1.3, knock: 7, quake: .5, c: [.62, .30, .18], d: [.20, .09, .06], clip: 'atk2' },                                                   // cold: it is only heavy
  retort_draught: { shape: 'ring', of: 'coals', r: 8, v: 5.0, gaps: 3, wide: 46, waves: 2, tell: 1.15, dmg: 1.1, burn: 1, clip: 'atk2' },                                                                           // the floor burns in rings
  retort_mouth: { shape: 'cone', of: 'fire', l: 6.5, wide: 58, dur: 1.3, tell: 1.1, dmg: 1.2, clip: 'cast' },                                                                                                    // it opens where the mended place is
  retort_slag: { shape: 'rain', of: 'metal', n: 9, r: 1.15, R: 6.5, gap: .15, tell: 1.0, dmg: 1.0, burn: 1, stay: 1.8, c: [1.6, .62, .16], d: [.34, .10, .03], edge: [2.6, 1.1, .3], clip: 'cast' },              // what is in the chimney comes down
  retort_breath: { shape: 'suck', of: 'ash', r: 6, dur: 2.2, pull: 2.6, tell: 1.3, dmg: 1.4, c: [.52, .56, .66], d: [.12, .13, .18], edge: RIM, clip: 'cast' },                                                      // he has stepped out, and takes a breath, and it is the last one for both of you
});
export const FOES = foes({
  v_retort_distiller: { name: 'Porcelain Distiller', role: 'caster', acts: ['retort_ladle'], voice: 'retort_distiller', blow: .85, glow: ['cold', .25] },
  v_retort_beggar: { name: 'Sealed-Flask Beggar', role: 'runner', acts: ['retort_uncork'], voice: 'retort_beggar', r: .42, pace: .9, blow: .8, blood: .6 },
  v_retort_broker: { name: 'Uncorked-Eye Broker', role: 'heavy', acts: ['retort_look'], voice: 'retort_broker', r: .58, life: .9 },
  v_retort_carrier: { name: 'Lead Carrier', role: 'guard', acts: ['retort_vat'], voice: 'retort_carrier', r: .62, pace: .8, life: 1.1 },
  v_retort_walker: { name: 'Walking Bench', role: 'bruiser', acts: ['retort_tip'], voice: 'retort_walker', r: .72, pace: 1.1, life: .9, blood: .5 },
  v_retort_kiln: { name: 'The Kiln Without a Door', title: 'The one success of forty years is inside it', role: 'guardian', acts: ['retort_damper', 'retort_draught', 'retort_mouth', 'retort_slag', 'retort_breath'], stages: [0, 0, 1, 1, 2], tall: 1.12, r: 1.15, voice: 'retort_kiln', stands: 28, glow: ['fire', .4] },
}, DEEDS);
export const moves = people({
  v_retort_distiller: { gait: 'glide', idle: 'calm', R: 'staff', L: 'claws', atk: 'backhand', atk2: 'thrust', cast: 'throw', weight: 1, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'plank', die: 'back' },
  v_retort_beggar: { gait: 'scuttle', idle: 'twitch', L: 'claws', R: 'claws', atk: 'claw', atk2: 'headlong', cast: 'spread', weight: 0, feel: 'lax', hurts: 'light', rise: 'claw', die: 'front' },
  v_retort_broker: { gait: 'stalk', idle: 'lean', R: 'lantern', L: 'claws', atk: 'claw', atk2: 'stab', cast: 'raise', weight: 1, feel: 'loose', skirt: 1, hurts: 'stiff', rise: 'drag', die: 'knees' },
  v_retort_carrier: { gait: 'burden', idle: 'weary', L: 'claws', R: 'claws', atk: 'shove', atk2: 'stomp', cast: 'push', weight: 2, feel: 'heavy', hurts: 'load', rise: 'heave', die: 'front' },
  v_retort_kiln: { gait: 'march', idle: 'heavy', L: 'claws', R: 'claws', atk: 'bash', atk2: 'slam', cast: 'spread', weight: 2, feel: 'iron', hurts: 'heavy', rise: 'heave', die: 'knees' },
}, quick({ v_retort_walker: crawler({ like: 'table', temper: 'mad', atk: 'slam', atk2: 'sweep', cast: 'flail' }) }));
export const VOICES = voices({ retort_distiller: 'man high clean slow glass breath', retort_beggar: 'crone wet quick water glass', retort_broker: 'man deep dry slow glass paper', retort_carrier: 'giant low rough slow metal', retort_walker: 'wood high quick glass water', retort_kiln: 'stone deep loud slow fire metal' });
