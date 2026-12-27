"""The people of the Forsaken Wilds. Those on two legs are recipes for monsters.py, as in valefoes.py; those on four are put together here and then get their skeleton from tools/pets (bones.py has the joints).
Numbers: src/data/wilds.js; motion: src/anim/vale.js (two legs), src/anim/wilds.js (four).

    . tools/meshy/env.sh; $PY tools/borrow/wildfoes.py [name ...] [--out DIR] [--raw]        --raw: the four-legged ones without bones, to measure them (tools/pets/look.py)"""
import os, sys
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import numpy as np
import monsters
from brood import H
from monsters import I, FG, S, coat, fetch, fewer, paper, turn, whole
from vale import posed
from finish import rebake
from bring import spread
from scipy.spatial import cKDTree
MAN = 'velscourtactics/assets/models/foes/'
# what they carry in front of them, seen in the attitude they were cast in (arms out): a pole held by its middle points forward
POLE = lambda f, l, k=.5, side='R', tris=None, part=None: (f, 'hand' + side, ((-.075 if side == 'R' else .075), -.03, -l * k / 1.2), (90, 0, 0), l, tris, part)
TWO = {
    # small, long in the arm, all ears: the drum is bigger than he is
    'goblin_drummer': dict(f='goblin_green_1', h=1.50, sat=.62, light=.92, hue=((1.02, 1., .72), .42), land=('mud', .16), blood=.40, build={'head': 1.10, 'arm': (1.02, 1.10), 'fore': (1.08, 1.22), 'hand': 1.34, 'thigh': (1.05, .88), 'shin': (1.02, .90), 'neck': (1, .9)}, lean={'chest': (0, -.02, .05), 'head': (0, -.01, .04)}, add=[('^w_war_drum', 'spine', (0, -.20, .29), (20, 0, 0), .60, 1100), ('v_totem', 'chest', (.02, -.36, -.17), (-9, 0, 4), 1.55, 1100, (.10, 1)), *[(*H('w_bone_mace', .52, a)[:5], 330) for a in 'RL']]),
    # everything he owns burns, and he owns all of it on his back
    'goblin_sapper': dict(f='goblin_green_2', h=1.44, sat=.62, light=.90, hue=((1.06, 1., .70), .40), land=('ash', .22), blood=.35, glow=((1., .42, .08), .45, 1.1), build={'head': 1.12, 'arm': (1.05, 1.06), 'fore': (1.10, 1.16), 'hand': 1.36, 'thigh': (1.08, .86), 'shin': (1.05, .88)}, lean={'chest': (0, -.03, .06), 'head': (0, -.02, .05)}, add=[('v_satchel', 'chest', (.05, -.06, -.34), (-12, 0, 8), .62, 760), ('v_satchel', 'hips', (-.20, -.16, .06), (0, 40, -8), .34, 420), (*H('w_powder_bomb', .30, 'R', (0, 0, 0))[:5], 420), (*H('w_powder_bomb', .24, 'L', (0, 0, 0))[:5], 330)]),
    # a candle on its head, a pick, and clay to the knees
    'kobold_digger': dict(f='kobold_3', h=1.62, sat=.50, light=.92, hue=((1.14, 1., .74), .55), land=('mud', .34), blood=.35, build={'head': 1.08, 'arm': (1.10, 1.08), 'fore': (1.22, 1.14), 'hand': 1.42, 'thigh': (1.05, .90), 'shin': (1., .92), 'neck': (1, 1.12)}, lean={'chest': (0, -.03, .06), 'head': (0, -.02, .05)}, add=[POLE('v_pick', 1.12, .30), ('t_candle_floor', 'head', (0, .15, .02), (6, 0, 0), .24, 500)]),
    # he set out for the shrine, and is still walking
    'lost_pilgrim': dict(f='ghoul_4', h=1.86, sat=.50, light=1.04, hue=((1.04, 1., .84), .35), land=('dust', .20), blood=.35, build={'neck': (1, 1.25), 'fore': (.92, 1.14), 'hand': (1, 1.22), 'shin': (.94, 1.05), 'head': 1.04}, lean={'chest': (0, -.02, .06), 'neck': (0, -.02, .05), 'head': (0, -.03, .06)}, add=[POLE('v_lantern', 2.05, .52, 'R', 1000, (.145, 1)), ('v_shells', 'chest', (0, -.17, .155), (-6, 0, 0), .40, 560)]),
    # she stands up when one of hers has been killed
    'den_mother': dict(f='werewolf_brown', h=2.62, sat=.36, light=.84, hue=((1.02, 1., .90), .55), land=('mud', .16), blood=.90, flay=.14, build={'head': 1.14, 'neck': (1.14, 1.05), 'chest': 1.10, 'arm': (1.05, 1.16), 'fore': (1.14, 1.24), 'hand': (1.42, 1.46), 'thigh': (1.04, .84), 'shin': (1., .92), 'foot': 1.15}, lean={'chest': (0, -.04, .12), 'neck': (0, -.05, .10), 'head': (0, -.06, .10)}, add=[('v_boarspear', 'chest', (.12, .10, -.06), (-148, 0, 24), 1.5, 700), ('v_boarspear', 'chest', (-.16, .02, -.10), (-122, 0, -26), 1.15, 420, (.35, 1)), ('v_cubskulls', 'chest', (0, -.17, .25), (-4, 0, 0), .66, 900)]),
}
# the bodies of the tactics game name their joints another way
BONE = dict(root='Spine01', pelvis='Hips', spine_01='Spine', spine_02='Spine1', spine_03='Spine2', neck_01='Neck', Head='Head')
for a, b in (('l', 'Left'), ('r', 'Right')): BONE.update({'clavicle_' + a: b + 'Shoulder', 'upperarm_' + a: b + 'Arm', 'lowerarm_' + a: b + 'ForeArm', 'thigh_' + a: b + 'UpLeg', 'calf_' + a: b + 'Leg', 'foot_' + a: b + 'Foot', 'ball_' + a: b + 'ToeBase', 'ball_leaf_' + a: b + 'Toe_End'})
def named(m):
    """The same body in our own words."""
    if m['names'] and 'pelvis' in m['names']: m['names'] = [BONE.get(n) or ('Left' if n.endswith('_l') else 'Right') + 'Hand' for n in m['names']]
    return m
