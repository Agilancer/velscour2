#!/usr/bin/env python3
"""Gives every weapon and off-hand thing (assets/models/w_*.glb) a skeleton of its own, in the file, so that it opens in Blender as an armature with its mesh bound to it.

  python tools/forge/bones.py                 binds all of them anew (a minute; asks the game itself where each is held: grips.mjs)
  python tools/forge/bones.py w_a w_b         only these: after a weapon was made, bought or changed, and after a line of the table below was changed
  python tools/forge/bones.py --check         writes nothing; fails if one has no skeleton, or another than this tool would give it
  python tools/forge/bones.py --prove DIR     holds the models here against those in DIR (an older copy): places, normals, tangents, sheet and triangles must be the same number for number, the pictures byte for byte
  python tools/forge/bones.py --look x.png w_a ...    a picture: each from the front and the side with its joints, every joint's share in its own colour, and once more with everything that moves swung out as far as it may go

The joints:
  grip          the root: the middle of the leading fist, its y along the haft or blade (a boomerang: along the arm that is held). Of what is not in a fist: where the strap, the bar, the ring or the palm has it.
  tip, butt     the two ends, without weight; grip2 where a second hand holds the haft. Markers for whoever wants them.
  all others    parts that really move: they are in MOVES, one line each. What is stiff hangs on `grip` with all its weight and can neither bend nor stretch.
What is in MOVES and why: a part hangs free and is ten centimetres long or more in the hand. Shorter ones (a medal, the ring of a pistol, rags on a mace) are six pixels in the game and stay stiff, and so does what lies against a haft or is wound round it.
The packed block (glb.py) is opened, and only the tables of joints and weights are put into it: nothing else is touched, so nothing else can change. The game reads the skeleton in src/core/glb.js and moves the parts in src/anim/sway.js; tests: tools/tests/bones.mjs, rigid.mjs."""
import glob, json, os, subprocess, sys, tempfile, zlib
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.append(ROOT); DIR = os.path.join(ROOT, 'assets', 'models')
from tools.forge import glb as G


def part(name, ys, box, side=0, lim=(4, 100, 100), feel='cloth', hard=False, hem=None, at=None, of='grip', points=None, wall=None, pole=None, keep=()):
    """One thing that hangs. ys: how high its joints lie, from above, and last where it ends; name1, name2 ... are made of them. box: x0, x1, y0, y1 (z0, z1), one or a list: every piece of the mesh that lies wholly in it belongs to it (points: a box as well, and then of the pieces in that one every point that lies in `box`, where two parts are one piece).
    keep: boxes that stay with the haft all the same. hard: chain links, bells: each piece goes stiffly with one joint; else the joints blend into one another like cloth. hem: ((x, y), (x, y)) the slanting yard it hangs from. at: the first joint, where the middle of the part at that height is not the place.
    side: +1 the haft is to its right (+x), -1 to its left; wall: that direction as (x, z) where it is another. pole: how far aside, for every bit towards the haft, it has to be to get past it (reckoned from how thick both are and how far apart; 9: there is no way past, it is a board). lim: how far its first joint may swing, in degrees: towards the haft (all its joints), away from it, sideways. A weapon is carried level as often as upright, and then all that hangs points at the floor, a right angle from where it lies in the model: so a hundred, unless something is in the way. of: the joint it hangs from."""
    return dict(name=name, ys=ys, box=[box] if isinstance(box[0], (int, float)) else list(box), lim=lim, feel=feel, hard=hard, hem=hem, at=at, of=of, points=points, wall=wall or ((side, 0) if side else None), pole=pole, keep=list(keep))


def both(name, ys, box, **k):
    """The same on both sides of the haft: _l at -x as given, _r mirrored."""
    b = [box] if isinstance(box[0], (int, float)) else list(box); m = lambda q: (-q[1], -q[0], *q[2:]); at = k.pop('at', None); of = k.pop('of', None)
    return [part(name + s, ys, [q if e > 0 else m(q) for q in b], side=e, at=at and (at[0] * e, *at[1:]), of=of + s if of else 'grip', **k) for s, e in (('_l', 1), ('_r', -1))]


