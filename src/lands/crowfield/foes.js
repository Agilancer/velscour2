// Who gathers the harvest at the Crowfield of the Scarecrow Wedding, in the words of data/vale.js. Not one of them is met anywhere else. How they move: anim/crowfield.js; what
// their great blows do: game/crowfield.js; the fire in the stubble and the wedding itself: live/crowfield.js. `sly`: it hangs on its pole among the others until you have gone past.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const FIELD = {
  hired_man: foe('Hired Man', 46, 10, .42, 3.0, 13, 'chaffman', { runs: .7, sly: 1 }, [blow('atk', 2.1, 110, 1.3, { bleed: true }), blow('atk2', 2, 80, 1.8)]),
  sheaf_binder: foe('Sheaf Binder', 62, 9, .45, 2.4, 17, 'chaffwife', {}, [strike('truss', 2.6, 8.5, 6.5, 'truss', { l: 8.5, hold: 1.7 }), blow('atk', 2.4, 90, 1.5)]),
  crow_coat: foe('Crow Coat', 54, 9, .44, 2.6, 18, 'caws', { keeps: 4.5, blood: .7 }, [strike('sleeves', 2, 9, 5, 'sleeves', { l: 9.5, w: .85 }), blow('atk', 1.9, 90, 1.4)]),
  plough_ghoul: foe('Plough Ghoul', 128, 19, .62, 2.3, 30, 'clod', { heavy: 1, blood: 1.4 }, [strike('till', 3, 9.5, 7, 'till', { l: 9.5, v: 7.4, n: 7 }), blow('atk', 2.7, 100, 2.2, { knock: 4 })]),
  breaking_wheel: foe('Reaping Wheel', 96, 17, .72, 3.2, 26, 'hub', { runs: 1, blood: 1.3 }, [strike('bowl', 3, 12, 5.5, 'bowl', { l: 11, v: 10.5 }), strike('coin', 0, 3.4, 6, 'coin', { r: 2.35, dur: 2.2, v: 2.4 }), blow('atk', 2.3, 130, 1.9, { bleed: true })]),
  rook_nurse: foe('Rook Nurse', 58, 8, .44, 2.3, 21, 'caws2', { keeps: 6.5, blood: .8 }, [strike('eggs', 2.5, 10, 7, 'eggs', { n: 3, wait: 1.7, prop: 'v_rookegg' }), strike('mob', 2, 11, 9, 'mob', { dur: 3.2 }), blow('atk', 1.9, 70, 1.5, { bleed: true })]),
  straw_hound: foe('Straw Hound', 56, 11, .5, 4.4, 18, 'cur', { runs: 1, blood: .6, glow: ['fire', .4] }, [strike('lap', 2.4, 7.5, 7, 'lap', { r: 3.1, v: 8.4 }), strike('lash', 0, 2.2, 5, 'lash', { r: 2.3 }), blow('atk', 2, 90, 1.05, { burn: true })]),
  gleaner: foe('Gleaner', 84, 13, .48, 2.7, 24, 'thin', {}, [strike('swathe', 0, 4.2, 4.6, 'swathe', { r: 4.7, arc: 210 }), blow('atk', 2.9, 90, 1.5, { bleed: true }), blow('atk2', 2.7, 130, 2)]),
  walking_rick: foe('Walking Rick', 205, 23, .86, 1.9, 44, 'rick', { heavy: 1.4, blood: 1.5 }, [strike('smother', 1.2, 6.5, 8, 'smother', { r: 2.5 }), strike('forks', 3.5, 11, 6, 'forks', { n: 3, r: 1.05, prop: 'v_hayfork' }), blow('atk', 3, 140, 2.3, { knock: 5 })]),
  turnip_jack: foe('Turnip Jack', 66, 12, .46, 2.8, 22, 'jack', { runs: .5, glow: ['fire', .5] }, [strike('lob', 3, 11, 7.5, 'jackhead', { r: 1.35, prop: 'v_jackhead' }), blow('atk', 2, 100, 1.4, { knock: 3 }), blow('atk2', 1.8, 70, 1.2)]),
  // ---- the three of them have one life between them (live/crowfield.js)
  straw_groom: foe('The Scarecrow Wedding', 6200, 31, 1.1, 2.7, 880, 'groom2', { title: 'They have kept you a seat', boss: 1, tall: 1.2, heavy: 9, blood: 2.2, glow: ['fire', .3] }, [
    strike('home', 0, 12, 12, 'home', { n: 5, r: 4.6, of: ['straw_bride', 'straw_parson'] }, { below: .33 }), strike('swath', 3, 12, 7.5, 'swath', { l: 11, v: 6.4 }), strike('stooks', 2, 12, 9, 'stooks', { n: 6, prop: 'v_stook' }), { clip: 'atk2', range: [0, 3.8], cd: 4.6, slam: { r: 2.5, ahead: 2.6, knock: 7 } }, blow('atk', 4.3, 170, 2.5, { knock: 4, bleed: true })]),
  straw_bride: foe('The Bride of Straw', 6200, 22, .8, 3.0, 0, 'bride2', { tall: 1.26, heavy: 4, blood: 2 }, [
    strike('sickles', 2.5, 12, 6, 'sickles', { n: 5, arc: 86, l: 8.5 }), strike('train', 1.5, 10, 8.5, 'train', { l: 9, v: 8.5, hold: 3.2 }), blow('atk', 3, 120, 1.7, { bleed: true })]),
  straw_parson: foe('The Parson of Straw', 6200, 20, .8, 2.3, 0, 'parson', { tall: 1.14, heavy: 4, keeps: 4, blood: 1.6 }, [
    strike('banns', 2, 13, 8.5, 'banns', { r: 2.3, wait: 1.7, hold: 1.6 }), strike('amen', 0, 9, 7.5, 'amen', { n: 3, l: 10 }), blow('atk', 2.9, 100, 2)]),
};
