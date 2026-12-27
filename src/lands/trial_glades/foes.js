// Who waits in the Trial Glades: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js'; import { MAKE } from '../../anim/beasts.js';
const { K } = MAKE, VIOLET = { c: [1.5, .40, 2.4], d: [.10, .03, .16], edge: [1.6, .45, 2.6] }, GOLD = { c: [2.2, 1.4, .34], d: [.16, .10, .04], edge: [2.4, 1.5, .4] };
export const DEEDS = acts({
  trial_fang: { shape: 'dash', of: 'moon', l: 6.5, w: .6, v: 17, tell: .85, dmg: .7, bleed: 2 },                                                                       // a streak of light with teeth at the front of it
  trial_count: { shape: 'spots', of: 'stone', how: 'spiral', n: 9, r: .95, R: 4.2, gap: .13, tell: 1.0, dmg: .7, quake: .25, ...GOLD },                                // it counts, and wherever it counts something comes up
  trial_clasp: { shape: 'hook', of: 'wood', l: 6, w: .42, tell: .85, dmg: .65, slow: 40, pull: 6 },                                                                       // come here. There is still room inside
  trial_hoofs: { shape: 'path', of: 'spores', l: 8.5, w: .5, v: 10, bend: 1.5, stay: 3.4, tell: .8, dmg: .55, ...VIOLET },                                                 // where they have ridden, mushrooms come up, and one had better not step on them
  trial_weigh: { shape: 'swap', of: 'feathers', r: 1.9, delay: 1.15, tell: .8, dmg: .95, c: [.86, .92, 1.1] },                                                          // you in the one pan, he in the other; and then it tips
  trial_gaze: { shape: 'beam', of: 'moon', l: 9, sweep: 150, dur: 1.7, tell: 1.25, dmg: 1.2, freeze: .4, clip: 'gaze' },                                               // it turns its head, slowly, and looks
  trial_drop: { shape: 'leap', of: 'stars', r: 3.1, l: 8, high: 4.2, tell: 1.0, dmg: 1.6, knock: 9, quake: .6, clip: 'atk2' },                                          // for a moment there is nothing there but the light
  trial_howl: { shape: 'call', of: 'silk', call: ['v_trial_wolf', 2], most: 2, tell: 1.2, clip: 'howl', c: [.8, .9, 1.2] },                                            // the pack answers
  trial_eclipse: { shape: 'round', of: 'void', hole: 2.4, r: 8.2, tell: 1.9, dmg: 1.9, fear: .6, quake: .5, end: 'seeds', clip: 'howl' },                              // it shuts the eye. Stay close to it
});
export const FOES = foes({
  v_trial_wolf: { name: 'Moon Wolf', role: 'runner', blow: .8, acts: ['trial_fang'], voice: 'trial_wolf', glow: ['light', .7], r: .5 },
  v_trial_walker: { name: 'Walking Druid Stone', role: 'heavy', life: .6, blow: .85, acts: ['trial_count'], voice: 'trial_walker', glow: ['holy', .9], r: .85, blood: .2, pace: .85 },
  v_trial_wicker: { name: 'Withy Man', role: 'bruiser', blow: .62, acts: ['trial_clasp'], voice: 'trial_wicker', glow: ['poison', .6], life: .8 },
  v_trial_rider: { name: 'Fey Rider', role: 'runner', blow: .8, acts: ['trial_hoofs'], voice: 'trial_rider', glow: ['shadow', .7], r: .5, life: .9 },
  v_trial_scale: { name: 'The Weigher', role: 'caster', blow: .85, acts: ['trial_weigh'], voice: 'trial_scale', glow: ['light', .5], tall: 1.0 },
  v_trial_alpha: { name: 'The Moon-Eyed Alpha', title: 'There is no moon in the sky tonight. Look into its face', role: 'guardian', acts: ['trial_gaze', 'trial_drop', 'trial_howl', 'trial_eclipse'], stages: [0, 0, 1, 2], tall: 1.0, r: 1.35, voice: 'trial_alpha', glow: ['light', 1.0], stands: 50 },
}, DEEDS);
// ---- its own two: it looks along the ground from one side to the other; it sits up and sings
const HER = {
  gaze: K([[0, {}], [.7, { root: [0, -.18, -.20], hips: [-4, 0, 0], chest: [8, -14, 0], neck: [18, -26, 0], head: [6, -20, -8], jaw: 6 }], [1.25, { root: [0, -.22, -.16], hips: [-4, 0, 0], chest: [10, -20, 0], neck: [20, -34, 0], head: [4, -26, -10], jaw: 26 }], [2.0, { root: [0, -.20, -.10], hips: [-4, 0, 0], chest: [9, 2, 0], neck: [18, 2, 0], head: [4, 0, 0], jaw: 30 }], [2.75, { root: [0, -.18, -.12], hips: [-4, 0, 0], chest: [8, 20, 0], neck: [18, 34, 0], head: [4, 26, 10], jaw: 22 }], [3.2, {}]], { ev: [[.8, 'whoosh'], [1.25, 'cast']] }),
  howl: K([[0, {}], [.6, { root: [0, -.12, .06], hips: [4, 0, 0], chest: [6, 0, 0], neck: [22, 0, 0], head: [16, 0, 0], jaw: 0 }], [1.2, { root: [0, -.06, -.14], hips: [-10, 0, 0], chest: [-14, 0, 0], neck: [-34, 0, 0], head: [-38, 0, 0], jaw: 24 }], [2.1, { root: [0, -.05, -.16], hips: [-11, 0, 0], chest: [-15, 3, 0], neck: [-36, 6, 0], head: [-40, 4, 3], jaw: 30 }], [2.7, {}]], { ev: [[.7, 'whoosh'], [1.2, 'cast']] }),
};
export const moves = people({
  v_trial_walker: { gait: 'wade', idle: 'heavy', atk: 'stomp', atk2: 'slam', cast: 'push', weight: 2, feel: 'iron', hurts: 'stiff', rise: 'throne', die: 'front' },
  v_trial_wicker: { gait: 'puppet', idle: 'twitch', atk: 'claw', atk2: 'headlong', cast: 'stir', weight: 0, feel: 'loose', hurts: 'whip', rise: 'plank', die: 'side' },
  v_trial_scale: { gait: 'glide', idle: 'proud', atk: 'backhand', cast: 'raise', weight: 1, skirt: 1, hurts: 'guard', rise: 'throne', die: 'slow' },
}, quick({ v_trial_wolf: quad({ like: 'wolf', temper: 'twitchy', atk: 'bite', atk2: 'pounce', cast: 'pounce', speed: 6.4 }), v_trial_rider: quad({ like: 'rat', temper: 'mad', atk: 'ram', atk2: 'stomp', cast: 'spit', speed: 6.0 }), v_trial_alpha: quad({ like: 'wolf', temper: 'heavy', weight: 1, atk: 'bite', atk2: 'pounce', cast: 'howl', rise: 'sleep', clips: HER }) }));
export const VOICES = voices({ trial_wolf: 'hound high hollow quick bell', trial_walker: 'giant stone slow deep bell', trial_wicker: 'man dry wood breath hollow', trial_rider: 'ghost shrill quick bell clean', trial_scale: 'man deep clean slow metal', trial_alpha: 'hound deep loud slow bell stone' });