METAL = dict(feel='metal', hard=True)
MOVES = {
    # ---- the lancer, the dragoon
    'w_ochre_lance': [part('pennant', [1.456, 1.31, 1.16, 1.00, .78], [(-.30, -.03, .77, 1.545)], side=1, lim=(8, 100, 100), hem=((-.235, 1.395), (-.060, 1.520)))],
    'w_tower_lance': [part('banner_fl', [.220, .026], (-.121, -.067, .02, .2165, .06, .13), wall=(.69, -.72), lim=(3, 100, 100)), part('banner_fr', [.220, .026], (.071, .125, .02, .2165, .06, .13), wall=(-.69, -.72), lim=(3, 100, 100)),
                      part('banner_bl', [.220, .122], (-.133, -.078, .12, .2215, -.14, -.08), wall=(.69, .72), lim=(3, 100, 100)), part('banner_br', [.220, .122], (.072, .135, .12, .2215, -.14, -.07), wall=(-.69, .72), lim=(3, 100, 100))],
    'w_cliff_spear': [part('ribbon_l', [.61, .45, .30, .13, -.06], (-.2, -.032, -.08, .62), side=1, lim=(4, 169, 169), points=(-.118, .1, -.18, .655)), part('ribbon_r', [.405, .28, .13, -.02, -.175], (-.003, .2, -.2, .412), side=-1, lim=(74, 169, 169), points=(-.118, .1, -.18, .655), at=(.016, .405, .046))],
    'w_heaven_spear': [part('veil_l', [.565, .40, .22, .03, -.158], (-.10, .015, -.16, .573), side=1, lim=(3, 100, 100)), part('veil_r', [.570, .40, .22, .029], (.047, .135, .028, .579), side=-1, lim=(3, 100, 100))],
    'w_bell_spear': [part('bell_l', [.7125, .544], (-.104, -.020, .54, .718), side=1, lim=(8, 100, 100), at=(-.0595, .7125, -.003), **METAL), part('bell_r', [.7085, .538], (.070, .146, .535, .714), side=-1, lim=(8, 100, 100), at=(.1075, .7085, -.003), **METAL),
                     part('tassel', [.358, .277, .17, .046], (-.046, .0065, .045, .363), side=1, lim=(4, 100, 100))],
    'w_sky_spear': both('plume', [.773, .706, .50, .25], (-.15, -.023, .235, .776), lim=(3, 100, 100), feel='feather'),
    # ---- the barbarian, the paladin
    'w_trophy_axe': [*both('ribbon', [.440, .33, .21, .09], (-.096, -.0195, .08, .4495), lim=(4, 100, 100), keep=[(-.0895, -.0415, .33, .453), (.0385, .088, .33, .4595)]), part('medal_l', [.449, .336], (-.09, -.041, .33, .4515), wall=(0, -1), lim=(3, 100, 90), at=(-.0655, .449, .011), **METAL),
                     part('medal_r', [.404, .332], (.038, .088, .33, .406), wall=(0, -1), lim=(3, 100, 90), at=(.0635, .404, .0135), **METAL), part('medal_m', [.456, .323], (-.038, .034, .32, .4585, .01, .04), wall=(0, -1), lim=(1, 100, 90), at=(-.004, .456, .021), **METAL)],
    'w_skull_axe': [part('feathers', [.555, .47, .33], (.040, .092, .32, .568), side=-1, lim=(6, 100, 100), feel='feather')],
    'w_chain_axe': [part('chain', [.460, .37, .283], (.022, .050, .28, .4635, -.046, -.012), side=-1, lim=(4, 100, 100), **METAL)],
    'w_pilgrim_hammer': [part('linen_r', [.575, .47, .36], (.012, .070, .355, .592, -.06, 0), side=-1, lim=(5, 100, 100)), part('linen_l', [.555, .432], (-.061, -.030, .43, .565), side=1, lim=(5, 100, 100))],
    # ---- the death knight
    'w_drowned_blade': [part('chain_l', [.338, .225, .110], (-.151, -.124, .105, .344), side=1, lim=(18, 100, 100), **METAL), part('chain_r', [.343, .273, .207], (.136, .165, .20, .349), side=-1, lim=(18, 100, 100), **METAL)],
    # ---- wizard, monk, totem master, witch
    'w_ember_staff': [*both('chain', [.584, .497, .413], (-.108, -.062, .398, .588), lim=(6, 100, 100), **METAL), *both('rag', [.409, .29, .15], (-.116, -.054, .14, .4305), lim=(6, 100, 100), of='chain*', keep=[(-.108, -.062, .398, .588), (.062, .108, .418, .588)])],
    'w_lotus_staff': [*both('bell', [.589, .53, .464], (-.095, -.055, .46, .593), lim=(10, 100, 100), **METAL), part('cloth', [.185, .07, -.06, -.22], (-.021, .095, -.221, .21), wall=(-.5, -.86), lim=(3, 100, 100), at=(.013, .185, .050), keep=[(.002, .025, .179, .203)])],
    'w_ring_staff': [*both('rings', [.565, .386], (-.165, -.045, .385, .589), lim=(8, 24, 100), at=(-.093, .565, 0), **METAL), part('tassel', [-.082, -.20, -.31, -.43], (-.074, -.018, -.431, -.078), side=1, lim=(3, 100, 100))],
    'w_compass_staff': [part('cloth_r', [.30, .19, .025], (.020, .087, .02, .448), side=-1, lim=(4, 100, 100)), part('cloth_l', [.10, .0, -.115], (-.078, .005, -.116, .256), side=1, lim=(4, 100, 100))],
    'w_dragon_staff': [part('tassel', [-.280, -.365, -.476], (-.045, .032, -.477, -.2585), wall=(0, -1), lim=(3, 100, 100))],
    'w_turquoise_staff': [*both('quill', [.649, .37], (-.187, -.116, .343, .6515), lim=(4, 100, 100), feel='feather', hard=True, at=(-.1385, .649, .0015)), *both('plume', [.588, .50, .30, -.034], (-.187, -.054, -.036, .5925), lim=(2, 100, 100), feel='feather')],
    'w_antler_staff': [*both('drop', [.662, .48], (-.211, -.176, .47, .665), lim=(25, 100, 100), feel='feather', hard=True, at=(-.195, .662, -.0035)), part('strip_l', [.625, .50, .39, .28], (-.18, -.123, .279, .65), side=1, lim=(4, 100, 100), feel='feather', keep=[(-.166, -.146, .57, .594)]),
                       part('strip_r', [.598, .46, .321], (.116, .144, .32, .601), side=-1, lim=(4, 100, 100), feel='feather'), part('inner_l', [.840, .681], (-.119, -.102, .68, .843), lim=(30, 60, 90), side=1, feel='feather', hard=True), part('inner_r', [.855, .698], (.111, .127, .69, .858), side=-1, lim=(30, 60, 90), feel='feather', hard=True),
                       part('cord_l', [.352, .235, .094], (-.077, -.046, .09, .358, -.051, -.017), side=1, lim=(2, 100, 100)), part('cord_r', [.306, .20, .095], (.044, .10, .094, .311), side=-1, lim=(2, 100, 100)), part('quill_r', [.452, .233], (.062, .099, .23, .465, -.02, .03), side=-1, lim=(2, 100, 100), feel='feather', hard=True)],
    'w_gallows_crook': [part('chain', [.713, .645], (.068, .107, .575, .719), side=-1, lim=(7, 100, 100), at=(.086, .713, -.005), **METAL), part('lantern', [.590, .319], (.017, .157, .31, .587), side=-1, lim=(7, 100, 100), at=(.0875, .590, -.003), of='chain1', **METAL)],
    'w_crow_crook': [part('bead', [.480, .255, .113], (.041, .092, .11, .4825, -.002, .010), side=-1, lim=(6, 100, 100), of='skull1', **METAL), part('skull', [.697, .47], [(.038, .170, .465, .698, -.062, .062)], side=-1, lim=(5, 100, 100), at=(.079, .697, .002), feel='metal', hard=True),
                     part('plume', [.62, .42, .213], (-.024, .146, .21, .69), side=-1, lim=(5, 100, 100), feel='feather', of='skull1'), part('trinket', [.580, .333], (-.121, -.050, .33, .5815), side=1, lim=(4, 12, 20), at=(-.0965, .580, 0), **METAL)],
    'w_plague_lantern': [part('lamp', [.150, -.225], (-.09, .09, -.23, .17), lim=(30, 30, 30), feel='lamp', hard=True, at=(0, .150, 0))],
    'w_moth_lantern': [part('lamp', [.146, -.225], (-.13, .13, -.23, .165), lim=(30, 30, 30), feel='lamp', hard=True, at=(0, .146, -.003), keep=[(-.066, -.025, .09, .177)])],
    'w_bead_tome': [part('tassel', [-.012, -.075, -.18], (-.117, -.069, -.181, -.0105, .02, .07), wall=(0, -1), pole=9, lim=(1, 100, 100))],
    # ---- the drum; arms that are welded into foes
    'w_war_drum': both('tassel', [.114, .046, -.10, -.249], (-.344, -.252, -.25, .121, .05, .162), pole=9, lim=(1, 100, 100), at=(-.290, .114, .097)),
    'w_bone_scythe': [part('rag', [.445, .33, .18, .011], (-.11, -.046, .01, .4635), side=1, lim=(4, 100, 100)), part('beads', [.551, .43, .317], (.004, .062, .316, .5525), side=-1, lim=(4, 100, 100), **METAL), part('strip', [.74, .62, .481], (.025, .062, .48, .754), side=-1, lim=(4, 100, 100))],
    'w_iron_candelabra': [part('cloth', [.380, .25, .11, -.036], (-.007, .071, -.037, .386, -.059, .054), side=-1, lim=(2, 100, 100))],
    'w_censer': [part('chain', [.598, .45, .30, .15, -.002], (-.03, .03, -.028, .606), lim=(170, 170, 170), at=(0, .598, 0), **METAL), part('vessel', [-.002, -.36], (-.061, .059, -.361, .0025), lim=(170, 170, 170), at=(0, -.002, 0), of='chain4', **METAL)],
    # ---- the ninja: which joint goes how is told in anim/arms.js (chucks)
    'w_nunchaku': [part('chain', [.338, .26], (.003, .063, .2195, .334), at=(0, .338, 0), feel='chucks', hard=True), part('stick', [.230, -.350], (.019, .084, -.351, .237), at=(.0475, .230, 0), feel='chucks', hard=True, of='chain1')],
}
BOWS = ['w_antler_bow', 'w_moon_bow', 'w_orchid_bow', 'w_poacher_bow', 'w_rose_bow', 'w_thorn_bow']; LIMB = (.14, .44, .72)          # where the three joints of a limb lie, of the way from the middle to the tip


