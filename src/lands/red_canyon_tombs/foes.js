// Who is about in the Red Canyon Tombs: a bare draft, three and the echo.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const CREAM = { c: [1.0, .74, .46], d: [.12, .20, .34] };
export const DEEDS = acts({
  gulch_drop: { shape: 'leap', of: 'stone', r: 1.3, l: 5, high: 3.2, tell: .9, dmg: .75, ...CREAM },
  gulch_cut: { shape: 'dash', of: 'hair', l: 7, w: .8, v: 13, tell: .8, dmg: .65, bleed: .3 },
  gulch_stamp: { shape: 'round', of: 'sand', r: 3.2, tell: 1.15, dmg: .85, knock: 4, ...CREAM },
  gulch_first: { shape: 'cone', of: 'smoke', r: 6, dur: .5, tell: 1.15, dmg: .7, push: 4, clip: 'cast', ...CREAM },
  gulch_second: { shape: 'ring', of: 'sand', r: 8.5, v: 5.5, gaps: 3, wide: 52, tell: 1.25, dmg: .9, clip: 'cast', ...CREAM },
  gulch_third: { shape: 'spots', of: 'shadow', how: 'chase', n: 4, r: 1.3, gap: .4, tell: 1.0, dmg: .85, clip: 'cast' },
});
export const FOES = foes({
  v_gulch_knee: { name: 'Knee Mummy', role: 'grunt', acts: ['gulch_drop'], voice: 'gulch_knee', blow: .55, r: .5 },
  v_gulch_jackal: { name: 'Rope Jackal', role: 'runner', acts: ['gulch_cut'], voice: 'gulch_jackal', blow: .55, r: .55 },
  v_gulch_keeper: { name: 'Bridge Keeper', role: 'heavy', acts: ['gulch_stamp'], voice: 'gulch_keeper', blow: .56, r: .75, blood: 1.3 },
  v_gulch_echo: { name: "The Canyon's Third Echo", title: 'It answers before you have asked', role: 'guardian', acts: ['gulch_first', 'gulch_second', 'gulch_third'], stages: [0, 1, 2], r: 1.0, voice: 'gulch_echo', stands: 17.5, blow: .74 },
}, DEEDS);
export const moves = people({
  v_gulch_knee: { gait: 'scuttle', idle: 'crouch', R: 'claws', L: 'claws', atk: 'claw', atk2: 'maul', cast: 'leap', weight: 0, feel: 'loose', hurts: 'whip', rise: 'claw' },
  v_gulch_keeper: { gait: 'burden', idle: 'heavy', R: 'maul', atk: 'slam', atk2: 'sweep', cast: 'stomp', weight: 2, feel: 'heavy', hurts: 'load', rise: 'heave' },
  v_gulch_echo: { gait: 'glide', idle: 'calm', R: 'claws', L: 'claws', boss: 1, arms2: 1, atk: 'rake', atk2: 'backhand', cast: 'scream', weight: 1, feel: 'ghost', skirt: 1, hurts: 'stiff', rise: 'plank' },
}, quick({ v_gulch_jackal: quad({ like: 'hound', temper: 'mad', speed: 5.2, atk: 'bite', atk2: 'pounce', cast: 'howl' }) }));
export const VOICES = voices({ gulch_knee: 'man dry high quick bone', gulch_jackal: 'hound dry hollow quick wind', gulch_keeper: 'giant deep slow rough stone', gulch_echo: 'choir hollow loud slow wind stone' });
// The bridges do not weigh anybody yet: that rule is not among the ready ones.
export const ONLY = rule({}, { says: ['The second echo is as loud as you are', 'The third one was here before you'] });