_load = I.load
def load(p):
    """Bodies of either game by their bare name."""
    q = os.path.join(monsters.EXT, MAN + os.path.basename(p)); return named(_load(p if os.path.exists(p) or not os.path.exists(q) else q))
# ------------------------------------------------------------------------------------------------ four legs
def drape(**p): return p
# attitudes of a hunting party that did not come home
OVER = drape(spine=(38, 0, 8), chest=(44, 0, 6), neck=(28, 0, 12), head=(20, 16, 10), armL=('to', .42, -.86, .30), foreL=('to', .20, -.97, .10), armR=('to', -.30, -.60, .74), foreR=('to', -.12, -.90, .42), thighL=('to', .50, -.42, -.75), shinL=('to', .30, -.90, -.32), thighR=('to', -.42, -.50, -.75), shinR=('to', -.30, -.93, -.22))
ASTRIDE = drape(spine=(-6, 0, 6), chest=(-10, 0, 8), neck=(24, 0, 14), head=(30, 0, 16), armL=('to', .55, -.80, .20), foreL=('to', .18, -.96, .22), armR=('to', -.72, -.55, -.25), foreR=('to', -.40, -.90, .10), thighL=('to', .78, -.52, .35), shinL=('to', .20, -.97, -.10), thighR=('to', -.78, -.52, .35), shinR=('to', -.20, -.97, -.12))
HUNG = drape(spine=(20, 0, -10), chest=(12, 0, -8), neck=(-24, 0, -14), head=(-20, 0, -18), armL=('to', .25, .96, .12), foreL=('to', .10, .98, -.10), armR=('to', -.30, .90, .30), foreR=('to', -.10, .85, .50), thighL=('to', .20, -.95, .22), shinL=('to', .10, -.80, -.58), thighR=('to', -.10, -.98, .10), shinR=('to', -.06, -.96, -.26))
DRY = lambda c: c * [1.05, .92, .70]
def bristle(c):
    """It was blue ice once: a hide of dark bristle, a hoary mane, tusks the colour of old piano keys."""
    l = c @ np.array([.30, .59, .11]); w = np.clip((l - .52) / .25, 0, 1) * np.clip(1 - (c.max(-1) - c.min(-1)) * 3.2, 0, 1); d = (.055 + .945 * l[..., None] ** 1.35) * [.80, .56, .36]; return d * (1 - w[..., None]) + (l[..., None] * [.86, .78, .60]) * w[..., None]
