// How whoever goes on two legs moves, from one line each: the other half of tools/blend/quickbody.py. A land's index.js says  ...people({ v_ash_widow: { gait: 'shuffle', R: 'sickle', L: 'censer' }, … })
// and has `who`, `die`, `is`, `falls` and `own` for all of them. What is not said is chosen by the name, so that no two go, stand or strike alike; whatever a land has written by hand (motion.js) may stand beside it.
//
// THE WORDS
//   gait     shuffle stalk march limp lurch glide scuttle stagger skip drag wade puppet stride totter prowl burden
//   idle     sway heavy proud lean calm watch crouch twitch weary slack bristle pray guard sag   (or a recording: 'great/idle4')
//   atk, atk2, atk3    chop mow hew split sweep backhand stab lunge thrust bash slam shove claw rake maul bite kick knee stomp punch hook whirl under leap headlong flick lash butt combo
//            'hew' is one of two or three ways (the name says which); 'hew@.7' its moment, 'hew@.7/1.5' and its length; '~hew' with the other hand; or strokes of foes_moves.js as ever: 'round+hew@.62'
//   casts    raise spread throw push kneel scream ring summon stir clap drink call shoot (bow in the left hand): for any deed, under the name of its clip:  toll: 'raise', drown: 'summon@1.3'. A deed may also be keys of its own: toll: deed(1.6, [[.9, 'cast']], [...]),
//            [second, { root: [x, y, z], hips spine chest neck head eyes: [pitch, yaw, roll], aR fR hR (aL fL hL; arms fores hands for both): which way upper arm, forearm and hand point [out, up, ahead], kR kL: [x, y, z] of the feet }];
//            or a function of the clips he has already: (W) => ({ ...W.atk, dur: 2 }). The moment is the event the deed waits for: 'hit' if it says hit, slam, leap or lash, else 'cast' (brood.js sees to it)
//   R, L     what he holds, in the words of quickbody.py ('greataxe', 'lantern'), or how he carries it: low ready staff shoulder trail lamp candle swing shield book clasp free. From it come the fist, how the arm goes, whether the iron keeps out of his legs, and the blows he has if none are told
//   weight   0 light, 1 a grown body, 2 as heavy as they come.   feel: lax loose heavy iron fat lithe calm ghost (foes_rig.js: how flesh gives)
//   rise     claw heave throne plank drag, with 'claw/2.1' as slowly as that.   hurts: light heavy crawl load stiff whip guard
//   die      back front side knees slow: which of the falls; a guardian (boss: 1) has one to himself. Or a recording: ['great/death2', .1, 2.55, 1.7]
//   wide     how far each boot is from the middle line when he stands, in leg lengths (without it: as his kind stands, .13 to .17; he walks a little narrower): for bodies as broad as a barrel, or the boots stand on each other
//   skirt    1: neither knee nor heel comes through what he wears.   arms2: 1 a second pair of arms hangs on him (hngA, hngB).   hangs: [bone, tip, …] things that hang, as in own_foes.js
//   add      { chest: [10, 0, 0] } on top of the gait.   own: whatever own_foes.js knows, laid over all of this at the end.   seed: another throw of the dice
import { deed, act } from './own_foes.js';
import { dice } from './dice.js';
import { lines } from './carriage.js';
import { rested } from './lines/folk.js';
export { deed, act };
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o });
export { dice };
const r2 = (v) => Math.round(v * 100) / 100, mix3 = (a = [0, 0, 0], b = [0, 0, 0]) => a.map((v, i) => r2(v + b[i]));

