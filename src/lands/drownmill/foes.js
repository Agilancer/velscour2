// Who works at Drownmill, in the words of data/vale.js. Not one of them is met anywhere else. How they move: motion.js; what their great blows do: deeds.js; the flour that hangs about them, and burns: only.js.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const MILL = {
  mill_ghast: foe('Flour Ghast', 50, 9, .42, 2.9, 15, 'millsigh', { runs: .6, blood: .7 }, [strike('millwhite', 1.2, 7, 7.5, 'millwhite', { r: 3.3, arc: 84, v: 7 }), blow('atk', 2.1, 110, 1.4, { bleed: true }), blow('atk2', 2, 90, 1.9)]),
  mill_sackman: foe('Sack Man', 74, 13, .50, 2.3, 18, 'millmuffle', { blood: 1.3 }, [strike('millflop', 1.4, 5.2, 6, 'millflop', { r: 1.75 }), blow('atk', 2, 80, 1.7, { knock: 4 }), blow('atk2', 2, 80, 1.5)]),
  mill_flathand: foe('Miller\'s Hand', 126, 19, .56, 2.4, 30, 'millgrunt', { heavy: 1, blood: 1.3 }, [strike('millslap', 0, 3.5, 5.2, 'millslap', { l: 3.6, w: .75, r: 1.7 }), blow('atk', 3.1, 150, 2.3, { knock: 5 })]),
  mill_sieve: foe('Bolting Maid', 64, 11, .44, 2.6, 24, 'millriddle', { keeps: 5, blood: 1 }, [strike('millsift', 1, 8, 7, 'millsift', { r: 2.1, dur: .82 }), blow('atk', 2, 90, 1.7, { knock: 4 }), blow('atk2', 2, 80, 1.9)]),
  mill_sluicer: foe('Sluice Keeper', 188, 21, .66, 2.0, 42, 'millgargle', { heavy: 1.3, blood: 1.3 }, [strike('millsluice', 1.5, 8.5, 7.5, 'millsluice', { l: 10, w: 1.0, v: 11 }), blow('atk', 2.9, 100, 2.2, { knock: 8 })]),
  mill_stoneneck: foe('Stoneneck', 224, 25, .70, 1.9, 46, 'millstrangle', { heavy: 1.5, blood: 1.4 }, [strike('millbow', 0, 3.6, 6.5, 'millbow', { r: 1.7, ring: 4.2 }), blow('atk', 2.7, 130, 2.3, { knock: 6 })]),
  mill_eel: foe('Mud Eel', 60, 12, .46, 4.2, 20, 'milleel', { runs: 1, blood: 1.1 }, [strike('dive', 2.8, 11, 7, 'millslide', { r: 1.5, v: 8.5 }), { clip: 'atk2', range: [0, 2.2], cd: 4.4, hit: { arc: 300, r: 2.6, knock: 5 } }, blow('atk', 2.5, 60, 1.35, { bleed: true })]),
  mill_loaf: foe('Sunday Batch', 152, 15, .84, 2.3, 36, 'milldough', { heavy: 1.2, blood: 1.2 }, [strike('proof', 0, 4.4, 7.5, 'millrise', { r: 2.9 }), blow('atk2', 2.7, 130, 1.9), blow('atk', 2.8, 90, 2.6, { knock: 4 })]),
  // ---- he whom all the others are left over from
  mill_miller: foe('The Miller\'s Second Mouth', 10800, 30, 1.12, 2.2, 880, 'miller', { title: 'The first one says grace', boss: 1, glow: ['phys', 0], tall: 1.40, heavy: 9, blood: 2.4 }, [
    strike('millgorge', -9, 10, 14, 'millgorge', { r: 9, bite: 3.5, arc: 130, dur: 2.2, l: 7 }, { below: .66 }), strike('millfill', -9, 12, 19, 'millfill', { dur: 2.3 }, { below: .33 }), strike('millroll', 2, 12, 8.5, 'millroll', { l: 11, v: 8.5, w: .62, prop: 'v_mill_quern' }),
    strike('millcast', 2.2, 11, 7, 'millcast', { n: 3, r: 1.7 }), { clip: 'atk2', range: [-9, 3.8], cd: 5, slam: { r: 2.5, ahead: 2.5, knock: 7 } }, { ...blow('atk', 4.4, 170, 2.5, { knock: 5 }), range: [-9, 4.1] }]),
};