def lifted(T, k=.058):
    """Black is not paint: clay and dried blood in the hollows, so that a dark leg still has a shape under a low moon."""
    im, q = T['base']; x = np.asarray(im.convert('RGB')) / 255.; T['base'] = (monsters.Image.fromarray((np.clip(x + k * (1 - x) ** 6 * [1.18, 1., .78], 0, 1) * 255).astype(np.uint8)), q); return T
_coat = monsters.coat
def coat(*a): T, ao = _coat(*a); return lifted(T), ao
monsters.coat = coat
def standing(V):
    """It was cast in the middle of a stride: both forelegs brought under the shoulder, and the tail cut down from a dragon's to a dog's."""
    V = V.copy(); k = np.clip((.62 - V[:, 1]), 0, 1) * np.clip((V[:, 2] - .20) / .10, 0, 1) * np.clip(np.abs(V[:, 0]) / .05, 0, 1) * np.sign(V[:, 0]); V[:, 2] -= .29 * k; t = np.clip(-.36 - V[:, 2], 0, 9); V[:, 2] += t * .50; return V
BEASTS = {
    'moor_wolf': dict(warp=standing, f='quill_hound', h=1.12, tris=7400, s=.92, sat=.6, light=.70, hue=((1.10, 1., .82), .40), land=('mud', .12), blood=.45, flay=.04),
    'old_tuskfather': dict(f='rime_charger', h=3.3, tris=11800, s=2.1, paint=bristle, sat=.62, light=.74, hue=((1.14, 1., .78), .15), land=('mud', .16), blood=.22, flay=.03,
        men=[('ghoul_4', 1.86, OVER, (.05, 'top', .55), (0, 14, 0), 2600, 'rideA'), ('ghoul_1', 1.84, ASTRIDE, (-.06, 'top', -.42), (0, -8, 0), 2400, 'rideB'), ('ghoul_4', 1.80, HUNG, (-.86, 1.28, -.55), (0, -84, 172), 1700, None)],
        put=[('v_boarspear', (x, z), (a, b, c), l, n, w) for x, z, a, b, c, l, n, w in ((.22, .98, -34, 0, -20, 2.5, 760, 'body'), (-.30, .72, -14, 40, 30, 2.3, 520, 'stuckA'), (.40, .10, -20, 0, -46, 2.4, 520, 'stuckA'), (-.42, -.02, -34, 0, 40, 2.2, 520, 'stuckB'), (.30, -.86, 26, 0, -34, 2.4, 520, 'stuckB'), (-.24, -1.15, 40, 0, 16, 2.1, 420, 'stuckB'), (.05, .30, -52, 0, 4, 2.6, 520, 'body'), (.55, .62, 6, 0, -72, 2.0, 420, 'stuckA'))]),
}
def shell(V, F):
    """How high the back is at (x, z), and how far out the flank is at (y, z)."""
    t = cKDTree(V[:, [0, 2]])
    def top(x, z): q = t.query_ball_point((x, z), .16); return float(np.max(V[q, 1])) if q else float(V[:, 1].max())
    return top