def pieces(P, T):
    """Which piece of the mesh every point belongs to: points in one place are one."""
    _, inv = np.unique(np.round(P * 20000).astype(np.int64), axis=0, return_inverse=True); inv = inv.ravel(); up = list(range(inv.max() + 1))
    def f(a):
        while up[a] != a: up[a] = up[up[a]]; a = up[a]
        return a
    for a, b, c in inv[T].tolist(): a = f(a); up[f(b)] = a; up[f(c)] = f(a)
    return np.array([f(i) for i in range(len(up))])[inv]


def inside(lo, hi, boxes, e=1e-4): return any(b[0] - e <= lo[0] and hi[0] <= b[1] + e and b[2] - e <= lo[1] and hi[1] <= b[3] + e and (len(b) < 5 or (b[4] - e <= lo[2] and hi[2] <= b[5] + e)) for b in boxes)


def soft(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)


def ends(P, how):
    """The two ends of a thing along y: the middle of the last centimetre and a half."""
    hi, lo = P[:, 1].max(), P[:, 1].min(); d = min(.015, (hi - lo) * .06); a, b = [np.array([*(P[m].min(0) + P[m].max(0)) / 2]) for m in (P[:, 1] > hi - d, P[:, 1] < lo + d)]; a[1], b[1] = hi, lo
    return (b, a) if how == 'hang' else (a, b)


