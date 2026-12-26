// How the people of the lands beyond the temple move (data/brood.js says what they do). Nobody here walks, stands or strikes like anybody else: `go` is made of
// recordings (motion.js) with what is theirs laid over it, `do` of cuts (cuts.js): "wind-up+blow@seconds", ~ for the other hand.
import { cut, splice, take } from './cuts.js';
import { BROOD } from '../data/brood.js';
import { VALE } from '../data/vale.js';
import { VALE_WHO, VALE_DIE } from './vale.js';
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), ARM = { R: [0, .04, .999] };
const HOLD = { jet: 1, drain: 1, sweep: 1, whirl: 1, charge: 1, guard: 1 };                    // an attack that goes on: the body holds its shape as long as it lasts
/** "gather+maul@.6" as a clip whose moment is the attack's. */
function deed(spec, A) {
  const [how, at] = spec.split('@'), g = how.split('+'), b = g[g.length - 1], bare = (x) => x.replace('~', ''), S = A?.strike, as = !A ? 'hit' : A.boom ? 'boom' : A.wail ? 'scream' : A.hit || A.slam || A.leap || A.lash ? 'hit' : 'cast', o = { at: +at, mir: b[0] === '~', mir1: g[0][0] === '~', as };
  if (S && HOLD[S[0]]) { o.slow = .22; o.dur = (S[0] === 'charge' ? S[1].l / S[1].v : S[1].dur) + .12; } if (A?.leap) { o.flat = o.full = true; } const c = g.length > 1 ? splice(bare(g[0]), bare(b), o) : cut(bare(b), o); if (A?.leap) c.ev.unshift([.12, 'jump']); return c;
}
/** gait: speed of its walk, where it breaks into a run, how much sway, twitch, droop. */
const G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
const DIE = { third_pallbearer: ['dead/dying', .1, 3.3, 1.6], orchard_skin: ['beast/dying', .1, 3.4, 1.8], bone_matron: ['magic/react-death-backward', .15, 3.4, 1.9], kneeling_reliquary: ['sword/death2', .3, 3.7, 2.2], mortheus: ['dead/death', .1, 2.9, 1.4], hollow_abbot: ['great/death2', .1, 2.55, 1.7], spore_bride: ['magic/react-death-forward', .1, 3.4, 1.8], express_chief: ['great/death', .05, 2.35, 1.5], hammer_itself: ['bow/death-forward1', .1, 3, 1.6], ice_bride: ['bow/death-backward1', .1, 3, 1.5] };
// name: [gait, go, clips, armed?]
const WHO = {
  // the Gallows Road
  hook_pallbearer: [G(1.2, 6, { limp: .3, bob: 1.4 }), go('beast/breathing-idle', 'beast/walking', 'beast/run', { limp: .08, add: { chest: [14, 0, 0], neck: [10, 0, 0], head: [-8, 0, 0] }, rest: .8 }), { hook: 'sling+heave@.78', atk: 'gyre@.62', atk2: 'uplift+hack@.58' }, 1],
  rope_piper: [G(1.1, 6, { twitch: .5, loll: 14 }), go('magic/idle2', 'magic/crouch-walk-forward', 'magic/run-forward', { rest: .7, add: { neck: [12, 0, 14], head: [4, 0, 12] } }), { noose: 'beckon+uplift@.72', crows: 'twirl+exalt@.7', atk: 'flick+slapback@.46' }],
  hookjaw: [G(1.6, 3.4, { crouch: .06, twitch: .3 }), go('sword/crouching', 'plain/crouched-sneaking-left', 'plain/runningb', { over: { walk: 'plain/walkingb', w: .75 }, add: { chest: [10, 0, 0], head: [-10, 0, 0] } }), { steal: 'hopf+jab@.4', atk: 'pommel@.42', atk2: '~jab+first@.44' }, 1],
  red_bailiff: [G(1.4, 5), go(['axe/idle', 'axe/idle-looking1'], 'axe/walk-forward', 'axe/run-forward', { fidget: .3, rest: .85 }), { volley: 'nock+hurl@.62', writ: 'vow+ward@.66', atk: 'boot@.46' }, 1],
  flayed_watchman: [G(1.3, 4.6, { limp: .4, twitch: .7 }), go('great/idle2', 'great/walk', 'great/run', { limp: .05, add: { neck: [0, 0, 10], head: [0, 0, 14] } }), { toll: '~exalt@.6', charge: 'rise+slide@.7', atk: 'lance@.54' }, 1],
  third_pallbearer: [G(1.5, 7, { bob: 1.6, twist: .8 }), go('axe/unarmed-idle', 'beast/walking', 'beast/run', { rest: .55, limp: .05, over: { walk: 'dead/walk', w: .45 }, add: { chest: [14, 0, 0], neck: [12, 0, 6], head: [-10, 0, 8] } }), { hook: '~heave+sling@1.0', nooses: 'gather+crown@.95', call: 'thump+roar@.9', crows: 'flex+veil@.85', coffins: 'unearth+uplift@1.05', atk2: 'uplift+sunder@1.0', atk: 'war3@.92' }, 1],
  // the Weeping Orchard
  graft_man: [G(1.2, 3.6, { limp: .5, twitch: .8, loll: 8 }), go('dead/idle', 'dead/walk', 'dead/run', { limp: .09, over: { walk: 'axe/unarmed-walk-forward', w: .4 }, add: { chest: [0, 0, 8], neck: [0, 0, -14] } }), { fruit: '~toss@.6', atk: 'claw+heave@.46', atk2: '~hook@.44' }],
  root_crawler: [G(1.4, 2.8, { crouch: .10 }), go('sword/crouch-idle', 'beast/walking', 'dead/running-crawl', { add: { chest: [22, 0, 0], neck: [-10, 0, 0], head: [-14, 0, 0] }, rest: 1.3 }), { roots: 'scoop+quake@.66', atk: 'rake+claw@.42' }],
  thorn_midwife: [G(1.1, 6, { sway: 1.5 }), go('magic/idle', 'magic/walk-forward', 'magic/run-forward', { rest: .75, add: { chest: [6, 0, 0], neck: [10, 0, -8] } }), { mend: 'brood+crown@.72', wasps: 'gather+burst@.66', atk: 'flick+rake@.46' }],
  press_brute: [G(1.3, 6, { bob: 1.5 }), go('beast/idle2', 'axe/unarmed-walk-forward', 'axe/unarmed-run-forward', { limp: .06, add: { chest: [12, 0, 0] }, rest: .8 }), { atk: 'flex+maul@.82', barrel: 'warcry+heave@.8', atk2: '~gyre@.62' }, 1],
  pruner: [G(1.5, 4.4, { sway: 1.3 }), go('great/idle4', 'great/walk2', 'great/run', { add: { spine: [6, 0, 0], neck: [8, 0, 8] } }), { whirl: 'sweep+arc@.62', atk: 'kneecut@.52' }, 1],
  orchard_skin: [G(1.5, 7, { bob: 1.4 }), go('beast/idle', 'great/walk', 'beast/run', { rest: .5, add: { chest: [18, 0, 0], neck: [10, 0, 0], head: [-6, 0, 0] }, over: { walk: 'beast/walking', w: .6 } }), { charge: 'hunch+dive@1.0', roots: 'uplift+maul@.95', fruitfall: 'roar@.95', birth: 'kneel+unearth@1.1', wasps: 'brood+flex@.95', atk2: 'crush@1.0', atk: '~rake@.9' }],
  // the Charnel Vaults
  shroud_warden: [G(1.3, 6, { sway: 1.2, bob: .4 }), go('sword/idle3', 'sword/walk2', 'sword/run2', { rest: .6, add: { neck: [14, 0, 0], head: [6, 0, 0] } }), { blink: 'veil@.5', atk: 'reap@.5' }, 1],
  bone_tallyman: [G(1.1, 6, { crouch: .04 }), go('plain/idle2', 'plain/walkingb', 'plain/runningb', { rest: .8, add: { chest: [16, 0, 0], neck: [8, 0, 0] } }), { count: 'vow+flick@.68', beads: '~fling@.56', atk: '~pommel@.48' }],
  casket_hand: [G(1.4, 4, { limp: .25 }), go('axe/crouch-idle', 'axe/walk-forward', 'axe/run-forward', { limp: .04, add: { chest: [8, 0, -5] } }), { lid: '~shieldcut@.44', atk: 'cleave@.5', atk2: 'twin1+chop@.54' }, 1],
  loom_doll: [G(1.5, 3.8, { twitch: 1.4 }), go('plain/idle5', 'bow/walk-forward', 'magic/sprint-forward', { add: { head: [0, 0, 18], chest: [0, 0, -6] }, rest: 1.4 }), { thread: 'gather+shove@.6', needles: '~flick+toss@.52', atk: 'jab+~jab@.4' }],
  shelf_breaker: [G(1.2, 6, { bob: 1.8 }), go('beast/idle2', 'beast/walking', 'beast/run', { rest: .6, limp: .04, add: { chest: [16, 0, 0], head: [-10, 0, 0] } }), { bones: 'thump+~heave@.85', atk: 'crown+smash@.86', atk2: '~gyre@.72' }],
  bone_matron: [G(1.4, 7, { sway: 1.8, bob: .5 }), go(['magic/idle4', 'magic/idle2'], 'magic/crouch-walk-forward', 'magic/run-forward', { rest: .5, add: { chest: [16, 0, 0], neck: [14, 0, -10], head: [-10, 0, 0] } }), { thread: 'twirl+shove@.95', needles: 'sling+hurl@.85', loom: 'exalt+quake@1.0', call: 'brood@1.0', drain: 'beckon@.9', blink: 'veil@.6', atk2: 'uplift+rake@.92', atk: 'scoop+round@.85' }],
  // the Skull-Lined Catacombs
  grave_pike: [G(1.3, 5), go('great/idle5', 'great/walk', 'great/run', { add: { chest: [4, 0, 0] } }), { atk: 'drive@.56', atk2: 'rise+lance@.6' }, 1],
  spine_lancer: [G(1.5, 4.4), go('sword/idle2', 'sword/walk', 'sword/run', { add: { chest: [8, 0, 0] }, rest: 1.1 }), { charge: 'shoulder+drive@.66', atk: 'war2@.54' }, 1],
  slag_bone: [G(1.6, 3.6, { twitch: .9 }), go('sword/crouching2', 'sword/walk2', 'axe/run-forward', { limp: .05, add: { head: [0, 0, 10] }, rest: 1.2 }), { shards: 'hunch+veil@.62', atk: 'hew@.44', atk2: 'second+third@.48' }, 1],
  candle_lich: [G(1.0, 6, { bob: .3 }), go('magic/idle3', 'magic/walk-forward', 'magic/run-forward', { rest: .5, add: { neck: [6, 0, 0], head: [6, 0, 0] } }), { raise: 'gather+exalt@.85', flames: 'twirl+crown@.72', atk: 'burst@.52' }],
  bog_crown: [G(1.4, 5), go('great/idle3', 'great/walk2', 'great/run', { rest: .6, add: { chest: [-6, 0, 0], head: [6, 0, 0] } }), { wave: 'unearth+plunge@.9', atk2: 'cyclone@.7', atk: 'sunder@.62' }, 1],
  kneeling_reliquary: [G(1.2, 7, { bob: 1.7 }), go('sword/crouch-block-idle', 'beast/walking', 'beast/run', { rest: .4, add: { chest: [22, 0, 0], neck: [12, 0, 0] } }), { wave: 'exalt+smash@1.15', lights: 'kneel+vow@1.1', atk2: 'crown+maul@1.1', call: 'quake@1.0', skulls: 'uplift@1.1', shut: 'hunch@.7', beam: 'gather+flex@1.1', atk: '~rake+cleave@1.0' }],
  // the Moonlit Necropolis
  grave_lord: [G(1.5, 4.2, { sway: .5 }), go('sword/block-idle', 'sword/walk', 'sword/run2', { rest: .5, add: { spine: [-4, 0, 0] } }), { draw: 'unsheathe+scythe@.72', crescent: 'wheel@.62', atk: 'first+last@.54' }, 1],
  pale_dowager: [G(1.0, 6, { bob: .3, sway: 1.4 }), go('plain/idle3', 'plain/walking', 'plain/running', { rest: .6, add: { chest: [-5, 0, 0], head: [-6, 0, 6] } }), { drain: 'ward+beckon@.72', fan: '~veil+fling@.6', atk: '~flick+~rake@.5' }],
  night_wraith: [G(1.6, 3.6, { twitch: .4, bob: .3 }), go('dead/idle', 'plain/crouched-sneaking-right', 'dead/run', { over: { walk: 'magic/crouch-walk-forward', w: .8 }, rest: .5, add: { chest: [12, 0, 0], head: [-16, 0, 0] } }), { blink: 'scream@.48', atk2: 'rake+hook@.5', atk: '~claw@.4' }],
  tomb_shield: [G(1.2, 6, { bob: 1.2 }), go('sword/block-idle', 'sword/walk', 'sword/run', { keep: {}, limp: .03, rest: .7, add: { chest: [6, 14, 0] } }), { guard: '~bash@.46', bash: 'hunch+shoulder@.5', atk: 'fell@.54' }, 1],
  talon_monk: [G(1.7, 4, { crouch: .05 }), go('bow/unarmed-idle1', 'bow/walk-forward', 'bow/run-forward', { rest: 1.2 }), { leap: 'pounce@.72', atk: 'heel@.44', atk2: 'round@.42', atk3: 'knee+~hook@.4' }],
  mortheus: [G(1.6, 7, { sway: .8, bob: .4 }), go('great/idle', 'great/walk2', 'great/run', { rest: .42, add: { chest: [10, 0, 0], neck: [14, 0, 0], head: [8, 0, 0] } }), { whirl: 'war1+arc@.95', blink: '~veil@.6', scythes: 'exalt+twirl@.95', name: 'vow+beckon@.95', call: 'unearth@1.05', mow: 'sweep+kneecut@1.0', atk2: 'rise@.92', atk: 'sweep@.86' }, 1],
  // the Desecrated Cathedral
  censer_cantor: [G(1.2, 6, { sway: 1.2 }), go('magic/idle', 'magic/walk-forward', 'magic/run-forward', { rest: .6, add: { neck: [-12, 0, 0], head: [-16, 0, 0] } }), { smoke: 'scoop+heave@.68', note: 'exalt+shove@.6', atk: 'undertow@.54' }, 1],
  tallow_vicar: [G(1.0, 6, { limp: .4 }), go('plain/idle4', 'dead/walk', 'plain/running', { limp: .05, over: { walk: 'plain/walking', w: .55 }, rest: .6, add: { chest: [14, 0, 0] } }), { drip: 'uplift+toss@.72', atk: 'war1@.6' }, 1],
  incense_deacon: [G(1.4, 4.6), go('axe/idle', 'axe/walk-forward', 'axe/run-forward', { add: { chest: [6, 0, 0], neck: [6, 0, 0] } }), { breathe: 'hunch+roar@.7', atk: 'rip@.5', atk2: 'duo1+hack@.52' }, 1],
  red_cardinal: [G(1.1, 6, { bob: .3 }), go('magic/idle4', 'plain/walkingb', 'magic/run-forward', { rest: .5, add: { spine: [-3, 0, 0], head: [6, 0, 0] } }), { absolve: 'vow@.75', kneel: 'crown+quake@.78', atk: 'lance@.56' }, 1],
  glass_apostle: [G(1.1, 6, { twitch: .3 }), go('plain/idle', 'magic/walk-forward', 'magic/run-forward', { rest: .55, add: { chest: [-6, 0, 0], neck: [0, 0, 8] } }), { ray: 'gather+drive@.75', shatter: 'brood+burst@.66', atk: '~toss+claw@.48' }],
  cleaver_saint: [G(1.4, 6, { bob: 1.4 }), go(['axe/idle', 'axe/idle-looking2'], 'axe/unarmed-walk-forward', 'axe/run-forward', { fidget: .4, rest: .7, add: { chest: [8, 0, 0] } }), { whirl: 'duo2+gyre@.72', atk2: 'plunge@.9', atk: 'twin2+chop@.62' }, 1],
  hollow_abbot: [G(1.4, 7, { sway: 1.1 }), go('great/idle5', 'magic/walk-forward', 'magic/run-forward', { rest: .4, add: { chest: [8, 0, 0], neck: [16, 0, 0], head: [6, 0, 0] } }), { censer: 'scythe+heave@1.0', mass: 'kneel+exalt@1.1', smoke: 'scoop+burst@.95', call: 'crown@1.05', hymn: 'flex+twirl@1.0', chandelier: 'uplift+warcry@1.05', atk2: 'war2+sunder@1.0', atk: 'lowcut@.86' }, 1],
  // the Fungal Grotto
  truffle_man: [G(1.3, 3.8, { bob: 1.8 }), go('plain/idleb', 'plain/walkingb', 'plain/running', { limp: .05, add: { chest: [-4, 0, 0] }, rest: 1.1 }), { puff: 'stomp@.5', atk: '~maul@.5', atk2: 'smash@.56' }],
  spore_midwife: [G(1.0, 6, { sway: 1.8 }), go('plain/idle2', 'magic/walk-forward', 'magic/run-forward', { rest: .6, add: { chest: [-6, 0, 0], neck: [-10, 0, 0], head: [-6, 0, 0] } }), { birth: 'brood+scoop@.85', spit: 'bite+shove@.6', atk: '~hook+~claw@.5' }],
  cordyceps_keeper: [G(1.3, 4.6, { twitch: 1.1, loll: 14 }), go('dead/idle', 'dead/walk', 'dead/run', { limp: .06, add: { neck: [0, 0, 24], head: [0, 0, 16], chest: [0, 0, -8] } }), { stalks: 'unearth+quake@.7', atk: '~rake@.48' }],
  spore_bloat: [G(1.2, 3.4, { bob: 2, limp: .4 }), go('beast/breathing-idle', 'beast/walking', 'axe/unarmed-run-forward', { limp: .09, add: { chest: [-10, 0, 0] } }), { fuse: 'flex@1.05', atk: 'stomp@.5' }],
  veil_spinner: [G(1.5, 4.2, { sway: 1.6 }), go('bow/idle-03-examine', 'bow/walk-forward', 'bow/run-forward', { rest: .8, add: { chest: [16, 0, 0], neck: [-8, 0, 0] } }), { veil: 'fling+~fling@.6', lash: '~sling@.52', atk: 'flick+~claw@.42' }],
  spore_bride: [G(1.3, 7, { sway: 1.8, bob: .4 }), go('magic/idle2', 'plain/walking', 'magic/run-forward', { rest: .42, add: { chest: [-4, 0, 0], neck: [8, 0, 10], head: [0, 0, 8] } }), { toll: '~uplift+~pommel@1.0', spores: 'sling+toss@.95', breath: 'dive+scream@1.0', birth: 'gather+brood@1.1', swarm: 'twirl@1.0', ringspell: 'quake+exalt@1.1', atk2: '~heave+~chop@.95', atk: '~round@.86' }],
  // the Iron Express
  rail_raider: [G(1.5, 4.4, { bob: 1.3 }), go(['axe/idle', 'axe/idle-looking2'], 'axe/unarmed-walk-forward', 'axe/unarmed-run-forward', { fidget: .4, rest: 1.05, add: { chest: [7, 0, 0] } }), { keg: 'hunch+scoop@.7', atk: 'jab+~hook@.46', atk2: '~pommel+boot@.48' }],
  roof_runner: [G(1.7, 3.2, { crouch: .07, lift: .2, runLift: .34 }), go('sword/crouching', 'plain/crouched-sneaking-left', 'magic/sprint-forward', { rest: 1.15, over: { walk: 'plain/walkingb', w: .7 }, add: { chest: [12, 0, 0], head: [-12, 0, 0] } }), { over: 'hopb+spring@.42', atk: 'claw+~rake@.42', atk2: '~claw+rake@.44' }],
  coal_wraith: [G(1.4, 3.6, { twitch: 1.2, loll: 6 }), go('dead/idle', 'dead/walk', 'beast/run', { rest: 1.1, over: { walk: 'plain/walkingb', w: .35 }, add: { chest: [16, 0, 0], neck: [6, 0, 0], head: [-14, 0, 8] } }), { seep: 'gather+wail@.55', atk: '~rake+~claw@.46', atk2: 'maul+rake@.5' }],
  ember_stoker: [G(1.2, 6, { bob: 1.7, twist: .7 }), go('beast/breathing-idle', 'beast/walking', 'axe/unarmed-run-forward', { rest: .7, add: { chest: [18, 0, 0], head: [-12, 0, 0] } }), { shovel: 'gyre+heave@.92', atk: 'thump+maul@.84', atk2: '~heave+gyre@.68' }],
  dead_letter: [G(1.2, 5, { sway: 1.7, twitch: .4 }), go('magic/idle4', 'magic/crouch-walk-forward', 'dead/run', { rest: .65, add: { chest: [14, 0, 0], neck: [10, 0, 10], head: [0, 0, 10] } }), { post: 'brood+veil@.62', sealed: '~sling+~toss@.6', atk: 'rake+~hook@.5' }],
  ticket_conductor: [G(1.2, 6, { bob: .2, sway: .4 }), go('plain/idle3', 'plain/walking', 'plain/running', { rest: .35, add: { chest: [8, 0, 0], neck: [12, 0, 0], head: [6, 0, 14] } }), { punch: 'beckon+~pommel@.66', change: 'vow+twirl@.72', atk: '~jab+lance@.5' }],
  turnkey: [G(1.3, 6, { bob: 1.6, twist: .8 }), go('axe/unarmed-idle', 'axe/unarmed-walk-forward', 'beast/run', { rest: .5, add: { chest: [10, 0, 0], head: [-6, 0, 0] } }), { cage: 'uplift+chop@.95', ring: 'sling+cyclone@.85', call: 'thump+warcry@.9', atk2: 'crown+plunge@.95', atk: '~round+maul@.8' }],
  express_chief: [G(1.4, 7, { bob: 1.5, twist: .7 }), go(['axe/idle', 'axe/idle-looking1'], 'great/walk', 'great/run', { fidget: .3, rest: .42, over: { walk: 'beast/walking', w: .5 }, add: { chest: [6, 0, 0], head: [-4, 0, 0] } }), { stoke: 'warcry+uplift@1.1', piston: 'hunch+drive@.95', steam: 'thump+exalt@1.05', call: 'exalt+roar@1.05', brake: 'uplift+heave@1.0', door: '~sling+flex@1.05', volley: 'thump+sunder@1.1', atk2: 'crown+chop@1.05', atk: '~uplift+rake@.92' }],
  // the Infernal Forge
  forge_knight: [G(1.4, 5, { bob: 1.2 }), go('great/blocking', 'great/walk', 'great/run', { rest: .7 }), { charge: 'shoulder+slide@.7', atk2: 'arc@.58', atk: 'war2+war1@.56' }, 1],
  slag_giant: [G(1.1, 6, { bob: 1.8, twist: .8 }), go('beast/breathing-idle', 'dead/walk', 'beast/run', { rest: .5, over: { walk: 'beast/walking', w: .7 }, add: { chest: [12, 0, 0] } }), { spill: 'uplift+scoop@.85', atk: 'warcry+smash@.9', atk2: 'rake@.72' }],
  kiln_husk: [G(1.5, 3.6, { twitch: 1, limp: .3 }), go('dead/idle', 'axe/unarmed-walk-forward', 'axe/unarmed-run-forward', { limp: .06, add: { chest: [10, 0, 0], neck: [0, 0, 12] } }), { cough: 'hunch@.55', atk: '~claw+~maul@.44', atk2: 'jab+hook@.44' }],
  bellows_priest: [G(1.2, 5), go('bow/idle1', 'bow/walk-forward', 'bow/run-forward', { add: { chest: [6, 0, 0] } }), { pump: 'thump@.7', rivets: 'draw+hurl@.6', atk: '~boot@.48' }, 1],
  grate_belly: [G(1.3, 6, { bob: 1.6 }), go('beast/idle', 'beast/walking', 'beast/run', { rest: .65, add: { chest: [-10, 0, 0] } }), { open: 'hunch+flex@.8', coals: 'maul+heave@.8', atk: '~hook+rake@.64' }],
  cinder_widow: [G(1.4, 4.6, { sway: 1.6, bob: .3 }), go('magic/idle', 'magic/crouch-walk-forward', 'magic/sprint-forward', { rest: .7, add: { chest: [-6, 0, 0], head: [-8, 0, -8] } }), { embers: 'ward+fling@.6', ash: 'veil+crown@.6', atk: '~scoop+rake@.44' }],
  hammer_itself: [G(1.3, 7, { bob: 1.7, twist: 1 }), go('axe/idle', 'axe/walk-forward', 'axe/run-forward', { rest: .45, limp: .06, add: { chest: [12, 0, -6], neck: [10, 0, 0] } }), { atk2: 'uplift+cleave@1.1', ringing: 'exalt+chop@1.1', anvils: 'warcry@1.0', charge: 'gyre+drive@1.05', sparks: 'thump+quake@1.1', call: 'flex+warcry@1.05', whirl: 'fell+cyclone@1.05', atk: 'fell+gyre@.95' }, 1],
  // the Frozen Ossuary
  rime_bones: [G(1.4, 4.2, { twitch: .5 }), go('axe/block-idle', 'axe/walk-forward', 'axe/run-forward', { rest: .5, limp: .03, add: { chest: [6, 0, 6] } }), { atk: 'chop@.5', atk2: 'twin2@.46', atk3: 'twin3@.5' }, 1],
  breath_thief: [G(1.5, 4.4, { sway: 1.3, bob: .3 }), go('dead/idle', 'magic/walk-forward', 'magic/sprint-forward', { rest: .5, add: { chest: [10, 0, 0], neck: [-14, 0, 0], head: [-12, 0, 0] } }), { inhale: 'gather@.62', atk: 'claw+rake@.44' }],
  frost_lich: [G(1.0, 6, { bob: .2 }), go('magic/idle4', 'magic/walk-forward', 'magic/run-forward', { rest: .35, add: { spine: [-4, 0, 0], neck: [6, 0, 0] } }), { spires: 'crown+uplift@.8', halo: '~beckon+burst@.66', atk: 'toss+shove@.54' }],
  ice_ibex: [G(1.5, 5, { bob: 1.3 }), go('beast/idle2', 'beast/walking', 'beast/run', { add: { chest: [14, 0, 0], neck: [16, 0, 0], head: [-10, 0, 0] } }), { charge: 'hunch+shoulder@.74', atk2: 'exalt+maul@.78', atk: 'bite+rake@.56' }],
  snow_blind: [G(1.5, 4.6, { twitch: .5, weave: .12 }), go('beast/idle', 'dead/walk', 'dead/run', { over: { walk: 'beast/walking', w: .55 }, limp: .05, add: { head: [-18, 0, 10] } }), { drift: 'maul+shove@.72', howl: 'roar@.8', atk: '~smash+~rake@.56', atk2: 'claw+~maul@.56' }],
  ice_bride: [G(1.3, 7, { sway: 1.2, bob: .2 }), go('magic/idle3', 'plain/walking', 'magic/run-forward', { rest: .35, add: { neck: [10, 0, 0], head: [8, 0, -8] } }), { spires: 'kneel+uplift@1.05', breath: 'gather+scream@1.0', ice: 'burst+quake@.95', vows: 'crown+twirl@1.0', call: 'exalt@1.05', kiss: 'beckon+gather@.95', icefall: 'flex+exalt@1.05', atk2: 'scoop+~rake@.92', atk: 'veil+~round@.88' }],
};
Object.assign(WHO, VALE_WHO); Object.assign(DIE, VALE_DIE);                                       // Thornwood Barrow: anim/vale.js
const SPELL = { slapback: 'claw', draw: 'nock' };
export const DEEDS = Object.fromEntries(Object.entries(WHO).map(([k, w]) => [k, w[2]]));
/** The creature definitions, made from the lines above. `common(k, W, n)` gives a body the wincing, the ways of falling, and the climb out of the ground. */
export function broodOf(chains, common) {
  const out = {}; Object.entries(WHO).forEach(([k, [gait, moves, does, armed]], n) => {
    const F = BROOD[k] || VALE[k], clips = {}, of = (q) => F.do.find((A) => [A.clip].flat().includes(q)); for (const q in does) clips[q] = deed(does[q].replace(/slapback|draw(?=\+)/g, (x) => SPELL[x]), of(q)); common(k, clips, n);
    if (DIE[k]) { const [m, a, b, at] = DIE[k], r = .72; clips.die = take(m, a, b, { rate: r, hold: true, full: true, fade: .15, ev: [[.15, 'roar'], [(at - a) * .6 / r, 'quake'], [(at - a) / r, 'boom'], [(at - a) / r + .3, 'quake']] }); }
    out[k] = { gait, moves, stance: { arms: [.36, -.9, .2], fores: [.1, -.5, .85] }, runPose: {}, extra: [], chains, clips, ...(armed ? { weapon: ARM } : {}) };
  }); return out;
}