def four(name, r):
    """A beast: its body made lighter, whatever is stuck in it, one sheet, our paint."""
    m = I.load(os.path.join(monsters.THEIRS, r['f'] + '.glb')); V, N, UV, F = m['V'], m['N'], m['UV'] % 1.0000001, m['F']; lo, hi = V.min(0), V.max(0); k = r['h'] / (hi[1] - lo[1]); V = (V - [0, lo[1], 0]) * k; V = r['warp'](V) if 'warp' in r else V; F, _ = whole(V, F, .0004); F = fewer(V, F, r['tris'], .02) if len(F) > r['tris'] else F; s = r['s']; top = shell(V, F)
    more = r.get('men', ()) or r.get('put', ()); B0, O, Hn = paper(m, S if not more else 768); B0 = r['paint'](B0).astype(np.float32) if 'paint' in r else B0; sheets = (np.zeros((S, S, 3), np.float32), np.zeros((S, S, 3), np.float32), np.full((S, S, 3), .5, np.float32)); M = [(V, N, UV * (.75 if more else 1), F, np.zeros(len(V)), np.zeros(len(V), int), np.zeros(len(V)))]; owner = ['']; seen = {}; cells = [(768, 0), (768, 256), (768, 512), (768, 768), (0, 768), (256, 768), (512, 768)]
    for a, b in zip(sheets, (B0, O, Hn)): a[:b.shape[0], :b.shape[1]] = b
    def lay(f, q, v, n, u, g, who, share, look=None):
        if f not in seen:
            x, y = cells[len(seen)]; seen[f] = (x, y); P = paper(q, 256)
            for i, (A, b) in enumerate(zip(sheets, P)): A[y:y + 256, x:x + 256] = np.clip(look(b), 0, 1) if look and not i else b
        x, y = seen[f]; e = 1 / 512; u = (np.clip(u, e, 1 - e) * 256 + [x, y]) / S; use = np.unique(g); mp = np.full(len(v), -1); mp[use] = np.arange(len(use)); owner.append(who); M.append((v[use], n[use], u[use], mp[g], np.ones(len(use)), np.full(len(use), len(owner) - 1), share[use] if share is not None else np.ones(len(use))))
    for f, h, pose, at, rot, tris, who in r.get('men', ()):                                    # their paint has too many seams to be made lighter as it is: a new skin over the old one, with its own small sheet
        q = named(fetch(MAN + f)); bn, _, W = I.skeleton(q); v, n = posed(q, q['V'], q['N'], pose, {}); hip = np.average(v, axis=0, weights=W[:, bn.index('hips')] + 1e-9); v = (v - hip) * h / np.ptp(q['V'][:, 1]); R = turn(rot); y = top(at[0], at[2]) + .10 if at[1] == 'top' else at[1]; up = sum(W[:, bn.index(b)] for b in bn if b in ('spine', 'chest', 'neck', 'head') or b[:4] in ('clav', 'armL', 'armR', 'fore', 'hand')); P = paper(q, 512); d = rebake(v, n, q['UV'] % 1.0000001, whole(q['V'], q['F'], .0004)[0], dict(zip('boh', P)), tris, 256, err=.05); near = cKDTree(v).query(d['V'])[1]; x, y0 = cells[len(seen)]; seen[len(seen)] = 1
        for a, k_ in zip(sheets, 'boh'): a[y0:y0 + 256, x:x + 256] = spread(np.clip(DRY(d['old'][k_]) if k_ == 'b' else d['old'][k_], 0, 1), d['m'])
        owner.append(who or 'body'); M.append((d['V'] @ R.T + [at[0], y, at[2]], d['N'] @ R.T, (d['UV'] * 256 + [x, y0]) / S, d['F'], np.ones(len(d['V'])), np.full(len(d['V']), len(owner) - 1), up[near]))
    for f, (x, z), rot, l, tris, who in r.get('put', ()):
        q = fetch(f); ex = next((e['extras'] for e in q['G'].g['nodes'] if 'extras' in e), {}); g = q['F'][:ex['lods'][0][1] // 3]; v = q['V'] * [1, -1, 1]; g = g[:, ::-1]; n = q['N'] * [1, -1, 1]; k2 = l / np.ptp(v[:, 1]); v = (v - [0, v[:, 1].min(), 0]) * k2; g = fewer(v, g, tris, .4); R = turn(rot); lay(f, q, v @ R.T + np.array([x, top(x, z), z]) - R @ np.array([0, .62, 0]), n @ R.T, q['UV'] % 1.0000001, g, who, None)
    o = 0; P = [[] for _ in range(7)]
    for v, n, u, g, kd, ow, sh in M:
        for l, a in zip(P, (v, n, u, g + o, kd, ow, sh)): l.append(a)
        o += len(v)
    V, N, UV, F, kd, ow, sh = map(np.concatenate, P); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9); zh = V[kd < .5][:, 2].max(); hd = np.clip((V[:, 2] - zh * .62) / (zh * .14), 0, 1) * (kd < .5); W = np.column_stack([1 - hd, hd]); at = {'root': np.zeros(3), 'head': np.array([0, r['h'] * .7, zh * .8]), 'chest': np.array([0, r['h'] * .55, zh * .5])}
    T, ao = coat(V, N, UV, F, W, kd, ['root', 'head'], at, s, sheets, r); F, L = I.lods(V, F, (.42, .16)); one = {'root': np.zeros(3)}; I.write(name, V, N, UV, F, np.ones((len(V), 1)), ['root'], one, T, height=round(float(r['h']), 3), parents={'root': None}, ao=ao, lods=L); return V, ow, sh, owner, L
