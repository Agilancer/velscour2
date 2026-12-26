// The people of Thornwood Barrow (docs/briefs/lands_state.md): a wedding party closed in with its king, and what grew through them. Same shape as data/brood.js;
// their own deeds are in game/vale.js, their motion in anim/vale.js.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } });
const strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list }), THORN = 'v_thornspear';
export const VALE = {
  barrow_wight: foe('Barrow Wight', 44, 9, .44, 2.9, 11, 'barrow', { runs: .3, blood: .5 }, [strike('bind', 2, 8, 9, 'bind', { r: 2.3, wait: 1.05, prop: THORN }), blow('atk', 2.3, 110, 1.4), blow('atk2', 2.4, 70, 2.2, { bleed: true })]),
  thorn_hound: foe('Thorn Hound', 58, 11, .5, 4.2, 17, 'growl', { runs: .9, blood: 1.2 }, [strike('worry', 2.4, 6.5, 6, 'worry', { l: 6.6, back: 3.4 }), blow('atk', 2, 100, 1.05, { bleed: true }), blow('atk2', 2.1, 70, 1.7)]),
  briar_knight: foe('Briar Knight', 172, 18, .62, 2.2, 38, 'iron', { heavy: 1, blood: .8 }, [strike('tilt', 3, 10, 8, 'tilt', { l: 10, v: 13, hold: 3.6, prop: THORN }), blow('atk', 3.1, 60, 2.2, { knock: 4 }), blow('atk2', 2.8, 150, 3.1, { knock: 5 })]),
  veil_maid: foe('Veiled Maid', 52, 9, .42, 2.5, 22, 'whisper', { keeps: 6, blood: .9 }, [strike('shroud', 2, 9.5, 6.5, 'shroud', { v: 3.6, dur: 3.2, prop: 'v_veil' }), blow('atk', 1.9, 90, 1.5, { bleed: true }), blow('atk2', 2, 60, 2.4)]),
  cup_bearer: foe('Cup-Bearer', 62, 10, .45, 2.4, 22, 'guest', { keeps: 4.5, blood: 1.2 }, [strike('toast', 0, 9, 8.5, 'toast', { r: 6, k: .16, haste: 4.5, pool: 1.7 }), blow('atk', 2, 100, 1.8, { knock: 4 }), blow('atk2', 1.9, 70, 2.3)]),
  thicket_man: foe('Thicket Man', 205, 21, .85, 1.9, 44, 'wood', { heavy: 1, blood: .7 }, [strike('furrow', 2, 9, 7, 'furrow', { l: 9, n: 7, arc: 58, prop: THORN }), { clip: 'atk', range: [0, 2.9], cd: 3.2, slam: { r: 2.3, ahead: 1.9, knock: 7 } }, blow('atk2', 3.1, 170, 2.7, { knock: 5 })]),
  barrow_bridegroom: foe('The Barrow Bridegroom', 3100, 32, 1.25, 2.3, 860, 'groom', { title: 'The table is laid. He has kept her chair for nine hundred years.', boss: 1, heavy: 9, blood: 2.4, glow: ['blood', .35] }, [
    strike('hand', 0, 14, 13, 'hand', { dur: 2.8, r: 3.3 }, { below: .33 }), strike('ring', 0, 13, 12, 'wedding', { r: 5, wait: 2.1, prop: THORN }, { below: .66 }), strike('guests', 0, 14, 17, 'seated', { of: ['barrow_wight', 'cup_bearer', 'barrow_wight'], n: 3, max: 5, total: 12 }, { below: .66 }),
    strike('aisle', 3, 13, 9.5, 'aisle', { l: 13, w: 2.3, v: 15, prop: THORN }), strike('bouquet', 2, 13, 9, 'bouquet', { n: 7, r: 1.35, wide: 4.4 }, { below: .33 }), strike('toastall', 2, 12, 8, 'pledge', { n: 5, r: 1.5 }), { clip: 'atk2', range: [0, 4], cd: 4.4, slam: { r: 2.7, ahead: 2.9, knock: 7 } }, blow('atk', 4.7, 150, 2.5, { knock: 5, bleed: true })]),
};
// The people of the Forsaken Wilds: what lives there now that nobody mends the road. Their own deeds are in game/wilds.js, their motion at the end of anim/vale.js and in anim/wilds.js.
const leap = (clip, a, b, cd, r, knock) => ({ clip, range: [a, b], cd, leap: { r, knock } });
Object.assign(VALE, {
  moor_wolf: foe('Moor Wolf', 42, 10, .46, 4.4, 12, 'wolf', { runs: 1, blood: 1.1 }, [leap('leap', 2.6, 6, 6.5, 1.2, 3), blow('atk2', 2.1, 70, 2.4, { bleed: true }), blow('atk', 2, 90, 1.3)]),
  goblin_drummer: foe('Goblin Drummer', 64, 9, .46, 3.1, 24, 'goblin', { keeps: 7, blood: 1 }, [strike('drum', 0, 13, 6.5, 'drum', { r: 9.5, n: 4, beat: .3, haste: 4.4 }), blow('atk', 2, 100, 1.7, { knock: 3 }), blow('atk2', 1.9, 70, 2.4)]),
  goblin_sapper: foe('Goblin Sapper', 48, 15, .44, 3.2, 22, 'goblin', { keeps: 5.5, runs: .6, blood: 1 }, [strike('satchel', 2.5, 10, 5.6, 'satchel', { r: 2.3, fly: .62, fuse: .95, burn: 3.2, prop: 'v_satchel' }), blow('atk', 1.9, 80, 1.6, { burn: true }), blow('atk2', 2, 60, 2.6, { knock: 6 })]),
  kobold_digger: foe('Kobold Digger', 60, 12, .44, 3.2, 20, 'kobold', { runs: .8, blood: .9 }, [strike('dig', 2.6, 11, 7.5, 'burrow', { v: 8.5, r: 1.7 }), blow('atk', 2.2, 80, 1.4, { bleed: true }), blow('atk2', 2.2, 60, 2.3, { knock: 3 })]),
  lost_pilgrim: foe('Lost Pilgrim', 88, 11, .44, 2, 21, 'pilgrim', { blood: .6 }, [strike('light', 2, 11, 8.5, 'wisp', { n: 2, v: 3.5, dur: 5.5, r: 1.35 }), blow('atk', 2.5, 100, 2), blow('atk2', 2.4, 150, 3, { knock: 5 })]),
  den_mother: foe('Den Mother', 235, 21, .82, 3.3, 50, 'mother', { heavy: 1, runs: 1, blood: 1.6 }, [strike('hunt', 1, 14, 11, 'hunt', { r: 17, l: 9, n: 2, of: ['moor_wolf'] }), leap('pounce', 3.2, 7.5, 7.5, 1.9, 7), blow('atk2', 2.7, 90, 3, { bleed: true, knock: 4 }), blow('atk', 2.9, 130, 1.9, { bleed: true })]),
  old_tuskfather: foe('Old Tuskfather', 4400, 34, 1.45, 2.6, 960, 'tusk', { title: 'Seven parishes have hunted him. He has brought three of the hunters back.', boss: 1, heavy: 9, blood: 3, glow: ['blood', .3] }, [
    strike('ridden', 1, 16, 8.5, 'spearfall', { n: 4, r: 1.15, prop: 'v_boarspear' }, { below: .33 }), strike('plough', 2, 13, 9, 'plough', { l: 12, n: 9, r: 1.25, stay: 3.6 }, { below: .66 }), strike('charge', 3.4, 22, 9.5, 'stampede', { v: 14, l: 26, w: 1.5, stun: 2.7 }), strike('kick', 0, 3, 6.5, 'backhoof', { r: 3.4, arc: 100 }),
    { clip: 'atk2', range: [0, 3.4], cd: 4.8, slam: { r: 2.9, ahead: 2, knock: 7 } }, blow('atk', 4.6, 120, 2.6, { knock: 7, bleed: true })]),
});
