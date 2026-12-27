// Who was walled up in the Sealed Sanctuary, in the words of data/vale.js. Not one of them is met anywhere else. How they move: men.js, worm.js and saint.js; what their great blows
// do: deeds.js; the ink that gives back the last one killed: only.js.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const SEALED = {
  ink_hermit: foe('Ink-Faced Hermit', 52, 9, .42, 2.3, 15, 'inkhum', { blood: .9 }, [strike('inkpour', 1, 5.5, 7, 'inkpour', { r: 1.55, d: 3.2, hold: 4.2 }), blow('atk', 2, 90, 1.4)]),
  quill_scribe: foe('Six-Quill Scribe', 48, 9, .42, 2.5, 19, 'inkscratch', { keeps: 5.5, blood: .8 }, [strike('inkline', 2, 9.5, 5.5, 'inkline', { n: 3, l: 4.6, wait: .95 }), blow('atk', 2.1, 100, 1.3, { bleed: true })]),
  door_servitor: foe('Door Servitor', 150, 19, .66, 1.9, 34, 'inkdoorman', { heavy: 1.3, blood: 1.4 }, [strike('inkdoor', 0, 2.9, 6.5, 'inkdoor', { r: 3.4, arc: 110, hold: 1.5 }), blow('atk', 2.6, 100, 2, { knock: 3 })]),
  book_worm: foe('Bookworm', 88, 13, .55, 3.1, 25, 'inkvellum', { blood: .7 }, [strike('inkleaves', 2.4, 8.5, 6.5, 'inkleaves', { n: 5, l: 8.5, v: 10 }), blow('atk', 2.5, 70, 1.5, { bleed: true })]),
};