def rigged(name, V, ow, sh, owner):
    """Bones from tools/pets; what is stuck in the beast goes with the bone under it, and the riders have joints of their own."""
    sys.path.insert(0, os.path.join(monsters.ROOT, 'tools', 'pets')); import rig, bones; f = os.path.join(FG.OUT, name + '.glb'); tree = cKDTree(V); body = ow == 0; near = cKDTree(V[body]); spec = bones.BEASTS[name]; build = spec['build']
    def made(F):
        B0 = build(F)
        def after(F, W, at):
            _, i = tree.query(F.P); w0 = ow[i]; Wb = W[w0 == 0]; P0 = F.P[w0 == 0]; T0 = cKDTree(P0)
            for k, who in enumerate(owner):
                if not k: continue
                m = np.where(w0 == k)[0]
                if not len(m): continue
                p = F.P[m]; d, j = T0.query(p); hold = Wb[j[np.argsort(d)[:max(3, len(m) // 14)]]].mean(0); hold[[at[b] for b in at if b[:4] in ('ride', 'stuc')]] = 0; hold /= hold.sum()
                W[m] = hold
                if who in at: u = sh[i][m][:, None]; W[m] = W[m] * (1 - u); W[m, at[who]] += u[:, 0]
            b = np.where(w0 == 0)[0]; R = [at[q] for q in at if q[:4] in ('ride', 'stuc')]; W[np.ix_(b, R)] = 0; W[b] /= W[b].sum(1, keepdims=True) + 1e-9; return W
        return {**B0, 'after': after}
    bones.BEASTS[f] = {**spec, 'build': made}; rig.rig(f, f)
def beast(name, raw=False):
    V, ow, sh, owner, L = four(name, BEASTS[name]); print(f'{name}: {L[0][1] // 3} triangles', flush=True)
    if not raw: rigged(name, V, ow, sh, owner)
    return f'{name}: {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB'
def two(n):
    I.load = load
    try: return monsters.make(n, TWO[n])
    finally: I.load = _load
if __name__ == '__main__':
    a = sys.argv[1:]; raw = '--raw' in a; a = [q for q in a if q != '--raw']
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); del a[i:i + 2]
    for n in a or [*BEASTS, *TWO]: print(beast(n, raw) if n in BEASTS else two(n), flush=True)