// ------------------------------------------------------------------------------------------------ how they go: [idle, walk, run, what is laid over it, gait, feel]
const GAITS = {
  shuffle: ['sway', 'plain/walkingb', 'dead/run', { limp: .05, over: { walk: 'dead/walk', w: .35 }, add: { chest: [9, 0, 0], neck: [8, 0, 0], head: [-6, 0, 0] } }, { bob: .2, sway: 1.1, weave: .14, lift: .06, armSwing: .15 }, 'lax'],
  stalk: ['crouch', 'magic/crouch-walk-forward', 'magic/run-forward', { add: { spine: [5, 0, 0], chest: [8, 0, 0], head: [-14, 0, 0] } }, { crouch: .05, bob: .4, sway: .6, weave: .12, lift: .16 }, 'lithe'],
  march: ['proud', 'great/walk', 'great/run', { add: { spine: [-3, 0, 0], chest: [-2, 0, 0] } }, { bob: 1.3, sway: .3, weave: 0, armSwing: .5, lift: .15 }, 'iron'],
  limp: ['lean', 'plain/walking', 'plain/running', { limp: .16, add: { spine: [2, 0, 5], chest: [5, 0, 5], neck: [0, 0, -6], head: [0, 0, -5] } }, { limp: .4, bob: 1.1, sway: 1.1, weave: .08 }, 'heavy'],
  lurch: ['heavy', 'beast/walking', 'beast/run', { limp: .06, add: { spine: [4, 0, 0], chest: [8, 0, 0], neck: [-4, 0, 0], head: [-9, 0, 0] } }, { bob: 1.7, sway: 1.7, weave: .08, step: 1 }, 'heavy'],
  glide: ['calm', 'magic/walk-forward', 'magic/run-forward', { over: { walk: 'magic/idle4', w: .85 }, add: { neck: [8, 0, 0], head: [6, 0, 0] } }, { bob: 0, sway: .5, weave: .05, lift: .03 }, 'ghost', { drift: { up: .07, bob: .02, back: .18, hz: 1.0, lean: 7, sway: .02 } }],
  scuttle: ['crouch', 'magic/crouch-walk-forward', 'dead/run', { add: { hips: [8, 0, 0], spine: [8, 0, 0], chest: [16, 0, 0], neck: [-10, 0, 0], head: [-24, 0, 0] } }, { crouch: .13, bob: .6, twitch: .7, weave: .3, armSwing: .5, step: .8 }, 'loose'],
  stagger: ['slack', 'plain/walkingb', 'dead/run', { limp: .05, over: { walk: 'dead/walk', w: .55 }, add: { spine: [-3, 0, 4], chest: [4, 0, 6], neck: [4, 0, -12], head: [2, 0, -10] } }, { bob: .8, sway: 2.2, weave: .42, limp: .15 }, 'loose'],
  skip: ['twitch', 'sword/walk', 'plain/runningb', { limp: .08, add: { spine: [-5, 0, 0], chest: [-4, 0, 0], head: [4, 0, 6] } }, { bob: 2.6, sway: 1.4, weave: .22, lift: .3, twitch: .3, armSwing: .6 }, 'lithe'],
  drag: ['lean', 'axe/unarmed-walk-forward', 'dead/run', { limp: .26, add: { hips: [0, 6, 0], spine: [6, 0, 7], chest: [10, 0, 6], neck: [-3, 0, -8], head: [-6, 0, -6] } }, { limp: .75, bob: 1.3, sway: 1.2, weave: .12, lift: .1 }, 'lax'],
  wade: ['heavy', 'great/walk2', 'great/run', { add: { spine: [6, 0, 0], chest: [7, 0, 0], head: [-10, 0, 0] } }, { crouch: .04, bob: 1.5, sway: 1.9, weave: .1, lift: .30, armSwing: .55, step: .9 }, 'fat'],
  puppet: ['slack', 'bow/walk-forward', 'plain/runningb', { over: { walk: 'plain/idle2', w: .3 }, add: { neck: [6, 0, 9], head: [4, 0, 12] } }, { bob: 1.9, sway: .9, weave: .2, twitch: .9, lift: .26, armSwing: .1, step: .85 }, 'loose'],
  stride: ['proud', 'axe/walk-forward', 'axe/run-forward', { add: { spine: [-2, 0, 0] } }, { bob: .8, sway: .7, weave: .03, armSwing: .45 }, 'calm'],
  totter: ['weary', 'magic/walk-forward', 'magic/run-forward', { over: { walk: 'plain/idle2', w: .35 }, add: { spine: [6, 0, 0], chest: [10, 0, 0], neck: [6, 0, 0], head: [-8, 0, 0] } }, { bob: .5, sway: 1.6, weave: .18, lift: .07, step: .7, twitch: .15 }, 'lax'],
  prowl: ['bristle', 'beast/walking', 'beast/run', { add: { hips: [4, 0, 0], spine: [5, 0, 0], chest: [14, 0, 0], neck: [-8, 0, 0], head: [-18, 0, 0] } }, { crouch: .08, bob: .9, sway: 1.1, weave: .16 }, 'lithe'],
  burden: ['heavy', 'sword/walk2', 'great/run', { limp: .03, add: { hips: [3, 0, 0], spine: [8, 0, 0], chest: [12, 0, 0], neck: [-8, 0, 0], head: [-14, 0, 0] } }, { bob: 1.1, sway: 1.5, weave: .06, lift: .09, step: .85 }, 'heavy'],
};
const STANDS = { sway: 'dead/idle', heavy: 'beast/breathing-idle', proud: 'great/idle4', lean: 'great/idle2', calm: 'magic/idle4', watch: 'magic/idle3', crouch: 'magic/crouch-idle', twitch: 'plain/idleb', weary: 'plain/idle2', slack: '~dead/idle', bristle: 'beast/idle2', pray: 'magic/idle2', guard: 'great/idle5', sag: 'beast/idle' };

