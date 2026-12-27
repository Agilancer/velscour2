// Who works in the Bellfounder's Yard, in the words of data/vale.js. Not one of them is met anywhere else. How they move: motion.js; what their great blows do: deeds.js; the toll, and what the dead leave: only.js.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const YARD = {
  slag_man: foe('Slag Man', 74, 12, .50, 2.2, 21, 'bellfslag', { glow: ['fire', .5], blood: 1.1 }, [strike('pour', 1.6, 7, 6.5, 'bellfpour', { l: 7.2, w: .62, hold: 2.8 }), blow('atk', 2.3, 90, 1.7, { knock: 3 }), blow('atk2', 2.6, 110, 2.2)]),
  eleventh_harper: foe('Eleventh Harper', 58, 11, .46, 2.3, 24, 'bellfharp', { keep: 6.5, blood: .8 }, [strike('pluck', 2.4, 9.5, 5.2, 'bellfpluck', { l: 9.5, w: .44, gap: 1.55, late: .42 }), strike('noose', 3.4, 8, 7.5, 'bellfnoose', { l: 8.4, w: .5, pull: 2.8, slow: 40 }), blow('atk', 2.3, 110, 2.0, { knock: 5 })]),
  hung_clapper: foe('Hung Clapper', 66, 12, .52, 2.7, 22, 'bellfclap', { blood: 1.2 }, [strike('swing', 1.4, 6.2, 5.6, 'bellfswing', { r: 1.6, air: .48, max: 5.4, slow: 70 }), blow('atk', 1.9, 120, 1.7, { knock: 3 }), blow('atk2', 2.3, 150, 2.3, { bleed: true })]),
  rung_man: foe('Rung Man', 112, 15, .66, 1.7, 28, 'bellfrung', { heavy: 1.2, blood: 1.1 }, [strike('knell', 0, 5.2, 7.5, 'bellfknell', { r: 5.0, n: 3, gap: .385, slow: 34 }), blow('atk', 2.3, 90, 1.9, { knock: 4 }), { clip: 'heelrim', range: [0, 1.7], cd: 4.2, slam: { r: 1.45, ahead: .75, knock: 5 } }]),
};
