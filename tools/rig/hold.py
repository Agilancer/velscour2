"""What hangs under a coat hangs on something. The flaps at the sides of a coat go with the thigh they lie on, and behind the open vent lies a fold of dark cloth.

    python tools/rig/hold.py paladin_pilgrim [--try] [out=folder]        # --try: says what it would do and writes nothing; out=: writes there and not into assets/models

A coat was modelled in one piece all round. Its tail hangs on the belt, its side pieces above the knee lie on the thigh, and what hung below these was given to the cloth of the tail: it was held at its edge only, like a flag. In a wide stand the thigh went away over it,
and it stood between the knees like a web, or flew along with nothing to hang on. So, for the suits named in HOLD:
  flap    what lies further to the side than so many degrees (0: straight behind him) and lower than so many metres is cut off the tail and hung on the thigh: at its upper end wholly, so that it stays where it touches him, further down less and less, and it is drawn in onto the leg (WIDE);
          the rest is the pelvis (LIVE: a little of it stays with the cloth, so that it swings). Its lower end hangs down from a raised thigh, as cloth does
  vent    between tail and flap one looked through him to the floor. A fold of the dark cloth of his breeches is laid behind the opening, from under the pouches down to a hand's breadth under the hip joint: one edge goes with the tail, the other with the thigh; its hem is torn like the rest
  crumb   pieces of the skirt of fewer than so many triangles that hang on nothing are taken out
Nothing grows: the fold takes the places of triangles and points that rerig.py had taken out, and the file keeps its length to the byte (relief.json and snips.json know a model by it). A suit that is held already is left alone.
AFTER rerig.py HAS BUILT SUCH A SUIT ANEW (skin, then line) THIS HAS TO BE RUN AGAIN."""
import os, sys, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glb
from rerig import read, ease
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models')
WIDE, SEWN = (.0, .45), (-.010, .006)                                                    # how much of the way it stood off the leg is left to a flap: above, below; and how far over the leg it lies there: its upper edge is under the cloth of the breeches, sewn on
SHARE, LIVE = (.35, .72, .45), .30                                                       # the thigh has .45 of a flap from .35 m downwards and all of it from .72 m upwards; of the rest .30 stay with the cloth
# vent: degrees from straight behind (tail ... thigh), heights from above to below, and how far out the fold lies there, in metres
HOLD = {'paladin_pilgrim': dict(flap={'R': (58, .90), 'L': (67, .80)}, crumb=12,
                                vent={'L': ((24, 40, 56, 72, 88), (1.03, .97, .90, .83), ((.130, .140, .155, .165, .175), (.138, .148, .165, .185, .195), (.142, .155, .185, .205, .212), (.146, .160, .190, .212, .225))),
                                      'R': ((34, 46, 58, 72, 88), (1.03, .97, .90, .83), ((.130, .140, .155, .165, .175), (.138, .148, .165, .185, .195), (.142, .155, .185, .205, .212), (.146, .160, .190, .212, .225)))})}

def real(I, inv): t = inv[I]; return (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])