def string(P, T, H):
    """The string of a bow: long thin triangles, and the windings on the line between its ends (as anim/bow.js finds it)."""
    y = P[T][:, :, 1]; long = y.max(1) - y.min(1) > H * .22; S = np.unique(T[long]); ys = P[S, 1]; up, dn = P[S[ys > ys.max() - .03]].mean(0), P[S[ys < ys.min() + .03]].mean(0); half = (up[1] - dn[1]) / 2
    u = (P[:, 1] - dn[1]) / (up[1] - dn[1]); near = np.hypot(P[:, 0] - dn[0] - (up[0] - dn[0]) * u, P[:, 2] - dn[2] - (up[2] - dn[2]) * u) < .016; on = np.zeros(len(P), bool); on[S] = True
    return near & (on & (np.abs(u - .5) < .51) | (np.abs(P[:, 1]) < half * .88)), up, dn, half


class Rig:
    """The joints of one model and who holds which point: names, up (whose child), at (where, in the model), spin (the turn of the grip), W (points x joints)."""
    def __init__(s, name, P, I, ex, hold):
        s.name = name; s.P = P; a, k = ex['lods'][0]; s.T = I[a:a + k].reshape(-1, 3); s.names, s.up, s.at, s.moves = [], [], [], []; s.spin = None; n = len(P)
        s.add('grip', None, hold['grip'])
        if 'up' in hold: u = np.array(hold['up']); w = 1 + u[1]; q = np.array([u[2], 0, -u[0], w]); s.spin = q / np.linalg.norm(q)          # y goes over into the arm that is held, the shortest way
        tip, butt = ends(P, hold['how']); parts = MOVES.get(name, []); W = [np.ones(n)]; own = np.full(n, -1); L = pieces(P, s.T); todo = []
        if 'up' in hold: far = np.linalg.norm(P - hold['grip'], axis=1); tip = P[P[:, 0] < 0][np.linalg.norm(P[P[:, 0] < 0] - hold['grip'], axis=1).argmax()]; e = P[P[:, 0] > 0]; butt = e[((e - hold['grip']) @ np.array(hold['up'])).argmin()]
        s.add('tip', 'grip', tip); s.add('butt', 'grip', butt)
        if 'grip2' in hold: s.add('grip2', 'grip', hold['grip2'])
        box = {c: (P[L == c].min(0), P[L == c].max(0)) for c in np.unique(L)}; mid = {c: (lo + hi) / 2 for c, (lo, hi) in box.items()}
        for q in parts:                                                  # first who belongs to what; then the joints, those hung from others last
            if q['points']: on = np.array([inside(p, p, q['box']) for p in P]) & np.isin(L, [c for c, (lo, hi) in box.items() if inside(lo, hi, [q['points']])])
            else: on = np.isin(L, [c for c, (lo, hi) in box.items() if inside(lo, hi, q['box']) and not inside(lo, hi, q['keep'])])
            on &= own < 0
            if not on.any(): raise ValueError(f'{name}: nothing lies in the box of {q["name"]}')
            own[on] = len(todo); todo.append((q, on))
        done = {'grip'}; root = lambda q: q['of'].replace('*', '')
        while todo:
            i = next(i for i, (q, _) in enumerate(todo) if q['of'] == 'grip' or any(k == q['of'] or k.rstrip('0123456789') == q['of'].replace('*', '') for k in done)); q, on = todo.pop(i); s.hang(q, on, W, L, mid); done |= set(s.names)
        if name in BOWS: s.bow(W)
        s.W = np.stack(W + [np.zeros(n)] * (len(s.names) - len(W)), 1)
        assert (s.W > -1e-9).all() and np.abs(s.W.sum(1) - 1).max() < 1e-6, name

    def add(s, name, up, at): s.names.append(name); s.up.append(None if up is None else s.names.index(up)); s.at.append(np.array(at, float)); return len(s.names) - 1

    def hang(s, q, on, W, L, mid):
        while len(W) < len(s.names): W.append(np.zeros(len(s.P)))
        P = s.P; ys = q['ys']; n = len(ys) - 1; V = P[on]; name = q['name']; of = q['of']
        if of not in s.names: of = next(k for k in reversed(s.names) if k.rstrip('0123456789') == of.replace('*', ''))          # 'chain*': the last joint of that chain
        def middle(y):                                                   # of the part at that height
            d = .012
            while True:
                m = np.abs(V[:, 1] - y) < d
                if m.sum() >= 3: return np.array([(V[m, 0].min() + V[m, 0].max()) / 2, y, (V[m, 2].min() + V[m, 2].max()) / 2])
                d *= 1.6
        at = [middle(y) for y in ys]
        if q['at']: at[0] = np.array(q['at'], float)
        y = P[:, 1]
        if q['hem']: (xa, ya), (xb, yb) = q['hem']; line = lambda x: np.interp(x, [xa, xb], [ya, yb]); at[0][1] = line(at[0][0]); at[1:] = [middle(v) for v in ys[1:]]; deep = [0, *[line(a[0]) - a[1] for a in at[1:-1]], (line(P[on, 0]) - P[on, 1]).max()]; t = np.interp(line(P[:, 0]) - y, deep, np.arange(n + 1.)); t = np.where(line(P[:, 0]) - y < 0, 0, t)
        else: t = np.interp(-y, [-v for v in ys], np.arange(n + 1.)); t = np.where(y > ys[0], 0, t)
        ids = []; stem = name
        for i in range(n): ids.append(s.add(f'{stem}{i + 1}', of if not i else s.names[ids[-1]], at[i])); W.append(np.zeros(len(P)))
        first = s.names.index(of)
        if q['hard']: t = np.array([mid[c][1] for c in L]); t = np.interp(-t, [-v for v in ys], np.arange(n + 1.)); k = np.clip(np.floor(t), 0, n - 1).astype(int); share = np.stack([(k == i).astype(float) for i in range(n)], 1); root = np.zeros(len(P))
        else:
            up = soft(t / .55); root = 1 - up; share = np.zeros((len(P), n)); share[:, 0] = up
            for i in range(1, n): b = soft((t - i + .38) / .76); share[:, i] = share[:, i - 1] * b; share[:, i - 1] *= 1 - b
        for w in W[:-n]: w[on] = 0
        W[first][on] = root[on]
        for i in range(n): W[ids[i]][on] = share[on, i]
        w = q['wall']; wide = float(np.percentile(np.abs(V[:, 0] - np.median(V[:, 0])), 75)); pole = q['pole'] or (w and min(4, max(.4, (.026 + wide) / max(.02, -(at[0][0] * w[0] + at[0][2] * w[1]) / np.hypot(*w)))))
        s.moves.append(dict(j=ids, end=[round(float(v), 4) for v in (*at[-1],)], feel=q['feel'], lim=[round(float(np.radians(v)), 3) for v in q['lim']], **(dict(wall=[round(v, 3) for v in w], pole=round(pole, 2)) if w else {}), r=round(min(.1, wide), 3)))

    def bow(s, W):
        P = s.P; on, up, dn, half = string(P, s.T, P[:, 1].max() - P[:, 1].min()); n = len(P)
        while len(W) < len(s.names): W.append(np.zeros(n))
        u = np.abs(P[:, 1]) / half; top = P[:, 1] >= 0; ids = {}
        for e, tag, end in ((1, 'up', up), (-1, 'low', dn)):
            last = 'grip'; ids[e] = []
            for i, k in enumerate(LIMB):
                y = e * k * half; m = (np.abs(P[:, 1] - y) < .02) & ~on & (np.abs(P[:, 2]) < .05); x = P[m]; x = x[x[:, 0] < x[:, 0].min() + .07]; last = s.names[s.add(f'{tag}{i + 1}', last, [(x[:, 0].min() + x[:, 0].max()) / 2, y, (x[:, 2].min() + x[:, 2].max()) / 2])]; ids[e].append(len(s.names) - 1); W.append(np.zeros(n))
        s.up[s.names.index('tip')] = ids[1][-1]; s.up[s.names.index('butt')] = ids[-1][-1]; s.at[s.names.index('tip')], s.at[s.names.index('butt')] = up, dn          # the nocks: there the string is tied
        st = s.add('string', 'grip', (up + dn) / 2); W.append(np.zeros(n)); t = np.interp(u, [0, *LIMB, 1.0], [-1, 0, 1, 2, 3.]); share = np.zeros((n, 3)); g = soft((t + .45) / .9); share[:, 0] = g
        for i in (1, 2): b = soft((t - i + .45) / .9); share[:, i] = share[:, i - 1] * b; share[:, i - 1] *= 1 - b
        W[0] = 1 - g
        for e in (1, -1):
            m = top if e > 0 else ~top
            for i in range(3): W[ids[e][i]][m] = share[m, i]
        for i in ids[1] + ids[-1]: W[i][on] = 0
        W[0][on] = 0; W[st][on] = 1 - np.clip(u[on], 0, 1); W[ids[1][-1]][on & top] = np.clip(u, 0, 1)[on & top]; W[ids[-1][-1]][on & ~top] = np.clip(u, 0, 1)[on & ~top]
        s.moves.append(dict(j=ids[1] + ids[-1], feel='bow'))

    def tables(s):
        """The four strongest of every point, in 255ths."""
        o = np.argsort(-s.W, 1, kind='stable')[:, :4]
        if o.shape[1] < 4: o = np.pad(o, ((0, 0), (0, 4 - o.shape[1])))
        w = np.take_along_axis(s.W, o, 1); w = np.where(np.arange(4) < s.W.shape[1], w, 0); w /= w.sum(1, keepdims=True); k = np.floor(w * 255 + .5).astype(np.int64); k[:, 0] += 255 - k.sum(1); return np.where(k > 0, o, 0).astype(np.uint8), k.astype(np.uint8)

    def nodes(s, ex):
        """Laid out as the figures are: the thing itself with what is told about it, its mesh, and the joints."""
        R = np.eye(3) if s.spin is None else G.spun(s.spin); N = [dict(name=s.name, extras=ex, children=[1, 2]), dict(name='mesh', mesh=0, skin=0)]; r = lambda v: [round(float(x), 6) + 0. for x in v]
        for i, k in enumerate(s.names):
            u = s.up[i]; d = dict(name=k, translation=r(s.at[i] if u is None else (s.at[i] - s.at[u]) if u or s.spin is None else R.T @ (s.at[i] - s.at[u])))
            if s.spin is not None and i == 0: d['rotation'] = [float(np.float32(x)) for x in s.spin]
            c = [2 + a for a, p in enumerate(s.up) if p == i]
            if c: d['children'] = c
            N.append(d)
        return N


