// The host that never sits down, inside the walls of Sunscar: a bare draft, three and their general.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const BRAND = { c: [1.9, .62, .20], d: [.42, .12, .05] }, SLATE = { c: [.50, .60, .74], d: [.14, .17, .22] };
export const DEEDS = acts({
  redoubt_pitch: { shape: 'ward', of: 'cloth', less: .3, stay: 5, n: 2, tell: .9, ...SLATE },
  redoubt_charge: { shape: 'dash', of: 'bone', l: 8, w: 1.4, v: 11, tell: 1.2, dmg: .85, knock: 5 },
  redoubt_heads: { shape: 'bolt', of: 'bone', n: 2, fan: 18, v: 9, l: 11, tell: .95, dmg: .6 },
  redoubt_oath: { shape: 'cone', of: 'fire', r: 6, deg: 90, tell: 1.15, dmg: .95, burn: .4, clip: 'cast', ...BRAND },
  redoubt_brand: { shape: 'spots', of: 'metal', how: 'chase', n: 4, r: 1.25, gap: .38, tell: 1.0, dmg: .8, clip: 'cast', ...BRAND },
  redoubt_burnout: { shape: 'ring', of: 'ash', r: 8.5, v: 5.5, gaps: 3, wide: 52, tell: 1.3, dmg: .95, clip: 'cast', ...BRAND },
});
export const FOES = foes({
  v_redoubt_tentcoat: { name: 'Tent Coat', role: 'bruiser', acts: ['redoubt_pitch'], voice: 'redoubt_tentcoat', life: .5, blow: .54, r: .65 },
  v_redoubt_elephant: { name: 'Siege Elephant', role: 'heavy', acts: ['redoubt_charge'], voice: 'redoubt_elephant', blow: .55, r: 1.05, blood: 1.3 },
  v_redoubt_sling: { name: 'Sling Widow', role: 'caster', acts: ['redoubt_heads'], voice: 'redoubt_sling', blow: .54, r: .48 },
  v_redoubt_general: { name: 'The Oath-Brand General', title: 'He swore to walk until the wall is dust', role: 'guardian', acts: ['redoubt_oath', 'redoubt_brand', 'redoubt_burnout'], stages: [0, 1, 2], r: 1.05, voice: 'redoubt_general', stands: 17.3, blow: .74, glow: ['fire', .12] },
}, DEEDS);
export const moves = people({
  v_redoubt_tentcoat: { gait: 'march', idle: 'weary', R: 'low', atk: 'chop', atk2: 'shove', cast: 'spread', weight: 1, feel: 'heavy', skirt: 1, hurts: 'heavy' },
  v_redoubt_sling: { gait: 'stride', idle: 'sway', R: 'swing', atk: 'whirl', atk2: 'flick', cast: 'throw', weight: 0, feel: 'lithe', skirt: 1, hurts: 'light' },
  v_redoubt_general: { gait: 'march', idle: 'proud', R: 'maul', boss: 1, atk: 'hew', atk2: 'sweep', cast: 'stomp', weight: 2, feel: 'iron', hurts: 'heavy', rise: 'heave' },
}, quick({ v_redoubt_elephant: quad({ like: 'bull', temper: 'heavy', weight: 1, speed: 3.2, atk: 'gore', atk2: 'stomp', cast: 'roar', lies: { give: { neck: [14, 20], head: [10, 60] } } }) }));
export const VOICES = voices({ redoubt_tentcoat: 'man deep rough old wood', redoubt_elephant: 'beast deep loud hollow bone chain', redoubt_sling: 'woman high quick rough stone', redoubt_general: 'giant deep rough loud fire metal' });
export const ONLY = rule({ drum: { kind: 'thing', of: 'fire', does: 'wrath', n: 6, rest: 14, last: 12, gives: 45, says: ['You are the relief. The garrison has seen you'] } }, { says: ['He brands the ground you stand on', 'He burns out his own oath. The host sits down'] });
