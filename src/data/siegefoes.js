// The Unburied Company, who lie before Thornwick Motte: soldiers whom nobody came back to bury. Same shape as data/brood.js; their deeds are in game/siegedeeds.js, their bodies and what they carry
// in live/company.js. Every one of them has a piece of work in a siege, and does it whether the hero is there or not.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } });
const strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
export const SIEGEFOES = {
  uc_pikeman: foe('Unburied Pikeman', 46, 10, .42, 2.8, 11, 'rattle', { runs: .35, blood: .6 }, [strike('brace', 2.4, 5.4, 9, 'brace', { l: 4.6, hold: 1.6 }), blow('atk', 3.4, 30, 1.7, { knock: 2 })]),
  uc_footman: foe('Levy of the Dead', 40, 9, .44, 3, 9, 'rattle', { runs: .6, blood: .9 }, [blow('atk', 2.1, 90, 1.3, { knock: 2 }), blow('atk2', 2.2, 70, 2.1, { bleed: true })]),
  uc_pavise: foe('Pavise-Bearer', 150, 14, .62, 1.9, 34, 'iron', { heavy: 1, blood: .8 }, [strike('push', 0, 3, 6, 'push', { l: 3.2, w: 1.05 }), blow('atk', 2.5, 100, 2.4, { knock: 4 })]),
  uc_sapper: foe('Sapper', 48, 9, .44, 3.7, 20, 'husk', { runs: 1, blood: 1.3 }, [strike('mine', 0, 2.6, 60, 'mine', { r: 2.5, fuse: 3 }), blow('atk', 1.9, 80, 1.4, { bleed: true })]),
  uc_drummer: foe('Drummer', 78, 8, .44, 2.4, 26, 'rattle', { keeps: 6.5, blood: .6 }, [strike('step', 0, 16, 5.2, 'step', { r: 8 }), blow('atk', 2, 100, 2.2, { knock: 5 })]),
  uc_crossbow: foe('Crossbowman', 44, 11, .42, 2.5, 20, 'rattle', { keeps: 7, blood: .8 }, [strike('rank', 2, 12, 5.5, 'rank', { l: 12, w: .42, v: 17 }), blow('atk', 1.9, 70, 2)]),
  uc_banner: foe('Standard of the Unburied', 110, 11, .5, 2, 34, 'iron', { heavy: 1, blood: .7 }, [strike('muster', 0, 9, 11, 'muster', { r: 6 }), blow('atk', 2.7, 120, 2.2, { knock: 4 })]),
  uc_climber: foe('What Climbs', 56, 10, .5, 3.6, 18, 'growl', { runs: 1, blood: 1.3 }, [strike('haul', 1.4, 4.4, 7, 'haul', { l: 4.4, sec: 1.1, v: 3.4 }), blow('atk', 2, 100, 1.2, { bleed: true })]),
  uc_burning: foe('Thrown Corpse', 34, 11, .42, 4.2, 14, 'husk', { runs: 1, blood: 1.1, glow: ['fire', .4] }, [strike('clutch', .6, 3.4, 5, 'clutch', { r: 1.5 }), blow('atk', 1.9, 90, 1.5, { burn: true })]),
  uc_priest: foe('Chaplain of the Unburied', 210, 12, .5, 1.8, 60, 'choir', { keeps: 5, blood: .7, glow: ['cold', .4] }, [strike('raise', 0, 30, 2.8, 'raise', { n: 4 }), blow('atk', 2, 100, 2.6, { knock: 6 })]),
  uc_rider: foe('Dead Rider', 135, 15, .72, 4.6, 40, 'iron', { heavy: 1, runs: 1, blood: 1.4 }, [strike('ride', 3.2, 17, 2.6, 'ride', { l: 15, w: 1.0, v: 14 }), blow('atk', 2.4, 120, 1.9, { knock: 6 })]),
  uc_quiet: foe('The Quiet One', 260, 1, .42, 1.55, 90, 'whisper', { blood: .4, glow: ['cold', .5] }, [strike('knock', 0, 1.4, 1.2, 'knock', {})]),
  uc_marshal: foe('The Split-Plate Marshal', 2750, 31, 1.15, 2.3, 820, 'iron', { title: 'He was cut in half at the first siege. He has come to see why the second one takes so long.', boss: 1, heavy: 9, blood: 2.2, glow: ['fire', .4] }, [
    strike('spring', 2, 13, 5.2, 'spring', { r: 1.9 }, { below: .33 }), strike('flay', 0, 4, 6.5, 'flay', { n: 5, r: 3.1 }, { below: .33 }),
    strike('close', 0, 3.8, 9, 'close', { r: 4, arc: 110 }, { below: .66 }), strike('plant', 0, 16, 40, 'plant', {}, { below: .66 }),
    strike('volley', 0, 16, 13, 'volley', { r: 1.12, wait: 1.35 }), strike('ram', 2, 16, 10.5, 'ram', { w: 1.35, wait: 1.15, l: 13 }), blow('atk2', 4.6, 170, 4.2, { knock: 6 }), blow('atk', 4.4, 120, 2.6, { knock: 5, bleed: true })]),
};
/** The way each blow goes, in the words of anim/cuts.js: wind-up + blow @ the second it lands. No pair here is used by anybody else (tools/tests/siege.mjs looks). */
export const DEEDS = {
  uc_pikeman: { brace: 'lance+drive@.55', atk: 'rise+drive@.5' }, uc_footman: { atk: 'hack+chop@.5', atk2: 'cleave+rip@.62' }, uc_pavise: { push: 'hunch+~shoulder@.62', atk: 'sunder+hack@.72' }, uc_sapper: { mine: 'hopf+scoop@.42', atk: 'hopf+hook@.44' }, uc_drummer: { step: 'thump+gather@.5', atk: 'twin3+chop@.62' }, uc_crossbow: { rank: 'nock+lance@.95', atk: 'pommel+boot@.5' },
  uc_banner: { muster: 'vow+sunder@.85', atk: 'war2+sweep@.72' }, uc_climber: { haul: 'claw+pounce@.5', atk: 'maul+hook@.42' }, uc_burning: { clutch: 'scream+dive@.5', atk: 'claw+hook@.44' }, uc_priest: { raise: 'kneel+crown@.9', atk: '~toss+burst@.7' }, uc_quiet: { knock: '~jab@.6' },
  uc_marshal: { atk: 'war1+cleave@.95', atk2: 'cyclone+sweep@1.15', volley: 'exalt+cleave@1.1', ram: 'sunder+quake@1.05', close: 'flex+crown@1.05', plant: 'vow+plunge@1.1', spring: 'hunch+pounce@.62', flay: 'crown+rake@.6' },
};
