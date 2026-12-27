// Who works at Drownmill, in the words of data/vale.js. Not one of them is met anywhere else. How they move: motion.js; what their great blows do: deeds.js; the flour that hangs about them, and burns: only.js.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const MILL = {
  mill_ghast: foe('Flour Ghast', 50, 9, .42, 2.9, 15, 'millsigh', { runs: .6, blood: .7 }, [strike('millwhite', 1.2, 7, 7.5, 'millwhite', { r: 3.3, arc: 84, v: 7 }), blow('atk', 2.1, 110, 1.4, { bleed: true }), blow('atk2', 2, 90, 1.9)]),
  mill_sackman: foe('Sack Man', 74, 13, .50, 2.3, 18, 'millmuffle', { blood: 1.3 }, [strike('millflop', 1.4, 5.2, 6, 'millflop', { r: 1.75 }), blow('atk', 2, 80, 1.7, { knock: 4 }), blow('atk2', 2, 80, 1.5)]),
  mill_flathand: foe('Miller\'s Hand', 126, 19, .56, 2.4, 30, 'millgrunt', { heavy: 1, blood: 1.3 }, [strike('millslap', 0, 4.3, 5.2, 'millslap', { l: 4.6, w: .75, r: 1.9 }), blow('atk', 3.1, 150, 2.3, { knock: 5 })]),
};
