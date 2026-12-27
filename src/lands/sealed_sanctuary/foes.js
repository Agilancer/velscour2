// Who was walled up in the Sealed Sanctuary, in the words of data/vale.js. Not one of them is met anywhere else. How they move: men.js, keepers.js, worm.js and saint.js; what their great blows
// do: deeds.js; the ink that gives back the last one killed: only.js.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const SEALED = {
  ink_hermit: foe('Ink-Faced Hermit', 52, 9, .42, 2.3, 15, 'inkhum', { blood: .9 }, [strike('inkpour', 1, 5.5, 7, 'inkpour', { r: 1.55, d: 3.2, hold: 4.2 }), blow('atk', 2, 90, 1.4)]),
  quill_scribe: foe('Six-Quill Scribe', 48, 9, .42, 2.5, 19, 'inkscratch', { keeps: 5.5, blood: .8 }, [strike('inkline', 2, 9.5, 5.5, 'inkline', { n: 3, l: 4.6, wait: .95 }), blow('atk', 2.1, 100, 1.3, { bleed: true })]),
  door_servitor: foe('Door Servitor', 150, 19, .66, 1.9, 34, 'inkdoorman', { heavy: 1.3, blood: 1.4 }, [strike('inkdoor', 0, 2.9, 6.5, 'inkdoor', { r: 3.4, arc: 110, hold: 1.5 }), blow('atk', 2.6, 100, 2, { knock: 3 })]),
  light_eater: foe('Light-Eater', 96, 14, .46, 2.2, 28, 'inksister', { glow: ['fire', .5], blood: .8 }, [strike('inksnuff', 1.5, 5.4, 8.5, 'inksnuff', { r: 5.6, arc: 78, hold: .75 }), blow('atk', 2.3, 95, 1.6, { burn: true })]),
  seal_bearer: foe('Seal-Bearer', 190, 21, .72, 1.8, 40, 'inkwaxen', { heavy: 1.5, blood: 1.6 }, [strike('inkseal', 1.5, 8.5, 7.5, 'inkseal', { n: 3, r: 1.3, wait: 1.25 }), blow('atk', 2.8, 120, 2.1, { knock: 5 })]),
  tongue_librarian: foe('Keeper of Tongues', 92, 13, .48, 2.6, 27, 'inkchoke', { blood: 1.2 }, [strike('inktongue', 2.2, 6.4, 6, 'inktongue', { l: 7, w: .42 }), blow('atk', 2.6, 85, 1.5, { bleed: true })]),
  book_worm: foe('Bookworm', 88, 13, .55, 3.1, 25, 'inkvellum', { blood: .7 }, [strike('inkleaves', 2.4, 8.5, 6.5, 'inkleaves', { n: 5, l: 8.5, v: 10 }), blow('atk', 2.5, 70, 1.5, { bleed: true })]),
  stair_saint: foe('The Saint Beneath the Black Stair', 6000, 30, 1.05, 2.2, 980, 'inksaint', { title: 'It was told to hold this up for an hour', boss: 1, tall: 1.35, heavy: 9, blood: 2.2, glow: ['blood', .3] }, [
    strike('inkread', -2, 12, 17, 'inkread', { l: 9.5, n: 3, turn: .58, hold: 2.7 }, { below: .34 }), strike('inkspiral', -2, 11, 15, 'inkspiral', { n: 20, prop: 'v_ink_step', gap: .13, wait: .95 }, { below: .67 }),
    strike('inkstair', 2.2, 11, 8.5, 'inkstair', { n: 8, prop: 'v_ink_step', step: 1.2, r: 1.0 }), strike('inkpalm', -2, 4.6, 5, 'inkpalm', { r: 1.75, d: 3.5 }), { ...blow('atk', 4, 130, 2.2, { knock: 5 }), range: [-2, 3.7] }]),                    // a hero may stand right under it: it knows how to deal with that
};