// ------------------------------------------------------------------------------------------------ how they strike: [how long a grown body takes, ways to do it]
const BLOWS = {
  chop: [.60, 'heave+cleave', 'uplift+cleave', 'heave+chop'], mow: [.74, 'round+fell', 'hack+scythe', 'shoulder+fell'], hew: [.56, 'flick+hew', 'round+hew', 'pommel+first'], split: [.84, 'uplift+sunder', 'flex+cleave', 'heave+war1'], sweep: [.68, 'hack+sweep', 'twirl+sweep', 'knee+war2'],
  backhand: [.66, 'hew+rip', 'fling+rip', 'jab+third'], stab: [.46, 'flick+jab', 'hopb+jab', 'ward+jab'], lunge: [.66, 'hopb+lance', 'gather+lance', 'ward+drive'], thrust: [.70, 'gather+drive', 'heave+lance', 'flick+drive'], bash: [.62, 'thump+hook', 'heave+pommel', 'shoulder+hook'],
  slam: [.90, 'uplift+quake', 'flex+chop', 'exalt+quake'], shove: [.70, 'gather+shove', 'thump+shove', 'hunch+shove'], claw: [.48, 'flick+claw', '~rake+claw', 'hunch+claw'], rake: [.60, 'claw+rake', 'flick+rake', 'heave+rake'], maul: [.66, 'heave+maul', '~claw+maul', 'scream+maul'], bite: [.62, 'hunch+bite', 'claw+bite', 'scream+bite'],
  kick: [.54, 'knee+boot', 'hew+round', 'hopb+heel'], knee: [.50, 'hook+knee', 'gather+knee'], stomp: [.74, 'quake+stomp', 'exalt+stomp', 'thump+stomp'], punch: [.42, 'flick+hook', 'jab+hook', '~hook+jab'], hook: [.54, 'round+hook', 'fling+hook'], whirl: [.72, 'hack+wheel', 'sweep+gyre', 'round+cyclone'], under: [.70, 'lowcut+undertow', 'flick+lowcut', 'knee+kneecut'],
  leap: [.86, 'gather+crush', 'hunch+pounce', 'hopb+plunge'], headlong: [.80, 'roar+drive', 'hunch+shove', 'stomp+drive'], flick: [.44, 'gather+flick', 'beckon+flick'], lash: [.60, 'beckon+sling', 'round+sling', 'fling+rip'], butt: [.52, 'exalt+hunch', 'uplift+pommel', 'flex+hunch'], combo: [.60, 'hew+twin2', 'pommel+duo2', 'twin1+twin3'],
  // ---- and how they do what no fist does
  raise: [.84, 'gather+exalt', 'kneel+uplift', 'brood+exalt', 'veil+exalt'], spread: [.92, 'brood+open', 'gather+burst', 'hunch+open'], throw: [.66, 'flick+fling', 'heave+toss', 'gather+sling'], push: [.82, 'gather+hurl', 'veil+hurl', 'brood+shove'], kneel: [1.06, 'veil+kneel', 'uplift+kneel', 'gather+kneel'], scream: [.74, 'hunch+scream', 'brood+roar', 'gather+scream'],
  shoot: [.88, '~nock+flick', '~nock+sling'], ring: [.70, 'uplift+beckon', 'gather+beckon', 'heave+beckon'], summon: [1.24, 'kneel+unearth', 'brood+unearth', 'scoop+unearth'], stir: [.72, 'gather+twirl', 'scoop+twirl', 'beckon+veil'], clap: [.84, 'open+clap', 'exalt+clap', 'gather+clap'], drink: [.80, 'scoop+gather', 'beckon+gather', 'scoop+brood'], call: [.72, 'thump+warcry', 'exalt+warcry', 'hunch+roar'],
};
/** 'hew', '~hew', 'hew@.7', 'hew@.7/1.5' as strokes for this name; anything that is written in strokes already stays as it is. */
export function blow(word, rnd = () => .5, w = 1) {
  if (typeof word !== 'string') return word; const m = /^(~?)(\w+)(?:@([\d.]+))?(\/[\d.]+)?([!.]?)$/.exec(word), B = m && BLOWS[m[2]]; if (!B) return word.includes('@') ? word : word + '@.62';
  let s = B[1 + Math.floor(rnd() * (B.length - 1))]; if (m[1]) s = s.split('+').map((x) => (x[0] === '~' ? x.slice(1) : '~' + x)).join('+'); return `${s}@${m[3] || r2(B[0] * [.90, 1, 1.18][w] * (.94 + rnd() * .12))}${m[4] || ''}${m[5]}`;
}