def bare(j):
    """Takes a skeleton off again: a model may be bound as often as one likes."""
    if not j.get('skins'): return j
    p = j['meshes'][0]['primitives'][0]; ex = next(n['extras'] for n in j['nodes'] if 'extras' in n); ex.pop('moves', None); name = j['nodes'][0].get('name'); out = [p['attributes'].pop(k) for k in ('JOINTS_0', 'WEIGHTS_0')]; keep = [i for i in range(len(j['accessors'])) if i not in out]
    j['accessors'] = [j['accessors'][i] for i in keep]; p['attributes'] = {k: keep.index(i) for k, i in p['attributes'].items()}; p['indices'] = keep.index(p['indices']); j.pop('skins'); j['nodes'] = [dict(name=name, mesh=0, extras=ex)]; j['scenes'][j.get('scene', 0)]['nodes'] = [0]; return j


def bind(b, name, hold):
    """The bytes of a packed model, and back the same with its skeleton."""
    j, B = G.split(b); j = bare(j); tr = {}; A = G.arrays(j, B, tr); p = j['meshes'][0]['primitives'][0]; ex = next(n['extras'] for n in j['nodes'] if 'extras' in n); rig = Rig(name, A['POSITION'].astype(float), A['indices'].ravel().astype(int), ex, hold); K, W = rig.tables(); H = j['extensions'][G.NAME]
    v = j['bufferViews'][H['bufferView']]; D = zlib.decompress(bytes(B[v['byteOffset']:v['byteOffset'] + v['byteLength']])); names = [*G.TABLES, *H['plain']]; parts = {}; o = 0
    for k, l in zip(names, H['tables']): parts[k] = D[o:o + l]; o += l
    parts.update(skin=b'', joint=b'', wgt0=b'', wgt1=b'', wgt2=b''); parts.update(G.weave(K, W, tr['like'], tr['ab'], tr['b'])); blk = G.deflate([parts[k] for k in names]); H['tables'] = [len(parts[k]) for k in names]
    assert H['bufferView'] == len(j['bufferViews']) - 1, name; B = bytes(B[:v['byteOffset']]) + blk; v['byteLength'] = len(blk); n = len(K)
    p['attributes'].update(JOINTS_0=len(j['accessors']), WEIGHTS_0=len(j['accessors']) + 1); j['accessors'] += [dict(componentType=5121, count=n, type='VEC4'), dict(componentType=5121, count=n, type='VEC4', normalized=True)]
    if rig.moves: ex['moves'] = rig.moves
    j['nodes'] = rig.nodes(ex); j['skins'] = [dict(joints=[2 + i for i in range(len(rig.names))], skeleton=2)]; out = G.join(j, bytearray(B)); same(b, out, name)
    j2, B2 = G.split(out); A2 = G.arrays(j2, B2); assert (A2['JOINTS_0'] == np.where(A2['WEIGHTS_0'] > 0, A2['JOINTS_0'], 0)).all(); M = np.zeros((2, n, len(rig.names)), int)
    for c in range(4): np.add.at(M[0], (np.arange(n), K[:, c]), W[:, c]); np.add.at(M[1], (np.arange(n), A2['JOINTS_0'][:, c]), A2['WEIGHTS_0'][:, c])
    assert (M[0] == M[1]).all(), name + ': the weights do not come out as they went in'; return out, rig


