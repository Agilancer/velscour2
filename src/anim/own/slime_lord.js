import { legs } from './deeds.js';
import { act, fist, hit, O3, poise } from './kit.js'; import { straight } from './straight.js'; import { done } from './tall.js';

// December 2026, anew from the first pose. A brewer who has become his own brew: belly over the right leg, the jar on hip and ribs, the mace hanging by the knee.
// He moves like a full barrel: the hips set out first, the belly after them, the shoulder after that and the mace last; and what has once begun to roll is slow to stop.
// The body of every deed is a recording, from the boots to the crown, and no two deeds have the same piece of one. Where the recorded man was slim, folded up or bent too low, that is put right inside the recording (`up`). What the hands carry is told against the room (`aim`).
// Where an arm points in the room: [outward, up, ahead] of the upper arm, of the forearm, of what the hand holds.
const L3 = (a, f, h = [0, .3, .95]) => ({ aL: a, fL: f, hL: h }), R3 = (a, f, h) => ({ aR: a, fR: f, hR: h }), FREE = { aR: null, fR: null, hR: null };
const JAR = L3([.22, -.88, -.42], [-.12, -.72, .68]), HANG = R3([.32, -.94, .06], [.12, -.96, .24], [.13, -.92, .36]);      // as he stands
// the jar: a counterweight to the mace; hugged to the belly; drawn back beside the hip; thrust out; held up overhead; tipped out before him; down by the boots; at his mouth; on the shoulder; shown on the open palm; out to the side
const WIDE = L3([.74, -.62, -.22], [.46, -.20, .86]), HUG = L3([.36, -.90, .10], [-.40, -.16, .90]), HIP = L3([.46, -.70, -.55], [.24, -.50, .83]), OUT = L3([.22, -.36, .90], [.04, .02, 1]), HIGH = L3([.52, .60, .60], [.02, .97, .24]), POUR = L3([.40, -.10, .91], [.10, -.36, .93]), LOW = L3([.34, -.80, .50], [.10, -.66, .74]), MOUTH = L3([.62, -.40, .68], [-.44, .50, .74]), SHOULDER = L3([.84, -.36, .40], [-.10, .86, .50]), SHOW = L3([.34, -.74, .58], [.02, .34, .94]), SIDE = L3([.92, -.20, .34], [.80, .16, .58]);
// the mace: held up; hanging behind him; levelled at them; its head on the floor before him; planted beside him to lean on; out to the side; across before the belly
const LIFT = R3([.66, .46, .56], [.14, .98, .14], [.30, .93, -.20]), DRAG = R3([.42, -.78, -.46], [.30, -.84, -.45], [.26, -.72, -.64]), LEVEL = R3([.26, -.34, .90], [.06, .02, 1], [.04, .12, .99]), GROUND = R3([.30, -.66, .69], [.08, -.62, .78], [.04, -.66, .75]), PROP = R3([.50, -.86, .10], [.30, -.66, .69], [.16, -.98, .10]), ASIDE = R3([.94, -.22, .26], [.90, .06, .44], [.80, .44, .40]), ACROSS = R3([.40, -.70, .60], [-.50, -.06, .86], [-.94, .10, .32]);
/** mo: the recording; at: its cut, [second of the deed, second of the recording]; up: how much further back (minus) he leans than the recorded man, or rows of [second, [bend, turn, tilt], [left, up, ahead] of the hips]; L, R: where jar and mace are, [second, place]; without R the mace goes as recorded; air: how much of the recorded height of a jump is kept. */
const D = (dur, ev, mo, at, up, L, R, o = {}) => { const { air = 1, ...q } = o, end = dur - .05, open = o.loop || o.hold, aim = [...(o.loop ? [] : [[.05, JAR]]), ...L, ...(open ? [] : [[end, JAR]]), ...(R ? [...R, ...(open ? [] : [[end, HANG]])] : [])].sort((a, b) => a[0] - b[0]);
  return done(straight(act(mo, at, ev, { full: true, out: .36, fade: .12, depth: .18, ...q, aim }), typeof up === 'number' ? [[0, [up, 0, 0]], [dur, [up, 0, 0]]] : up, { air, f: legs })); };
const at2 = (a, b, what = 'cast') => [[a, 'whoosh'], [b, what]];