// ------------------------------------------------------------------------------------------------ what they carry. Upper arm, forearm, and the way the thing points (or the hand): outwards, up, forwards; how firmly he keeps it there standing, walking, running
const CARRY = {
  low: [[.44, -.86, .06], [.26, -.62, .72], [.18, -.02, .98], [.75, .80, .70]], ready: [[.46, -.80, .30], [.12, -.06, .98], [.10, .70, .70], [.85, .85, .75]], staff: [[.52, -.72, .42], [.18, .04, .98], [.03, .995, .10], [.96, .96, .90]], shoulder: [[.46, -.84, .18], [-.06, .42, .90], [.16, .74, -.64], [.92, .94, .90]],
  trail: [[.52, -.82, -.24], [.34, -.86, -.36], [.36, -.46, -.81], [.85, .92, .85]], lamp: [[.58, -.52, .62], [.26, .22, .94], [.16, .10, .98], [.96, .96, .90]], candle: [[.42, -.86, .32], [.14, .16, .97], [.05, .97, .12], [.96, .96, .90]], swing: [[.42, -.86, .28], [.18, -.40, .90], [.16, -.20, .96], [.90, .92, .85]], shield: [[.44, -.78, .44], [-.44, -.06, .89], [-.60, .02, .80], [.96, .97, .94]],
  book: [[.40, -.86, .30], [-.30, .02, .95], [-.24, .06, .97], [.96, .96, .90]], clasp: [[.42, -.80, .42], [-.70, .08, .70], [-.80, .16, .56], [.96, .97, .94]], free: null,
};
// tool: [how it is carried, blows, is it long, both hands on it]
const T = (c, a, long = 0, two = 0) => [c, a.split(' '), long, two], TOOLS = Object.fromEntries(Object.entries({
  'knife sickle cleaver hook shears saw fishhook dagger broken': T('low', 'hew stab backhand rake'), 'hatchet axe mace club hammer bone femur key pick': T('low', 'chop hew bash backhand'), 'sword blade cutlass': T('ready', 'hew sweep stab combo'), 'greatsword greataxe maul greathammer anchor': T('shoulder', 'split mow whirl slam', 1, 1), 'flail chain ropehook': T('swing', 'lash hew whirl'),
  'spear trident pike halberd harpoon fork pitchfork lance': T('staff', 'lunge thrust mow under', 1, 1), 'scythe rake shovel spade oar paddle': T('staff', 'mow under split sweep', 1, 1), 'staff crook crosier pole broom ladle bellstaff banner': T('staff', 'thrust sweep split bash', 1), 'torch candle candlestick candelabra': T('candle', 'hew stab chop'), 'lantern lamp cage scales': T('lamp', 'bash hook flick'),
  'censer bell bucket pail jar head': T('swing', 'lash bash hook'), 'book tablet bowl skull heart': T('book', 'butt shove bash'), 'net whip rope': T('swing', 'lash flick whirl'), 'round tower door wheel shield': T('shield', 'bash shove'), 'bundle corpse child doll': T('clasp', 'butt kick'), 'stake nail needle': T('ready', 'stab chop hew'), 'claws': T('low', 'claw rake maul'), 'crossbow': T('ready', 'bash shove'), 'bow': T('low', 'bash backhand'),
}).flatMap(([k, v]) => k.split(' ').map((n) => [n, v])));
const EMPTY = { 0: 'claw rake bite kick', 1: 'claw maul punch bash', 2: 'maul stomp slam shove' }, HURT = { heavy: 'heavy', iron: 'heavy', fat: 'load', loose: 'light', lax: 'whip', lithe: 'light', calm: 'stiff', ghost: 'whip' }, RISE = { heavy: 'heave', iron: 'heave', fat: 'heave', loose: 'claw', lax: 'claw', lithe: 'claw', calm: 'plank', ghost: 'plank' };
const FALL = { back: 'B B2 B3 B4', front: 'F F2 F3 F4 F5', side: 'S S2 S3', knees: 'F4 F5 F3', slow: 'B B2 F4' }, LAST = [['sword/death2', .2, 3.6, 2.1], ['great/death2', .1, 2.55, 1.7], ['dead/dying', .1, 3.3, 1.6], ['magic/react-death-forward', .1, 3.4, 1.8], ['magic/react-death-backward', .15, 3.4, 1.9], ['beast/dying', .1, 3.4, 1.8]];
// something long is laid out to the side while he climbs, or it would come through the floor before him
const CLEAR = (s, q) => { const [a, f, h] = ['a' + s, 'f' + s, 'h' + s]; return [[0, { [a]: [.80, -.45, .38], [f]: [.70, -.30, .64], [h]: [.85, -.10, .50] }], [.40 * q, { [a]: [.90, -.10, .40], [f]: [.80, -.26, .54], [h]: [.90, .06, .42] }, 'o'], [.85 * q, { [a]: [.84, -.44, .30], [f]: [.76, -.42, .50], [h]: [.90, .16, .40] }], [1.35 * q, { [a]: [.60, -.72, .34], [f]: [.40, -.40, .82], [h]: [.50, .50, .70] }]]; };
const MINE = new Set('gait idle atk atk2 atk3 R L weight feel rise hurts die skirt arms2 hangs add own seed boss walk run limp rest falls is drift steel wide flat lay'.split(' '));

