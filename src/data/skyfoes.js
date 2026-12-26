// Who comes over the rail in the Sky Lanes. Same shape as data/brood.js; their deeds are in game/skydeeds.js, their bodies and what they carry in live/pirates.js. None of them waits anywhere: they arrive by boat, on a
// rope, on wings, and what they do they do at the edge of something that has no floor under it.
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } });
const strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
const captain = (name, title, voice, o, ruse) => foe(name, 520, 15, .62, 3.0, 190, voice, { title, heavy: 1, blood: 1.5, chief: true, ...o }, [
  strike('ruse', 0, 16, 11, 'ruse', { kind: ruse }, { below: .82 }), strike('swing', 3.5, 13, 9, 'swing', { l: 12, w: 1.0 }), strike('pistol', 3, 13, 4.6, 'pistol', { l: 14, w: .30 }), strike('flourish', 0, 4.6, 5.2, 'flourish', { n: 3, l: 3.0 }), blow('atk', 2.7, 110, 1.7, { knock: 3, bleed: true })]);
export const SKYFOES = {
  ap_boarder: foe('Hook Boarder', 44, 9, .44, 3.3, 12, 'raider', { runs: .75, blood: 1.2 }, [strike('grapple', 3.4, 8, 8, 'grapple', { r: 1.45 }), blow('atk', 2.1, 90, 1.35, { bleed: true }), blow('atk2', 2.2, 70, 2.3, { knock: 4 })]),
  ap_glider: foe('Rag Glider', 40, 8, .46, 4.4, 18, 'scream', { runs: 1, blood: 1.1, flies: 1.9 }, [strike('swoop', 2.6, 12, 5.4, 'swoop', { l: 10, w: .8 }), strike('squib', 0, 9, 7, 'squib', { r: 1.35, wait: .95 }), blow('atk', 2, 90, 1.8, { bleed: true })]),
  ap_crow: foe('Storm Crow', 20, 6, .36, 5, 8, 'croak', { runs: 1, blood: .7, flies: 1.5 }, [strike('kindle', 0, 8, 6.5, 'kindle', { r: 1.05 }), strike('peck', 0, 3.6, 2.2, 'peck', { l: 3.4 }), blow('atk', 1.7, 90, 1.6)]),
  ap_monkey: foe('Powder Monkey', 38, 7, .40, 4.3, 18, 'growl', { runs: 1, blood: 1.3 }, [strike('powder', 0, 2.8, 60, 'powder', { r: 2.5, fuse: 2.4 }), blow('atk', 1.8, 80, 1.3, { bleed: true })]),
  ap_whaler: foe('Sky Whaler', 120, 13, .58, 2.3, 34, 'iron', { heavy: 1, blood: 1.3 }, [strike('harpoon', 3.2, 12, 6, 'harpoon', { l: 12, w: .36 }), blow('atk2', 3.3, 150, 3.6, { knock: 6 }), blow('atk', 3.0, 50, 2, { bleed: true })]),
  ap_flamer: foe('Flue Burner', 110, 9, .56, 2.2, 32, 'cough', { heavy: 1, blood: 1, glow: ['fire', .5] }, [strike('gout', 0, 5.2, 5.4, 'gout', { r: 5.6, arc: 38, sec: 1.35 }), blow('atk', 2.3, 100, 2.4, { knock: 5 })]),
  ap_ringer: foe('Boat Caller', 95, 9, .5, 2.2, 36, 'bell', { keeps: 6.5, blood: .9 }, [strike('hail', 0, 18, 9.5, 'hail', { n: 2 }), blow('atk', 2.2, 110, 2.4, { knock: 5 })]),
  ap_rook: captain('Captain Sable Vane', 'Warden of the Rookery', 'raider', {}, 'crows'),
  ap_bosun: captain('Bosun Grell Halfpint', 'Ringleader of the Red Rag', 'raider', {}, 'crew'),
  ap_stoker: captain('Stoker Grue', 'The Furnace-Fed', 'cough', { glow: ['fire', .5] }, 'rum'),
  ap_reckoner: foe('The Red Sky Reckoner', 2500, 26, 1.1, 2.5, 860, 'reckoner', { title: 'He has kept the books since the first ship went up', boss: 1, heavy: 9, blood: 2.4, glow: ['fire', .4] }, [
    strike('helm', 0, 40, 26, 'helm', { sec: 9 }, { below: .33 }), strike('hew', 0, 40, 200, 'hew', { sec: 10 }, { below: .66 }), strike('tally', 2, 16, 9, 'tally', { n: 5, r: 1.35 }), strike('signal', 0, 16, 12, 'signal', { n: 1 }),
    strike('fathom', 3.4, 12.5, 7, 'fathom', { l: 12, w: .85, wait: .55 }), strike('weigh', 0, 5.4, 6.6, 'weigh', { a: 2.3, b: 6.0 }), blow('atk2', 4.4, 170, 4.2, { knock: 7 }), blow('atk', 4.2, 110, 2.5, { knock: 5, bleed: true })]),
};
/** The way each blow goes, in the words of anim/cuts.js: wind-up + blow @ the second it lands. No pair here is used by anybody else (tools/tests/ship.mjs looks). */
export const DEEDS = {
  ap_boarder: { grapple: 'beckon+pounce@.62', atk: 'reap+lowcut@.44', atk2: 'pommel+heel@.52' }, ap_glider: { swoop: 'exalt+dive@.5', squib: 'heave+~toss@.42', atk: 'twin1+rake@.42' }, ap_monkey: { powder: 'dive+scoop@.40', atk: 'knee+claw@.42' },
  ap_whaler: { harpoon: 'heave+lance@.85', atk: 'knee+lance@.62', atk2: 'war3+sweep@.78' }, ap_flamer: { gout: 'brood+drive@.70', atk: 'sunder+boot@.62' }, ap_ringer: { hail: 'uplift+thump@.70', atk: 'cleave+maul@.62' },
  ap_rook: { ruse: 'crown+beckon@.8', swing: 'crown+bound@.55', pistol: 'hopb+jab@.62', flourish: 'lowcut+first@.42', atk: 'reap+first@.44' }, ap_bosun: { ruse: 'flex+roar@.8', swing: 'thump+pounce@.55', pistol: 'heave+jab@.62', flourish: 'hack+rip@.46', atk: 'cleave+hack@.52' }, ap_stoker: { ruse: 'brood+heave@.7', swing: 'hunch+bound@.55', pistol: 'scoop+jab@.62', flourish: 'fell+chop@.50', atk: 'cleave+fell@.58' },
  ap_reckoner: { atk: 'war1+sweep@.95', atk2: 'gyre+undertow@1.15', weigh: 'cyclone+wheel@1.1', fathom: 'uplift+lance@1.0', tally: 'hunch+quake@1.0', signal: 'warcry+cleave@1.05', hew: 'vow+chop@1.0', helm: 'gather+uplift@.9' },
};
