// What stands under a hero who has not been made anew yet: a whole plain hero out of the two archives of the Universal Animation Library (Quaternius, CC0; tools/motion/ual_read.py), the same for every man and the same for every woman.
// It is a floor to stand on and nobody's own: whoever is made (src/anim/own/<class>.js) brings his own set and leaves it. tools/tests/anew.mjs says who still stands on it.
// Legs, hips and back are the recording's; where a weapon needs an arm the archives never recorded, the arm is told: [outwards, up, forwards], upper arm, forearm, hand.
import { act, D, hit, cast, O3 } from '../own/kit.js';
import { take, reel, fall, fist } from '../cuts.js';

/** The archives have no clips of their own for women: theirs are laid on her bones (the Female Mannequin), and that is a set of its own. The owner's list, 29 December 2026. */
export const WOMEN = new Set(['ranger', 'rogue', 'dragon_knight', 'carrion_witch', 'boomerang_knight']);
export const setOf = (k) => (WOMEN.has(k) ? 'ualf' : 'ualm');

const R = (aR, fR, hR) => ({ aR, fR, hR }), L = (aL, fL, hL) => ({ aL, fL, hL });
/** How each kind of weapon is carried while its bearer waits, walks and runs. */
const CARRY = {
  shield: { idle: 'idle-shield', ...R([.34, -.93, .02], [.10, -.16, .98], [.10, .40, .91]), ...L([.26, -.86, .44], [-.62, .10, .78], [-.2, .5, .84]), ...fist(70, 74) },
  spear: { idle: 'idle-shield', ...R([.42, -.80, -.42], [.10, -.04, .99], [.02, .16, .98]), ...L([.26, -.86, .44], [-.62, .10, .78], [-.2, .5, .84]), ...fist(70, 74) },
  one: { idle: 'idle-sword', ...R([.34, -.93, .06], [.10, -.20, .97], [.08, .30, .95]), ...L([.26, -.92, .28], [-.24, .06, .97], [0, .6, .8]), ...fist(16, 74) },
  staff: { idle: 'idle-torch', ...R([.42, -.86, .28], [.16, -.06, .98], [.03, 1, .06]), ...L([.26, -.92, .28], [-.24, .06, .97], [0, .6, .8]), ...fist(16, 74) },
  twin: { idle: 'idle', ...R([.36, -.93, -.04], [.14, -.50, .85], [.12, -.10, .98]), ...L([.36, -.93, -.04], [.14, -.50, .85], [.12, -.10, .98]), ...fist(74, 74) },
  great: { idle: 'idle-torch', ...R([.30, -.92, .24], [-.34, .10, .93], [.44, .82, .36]), ...L([.34, -.86, .38], [-.60, .06, .80], [0, .6, .8]), ...fist(76, 76) },
  bow: { idle: 'idle', ...L([.40, -.90, .16], [.10, -.40, .91], [-.24, .92, .30]), ...R([.32, -.94, .08], [.04, -.70, .71], [.04, -.80, .60]), ...fist(74, 24) },
  guns: { idle: 'idle-gun', ...R([.30, -.94, .14], [.04, -.24, .97], [.04, .10, .99]), ...L([.30, -.94, .14], [.04, -.24, .97], [.04, .10, .99]), ...fist(70, 70) },
  lute: { idle: 'idle', ...R([.50, -.80, .18], [-.62, -.12, .78], [-.7, -.1, .7]), ...L([.50, -.72, .48], [.18, .48, .86], [.2, .5, .8]), ...fist(50, 38) },
};
const HOLD = { shield: 'shield', spear: 'spear', off: 'one', caster: 'one', staff: 'staff', twin: 'twin', great: 'great', bow: 'bow', guns: 'guns', lute: 'lute', fists: 'staff', duel: 'one', iai: 'great' };

