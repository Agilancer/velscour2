// Who works in the Buried Observatory: a bare draft, three and the astronomer, as he was three breaths ago.
import { M } from '../../render/fx.js'; import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, roller } from '../../anim/quickbeasts.js';
const BRASS = { c: [1.3, .95, .40], d: [.34, .22, .07] }, RED = { c: [1.8, .22, .12], d: [.40, .04, .03], edge: [2.8, .5, .3] };
export const DEEDS = acts({
  azimuth_dome: { shape: 'leap', of: 'metal', r: 1.7, l: 5, high: 1.6, tell: 1.0, dmg: .85, stun: .3, ...BRASS },                    // half a dome comes down, with him or with you
  azimuth_burn: { shape: 'round', of: 'light', r: 4.4, hole: 2.0, tell: 1.1, dmg: .85, burn: .4, ...BRASS },                          // it burns at one distance only: go near
  azimuth_measure: { shape: 'trio', of: 'iron', l: 6.5, w: .45, v: 18, fan: 26, tell: 1.0, dmg: .7, bleed: .5 },
  azimuth_late: { shape: 'spots', of: 'stars', how: 'chase', n: 5, gap: .42, r: 1.35, tell: 1.2, dmg: .8, clip: 'cast', ...RED },       // where you were when the light set out
  azimuth_worlds: { shape: 'orbit', of: 'metal', n: 4, R: 4.2, stay: 4, tell: 1.25, dmg: .75, clip: 'cast', ...BRASS },
  azimuth_seen: { shape: 'line', of: 'lightning', l: 12, w: .9, tell: 1.15, dmg: 1.0, clip: 'cast', ...RED },
});
export const FOES = foes({
  v_azimuth_keeper: { name: 'Vault Keeper', role: 'bruiser', acts: ['azimuth_dome'], voice: 'azimuth_keeper', blow: .52, r: .6, blood: 1.2 },
  v_azimuth_golem: { name: 'Lens Golem', role: 'heavy', acts: ['azimuth_burn'], voice: 'azimuth_golem', blow: .54, r: .8, blood: .4 },
  v_azimuth_mantis: { name: 'Clock Mantis', role: 'runner', acts: ['azimuth_measure'], voice: 'azimuth_mantis', blow: .5, r: .65, blood: .5 },
  v_azimuth_echo: { name: "The Astronomer's Echo", title: 'You see him where he was', role: 'guardian', acts: ['azimuth_late', 'azimuth_worlds', 'azimuth_seen'], stages: [0, 1, 2], r: 1.0, voice: 'azimuth_echo', stands: 18, blow: .64, blood: 1.2 },
}, DEEDS);
export const moves = people({
  v_azimuth_keeper: { gait: 'burden', idle: 'crouch', R: 'low', atk: 'chop', atk2: 'bash', cast: 'slam', weight: 2, feel: 'iron', skirt: 1, hurts: 'guard' },
  v_azimuth_echo: { gait: 'stride', idle: 'watch', R: 'staff', L: 'book', atk: 'sweep', atk2: 'thrust', cast: 'raise', weight: 1, feel: 'calm', skirt: 1, boss: 1, rise: 'throne', hurts: 'stiff' },
}, quick({ v_azimuth_golem: roller({ like: 'wheel', temper: 'heavy', speed: 3.4, atk: 'ram', atk2: 'spin', cast: 'shake' }), v_azimuth_mantis: crawler({ like: 'spider', temper: 'twitchy', speed: 4.2, atk: 'stab', atk2: 'pounce', cast: 'drum', lies: { give: { chest: [70, 40], head: [50, 50] } } }) }));
export const VOICES = voices({ azimuth_keeper: 'man deep hollow metal', azimuth_golem: 'engine low clean glass', azimuth_mantis: 'insect quick dry metal', azimuth_echo: 'ghost old slow bell metal' });
/** The red point: it goes where the hero goes, a step late, and everybody here looks at it and not at him. */
const point = (R, dt) => { const { G } = R, h = G.hero, m = R.red ||= G.fx.m.add({ type: M.ring, x: h.x, z: h.z, y: .075, r: .34, c: [2.6, .30, .16], a: .8, life: 0 }); if (!m) return; const k = 1 - Math.exp(-dt * 5); m.x += (h.x - m.x) * k; m.z += (h.z - m.z) * k; m.r = .34 + .05 * Math.sin(G.t * 6); };
export const ONLY = rule({ cranks: { kind: 'thing', of: 'metal', does: 'stun', by: ['v_azimuth_crank'], n: 9, r: 5.5, min: 3, last: 2.4, rest: 20, says: ['You turn the crank. They look elsewhere'], ...RED } }, { more: point, end: (R) => { if (R.red) R.G.fx.m.remove?.(R.red); R.red = null; }, says: ['He moves the planets', 'He takes his eyes off the dome'] });