def same(a, b, name):
    """Number for number and byte for byte: raises if anything but the skeleton differs."""
    (j, B), (k, C) = G.split(a), G.split(b); X, Y = G.arrays(j, B), G.arrays(k, C)
    for t in ('POSITION', 'NORMAL', 'TANGENT', 'TEXCOORD_0', 'indices'):
        if X[t].dtype != Y[t].dtype or X[t].shape != Y[t].shape or X[t].tobytes() != Y[t].tobytes(): raise ValueError(f'{name}: {t} is not what it was')
    pic = lambda j, B: [bytes(B[v['byteOffset']:v['byteOffset'] + v['byteLength']]) for v in (j['bufferViews'][i['bufferView']] for i in j['images'])]
    if pic(j, B) != pic(k, C) or j['materials'] != k['materials'] or j['textures'] != k['textures']: raise ValueError(name + ': the paint is not what it was')
    e, f = [{q: v for q, v in next(n['extras'] for n in g['nodes'] if 'extras' in n).items() if q != 'moves'} for g in (j, k)]
    if e != f: raise ValueError(name + ': what is told about it is not what it was')


def grips():
    f = os.path.join(tempfile.mkdtemp(), 'grips.json'); subprocess.run(['node', os.path.join(ROOT, 'tools', 'forge', 'grips.mjs'), f], check=True, stderr=subprocess.DEVNULL, cwd=ROOT); return json.load(open(f))