/** A deed out of one recording or several, the arms the recording's unless the weapon says otherwise. */
const clips = (s, hold) => {
  const m = (n) => `${s}/${n}`, held = /bow|guns|lute|staff|great/.test(hold), arms = held ? { keep: ['aR', 'fR', 'hR', 'aL', 'fL', 'hL'] } : hold === 'shield' || hold === 'spear' ? { keep: ['aL', 'fL', 'hL', 'sh'] } : {}, a = (n, at, ev, o) => act(m(n), at, ev, { home: D(Math.max(...ev.map((e) => e[0]), 0) + .22), ...arms, ...o });
  const shot = (o) => a('spell-shoot', [[0, 0], [.16, .10], [.50, .48]], cast(.16), o), C = {
    hurt: reel(m('hit-chest'), 0, .33, .9), hurt2: reel(m('hit-head'), 0, .43, 1), hurt3: reel('~' + m('hit-chest'), 0, .33, .9), hurtB: reel(m('hit-knock'), 0, .5, 1.3), hurtL: reel(m('hit-head'), 0, .43, 1), hurtR: reel('~' + m('hit-head'), 0, .43, 1),
    guard: take(m('block'), .05, .75, { rate: 1.5, ...arms }), die: fall(m('death'), 0, 2.35, .97), die2: fall('~' + m('death'), 0, 2.35, .97),
    pray: { ...take(m('kneel'), .1, 2.6, { out: .5, fade: .3 }), full: true }, wake: { ...take(m('rise'), .05, 1.5, { out: .4, fade: 0 }), full: true }, drink: a('drink', [[0, .1], [.7, 1.1]], [[.3, 'cast']]),
    cast: shot(), push: shot(), throw: a('throw', [[0, .12], [.20, .42], [.62, 1.1]], [[.08, 'whoosh'], [.20, 'throw']]), channel: { ...take(m('idle-spell'), 0, 2, { loop: true, ...arms }), ev: [[.1, 'cast']] },
    raise: a('spell-in', [[0, 0], [.34, .50], [.62, .52]], cast(.34, .2)), roar: a('spell-in', [[0, 0], [.30, .50], [.7, .52]], [[.2, 'roar'], [.3, 'cast']]), slam: a('cut-one', [[0, .1], [.32, .45], [.72, 1.1]], hit(.32)),
    dash: { ...take(m('sprint'), 0, .34, { ev: [[.02, 'whoosh']] }), fade: .05 }, leap: { ...act(m('leap-start'), [[0, .1], [.10, .30], [.50, 0, m('leap-land'), .80, .1], [.86, .5]], [[.10, 'jump'], [.44, 'whoosh']]), full: true, flat: true }, whirl: { ...take(m('cut-c'), .55, .75, { loop: true }), fade: .06 },
    stow: a('pickup', [[0, 0], [.42, .4], [.92, .83]], [], { turns: .42, stows: { R: [.28, .58], L: [.28, .58] }, keep: undefined, fade: .1, out: .2 }), fetch: a('pickup', [[0, .3], [.18, .42], [.58, .83]], [[.18, 'whoosh']], { turns: .18, fetches: { R: [.04, .34], L: [.04, .34] }, keep: undefined, fade: .1, out: .2 }),
  };
  if (/bow|guns|lute/.test(hold)) Object.assign(C, { swing1: shot(), swing2: shot(), swing3: shot() });
  else if (hold === 'spear') Object.assign(C, { swing1: a('punch-cross', [[0, 0], [.20, .20], [.62, .8]], hit(.20)), swing2: a('punch-cross', [[0, 0], [.22, .20], [.66, .8]], hit(.22)), swing3: a('punch-cross', [[0, 0], [.26, .20], [.74, .9]], hit(.26)) });
  else { const from = hold === 'twin' ? '~' : ''; Object.assign(C, { swing1: a('cut-a', [[0, .02], [.20, .23], [.36, 0, m('cut-a-rec'), .42, .1], [.74, .5]], hit(.20)), swing2: act(from + m('cut-b'), [[0, .02], [.22, .27], [.40, .52]], hit(.22), { home: .44, ...arms }), swing3: a('cut-one', [[0, .08], [.28, .43], [.76, 1.15]], hit(.28)) }); }
  return C;
};
/** What a skill of each kind looks like until its hero has one of his own for it. */
const kinds = (C) => ({ melee: [C.swing1, C.swing2, C.swing3], proj: C.cast, chain: C.push, beam: C.channel, aoe: C.slam, nova: C.roar, rain: C.raise, strike: C.raise, summon: C.raise, curse: C.push, cyclone: C.raise, orbit: C.raise, zone: C.slam, trap: C.throw, fissure: C.slam, wall: C.raise, dash: C.dash, whirl: C.whirl, buff: C.roar, heal: C.raise, corpse: C.push, blink: C.dash, leap: C.leap });

/** k: the class; hold: the style of heroes.js; mount: where his things hang when they are put away (travel.js). */
export function base(k, style, mounts) {
  const s = setOf(k), hold = HOLD[style], { idle, ...stance } = CARRY[hold], m = (n) => `${s}/${n}`, C = clips(s, hold), G = kinds(C), both = (w) => ({ arms: w, fores: w, hands: w });
  const go = (w) => ({ walk: { f: m(w), l: m('walk-left'), r: m('walk-right') }, run: { f: m('run'), l: m('run-left'), r: m('run-right') } });
  return {
    plain: true, stance, runPose: {}, gait: {}, soft: .3, clips: C, kinds: G, signs: { signature: C.raise, great: C.slam },
    moves: { idle: [m(idle)], ...go('walk'), keep: hold === 'one' || hold === 'shield' ? { right: [.6, .8, .8], left: hold === 'shield' ? 1 : [.5, .4, .3], hips: 0 } : both([1, .95, .9]) },
    peace: { mounts, stance: { hips: O3, spine: O3, chest: O3, neck: O3, head: O3, root: O3, ...fist(24, 24) }, gait: { carry: null, crouch: 0 }, moves: { idle: [m('idle')], ...go('walk-formal'), keep: null, up: null, add: null, over: null } },
  };
}
