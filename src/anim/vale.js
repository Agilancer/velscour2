// How the people of Thornwood Barrow move (data/vale.js says what they do; anim/brood.js explains the words). No "wind-up+blow" here is anybody else's.
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o });
const G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
export const VALE_DIE = { barrow_bridegroom: ['sword/death2', .2, 3.6, 2.1] };
export const VALE_WHO = {
  barrow_wight: [G(1.2, 4, { limp: .35, loll: 6 }), go('sword/idle4', 'dead/walk', 'sword/run', { limp: .07, over: { walk: 'sword/walk', w: .5 }, rest: .8, add: { chest: [10, 0, 6], neck: [6, 0, -10] } }), { bind: 'kneel+plunge@.8', atk: 'hew+last@.5', atk2: 'rise+chop@.54' }, 1],
  thorn_hound: [G(1.7, 3, { crouch: .09, bob: 1.2 }), go('sword/crouching2', 'beast/walking', 'beast/run', { rest: 1.2, add: { chest: [20, 0, 0], neck: [-8, 0, 0], head: [-14, 0, 0] } }), { worry: 'hunch+bite@.56', atk: '~claw+hook@.42', atk2: 'bite+maul@.5' }],
  briar_knight: [G(1.2, 6, { bob: 1.3 }), go('great/blocking', 'sword/walk', 'great/run', { rest: .6, limp: .03, add: { chest: [5, 10, 0] } }), { tilt: 'ward+drive@.95', atk: 'flex+lance@.6', atk2: 'lowcut+gyre@.68' }, 1],
  veil_maid: [G(1.0, 6, { bob: .15, sway: 1.5 }), go('magic/idle2', 'magic/crouch-walk-forward', 'magic/sprint-forward', { rest: .5, add: { neck: [12, 0, 8], head: [6, 0, 6] } }), { shroud: 'veil+toss@.72', atk: '~rake+claw@.44', atk2: 'beckon+rake@.52' }],
  cup_bearer: [G(1.2, 5, { limp: .3, sway: 1.3 }), go('plain/idle4', 'plain/walkingb', 'dead/run', { rest: .75, limp: .05, add: { chest: [-4, 0, 6], head: [0, 0, -14] } }), { toast: 'vow+exalt@.78', atk: 'uplift+boot@.52', atk2: 'jab+shove@.5' }],
  thicket_man: [G(1.1, 6, { bob: 1.9, twist: .9 }), go('beast/idle2', 'beast/walking', 'beast/run', { rest: .5, limp: .05, add: { chest: [20, 0, 0], neck: [-6, 0, 0], head: [-8, 0, 0] } }), { furrow: 'crown+unearth@.95', atk: 'thump+smash@.86', atk2: '~heave+~gyre@.72' }],
  barrow_bridegroom: [G(1.3, 7, { bob: .5, sway: .9 }), go('great/idle5', 'plain/walking', 'great/run', { rest: .38, over: { walk: 'great/walk', w: .4 }, add: { chest: [6, 0, 0], neck: [10, 0, 6], head: [4, 0, 10] } }), { hand: 'kneel+beckon@1.1', ring: 'vow+crown@1.05', guests: '~uplift+exalt@1.05', aisle: 'ward+lance@1.0', bouquet: 'twirl+heave@.95', toastall: '~exalt+hurl@.95', atk2: 'exalt+plunge@1.0', atk: 'sling+sweep@.88' }, 1],
};