TINT = np.array([[150, 150, 150], [235, 70, 60], [70, 160, 250], [250, 200, 50], [80, 210, 110], [220, 100, 230], [70, 220, 220], [250, 140, 50], [160, 120, 250], [180, 220, 80], [250, 130, 170], [110, 190, 160], [200, 160, 110], [120, 140, 255], [255, 255, 140], [255, 90, 140]], float)
def look(out, names, G_, H=900):
    from PIL import Image, ImageDraw
    ims = []
    for n in names:
        zoom = None
        if ':' in n: n, z = n.split(':'); zoom = [float(v) for v in z.split(',')]
        j, B = G.split(open(os.path.join(DIR, n + '.glb'), 'rb').read()); A = G.arrays(bare(j), B); ex = next(q['extras'] for q in j['nodes'] if 'extras' in q); P = A['POSITION'].astype(float); r = Rig(n, P, A['indices'].ravel().astype(int), ex, G_[n]); C = r.W @ TINT[np.arange(len(r.names)) % len(TINT)] if len(r.names) <= len(TINT) else r.W @ np.resize(TINT, (len(r.names), 3))
        for view, k in (('front', 0), ('side', 0), ('front', 1), ('side', 1)):
            V = r.swung(k); X, D = (V[:, 0], V[:, 2]) if view == 'front' else (-V[:, 2], V[:, 0]); y0, y1 = zoom or (P[:, 1].min(), P[:, 1].max()); s = H / (y1 - y0 + .02); lim = max(abs(P[:, 0]).max(), abs(P[:, 2]).max()) + (.08 if k else .02) if zoom is None else (y1 - y0) * .32; W = int(2 * lim * s); px = np.full((H, W, 3), 40.); zb = np.full(H * W, -9.); p = np.stack([(X + lim) * s, (y1 + .01 - V[:, 1]) * s, D], 1)[r.T]; c = C[r.T]; N = np.cross(V[r.T][:, 1] - V[r.T][:, 0], V[r.T][:, 2] - V[r.T][:, 0]); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; lit = .55 + .45 * np.abs(N[:, 2] if view == 'front' else N[:, 0]); m = np.maximum(1, np.minimum(300, np.ceil(1.5 * np.max([np.linalg.norm(p[:, a, :2] - p[:, b, :2], axis=1) for a, b in ((0, 1), (1, 2), (0, 2))], axis=0)))).astype(int)
            for q in range(len(p)):
                e = m[q]; a, b = np.meshgrid(np.arange(e + 1), np.arange(e + 1)); w = a + b <= e; a, b = a[w] / e, b[w] / e; w = np.stack([1 - a - b, a, b], 1); t = w @ p[q]; i, h = t[:, 0].astype(int), t[:, 1].astype(int); ok = (i >= 0) & (i < W) & (h >= 0) & (h < H); f = (h * W + i)[ok]; z = t[ok, 2]; g = z > zb[f]; zb[f[g]] = z[g]; px.reshape(-1, 3)[f[g]] = (w[ok] @ c[q])[g] * lit[q]
            im = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(im); d.text((3, 3), f'{n} {view}' + (' swung' if k else ''), fill='white')
            if not k:
                for i, a in enumerate(r.at): x, y = ((a[0] if view == 'front' else -a[2]) + lim) * s, (y1 + .01 - a[1]) * s; d.ellipse((x - 3, y - 3, x + 3, y + 3), outline='white', fill=tuple(int(v) for v in TINT[i % len(TINT)])); d.text((x + 5, y - 5), r.names[i], fill='white')
            ims.append(im)
    o = Image.new('RGB', (sum(i.width + 4 for i in ims), H)); x = 0
    for i in ims: o.paste(i, (x, 0)); x += i.width + 4
    o.save(out); print(out, o.size)


