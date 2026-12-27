// Who lives in the altar: pilgrims, and what it made of them. Numbers for level 1, as in data/foes.js. How they move: motion.js; what their great blows do: deeds.js; the heart, and the lord of all of it: only.js.
// `sly`: it hangs under the vault, folded like a cloth, until somebody walks under it.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const MEAT = {
  tooth_pilgrim: foe('Tooth Pilgrim', 48, 10, .44, 3.0, 14, 'altarjaw', { runs: .6, blood: 1.2 }, [strike('snap', 0, 2.9, 5, 'altarsnap', { l: 3.1, w: 1.05 }), blow('atk', 2.1, 100, 1.3, { bleed: true }), blow('atk2', 2, 80, 1.7)]),
  kneeler: foe('Kneeler', 78, 12, .52, 1.8, 21, 'altarknee', { blood: 1.3 }, [strike('draw', 3.2, 9.5, 6.5, 'altardraw', { l: 9.5, hold: .9 }), blow('atk', 3.3, 110, 1.7, { knock: 2 }), blow('atk2', 3.1, 70, 2.1, { bleed: true })]),
  hand_of_hands: foe('Hand of Hands', 52, 11, .50, 4.2, 18, 'altarpalm', { runs: 1, blood: 1.2 }, [strike('clasp', 2.2, 7, 6, 'altarclasp', { r: 1.75, v: 8.6 }), blow('atk', 2, 90, 1.1)]),
  gut_thurifer: foe('Gut Thurifer', 92, 15, .50, 2.4, 26, 'altargut', { blood: 1.5 }, [strike('swing', 1.6, 5, 6.5, 'altarswing', { r0: 2.0, r: 4.4 }), blow('atk', 3.1, 80, 1.9, { knock: 4 }), blow('atk2', 2.2, 120, 2.2)]),
  font_belly: foe('Font Belly', 134, 18, .66, 1.9, 32, 'altarfont', { heavy: 1, blood: 1.6, keeps: 4.5 }, [strike('spew', 2.5, 9.5, 6, 'altarspew', { l: 9, arc: 66, n: 7 }), blow('atk', 2.5, 140, 2.2, { knock: 6 }), blow('atk2', 2.4, 90, 1.9)]),
  veil_of_skin: foe('Veil of Skin', 42, 9, .46, 3.3, 20, 'altarveil', { sly: 1, blood: .7 }, [strike('shroud', 1.5, 7, 6.5, 'altarshroud', { r: 1.5, hold: 1.15 }), blow('atk', 2.1, 110, 1.25, { bleed: true })]),
  shut_cantor: foe('Shut-Mouthed Cantor', 66, 10, .46, 2.1, 24, 'altarhush', { keeps: 6.5 }, [strike('psalm', 2.5, 11, 6.5, 'altarpsalm', { n: 4, r: 1.15, prop: 'v_altar_fang' }), blow('atk', 2, 90, 1.6)]),
  stitched_deacon: foe('Deacon of Three', 226, 23, .74, 1.8, 48, 'altarthree', { heavy: 1.5, blood: 1.8 }, [strike('litany', 0, 4.8, 7, 'altarlitany', { r: 5.2 }), blow('atk', 3.2, 130, 2.2, { knock: 5 }), blow('atk2', 3.4, 80, 2.5, { knock: 3, bleed: true })]),
  // ---- it has never moved from where it stands, and it has never had to
  meat_altar: foe('The Altar Beneath the Meat', 4000, 30, 2.4, 0, 980, 'altarlord', { title: 'It was fed. Now it is hungry.', boss: 1, heavy: 99, blood: 3, tall: 1, rooted: 1 }, [
    strike('heart', 0, 24, 15, 'altarheart', { n: 3 }, { below: .33 }), strike('gaze', 4, 24, 12, 'altargaze', { l: 24, arc: 104, w: .95, sec: 2.7 }, { below: .66 }), strike('tide', 5, 24, 13, 'altartide', { n: 5 }), strike('reach', 4, 24, 9, 'altarreach', { rows: 3 }), strike('tongue', 3.2, 10, 6, 'altartongue', { l: 9.5, w: 1.1 }), strike('bite', 0, 6.6, 4.4, 'altarbite', { r: 7.2, arc: 116 })]),
};