def hold(m, how):
    """New weights, triangles, and the points of the fold; None: it is held already."""
    j, b, at, P, names, X = m['j'], m['b'], m['at'], m['P'].copy(), m['names'], m['world']; n = names.index; E = m['N'][0]['extras']; ia = j['meshes'][0]['primitives'][0]['indices']; I = glb.get(j, b, ia).ravel().astype(np.int64).reshape(-1, 3)
    w = np.zeros((len(P), len(names))); np.add.at(w, (np.repeat(np.arange(len(P)), 4), m['J'].ravel()), m['Wt'].ravel()); w0 = w.copy(); sk = np.array([k.startswith('sk') for k in names]); C = w[:, sk].sum(1); hz = X['hips'][2]; way = np.degrees(np.arctan2(P[:, 0], -(P[:, 2] - hz)))
    _, inv = np.unique(np.round(P / 2e-4).astype(np.int64), axis=0, return_inverse=True); inv = inv.ravel(); on = real(I, inv); mine = np.zeros(len(P), int); say = []
    for s, (far, top) in how['flap'].items():
        g = 1 if s == 'L' else -1; q = np.where((way * g > far) & (P[:, 2] < hz + .06) & (C > .15) & (P[:, 1] < top))[0]; mine[q] = g; th = n('thigh' + s)
        if (C[q] > LIVE + .02).sum() < 50: return None                                    # nothing there hangs on the cloth alone any more
        a = SHARE[2] + (1 - SHARE[2]) * ease(P[q, 1], *SHARE[:2]); cloth = w0[q] * sk; cloth /= np.maximum(cloth.sum(1, keepdims=True), 1e-9); w[q] = cloth * ((1 - a) * LIVE)[:, None]; w[q, n('hips')] += (1 - a) * (1 - LIVE); w[q, th] += a
        leg = np.where((w0[:, th] + w0[:, n('shin' + s)] > .6) & (C < .1) & (P[:, 1] < 1.02))[0]; ax = lambda y: np.stack([np.interp(y, [X[k + s][1] for k in ('foot', 'shin', 'thigh')], [X[k + s][i] for k in ('foot', 'shin', 'thigh')]) for i in (0, 2)], -1)          # drawn in onto the leg: it stood out as wide as the coat was cut, and seen from above it hung in the air beside him
        d, e = P[leg][:, [0, 2]] - ax(P[leg, 1]), P[q][:, [0, 2]] - ax(P[q, 1]); r, r1 = np.hypot(*d.T), np.hypot(*e.T); turn, turn1 = np.arctan2(*d.T), np.arctan2(*e.T); new_r = r1.copy()
        for i in range(len(q)):
            k = (np.abs(P[leg, 1] - P[q[i], 1]) < .045) & (np.abs((turn - turn1[i] + np.pi) % (2 * np.pi) - np.pi) < .40); skin = np.percentile(r[k], 50) if k.sum() > 5 else r1[i]; loose = WIDE[1] + (WIDE[0] - WIDE[1]) * ease(P[q[i], 1], *SHARE[:2]); new_r[i] = min(r1[i], skin + SEWN[1] + (SEWN[0] - SEWN[1]) * ease(P[q[i], 1], .62, .74) + max(0, r1[i] - skin) * loose)
        P[q[:, None], [0, 2]] = ax(P[q, 1]) + e * (new_r / np.maximum(r1, 1e-9))[:, None]; say.append(f'{s}: {len(q)} points of the flap, drawn in by {(r1 - new_r).mean() * 100:.1f} cm (at most {(r1 - new_r).max() * 100:.1f})')
    cut = on & (C[I] > .15).all(1) & (mine[I].min(1) != mine[I].max(1)); I[cut] = I[cut][:, :1]; on &= ~cut; say.append(f'{int(cut.sum())} triangles cut between flap and tail')
    near = I[on]; t = inv[near]; g = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (inv.max() + 1,) * 2), directed=False)[1]; crumbs = 0
    for a, l in [E[k] for k in ('whole', 'wholeLow') if k in E] + [r for k in ('cuts', 'cutsLow') for r in E.get(k, {}).values()]:                                  # every range by itself: what is a piece near may be a crumb far away
        R = slice(a // 3, (a + l) // 3); T = I[R]; k = on[R]; t = inv[T[k]]; g = connected_components(coo_matrix((np.ones(len(t) * 2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (inv.max() + 1,) * 2), directed=False)[1][t[:, 0]]; size = np.bincount(g)[g]
        gone = np.where(k)[0][(size < how['crumb']) & (C[T[k]] > .15).all(1) & (P[T[k]][..., 1].max(1) < 1.0)]; T[gone] = T[gone][:, :1]; k[gone] = False; crumbs += len(gone)
    say.append(f'{crumbs} triangles of crumbs')
    uv = glb.get(j, b, at['TEXCOORD_0']); k, c = np.unique(uv[P[:, 1] < 1.2], axis=0, return_counts=True); dark = k[c.argmax()]; assert c.max() > 100, 'no breeches: rerig.py line first'          # the one spot of the sheet all his breeches are painted from
    free = np.setdiff1d(np.arange(len(P)), I[on]); new = {k: glb.get(j, b, i) for k, i in at.items()}; J0 = {k: v.copy() for k, v in new.items()}; faces = []; tail, coat = np.where((mine == 0) & (C > .5) & (P[:, 2] < hz))[0], {s: np.where((mine == 0) & (w0[:, n('thigh' + s)] > .5) & (np.hypot(P[:, 0], P[:, 2] - hz) > .19))[0] for s in how['vent']}
    for s, (turns, highs, outs) in how['vent'].items():
        g = 1 if s == 'L' else -1; A, H = np.meshgrid(np.radians(turns), highs); r = np.array(outs); H[-1] += np.resize([.022, -.018, .012, -.026], len(turns)); V = np.stack([np.sin(A) * r * g, H, hz - np.cos(A) * r], -1); nr, nc = A.shape; v = V.reshape(-1, 3); ids, free = free[:len(v)], free[len(v):]
        def of(who): d, i = cKDTree(P[who]).query(v, k=8); q = 1 / (d + .01) ** 2; return (w0[who][i] * (q / q.sum(1, keepdims=True))[..., None]).sum(1)
        u = np.tile(ease(np.linspace(0, 1, nc), 0, 1), nr)[:, None]; W = of(tail) * (1 - u) + of(coat[s]) * u; top = np.repeat(np.array([1.] + [0.] * (nr - 1)), nc)[:, None]; hp = np.zeros(len(names)); hp[n('hips')] = 1; W = W * (1 - top) + hp * top
        f = [q for y in range(nr - 1) for x in range(nc - 1) for q in ((y * nc + x, y * nc + nc + x, y * nc + x + 1), (y * nc + x + 1, y * nc + nc + x, y * nc + nc + x + 1))]; f = np.array(f); N = np.stack([np.sin(A) * g, A * 0, -np.cos(A)], -1).reshape(-1, 3)
        if (np.cross(v[f[0, 1]] - v[f[0, 0]], v[f[0, 2]] - v[f[0, 0]]) @ N[f[0, 0]]) < 0: f = f[:, ::-1]
        P[ids] = v; w[ids] = W; mine[ids] = 9; faces.append(ids[f]); tn = np.cross(N, [0, 0, 1.]); tn /= np.maximum(np.linalg.norm(tn, axis=1, keepdims=True), 1e-9)
        for key, x in (('POSITION', v), ('NORMAL', np.round(N * 127)), ('TANGENT', np.concatenate([np.round(tn * 127), np.full((len(v), 1), 127)], 1)), ('TEXCOORD_0', np.tile(dark, (len(v), 1))), ('_REGION', m['regions'].index('leg' + s)), ('_AO', 70), ('_SLOT', 0)):
            if key in new: new[key][ids] = np.asarray(x).reshape(-1, new[key].shape[1]) if np.ndim(x) else x
    F = np.concatenate(faces); drawn = np.abs(mine) == 1; new['POSITION'][drawn] = P[drawn]
    for a, l in [E[k] for k in ('whole', 'wholeLow') if k in E] + [E[k]['legs'] for k in ('cuts', 'cutsLow') if 'legs' in E.get(k, {})]:
        spot = a // 3 + np.where(~on[a // 3:(a + l) // 3])[0]; assert len(spot) >= len(F), 'no room'; I[spot[:len(F)]] = F; on[spot[:len(F)]] = True
    say.append(f'{len(F)} triangles of the fold'); anew = (np.abs(w - w0).max(1) > 1e-9); i4 = np.argsort(-w, 1)[:, :4]; w4 = np.take_along_axis(w, i4, 1); w4 /= w4.sum(1, keepdims=True); q = np.floor(w4 * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); i4[q == 0] = 0
    new['JOINTS_0'][anew] = i4[anew]; new['WEIGHTS_0'][anew] = q[anew]
    for k, i in at.items(): glb.put(j, b, i, new[k])
    glb.put(j, b, ia, I.ravel()); return ', '.join(say)

if __name__ == '__main__':
    out = next((a[4:] for a in sys.argv if a.startswith('out=')), HERE)
    for name in [a for a in sys.argv[1:] if not a.startswith('--') and '=' not in a]:
        f = f'{HERE}/{name}.glb'; size = os.path.getsize(f); m = read(f); say = hold(m, HOLD[name]); print(f'{name}: {say or "is held already, left alone"}')
        if say is None or '--try' in sys.argv: continue
        glb.save(f'{out}/{name}.new', m['j'], m['b'])
        if os.path.getsize(f'{out}/{name}.new') != size: os.remove(f'{out}/{name}.new'); sys.exit('its length would change: not written')
        os.replace(f'{out}/{name}.new', f'{out}/{name}.glb')
