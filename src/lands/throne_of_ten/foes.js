// Who waits before the Throne of Ten Kings: a bare draft, three and the crown.
import { Color } from 'three';
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, worm } from '../../anim/quickbeasts.js';
const GOLD = { c: [1.8, 1.35, .45], d: [.42, .29, .08], edge: [2.3, 1.6, .4] }, ROSE = { c: [1.1, .72, .72], d: [.34, .16, .20], edge: [2.2, 1.0, 1.0] }, SILVER = { c: [.90, 1.05, 1.6], d: [.16, .22, .38], edge: [1.0, 1.4, 2.4] };
export const DEEDS = acts({
  tenfold_snatch: { shape: 'spot', of: 'chains', r: 1.3, tell: .95, dmg: .65, pull: 2.5 },
  tenfold_push: { shape: 'dash', of: 'cloth', l: 7, w: .9, v: 10, tell: 1.0, dmg: .7, knock: 3 },
  tenfold_sideways: { shape: 'cone', of: 'sand', r: 5, dur: .7, tell: 1.05, dmg: .7, push: 3 },
  tenfold_first: { shape: 'trio', of: 'salt', l: 9.5, w: .8, fan: 36, v: 10, tell: 1.15, dmg: .85, slow: 25, clip: 'cast', ...ROSE },
  tenfold_sixth: { shape: 'beam', of: 'light', l: 9, sweep: 100, dur: 1.8, tell: 1.35, dmg: .8, clip: 'cast', ...GOLD },
  tenfold_tenth: { shape: 'ring', of: 'moon', r: 8.5, v: 5, gaps: 3, wide: 52, tell: 1.3, dmg: .9, clip: 'cast', ...SILVER },
});
export const FOES = foes({
  v_tenfold_lid: { name: 'Hungry Lid', role: 'grunt', acts: ['tenfold_snatch'], voice: 'tenfold_lid', blow: .56, r: .65, blood: .8 },
  v_tenfold_queue: { name: 'Waiting Line', role: 'heavy', acts: ['tenfold_push'], voice: 'tenfold_queue', blow: .58, r: .7, blood: 1.3 },
  v_tenfold_wind: { name: 'King of the Fourth Hour', role: 'caster', acts: ['tenfold_sideways'], voice: 'tenfold_wind', blow: .57, r: .5 },
  v_tenfold_king: { name: 'The Ten, Who Share One Crown', title: 'It is his turn. It is always his turn', role: 'guardian', acts: ['tenfold_first', 'tenfold_sixth', 'tenfold_tenth'], stages: [0, 1, 2], r: 1.2, voice: 'tenfold_king', stands: 20, blow: .76 },
}, DEEDS);
export const moves = people({
  v_tenfold_wind: { gait: 'glide', idle: 'sway', R: 'staff', L: 'free', atk: 'mow', atk2: 'backhand', cast: 'spread', weight: 0, feel: 'ghost', skirt: 1, hurts: 'light' },
  v_tenfold_king: { gait: 'march', idle: 'proud', R: 'low', L: 'swing', boss: 1, arms2: 1, atk: 'hew', atk2: 'sweep', cast: 'raise', weight: 2, feel: 'heavy', skirt: 1, hurts: 'heavy', rise: 'throne' },
}, quick({ v_tenfold_lid: crawler({ like: 'chest', temper: 'mad', speed: 3.8, atk: 'bite', atk2: 'slam', cast: 'drum' }), v_tenfold_queue: worm({ like: 'centipede', temper: 'calm', weight: 1, speed: 3, atk: 'strike', atk2: 'crush', cast: 'rattle' }) }));
export const VOICES = voices({ tenfold_lid: 'stone low dry hollow quick', tenfold_queue: 'choir low dry quick breath', tenfold_wind: 'ghost high dry slow wind', tenfold_king: 'choir deep loud old bell' });
// The light belongs to whoever has the crown. On the ring road every gate gives another hour; on the dial the crown goes from the first king to the sixth to the tenth.
const HOURS = ['#f0c8c4', '#c8e0a0', '#ffb27c', '#c9b6f2', '#e8ecf0', '#ffdc90', '#dcd8b4', '#ff9470', '#a8ccb8', '#b8c8f4'].map((c) => new Color(c)), TURN = [0, 5, 9];
function crown(R, dt) {
  const { G } = R, L = G.stage?.moon, W = G.A.path || G.A.rooms, h = G.hero; if (!L || !h || !W?.length) return; let k = R.at ?? 0;
  if (G.boss && !G.boss.dead) k = TURN[Math.min(2, R.phase)]; else { let i = 0, d = 1e9; W.forEach((r, j) => { const q = Math.hypot(r.cx - h.x, r.cz - h.z); if (q < d) { d = q; i = j; } }); k = Math.min(9, Math.round(i / Math.max(1, W.length - 1) * 9)); } R.at = k; L.color.lerp(HOURS[k], Math.min(1, dt * 1.6));
}
export const ONLY = rule({ strikes: { kind: 'toll', of: 'coins', every: 38, n: 2, dmg: .45, ...GOLD, says: ['The hour is going to strike', 'The crown goes round', 'Whose turn is it?'] } }, { says: ['The crown goes to the sixth. It is noon', 'The crown goes to the tenth. It is midnight'], more: crown });