def swung(s, k):
    """Every point as it lies when all that hangs has swung out as far as it may: sideways and away from the haft. k: how much of that."""
    M = [np.eye(4) for _ in s.names]; turn = {}
    for q in s.moves:
        if q['feel'] == 'bow': turn.update({j: (2, (-1 if n < 3 else 1) * .2 * k) for n, j in enumerate(q['j'])}); continue
        if q['feel'] == 'chucks': turn.update({q['j'][0]: (0, .5 * k)}); continue
        turn.update({j: ('hang', q, k) for j in q['j'][:1]})
    for i in range(len(s.names)):
        if i in turn:
            w = turn[i]
            if w[0] == 'hang': x, z = w[1].get('wall') or (0, 0); a = min(.6, w[1]['lim'][2] * .75) * w[2]; axis = np.array([1., 0, 0]) if abs(x) > .5 or not (x or z) else np.array([0, 0, 1.]); b = min(.35, w[1]['lim'][1] * .5) * w[2]; out = np.array([z, 0, -x], float); R = rot(out, b) @ rot(axis, a)
            else: R = rot(np.eye(3)[w[0]], w[1])
            T = np.eye(4); T[:3, :3] = R; T[:3, 3] = s.at[i] - R @ s.at[i]
        else: T = np.eye(4)
        M[i] = (M[s.up[i]] if s.up[i] is not None else np.eye(4)) @ T
    V = np.c_[s.P, np.ones(len(s.P))]; return sum(s.W[:, i:i + 1] * (V @ M[i].T)[:, :3] for i in range(len(s.names)))
def rot(a, t):
    l = np.linalg.norm(a)
    if l < 1e-9: return np.eye(3)
    x, y, z = a / l; c, n = np.cos(t), np.sin(t); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + n * K + (1 - c) * K @ K
Rig.swung = swung


def main():
    a = sys.argv[1:]; every = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(DIR, 'w_*.glb'))); names = [x for x in a if x.startswith('w_')]
    if '--prove' in a:
        d = a[a.index('--prove') + 1]
        for n in every: same(open(os.path.join(d, n + '.glb'), 'rb').read(), open(os.path.join(DIR, n + '.glb'), 'rb').read(), n)
        s = [sum(os.path.getsize(os.path.join(q, n + '.glb')) for n in every) for q in (d, DIR)]; return print(f'{len(every)} models: places, normals, tangents, sheet, triangles and paint the same to the last bit; {s[0]} -> {s[1]} bytes ({(s[1] / s[0] - 1) * 100:+.2f} %)')
    hold = json.load(open(os.environ['GRIPS'])) if os.environ.get('GRIPS') else grips()
    if '--look' in a: return look(a[a.index('--look') + 1], names, hold)
    bad = []; was = now = moving = 0
    for n in names or every:
        f = os.path.join(DIR, n + '.glb'); b = open(f, 'rb').read(); out, rig = bind(b, n, hold[n]); was += len(b); now += len(out); moving += bool(rig.moves)
        if '--check' in a: bad += [n] if out != b else []; continue
        if rig.moves: print(f'  {n}: ' + ', '.join(k for k in rig.names if k not in ('grip', 'tip', 'butt', 'grip2')))
        open(f + '~', 'wb').write(out); os.replace(f + '~', f)
    if '--check' in a: print(f'{len(names or every)} models, {len(bad)} without the skeleton they should have' + (': python tools/forge/bones.py ' + ' '.join(bad) if bad else ' ok')); sys.exit(bool(bad))
    print(f'{len(names or every)} bound, {moving} of them with parts that move; {was} -> {now} bytes ({(now / was - 1) * 100:+.2f} %)')


if __name__ == '__main__': main()