export default {
  calm: { idle: ['plain/idle5'], walk: { f: 'plain/walkingb' }, track: { walk: .10, run: .05 }, run: { f: 'plain/running' }, gait: { step: 1 } },          // nobody about
  soft: .40,          // so much weight needs its time to come to rest: no way home is shorter
  poise: poise(9.8, { root: [-.05, -.01, .01], hips: [-2, 2, -1], spine: [-1, -1, 1], chest: [2, -2, 2], head: [-2, 2, -2] }, { root: [-.03, 0, 0], hips: [-1, 1, 0], chest: [1, -2, 1], head: [0, -4, 1] }),
  stance: { hips: [-4, -6, -4], spine: [-2, -6, 1], chest: [6, -8, 4], head: [2, 2, -2], ...HANG, ...JAR, ...fist(12, 74) },
  runPose: { aR: [.44, -.86, -.26], fR: [.26, -.80, .54], hR: [.24, -.62, .75], aL: [.24, -.88, -.40], fL: [-.10, -.68, .72], hL: [-.2, .05, .98] },
  gait: { breath: Math.PI * 2 / 4.7, stir: { every: [8, 14] }, step: 1, carry: { L: [8, 8], R: [13, 11], turn: [9, 4] }, armSwing: .14, sway: 3, bob: 1.6, twist: 1.1, lean: 0, runLean: 7 },
  moves: { ward: false, track: { stand: .09, walk: .11, run: .06, toes: 34 }, gaze: { by: .7, most: 40, up: 28, low: 14, nape: 24, flinch: -4 }, give: [.05, 5], idle: ['gait/one-hand-weapon-idle'], walk: { f: 'plain/walkingb', b: 'axe/walk-back', l: 'axe/walk-left', r: 'axe/walk-right' }, run: { f: 'plain/running', b: 'axe/run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' }, keep: { right: [.9, .85, .85], left: [.9, .9, .85] }, rest: .7 },
  clips: {
    // a barrel swung off a cart: the belly turns first, the shoulder is hauled after it, and the mace comes last, flat across at the height of his ribs
    swing1: D(.94, hit(.37, .14), 'slimelord/attack-slosh', [[0, .02], [.25, .24], [.37, .39], [.47, .47], [.64, .53], [.94, .68]], [[0, [-7, 0, 0], O3], [.26, [-10, -24, 0], [0, 0, -.06]], [.38, [0, 18, 0], [0, -.01, .10]], [.54, [2, 22, 0], [0, -.02, .10]], [.84, [-6, 0, 0], O3], [.94, [-7, 0, 0], O3]], [[.30, WIDE], [.55, WIDE]], [[.27, FREE], [.38, R3([.30, -.44, .84], [.06, -.30, .95], [.04, -.40, .92])], [.52, GROUND], [.60, GROUND]]),
    // and back the way it came, off the other hip, with the elbow in front
    swing2: D(.90, hit(.34, .13), 'axe/melee-combo-attack2', [[0, 1.36], [.22, 1.53], [.34, 1.66], [.46, 1.75], [.64, 1.66], [.90, 1.40]], -7, [[.24, HUG], [.40, WIDE], [.60, WIDE]], [[0.56, FREE]]),
    // straight down on a stake: he stretches as high as the belly lets him, hangs there, and lets go
    swing3: D(1.0, hit(.36, .15), 'beast/punch', [[0, .02], [.22, .16], [.32, .24], [.43, .33], [.52, .42], [.72, .62], [1.0, .95]], -4, [[.30, WIDE], [.84, WIDE]], [[.34, FREE], [.47, R3([.16, -.60, .78], [-.36, -.40, .84], [-.70, -.36, .62])], [.60, R3([.30, -.70, .65], [.0, -.50, .87], [-.10, -.50, .86])], [.84, R3([.86, -.34, .38], [.70, .10, .70], [.66, .30, .69])]]),
    // a bucket out of a deep well: it hangs behind him, and comes up under their chin
    swing4: D(.90, at2(.23, .34, 'hit'), 'axe/backhand', [[0, .40], [.20, .80], [.27, .90], [.34, 1.01], [.44, 1.07], [.60, 1.10], [.90, 1.14]], [[0, [-22, 0, 0]], [.20, [-30, 0, 0]], [.40, [-8, 0, 0]], [.90, [-8, 0, 0]]], [[.22, HUG], [.38, WIDE], [.60, WIDE]], [[0.54, FREE]]),
    // from as far behind him as it will go, over the head and all of him after it
    swing5: D(1.04, at2(.34, .44, 'hit'), 'totemmaster/attack-root-up', [[0, .40], [.20, .86], [.32, 1.20], [.44, 1.45], [.52, 1.52], [.70, 1.57], [1.04, 1.61]], -5, [[.30, WIDE], [.64, WIDE]], [[0.48, FREE], [.70, R3([.60, -.20, .78], [.10, .30, .95], [-.20, .60, .77])], [.88, R3([.86, -.34, .38], [.70, .10, .70], [.66, .30, .69])]], { steps: [[.03, .24, 'R', .16], [.30, .44, 'L', .08], [.74, .98, 'R', .08, 0, 'home']] }),

    // blows on somebody with much in him: the belly gives first, and what is inside arrives after it
    hurt: D(.49, [], 'barbarian/impact-stagger', [[0, .02], [.10, .20], [.25, .44], [.49, .86]], -4, [[.14, HUG]], [[.12, DRAG], [.30, HANG]], { out: .24, fade: .07 }),
    hurt2: D(.45, [], 'great/impact3', [[0, .05], [.10, .20], [.24, .42], [.45, .90]], -6, [[.13, WIDE]], [[.12, HANG]], { out: .24, fade: .07 }),
    hurt3: D(.56, [], 'magic/react-large-from-right', [[0, .06], [.12, .26], [.30, .58], [.56, 1.10]], -6, [[.15, HUG]], [[.15, ASIDE], [.38, HANG]], { out: .24, fade: .07 }),
    hurtB: D(.47, [], 'magic/react-large-from-back', [[0, .04], [.12, .24], [.28, .50], [.47, 1.0]], -8, [[.15, SHOW], [.32, HUG]], [[.15, HANG]], { out: .24, fade: .07 }),
    hurtL: D(.47, [], 'magic/react-large-from-left', [[0, .04], [.12, .22], [.28, .46], [.47, .90]], -5, [[.14, HUG]], [[.14, ASIDE], [.34, HANG]], { out: .24, fade: .07 }),
    hurtR: D(.43, [], 'axe/react-large-from-right', [[0, .04], [.11, .22], [.26, .50], [.43, .92]], -8, [[.13, WIDE]], [[.13, HANG]], { out: .24, fade: .07 }),
    // the one that almost sits him down: both knees go, the arms go out, and he heaves himself up again
    hurt4: D(.70, [], 'great/impact2', [[0, .04], [.14, .26], [.28, .46], [.46, .72], [.70, 1.15]], -4, [[.18, SIDE], [.44, WIDE]], [[.18, ASIDE], [.44, HANG]], { out: .34, fade: .08 }),
    // the haft across before the face and the glass drawn in behind it
    // the jar goes down to its hook at the belt with a grunt, the mace over the shoulder after it; and up again the other way round, the jar last and carefully
    stow: act('paladin/overback', [[0, 0], [.22, .22], [.42, .44], [.92, 1.00]], [], { fade: .10, out: .20, turns: .42, stows: { R: [.275, .58], L: [.275, .58] }, keys: [[.20, { ...R3([.84, -.10, .53], [.10, .90, .42], [.0, .96, .28]), ...L3([.40, -.86, .30], [-.10, -.66, .74], [0, -.4, .9]), chest: [4, 8, 0] }], [.40, { ...R3([.74, .60, .30], [-.36, .40, -.84], [-.30, -.60, -.74]), ...L3([.44, -.89, -.10], [-.06, -.90, .43], [0, -.9, .4]), chest: [-5, -8, 0] }], [.52, { ...R3([.74, .60, .28], [-.36, .36, -.86], [-.30, -.64, -.71]), chest: [-5, -8, 0] }], [.70, R3([.80, -.44, .40], [.06, .10, .99], [.0, -.20, .98])], [.92, { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null, chest: [0, 0, 0] }]] }),
    fetch: act('paladin/sheath-sword2', [[0, .02], [.18, .22], [.34, .40], [.58, .74]], [[.18, 'whoosh']], { fade: .10, out: .20, turns: .18, fetches: { R: [.035, .34], L: [.035, .34] }, keys: [[.10, { ...R3([.74, .60, .30], [-.36, .40, -.84], [-.30, -.60, -.74]), ...L3([.44, -.89, -.06], [-.10, -.88, .46], [0, -.8, .6]), chest: [-3, -6, 0] }], [.18, { ...R3([.76, .60, .24], [-.30, .46, -.84], [-.30, -.50, -.81]), chest: [-4, -6, 0] }], [.34, { ...R3([.86, .06, .50], [.30, .60, .74], [.30, .80, .52]), ...L3([.40, -.88, .10], [-.10, -.60, .79]), chest: [4, 2, 0] }], [.58, { ...HANG, ...JAR, chest: [0, 0, 0] }]] }),
    guard: D(.44, [], 'totemmaster/block-lintel', [[0, .02], [.10, .12], [.24, .34], [.44, .70]], -6, [[.10, HUG], [.28, HUG]], [[.09, R3([.50, -.30, .81], [-.30, .84, .45], [-.82, .54, .10])], [.28, R3([.50, -.34, .79], [-.30, .80, .50], [-.82, .54, .10])]], { out: .24, fade: .05 }),
    // his knees fold, he looks at the glass, and then he goes over, all of him at once
    die: D(2.0, [[1.18, 'fall']], 'great/death', [[0, .04], [.30, .34], [.70, .86], [.95, 1.10], [1.18, 1.44], [1.40, 1.70], [2.0, 2.38]], 0, [[.30, HUG], [.80, SHOW], [1.10, SIDE], [1.30, SIDE]], [[.25, HANG], [1.0, HANG], [1.25, FREE]], { hold: true, out: .3, fade: .12 }),
    // on his heels, backwards, the arms rowing, and flat on his back with everything in him going on without him
    die2: D(2.4, [[1.70, 'fall']], 'bow/death-backward1', [[0, .10], [.40, .60], [.90, 1.05], [1.30, 1.34], [1.70, 1.74], [1.90, 2.0], [2.40, 3.05]], 0, [[.35, HIGH], [.80, SIDE], [1.5, SIDE]], [[.35, LIFT], [.80, ASIDE], [1.2, FREE]], { hold: true, out: .3, fade: .10 }),

    // the glass goes out with the whole weight of the shoulder behind it
    cast: D(.80, at2(.16, .30), '~magic/1h-attack1', [[0, .34], [.16, .58], [.30, .82], [.46, .96], [.80, 1.50]], -8, [[.15, HIP], [.29, OUT], [.46, OUT]], [[.16, HANG], [.30, DRAG], [.50, DRAG]]),
    // a glob slung overarm out of the open jar
    throw: D(.84, at2(.17, .29, 'throw'), '~gunner/attack-grenade', [[0, .55], [.17, .84], [.29, 1.00], [.42, 1.12], [.84, 1.50]], -6, [[.16, HIGH], [.28, OUT], [.42, POUR]], [[.16, LEVEL], [.30, DRAG]]),
    // belly and jar into them, both at once
    push: D(.76, at2(.15, .26), '~magic/2h-attack2', [[0, .70], [.14, 1.08], [.26, 1.30], [.40, 1.44], [.76, 2.0]], -6, [[.13, HIP], [.25, OUT], [.42, OUT]], [[.13, DRAG], [.25, LEVEL], [.42, LEVEL]]),
    // both arms up, and what lies on the floor gets up with them
    raise: D(.92, at2(.18, .36), 'wizard/attack-haul-up', [[0, .16], [.18, .38], [.36, .66], [.56, .90], [.92, 1.50]], 4, [[.17, LOW], [.35, HIGH], [.56, HIGH]], [[.17, GROUND], [.35, LIFT], [.56, LIFT]]),
    // the mace up in the air, the whole man on his toes under it, and down on the stones
    slam: D(.94, at2(.20, .34), 'strike/attack-two-handed-overhead-slam', [[0, .20], [.20, .52], [.34, .76], [.44, .84], [.64, 1.05], [.94, 1.60]], [[0, [-4, 0, 0]], [.34, [4, 0, 0]], [.60, [2, 0, 0]], [.94, [-4, 0, 0]]], [[.18, SHOW], [.34, WIDE], [.60, WIDE]], [[.19, LIFT], [.34, GROUND], [.60, GROUND]]),
    // he fills himself, and then it comes out
    roar: D(1.14, [[.19, 'roar'], [.34, 'cast']], 'beast/roaring', [[0, .50], [.18, .84], [.34, 1.50], [.70, 2.10], [1.14, 3.2]], -8, [[.18, HUG], [.34, SIDE], [.74, SIDE]], [[.18, DRAG], [.34, ASIDE], [.74, ASIDE]]),
    // straight out of the jar, with his head laid back
    drink: D(.86, [[.30, 'cast']], 'necromancer/attack-flick', [[0, .20], [.24, .50], [.56, .72], [.86, 1.10]], [[0, [-2, 0, 0]], [.26, [-10, 4, 0]], [.56, [-14, 4, 0]], [.86, [-2, 0, 0]]], [[.22, MOUTH], [.54, L3([.70, -.18, .69], [-.52, .60, .61])]], [[.24, HANG]]),
    // down on his knee before it, the glass set before him, the brow bent over it
    pray: D(2.2, [[.90, 'cast']], 'deathknight/impact-knee', [[0, .90], [.50, 1.60], [.90, 1.95], [1.55, 2.60], [2.2, 2.9]], -6, [[.50, LOW], [.95, SHOW], [1.6, SHOW]], [[.45, PROP], [1.6, PROP]], { out: .6, soles: [[.45, 1.75, 'R', 50]] }),
    // he comes up off his backside as he would off a tavern floor: the mace for a stick, the knees last
    wake: D(2.6, [], 'slimelord/impact-sit-up', [[0, 0], [.80, .26], [1.4, .56], [1.9, .92], [2.6, 1.28]], 0, [[.10, LOW], [.90, HUG], [1.8, HUG]], [[.10, PROP], [1.4, PROP], [2.0, HANG]], { out: .5, fade: .05 }),
    // the barrel rolls: head down, shoulder first
    dash: D(.38, [[.02, 'whoosh']], 'dragonknight/block-dash', [[0, .04], [.10, .12], [.24, .34], [.38, .56]], -6, [[.08, HUG]], [[.08, DRAG], [.26, DRAG]], { out: .3, fade: .05 }),
    // a drop let go: gathered, drawn long on the way up, and flat where he lands
    leap: D(.98, [[.10, 'jump'], [.58, 'hit']], 'beast/jumping', [[0, .70], [.10, 1.08], [.34, 1.60], [.58, 1.98], [.70, 2.14], [.98, 2.70]], -8, [[.10, HIP], [.30, HIGH], [.56, WIDE], [.72, WIDE]], [[.10, DRAG], [.30, LIFT], [.46, LIFT], [.60, GROUND], [.72, GROUND]], { air: .4 }),
    // the mace has him by the one arm and the jar by the other, and he wades round between them
    whirl: Object.assign(D(.74, [], 'axe/360-high', [[0, .98], [.37, 1.08], [.74, .98]], [[0, [-10, 0, 7]], [.37, [-4, 0, -7]], [.74, [-10, 0, 7]]], [[0, SIDE], [.37, L3([.88, -.44, .16], [.84, -.20, .50])], [.74, SIDE]], [[0, R3([.94, -.30, .14], [.96, -.20, .10], [.98, -.14, .10])], [.37, R3([.96, .06, .26], [.96, .22, .14], [.96, .26, .06])], [.74, R3([.94, -.30, .14], [.96, -.20, .10], [.98, -.14, .10])]], { loop: true, fade: .12 }), { stay: true, slide: true }),
    // the glass held to them and leaned after, and it comes out in gulps
    channel: Object.assign(D(1.0, [[.10, 'cast']], 'great/power-up', [[0, 1.0], [.50, 1.5], [1.0, 1.0]], [[0, [-6, 0, 0]], [.5, [-1, 0, 2]], [1, [-6, 0, 0]]], [[0, L3([.62, -.34, .70], [.40, .06, .91])], [.5, L3([.66, -.42, .62], [.42, -.02, .91])], [1, L3([.62, -.34, .70], [.40, .06, .91])]], [[0, PROP], [1, PROP]], { loop: true, fade: .14 }), { stay: true }),
  },
  skills: {
    // over the rim and onto the stones before him: the arm goes up, turns over, and he leans after it to see where it runs
    'Slime Pool': D(1.04, at2(.20, .40), '~strike/attack-overhandthrow', [[0, .02], [.20, .20], [.40, .40], [.66, .56], [1.04, 1.10]], -14, [[.18, HIGH], [.38, POUR], [.70, POUR]], [[.20, HANG], [.40, DRAG], [.70, DRAG]], { tip: [.34, .74, 118, -20] }),
    // one long sweep of the jar from the far hip to the near one, a bucket emptied over a yard
    'Ooze Wave': D(1.04, at2(.19, .38), '~strike/attack-two-handed-horizontal-swing', [[0, .10], [.19, .42], [.38, .66], [.60, .80], [1.04, 1.40]], -4, [[.18, L3([.90, -.30, -.20], [.80, -.10, .40])], [.38, OUT], [.60, L3([-.20, -.40, .90], [-.44, -.10, .89])]], [[.19, DRAG], [.60, DRAG]], { tip: [.30, .70, 96, 0] }),
    // thrown straight up, and he looks after it, for it comes down again
    'Acid Rain': D(1.22, at2(.23, .44), 'great/casting', [[0, .10], [.23, .36], [.44, .56], [.80, .96], [1.22, 1.5]], [[0, [-2, 0, 0]], [.23, [6, 0, 0]], [.44, [-8, 0, 0]], [.8, [-6, 0, 0]], [1.22, [-2, 0, 0]]], [[.22, HUG], [.42, HIGH], [.78, HIGH]], [[.22, HANG], [.42, ASIDE], [.78, ASIDE]]),
    // both hands under it, and up out of the knees: a wall weighs something
    'Gelatinous Wall': D(1.14, at2(.21, .42), 'barbarian/lift-boulder', [[0, .24], [.21, .54], [.30, 1.10], [.42, 1.44], [.70, 1.72], [1.14, 2.2]], -6, [[.20, LOW], [.42, HIGH], [.72, HIGH]], [[.20, GROUND], [.42, LIFT], [.72, LIFT]]),
    // leaned into it like into a gale, the mace planted for a post, and the glass kicks
    'Sludge Beam': D(2.4, at2(.14, .30), 'lancer/block-lean', [[0, .10], [.30, .60], [2.0, 2.60], [2.4, 3.1]], [[0, [-2, 0, 0]], [.14, [-10, 0, 0]], [.30, [4, 0, 0]], [.6, [0, 0, 2]], [.9, [4, 0, -1]], [1.2, [0, 0, 2]], [1.5, [4, 0, -1]], [1.8, [1, 0, 1]], [2.4, [-2, 0, 0]]], [[.13, HIP], [.29, OUT], [1.1, L3([.30, -.40, .87], [.06, -.04, 1])], [2.05, OUT]], [[.14, PROP], [2.05, PROP]], { strain: 99 }),
    // three of them, underhand, one after the other, as one feeds hens
    'Viscous Orbs': D(1.04, at2(.11, .34), '~strike/attack-spear-throw', [[0, .20], [.11, .38], [.34, .64], [.60, .86], [1.04, 1.30]], -8, [[.10, L3([.46, -.80, -.40], [.30, -.88, -.36])], [.33, SHOW], [.48, LOW], [.62, SHOW]], [[.12, HANG]]),
    // the head of the mace on the stones, once, hard, and what is under them answers
    'Acid Geyser': D(1.02, at2(.16, .32), 'strike/attack-chop-wood', [[0, .0], [.16, .10], [.32, .32], [.56, .50], [1.02, 1.3]], [[0, [-6, 0, 0]], [.32, [6, 0, 0]], [.6, [3, 0, 0]], [1.02, [-5, 0, 0]]], [[.15, HIP], [.32, SIDE], [.60, SIDE]], [[.15, LIFT], [.31, GROUND], [.60, GROUND]]),
    // everything at once: leaned back until it runs over his shoulder, and then the whole of it over them
    'Primordial Flood': D(1.62, at2(.20, .40), 'magic/2h-area-attack1', [[0, .10], [.20, .40], [.30, 1.10], [.40, 1.26], [.80, 1.50], [1.62, 2.7]], [[0, [0, 0, 0]], [.20, [20, 0, 0]], [.40, [-22, 0, 0]], [.8, [-18, 0, 0]], [1.62, [-4, 0, 0]]], [[.19, HIGH], [.40, POUR], [1.0, POUR]], [[.19, LIFT], [.40, GROUND], [1.0, GROUND]], { tip: [.32, 1.02, 112, -30] }),
    // set down by the boots like something that might bite
    'Spawn Slimeling': D(1.02, at2(.21, .42), '~magic/1h-attack3', [[0, .16], [.21, .48], [.42, .74], [.62, .90], [1.02, 1.5]], -12, [[.20, HUG], [.40, LOW], [.64, LOW]], [[.22, HANG], [.42, ASIDE], [.64, ASIDE]]),
    // torn in two: both arms from the middle outward
    'Mitosis': D(1.26, at2(.21, .42), 'arcanesorcerer/attack-tutti', [[0, .12], [.21, .30], [.42, .54], [.76, .80], [1.26, 1.3]], -4, [[.20, HUG], [.41, SIDE], [.80, SIDE]], [[.20, ACROSS], [.41, ASIDE], [.80, ASIDE]]),
    // the glass against the breast, both arms round it, and he rocks it
    'Sap Mender': D(1.24, at2(.21, .42), 'vampire/block-crossed', [[0, 0], [.21, .30], [.42, .70], [.80, 1.5], [1.24, 2.4]], [[0, [-2, 0, 0]], [.21, [4, 0, 5]], [.42, [-2, 0, -5]], [.62, [4, 0, 5]], [.82, [-2, 0, -4]], [1.24, [-2, 0, 0]]], [[.20, HUG], [.84, HUG]], [[.20, ACROSS], [.84, ACROSS]]),
    // shaken by the ear, twice, and let go
    'Volatile Brood': D(1.18, at2(.21, .42), 'beast/flexing-muscles', [[0, 1.72], [.21, 1.96], [.42, 2.12], [.70, 2.34], [1.18, 3.0]], -20, [[.10, SHOULDER], [.20, MOUTH], [.30, SHOULDER], [.42, POUR], [.66, POUR]], [[.20, HANG], [.42, DRAG], [.66, DRAG]]),
    // a slow hand over the still water, until it is still for good
    'Frost Sage': D(1.26, at2(.21, .42), 'wizard/wave-it-down', [[0, .06], [.21, .34], [.42, .60], [.84, 1.06], [1.26, 1.5]], -2, [[.20, SHOW], [.84, SHOW]], [[.20, LIFT], [.42, R3([.70, -.10, .70], [.20, .30, .93], [-.20, .60, .77])], [.84, R3([.40, -.50, .77], [-.20, .06, .98], [-.70, .20, .68])]]),
    // he tears one of them off the rim with his teeth
    'Cannibalize': D(1.16, at2(.20, .40), 'dead/neck-bite', [[0, .40], [.20, .72], [.40, .92], [.70, 1.3], [1.16, 2.0]], -6, [[.19, OUT], [.38, MOUTH], [.76, MOUTH]], [[.20, HANG]]),
    // he grows from the boots up, a little at a time, and the arms come last
    'Ooze Titan': D(1.50, at2(.21, .42), 'great/power-up', [[0, .10], [.21, .50], [.42, .90], [.90, 1.9], [1.5, 3.2]], [[0, [0, 0, 0]], [.21, [10, 0, 0]], [.42, [-6, 0, 0]], [.96, [-10, 0, 0]], [1.5, [-2, 0, 0]]], [[.20, LOW], [.60, SIDE], [1.0, SHOULDER]], [[.20, GROUND], [.60, ASIDE], [1.0, LIFT]]),
    // blown into, like a horn, and it answers from everywhere
    'Slime Hivemind': D(1.40, at2(.21, .42), '~folk/idle-confused', [[0, .02], [.21, .16], [.42, .34], [.96, 1.40], [1.4, 2.30]], -5, [[.20, MOUTH], [.98, L3([.66, -.20, .72], [-.40, .62, .67])]], [[.22, HANG], [.42, DRAG], [.98, DRAG]]),
    // held up over everybody, and he turns his face up to her
    'Mother Ooze': D(1.66, at2(.21, .42), 'wizard/block-book-roof', [[0, .0], [.21, .16], [.42, .36], [1.12, 1.6], [1.66, 2.6]], [[0, [-2, 0, 0]], [.42, [-8, 0, 3]], [.8, [-6, 0, -3]], [1.2, [-8, 0, 3]], [1.66, [-2, 0, 0]]], [[.20, SHOW], [.42, HIGH], [1.16, HIGH]], [[.22, PROP], [1.16, PROP]]),
    // belly first: hips, belly, jar, and only then the rest of him
    'Body Slam': D(.78, at2(.09, .25, 'hit'), 'dragonknight/block-bash', [[0, .30], [.09, .52], [.25, .72], [.44, .76], [.78, .80]], [[0, [0, 0, 0]], [.09, [6, 0, 0], [0, -.03, -.08]], [.25, [-20, 0, 0], [0, 0, .20]], [.42, [-12, 0, 0], [0, 0, .12]], [.78, [-4, 0, 0]]], [[.09, HIP], [.24, SIDE], [.42, SIDE]], [[.09, DRAG], [.24, ASIDE], [.42, DRAG]]),
    // up, over, and down with both boots and all of it
    'Bounce': D(1.12, [[.10, 'jump'], [.45, 'whoosh'], [.62, 'hit']], 'axe/unarmed-jump', [[0, .40], [.10, .74], [.36, 1.15], [.62, 1.56], [.76, 1.76], [1.12, 2.2]], -8, [[.10, LOW], [.32, HIGH], [.62, WIDE], [.78, WIDE]], [[.10, DRAG], [.32, ASIDE], [.62, DRAG]], { air: .45 }),
    // the wrist does it: out and home, like a wet cloth
    'Tendril Lash': D(.76, at2(.08, .24, 'hit'), '~barbarian/attack-fell', [[0, .0], [.10, .05], [.24, .15], [.40, .27], [.76, .50]], -5, [[.12, HIP], [.26, WIDE]]),
    // tipped over his own head, and it runs down him and stays
    'Slime Armor': D(1.12, at2(.21, .42), 'rokoko/block-raise', [[0, .02], [.21, .15], [.42, .30], [.76, .52], [1.12, .90]], [[0, [-2, 0, 0]], [.42, [4, 0, 0]], [.78, [-6, 0, 0]], [1.12, [-2, 0, 0]]], [[.20, SHOW], [.40, L3([.74, .60, .30], [-.40, .90, .16])], [.78, L3([.74, .60, .30], [-.40, .90, .16])]], [[.20, HANG], [.42, ASIDE], [.78, ASIDE]], { tip: [.36, .80, 110, 20] }),
    // both arms round them, and home with them against the belly
    'Engulf': D(.94, at2(.09, .30, 'hit'), 'beast/swiping', [[0, .70], [.10, 1.02], [.30, 1.27], [.48, 1.42], [.94, 2.2]], -20, [[.09, SIDE], [.28, OUT], [.46, HUG]], [[.09, ASIDE], [.28, LEVEL], [.46, ACROSS]]),
    // over the shoulder, all of him, and up on the other side
    'Rolling Blob': done(act('rogue/roll', [[0, .44], [.08, .58], [.24, .84], [.42, 1.08], [.62, 1.34], [.84, 1.70]], at2(.08, .24, 'hit'), { full: true, loose: true, out: .30, fade: .10, home: .6, late: { hips: .52, spine: .5, chest: .48, neck: .42, head: .4 } })),
    // he holds his breath, everything in him goes hard, and it comes out through the coat
    'Spike Mutation': D(1.0, at2(.18, .36), 'arcanesorcerer/attack-high-note', [[0, .40], [.18, .58], [.36, .80], [.62, 1.0], [1.0, 1.15]], -4, [[.17, HUG], [.35, WIDE], [.62, WIDE]], [[.17, HANG], [.35, DRAG], [.62, DRAG]]),
    // the breast is beaten, the arms go up, and he is twice the man
    'Colossal Form': D(1.60, at2(.21, .42), 'axe/taunt-battlecry', [[0, 0], [.21, .20], [.42, .56], [1.0, 1.4], [1.6, 2.7]], -2, [[.10, WIDE], [.20, WIDE], [.42, SIDE], [1.05, SHOULDER]], [[.20, ACROSS], [.42, LIFT], [1.05, LIFT]]),
    // both arms from below, all the way round, and up, and there he stays: look at him
    'Slime God': D(2.10, at2(.21, .42), 'magic/2h-area-attack2', [[0, 1.20], [.21, 1.52], [.42, 1.84], [1.3, 2.4], [2.1, 3.2]], [[0, [-2, 0, 0]], [.21, [2, 0, 0]], [.42, [-10, 0, 0]], [1.4, [-12, 0, 0]], [2.1, [-2, 0, 0]]], [[.20, LOW], [.42, HIGH], [1.5, L3([.72, .48, .50], [.30, .92, .25])]], [[.20, DRAG], [.42, ASIDE], [1.5, LIFT]]),
    // a flick of the wrist, no more
    'Primal Glob': D(.72, at2(.06, .22), '~magic/2h-attack3', [[0, .84], [.08, .94], [.22, 1.03], [.38, 1.12], [.72, 1.50]], -6, [[.08, SHOULDER], [.21, OUT], [.36, OUT]], [[.10, HANG]]),
    // drawn across himself and pulled apart
    'Cell Split': D(1.20, at2(.21, .42), '~rogue/attack-one-two', [[0, .92], [.21, 1.08], [.42, 1.30], [.72, 1.50], [1.2, 2.00]], -7, [[.20, L3([.10, -.50, .86], [-.76, -.06, .65])], [.41, SIDE], [.76, SIDE]], [[.20, ACROSS], [.41, DRAG], [.76, DRAG]]),
    // the mace for a ladle: he stirs what stands before him
    'Primordial Soup': D(1.36, at2(.20, .40), 'carrionwitch/stir', [[0, .10], [.40, .70], [1.0, 1.9], [1.36, 2.8]], -8, [[.20, HUG], [1.0, HUG]], [[.20, R3([.40, -.46, .79], [.06, -.10, .99], [.20, -.96, .20])], [.40, R3([.20, -.40, .89], [-.24, -.16, .96], [-.10, -.98, .16])], [.60, R3([.24, -.60, .76], [-.20, -.30, .93], [-.04, -.98, -.10])], [.80, R3([.48, -.50, .72], [.16, -.20, .97], [.24, -.96, .10])], [1.02, R3([.24, -.42, .88], [-.20, -.16, .97], [-.06, -.98, .18])]]),
    // held against the light, turned, admired
    'Prismatic Jelly': D(1.50, at2(.21, .42), 'bard/aria', [[0, .20], [.21, .60], [.42, .96], [1.0, 2.2], [1.5, 3.4]], [[0, [-2, 0, 0]], [.42, [-6, 6, 0]], [1.0, [-8, 14, 0]], [1.5, [-2, 0, 0]]], [[.20, SHOW], [.42, L3([.64, .10, .76], [.24, .84, .48])], [1.05, L3([.76, .10, .64], [.40, .84, .36])]], [[.22, HANG]]),
    // the jar on the shoulder, one eye shut, and it throws him back when it goes off
    'Gloop Cannon': D(1.02, at2(.11, .27), '~gunner/attack-straight-shot', [[0, .02], [.11, .16], [.27, .29], [.34, .62], [1.02, 1.1]], [[0, [-2, 0, 0]], [.20, [2, 0, 0]], [.27, [0, 0, 0]], [.36, [-14, 8, 0], [0, 0, -.07]], [.56, [-6, 4, 0], [0, 0, -.03]], [1.02, [-2, 0, 0]]], [[.11, SHOULDER], [.26, L3([.80, -.30, .52], [-.06, .70, .71])], [.36, L3([.86, -.10, .30], [.0, .94, .30])], [.62, SHOULDER]], [[.12, LEVEL], [.28, LEVEL], [.40, ASIDE]]),
    // set down hard, one after the other, left, right
    'Jelly Rampart': D(1.34, at2(.21, .42), 'magic/2h-attack5', [[0, 1.64], [.21, 1.92], [.42, 2.12], [.84, 2.5], [1.34, 3.2]], [[0, [-4, 0, 0]], [.42, [4, 10, 0]], [.66, [0, -8, 0]], [.90, [4, -10, 0]], [1.34, [-4, 0, 0]]], [[.20, HIGH], [.41, LOW], [.90, LOW]], [[.42, HANG], [.64, LIFT], [.84, GROUND]]),
    // one circle of the mace over the head, and the sky comes down where it points
    'Primeval Downpour': D(1.24, at2(.23, .44, 'hit'), 'paladin/casting', [[0, .04], [.23, .24], [.44, .44], [.80, .90], [1.24, 1.30]], -6, [[.22, HUG], [.44, WIDE], [.80, WIDE]], [[.13, ASIDE], [.24, LIFT], [.44, LEVEL], [.80, LEVEL]]),
    // the jaws, and all of him behind the jaws
    'Devour Whole': D(1.12, at2(.18, .36), 'dead/scream', [[0, .20], [.18, .56], [.36, .96], [.70, 1.5], [1.12, 2.5]], [[0, [-4, 0, 0]], [.18, [-16, 0, 0]], [.36, [2, 0, 0], [0, 0, .08]], [.70, [-2, 0, 0], [0, 0, .06]], [1.12, [-4, 0, 0]]], [[.17, SIDE], [.35, SHOW], [.72, HUG]], [[.17, ASIDE], [.35, LEVEL], [.72, ACROSS]]),
    // a jump under it, and the mace into the middle of it, and it closes
    'Primordial Singularity': D(1.90, at2(.21, .42, 'hit'), 'great/jump-attack', [[0, .50], [.21, .90], [.42, 1.16], [.62, 1.28], [1.2, 1.5], [1.9, 2.1]], -12, [[.20, HIGH], [.42, WIDE], [1.3, WIDE]], [[1.30, FREE]]),
  },
  signs: {
    // he throws himself: up with everything, and flat on them with everything
    signature: D(1.70, [[.02, 'whoosh'], [.44, 'whoosh'], [.80, 'hit']], 'beast/jump-attack', [[0, .16], [.12, .44], [.30, .70], [.60, 1.28], [.80, 1.62], [.96, 1.80], [1.30, 2.6], [1.70, 3.3]], [[0, [-10, 0, 0]], [.12, [-10, 0, 0]], [.50, [10, 0, 0]], [.80, [-20, 0, 0]], [1.2, [-14, 0, 0]], [1.70, [-6, 0, 0]]], [[.12, LOW], [.36, HIGH], [.62, SIDE], [.80, LOW], [1.1, LOW]], [[.12, DRAG], [.36, LIFT], [.66, LIFT], [.80, GROUND], [1.1, GROUND]], { air: .5, loose: true }),
    // twice over the head: once to measure it and once to mean it
    great: D(1.80, [[.18, 'whoosh'], [.60, 'whoosh'], [.75, 'cast']], 'deathknight/attack-heavy', [[0, .16], [.18, .40], [.30, .56], [.60, 1.66], [.75, 1.84], [1.0, 1.98], [1.80, 2.06]], -6, [[.18, WIDE], [.60, HIGH], [.76, SIDE], [1.2, SIDE]], [[1.0, FREE]], { loose: true }),
  },
};