/** One of them: { who, die, is, falls, own }, each with his name in it. */
export function folk(name, o = {}) {
  const d = dice(name, o.seed | 0), pick = (l) => l[Math.floor(d() * l.length)], sg = () => (d() < .5 ? -1 : 1), about = (v, k = .12) => r2(v * (1 - k + 2 * k * d())), w = o.weight ?? (o.boss ? 2 : 1), W = GAITS[o.gait] || GAITS[pick(['shuffle', 'limp', 'stagger', 'lurch', 'totter'])], [stand, walk, run, over, gait, feels, more] = o.skirt && W === GAITS.scuttle ? GAITS.prowl : W, feel = o.feel || feels;
  // ---- how he goes and stands
  const I = o.idle || stand, tilt = sg(), add = {}; for (const c of ['hips', 'spine', 'chest', 'neck', 'head']) { const v = mix3(over.add?.[c], o.add?.[c]); add[c] = [r2(v[0] + (d() - .5) * 4), r2(v[1] + (d() - .5) * 5), r2((v[2] + (c === 'neck' || c === 'head' ? 2.5 : 0)) * tilt + (d() - .5) * 3)]; }
  const keep = {}, stance = { arms: [.36, -.90, .20], fores: [.10, -.50, .85] }, fist = {}, tools = {}; let long = 0, two = 0;
  for (const s of 'RL') { const x = o[s]; if (!x || x === 'free') continue; const t = TOOLS[x], C = CARRY[t ? t[0] : x]; if (!C) continue; tools[s] = t; const [a, f, h, k] = C; stance['a' + s] = a.map((v) => r2(v + (d() - .5) * .06)); stance['f' + s] = f.map((v) => r2(v + (d() - .5) * .06)); stance['h' + s] = h; keep[s === 'R' ? 'right' : 'left'] = k; fist[s] = { way: 'fist' }; if (t?.[2]) long = s; if (t?.[3] && !o[s === 'R' ? 'L' : 'R']) two = 1; }
  const G = { walk: 1, runAt: 9, stride: 1.5, ...gait, bob: about(gait.bob || 0, .15), sway: about(gait.sway || 0, .2), weave: about(gait.weave || 0, .2) }, moves = go(STANDS[I] || I, o.walk || walk, o.run || run, { rest: o.rest ?? about(w === 0 ? .8 : w === 1 ? .6 : .5, .25), ...(over.limp || o.limp ? { limp: o.limp ?? about(over.limp, .2) } : {}), ...(over.over ? { over: over.over } : {}), add, ...(Object.keys(keep).length ? { keep } : {}) });
  // ---- what he does
  const does = {}, clips = {}, L = (tools.R || tools.L)?.[1] || EMPTY[w].split(' '), i = Math.floor(d() * L.length), hand = !tools.R && tools.L ? '~' : ''; const said = { atk: hand + L[i], atk2: hand + L[(i + 1 + Math.floor(d() * (L.length - 1))) % L.length], ...Object.fromEntries(Object.entries(o).filter(([k]) => !MINE.has(k) || /^atk/.test(k))) };
  for (const k in said) { const v = said[k]; if (v === null) continue; if (typeof v === 'string') does[k] = blow(v, d, w); else clips[k] = v; }
  // ---- what is done to him
  const [rn, rs] = (o.rise || (o.boss ? 'throne' : RISE[feel] || 'claw')).split('/'), dur = +rs || about({ claw: 1.6, heave: 1.95, throne: 3, plank: 1.8, drag: 1.5 }[rn], .1), base = { claw: 1.55, heave: 1.95, throne: 3, plank: 1.75, drag: 1.5 }[rn], hn = o.hurts || (o.boss ? 'guard' : HURT[feel] || 'light'), F = o.die && FALL[o.die], ways = (l, n) => { const a = l.split(' '), x = []; while (x.length < n && a.length) x.push(a.splice(Math.floor(d() * a.length), 1)[0]); return x.join(' '); };
  const own = {
    goes: o.gait || 'shuffle', stance, folk: 1, ...(o.wide ? { wide: o.wide } : {}), ...(Object.keys(fist).length ? { fist } : {}), hurts: [hn, { s: sg(), k: about([1.15, 1, .8][w]), w: about(1.1, .25) }], rise: [rn, { s: sg(), dur, ...(long === 'R' && rn !== 'throne' ? { arm: CLEAR('R', dur / base) } : {}) }],
    beat: [['chest', [about([1.5, 3, 4.5][w]), r2((d() - .5) * 8), r2((d() - .5) * 6)], r2(d() * .1)], [pick(['head', 'neck', 'spine']), [about(2.5, .5), 0, r2((d() - .5) * 7)], pick([0, 1, 2]), r2(.04 + d() * .08)]],
    sway: [['chest', [about(1.4, .4), 0, about(1.2, .5)], r2(.18 + d() * .18)], ['neck', [r2(-1 - d()), about(2, .5), 0], r2(.16 + d() * .2), r2(d() * 2)]], ...(o.skirt ? { round: .085, flat: .13 } : {}), ...(Object.keys(clips).length ? { clips } : {}), ...o.own,
  };
  if (own.clips && o.own?.clips) own.clips = { ...clips, ...o.own.clips };
  if (o.lay) own.clips = { ...own.clips, ...Object.fromEntries(Object.entries(o.lay).map(([k, v]) => [k, (W) => ({ ...(clips[k] || W[k]), ...v })])) };          // laid over one of his blows: `turn` so that it lands before him, `keys` for the arm that must stay out of its own way
  const arm2 = ['A', 'B'].map((q, n) => ({ bones: [1, 2, 3].map((i) => 'hng' + q + i), tip: [n ? -.05 : .05, -.14, .02], stiff: 9 + 6 * d(), grav: 4, drag: 3.2, wind: .5 })), hangs = [...(o.arms2 ? arm2 : []), ...(o.hangs || []).map((h) => (Array.isArray(h) ? { bones: [h[0]].flat(), tip: h[1] || [0, -.2, 0], stiff: 1.5, grav: 9.8, drag: 1.4, wind: .3, ...h[2] } : h))];
  const die = o.boss && !F && !o.falls ? pick(LAST) : Array.isArray(o.die) ? o.die : null, steel = o.steel ?? (tools.R ? 1 : 0);
  return {
    who: { [name]: [G, moves, does] }, die: die ? { [name]: o.boss && d() < .5 && !Array.isArray(o.die) ? ['~' + die[0], ...die.slice(1)] : die } : {},
    is: { [name]: { w, feel, ...(steel ? { steel: 1 } : {}), ...(two ? { grip: { at: about(.32, .1), stand: 0, walk: 0, run: 0 } } : {}), ...(more || {}), ...(o.flat ? { flat: o.flat } : {}), ...(o.drift ? { drift: { up: .07, bob: .02, back: .2, hz: 1, lean: 7, ...o.drift } } : {}), ...(hangs.length ? { hangs } : {}), ...o.is } },
    falls: { [name]: o.falls || (F ? [ways(F, 2), ways(F, 2), ways(F, 2)].join(',') : [ways(FALL.back, 2), ways(FALL.front, 2), ways(FALL.side, 2)].join(',')) }, own: { [name]: own },
  };
}
/** All the people of a land in one: ...people({ v_ash_widow: { … }, … }) in its index.js. More of the same (from motion.js) may follow: people({…}, { who: YARD_WHO, own: YARD_OWN }). */
export function people(P, ...others) { const A = { who: {}, die: {}, is: {}, falls: {}, own: {} }; for (const B of [...Object.entries(P).map(([n, o]) => folk(n, o)), ...others]) for (const k in B) A[k] = { ...A[k], ...B[k] }; return A; }
/** Those who live in a town and harm nobody: the same words, no blows. Their entry in people.js says  model: 'v_rest_jen', moves: 'v_rest_jen'. How each of them stands: RESTS in lines/folk.js. */
export const townsfolk = (P) => lines(rested(Object.keys(P))) && people(Object.fromEntries(Object.entries(P).map(([n, o]) => [n, { ...o, atk: null, atk2: null }])));
/** The words, for a test or a page of them. */
export const WORDS = { gaits: Object.keys(GAITS), stands: Object.keys(STANDS), blows: Object.keys(BLOWS), carries: Object.keys(CARRY), tools: Object.keys(TOOLS), rises: ['claw', 'heave', 'throne', 'plank', 'drag'], hurts: ['light', 'heavy', 'crawl', 'load', 'stiff', 'whip', 'guard'], falls: Object.keys(FALL) };
