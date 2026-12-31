// One enemy on the floor of the book of enemies (src/ui/bestiary.js): the same body, coat, weapon and size as in the game, everything it can do, by name, and the turning of its clock.
import * as THREE from 'three';
import { CREATURES } from '../anim/creatures.js';
import { FOES } from '../data/foes.js';
import { bring } from '../lands/bring.js';

export const nice = (s) => { const t = s.replace(/_/g, ' ').replace(/([a-z])([A-Z0-9])/g, '$1 $2').trim(); return t[0].toUpperCase() + t.slice(1).toLowerCase(); };
const TAIL = .55, JUMP = { at: .34, air: .46, high: 1.9 };          // how long one goes on looking after a move is over; a leap as the game leaps it (game/unit.js)
const NAME = { atk: 'First blow', atk2: 'Second blow', atk3: 'Third blow', atk4: 'Fourth blow', swing1: 'First blow', swing2: 'Second blow', swing3: 'Third blow', cast: 'Cast', hurt: 'Struck', hurt2: 'Struck, second', hurtL: 'Struck from the left', hurtR: 'Struck from the right', hurtB: 'Struck from behind', stagger: 'Stagger', stunned: 'Stunned',
  die: 'Fall', die2: 'Fall, second', dieB: 'Fall backwards', dieB2: 'Fall backwards, second', dieF: 'Fall forwards', dieF2: 'Fall forwards, second', dieS: 'Fall sideways', dieS2: 'Fall sideways, second', rise: 'Get up', getup: 'Get up again', stake: 'Hang still, as if dead', noose: 'Throw the noose', nose: 'Sniff about', coat: 'Shake its coat', fly: 'Brush off a fly', tap: 'Tap', gape: 'Gape', lean: 'Lean', peer: 'Peer about', round: 'Look round', turn: 'Turn round', shiver: 'Shiver', gulp: 'Gulp', call: 'Call', charge: 'Charge', fuse: 'Light the fuse', ow: 'Ow', oh: 'Oh', no: 'No', mounted: 'Ride' };
/** What a land has put before the names of its moves so that no two are called alike. */
const BEFORE = /^(barr|mill|ink|oss|heel|[dao]_)(?=[a-z]{3})/, FALL = /^(die|d_die)/, HURT = /^(hurt|stagger|stunned)/, BLOW = /^(atk\d?|cast|swing\d)$/;
const label = (k) => NAME[k] || nice(k.replace(BEFORE, ''));

/** The two crews wear borrowed bodies in coats of their own and carry things out of the joiner's shop. */
async function crewOf(id, W, S) {
  const { bind } = await import('../world/rails.js'), { coat, BOOK } = await import('../world/shipyard.js'), live = id.startsWith('uc_') ? await import('../live/company.js') : await import('../live/pirates.js'), inner = id === 'uc_inner';
  if (inner) { const M = CREATURES.uc_marshal.clips; CREATURES.uc_inner ||= { ...CREATURES.night_wraith, clips: { ...CREATURES.night_wraith.clips, ...Object.fromEntries(Object.entries(M).filter(([k]) => !/^(hurt|die|rise)/.test(k))) } }; }
  await (live.enlist || live.muster)(W, [inner ? 'uc_marshal' : id]); const paint = coat(await bind(S, '', BOOK), { uLies: { value: new THREE.Vector4() } }, { go: true, two: true });
  return { scale: inner ? live.SCALE.uc_marshal * .84 : live.SCALE[id] || 1, paint, dress: (b) => { b.u.uRimK.value = 1.5; if (inner) return b.coat({ c: [.010, .008, .012], c2: [.09, .035, .02], k: .6, k2: .6, metal: .5, rough: .3 }); if (live.COATS) b.coat(live.COATS[id]); live.dress(b, id, paint); }, mate: id === 'uc_rider' ? { name: 'uc_lancer', def: CREATURES.spine_lancer, coat: live.COATS.uc_banner } : null };
}
const SADDLE = { dur: 1, loop: true, full: true, fade: .05, keys: [[0, { root: [0, -.30, 0], kL: [.34, .22, .22], kR: [.34, .22, .22], chest: [16, 0, 0], head: [-6, 0, 0], aR: [.5, -.5, .7], fR: [.1, -.1, .99], hR: [0, -.1, .99], aL: [.4, -.7, .55], fL: [-.4, -.1, .9] }], [.5, { root: [0, -.27, 0], chest: [20, 0, 0] }], [1, { root: [0, -.30, 0], chest: [16, 0, 0] }]] };          // as in live/siege.js

