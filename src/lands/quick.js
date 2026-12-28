// A small language for quick places: what foes do to you, who they are, what happens only here, how they sound. Not one of these needs its inside read; the words are all here.
//
// A land's folder takes acts, foes, crowd, rule and voices from here (../quick.js):
// Stairs: think flat. y 0 is the ground wherever it lies; never add its height. All that goes through G.fx (marks, forms, beams, bits) follows the stairs by itself, however wide.
//   export const DEEDS = acts({ xx_furrow: { shape: 'line', of: 'roots', l: 8, w: .5, bend: .5, slow: 40, dmg: 1.1 }, xx_hail: { shape: 'spots', of: 'ice', n: 6, gap: .2, r: .9, freeze: 1 } });      // land.deeds
//   export const FOES = foes({ xx_tiller: { name: 'Root Tiller', role: 'bruiser', acts: ['xx_furrow'], voice: 'xx_tiller', glow: ['poison', .3] }, xx_king: { name: 'The Last Tiller', title: '...', role: 'guardian', acts: ['xx_furrow', 'xx_hail', 'xx_third'], tall: 1.5, voice: 'xx_king' } }, DEEDS);      // land.foes
//   export const ONLY = rule({ tide: { kind: 'tide', of: 'brine', every: 34, says: ['The tide is coming in', 'It is here', 'It goes'] }, light: { kind: 'dead', of: 'moon', does: 'boon', odds: .3 } }, { stages: { 1: ['tide'] }, says: ['The sea has heard him'] });      // land.only
//   export const VOICES = voices({ xx_tiller: 'giant deep wood breath', xx_king: { kind: 'choir', pitch: .7, with: ['bell', 'stone'] } });      // land.voices
//
// ACT  { shape, of, ... }. Any two deeds of a land differ in shape, matter and rhythm (node tools/tests/acts.mjs says which do not; same: 'why' if it is meant). See one: node tools/tests/quickacts.js land=<land> one='{ shape: ..., of: ... }'
//   shape   line {l,w,bend,v} · trio (three of them) {fan} · cross {l,n,gap} (on him) · path (winds to him and past him, stays bad) {l,w,v,bend,stay} · cone {r, dur: he goes on breathing} · spot {r, from: 'sky'} · round (about himself) {r, hole: close in is safe}
//           ring (runs outwards, with ways through) {r,v,gaps,wide} · wall {w,thick,stay, v,far: it comes on} · spots {n,R,r,gap, how: 'strew|row|ring|cross|spiral|chase'} · rain (the same out of the sky) · pool {r,stay,n} · beam (turns) {l,sweep,dur,both}
//           leap {r,l,high} · dash {l,w,v,stay} · dive (under the floor and up) {r,v,under} · hook {l,w} · lob {n,r,R,high} · bolt {n,fan,waves,gap,v,l} · seek (slow, it knows him) {n,v,r,stay} · orbit {n,R,stay} · suck {r,dur,pull, on: 1 at him}
//           trap {n,r,R,stay} · totem {stay,gap,r, pulse: 'ring|bolts|spot|mend'} · egg {call,n,stay} · call {call: [kind, n], most} · ward (the others) {less,stay,n} · mend (the others) {k,n} · swap {r,delay} · curse {r,stay} · eat (a corpse) {k,far}
//   of      roots thorns spores moss mud water brine ice snow sand salt glass ash coals fire metal bronze blood bone ribs teeth flesh maggots flies feathers pages ink wax nails iron chains moon stars void shadow lightning gas smoke cloth hair
//           coins stone wood leaves silk oil acid light. Each brings its own solids, bits, mark on the floor, stain, thread and noises, and what it does (ice slows, thorns bleed ...; plain: true, only what you say)
//   colour  c: the bright one, d: the dark one, edge: the warning [r, g, b] (light above 1 glows) · body: another solid (SOLIDS) · floor, yarn, stains: 0..2 (how long it lies), lots: how much of it
//   force   tell (seconds of warning, never under .6), dmg (times his blow), el, slow, freeze, stun, burn, bleed, poison, weaken, fear, knock, push, pull, quake
//   rhythm  n, gap (between two), stay (what lies there afterwards, seconds), v
//   end     'burst' | 'pool' | 'seeds' | 'call' (call: [kind, n]) | 'back' (it comes home the way it went, again: seconds later) | (G, x, z, q) => ... or several in a list
//   by hand more(G, f, S, x, z, q): once where it lands; a function in the place of the row: (tools) => ({ warn(f, S, lead, t) {}, go(f, S, H, t) {} })
//
// FOES { role, acts: [...], hits: ['atk', 'atk2'], clips: { deed: 'clip' }, life, blow, pace (times), ... }. role: grunt bruiser heavy guard runner swarm ambusher caster healer flyer guardian (stands: 75 seconds; stages: [0, 1, 2]). All numbers are level 1. hits: the clips of the plain blows (grunt, bruiser, heavy, guard, runner, ambusher have two: atk, atk2).
//      Anything else goes into the line as it is: name, title, voice, tall, r, glow: ['fire', .5] (an element of data/elements.js), blood, keeps, runs, sly (needs a clip `stake`). crowd(FOES, 'xx_king') makes the packs for the kit.
//
// RULE { name: { kind, of, says: ['it comes', 'it is here', 'it is over'], stage: 1 (only from then on), ... } }, { stages: { 1: [names], 2: [...] }, says: [first turn, second turn], more(R, dt) }
//   on a clock (every, tell, last, first: 0..1, dmg, foes: 0 leaves them alone; shelter: by: ['v_xx_rib'] the land's own things, or n rounds within reach):
//           wave (runs across once) · wind {push} · tide (stands on the floor) · glare (stand in the shade) · dark (stand at the lamps) · toll {n rings, by} · fall {n, r} · pass {w, spin} (something drives through) · lean {pull, r} (everything slides to a mouth) · hush {who: ['v_xx_a'] come a step nearer in it, gives} (stand still or be heard; the fourth line is said to whoever was)
//   on the way  beast {at: [.3, .55, .78], shows: ['sight', 'roar', 'charge'], w, dmg, body} (the guardian shows himself in those clearings; for a hunt: quick/beast.js)
//   places  spring {does: 'heal|haste|wrath|ward|legs', n, bad: 4 breaths, then it turns} · mire {n, slow, dmg} · meter {sec, by or its own fires: something in him fills until he stands there} · still {after} (do not stand still)
//   things  thing {does: 'burst|stun|heal|wrath|sweep|light|pull', n, by, r, min: 2 foes, rest, once} · nest {calls: kind, every, most} (walk up to it: out)
//   dead    dead {does: 'pool|burst|boon|wrath|rise', odds, from: [kinds], calls}
//   Auto-play knows all of them, and none can hold up a walk. Try one: node tools/tests/quickrules.js land=<land> one='{ kind: ..., of: ... }'
//
// VOICE words, one after the other, no others: man woman crone giant choir ghost beast hound boar rat bird insect snake toad fish slime stone wood engine paper horse bell | deep low high shrill wet dry rough clean hollow slow quick soft loud old
//       | and what is heard in it, just the words: wood chain water bees bell breath paper stone glass bone fire wind wings metal blood teeth sobbing. (A word that is both counts as the thing it is first, as something heard in it afterwards.) Or { kind, pitch, wet, rough, breath, slow, loud, with: [...] }.
//
// SONG in index.js: song: { root, mode, beat, lead, often, drone, drum, bass }. Leads: fiddle horn organ glass box saw tubes bones lyre flute toll breath anvil voice steam bugle drops wheel | cello harmonium dulcimer pipes slats jaw conch icicles
//      kettle chant whistle lute nails gong clock. Drones: reed strings choir glow engine wind | bowls bees surf mine bellows wires. No two places share lead, mode, beat and drone: node tools/tests/acts.mjs says so.
export { act, acts, alike, SHAPES, WAYS } from './quick/act.js';
export { MATTERS } from './quick/matter.js';
export { SOLIDS } from './quick/solids.js';
export { foes, crowd, ROLES } from './quick/foes.js';
export { rule, RULES } from './quick/rule.js';
export { voice, voices, KINDS, HEARD } from './quick/voices.js';