export class FoeShow {
  /** Whatever it needs is fetched, and nothing else: its land's code, its model, its motion. */
  static async make(id, land, W, S) {
    if (land) await bring(land); const crew = /^(uc|ap)_/.test(id) ? await crewOf(id, W, S) : null; await W.fetch([id]); if (!W.ready[id]) throw new Error('no body for ' + id); return new FoeShow(id, W, crew);
  }
  constructor(id, W, crew) {
    const F = this.F = FOES[id] || { name: '', speed: 1.4, do: [] }, take = (n, def) => { const b = W.take(n, def, { lod: 0 }); W.out.delete(b); b.root.removeFromParent(); return b; }; this.id = id; this.crew = crew; const b = this.body = take(id, CREATURES[id]); b.st.scale = crew ? crew.scale : F.tall || 1; b.st.x = b.st.z = 0; if (crew?.mate) { const m = this.mate = take(crew.mate.name, crew.mate.def); m.rig.learn('mounted', SADDLE); m.coat(crew.mate.coat); m.st.scale = 1.02; }
    this.models = [...new Set([b.model, this.mate?.model].filter(Boolean))]; this.face = 0; this.wear(); this.learn(); this.begin('stand');
  }
  get roots() { return [this.body.root, this.mate?.root].filter(Boolean); }
  /** Its own skin, whole: healing takes the coat off as well. */
  wear() { this.body.heal(); this.crew?.dress(this.body); if (this.mate) { this.mate.heal(); this.mate.coat(this.crew.mate.coat); this.mate.u.uRimK.value = 1.5; this.mate.rig.play('mounted', { fade: .01 }); } }
  learn() {
    const F = this.F, C = this.body.rig?.clips || {}, M = this.moves = {}, v = F.speed || 0, add = (id, group, name, o) => { if (!M[id]) M[id] = { id, group, name, ...o }; }, deed = {}; for (const a of F.do || []) for (const k of [a.clip].flat()) deed[k] ||= a;
    add('stand', 'walk', 'Stand', { way: [0, 0] }); if (v && !F.rooted) { add('walk', 'walk', 'Walk', { way: [0, v * .62] }); if (F.runs) add('run', 'walk', 'Run', { way: [0, v] }); if (F.keeps) { add('back', 'walk', 'Walk backwards', { way: [0, -v * .8 * .62] }); add('left', 'walk', 'Step to the left', { way: [v * .45 * .62, 0] }); add('right', 'walk', 'Step to the right', { way: [-v * .45 * .62, 0] }); } }
    const put = (k, group) => add('c_' + k, group, label(k), { clip: k, jump: deed[k]?.leap ? JUMP : null }), all = Object.keys(C).filter((k) => k[0] !== '~'); for (const k in deed) if (C[k]) put(k, 'fight'); for (const k of all) if (BLOW.test(k)) put(k, 'fight'); for (const k of all) if (HURT.test(k)) put(k, 'hurt'); for (const k of all) if (FALL.test(k)) put(k, 'fall'); if (C.rise) put('rise', 'other'); for (const k of all) put(k, 'other');
    const seen = {}; for (const m of Object.values(M)) { const n = seen[m.name] = (seen[m.name] || 0) + 1; if (n > 1) m.name += ' ' + n; }
  }
  begin(id) { const m = this.now = this.moves[id] || this.moves.stand, b = this.body, s = b.st; this.at = 0; if (this.fell) { this.wear(); this.fell = false; } s.y = 0; s.air = false; s.vx = m.way ? m.way[0] : 0; s.vz = m.way ? m.way[1] : 0; if (!b.rig) return; if (!m.clip) return void b.rig.stop(.2); this.fell = FALL.test(m.clip); b.rig.play(m.clip, { fade: .09, hold: this.fell }); this.ended = false; }
  fresh(id) { this.wear(); this.fell = false; this.begin(id); this.body.st.vx = this.body.st.vz = 0; }
  long(id) { const m = this.moves[id], c = m?.clip && this.body.rig.clips[m.clip]; return c ? (c.loop ? Math.max(2.4, (c.dur || 1) * 2) : c.dur || 1) + (FALL.test(m.clip) ? 1.4 : TAIL) : 0; }
  tick(dt) {
    const b = this.body, s = b.st, m = this.now, c = m.clip && b.rig?.clips[m.clip]; this.at += dt; if (m.jump) { const q = (this.at - m.jump.at) / m.jump.air; s.y = q > 0 && q < 1 ? Math.sin(q * Math.PI) * m.jump.high : 0; s.air = s.y > .05; } if (c?.loop && !this.ended && this.at > this.long(m.id) - TAIL) { this.ended = true; b.rig.stop(.2); }
    s.x += s.vx * dt; s.z += s.vz * dt; b.update(dt); if (b.rig) b.rig.events.length = 0; const j = this.mate; if (j) { j.root.visible = !this.fell; Object.assign(j.st, { x: s.x - Math.sin(s.yaw) * .16, y: s.y + b.height * s.scale * .43, z: s.z - Math.cos(s.yaw) * .16, yaw: s.yaw, still: true }); j.update(dt); j.rig.events.length = 0; }
  }
  has(bone) { return this.body.rig?.id[bone] !== undefined; }
  where(bone, out) { this.body.root.updateMatrixWorld(true); return this.body.at(bone, out); }
  get middle() { const s = this.body.st; return { x: s.x, y: s.y, z: s.z }; }
  get lies() { return this.fell && this.has('hips') ? this.where('hips') : null; }
  /** A body has nothing of its own but its materials and its bones: the model stays until it is forgotten. */
  dispose() { for (const b of [this.body, this.mate]) if (b) { b.root.removeFromParent(); b.dispose(); } this.crew?.paint.dispose(); }
}
