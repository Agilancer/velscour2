#!/usr/bin/env python3
"""A glove that ends in a torn rim short of the bracer gets a cuff: python tools/forge/cuff.py <suit> [up=.045] [--fix]        without --fix it only says what it would do

The Ninja's Shadow suit, 1 January 2027: each glove is a shell of its own; its upper rim was jagged and one looked between glove and bracer at the bare wrist.
  the rim   its teeth are laid level, across the forearm
  the cuff  one ring more, `up` metres towards the elbow, as wide as the bracer is inside, held by hand and forearm alike: it slips into the bracer and stays there when the wrist bends
  far       the glove, and a strap round the upper arm that had lost triangles, are taken from the near level: whole fingers on a phone. So are the feathers on the brow (one was sawn off) and the scarf's ends (split and splintered): 2,000 triangles in all
Only for suits whose gloves are shells of their own. Afterwards: skins.py, pack.py --check, relief.py --add."""
import os, sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools/rig')]
from fingers import Model


def shells(F, q):
    Q = q[F]; l = connected_components(coo_matrix((np.ones(len(Q) * 2), (np.r_[Q[:, 0], Q[:, 1]], np.r_[Q[:, 1], Q[:, 2]])), (q.max() + 1,) * 2), False)[1][Q[:, 0]]
    return [l == g for g in np.unique(l)]


def cuff(name, up, fix):
    f = os.path.join(ROOT, 'assets/models', name + '.glb'); m = Model(f); P = m.a['POSITION'].astype(float); q = np.unique(np.round(P, 4), axis=0, return_inverse=True)[1].ravel(); I = m.I.reshape(-1, 3); parts = {(id(d), k): I[d[k][0] // 3:sum(d[k]) // 3].copy() for d, k in m.ranges()}; R = m.ranges(); hand = m.share([n for n in m.names if n[:4] in ('hand', 'fing', 'tipL', 'tipR')]); moved = set(); new = {}
    for d, k in R:
        if not ((d is m.ex['cuts'] and k == 'gloves') or (d is m.ex and k == 'whole')): continue
        F = parts[id(d), k]; add = []
        for c in shells(F, q):
            G = F[c]
            if c.sum() < 300 or hand[G].mean() < .8: continue
            s = 'L' if P[G][..., 0].mean() > 0 else 'R'; h = m.X['hand' + s]; ax = m.X['fore' + s] - h; ax /= np.linalg.norm(ax); E = np.concatenate([G[:, [0, 1]], G[:, [1, 2]], G[:, [2, 0]]]); key = {}
            for a, b in E: key.setdefault(tuple(sorted((q[a], q[b]))), []).append((a, b))
            rim = [v[0] for v in key.values() if len(v) == 1 and min((P[v[0][0]] - h) @ ax, (P[v[0][1]] - h) @ ax) > -.03]
            if len(rim) < 8: print('  no rim', name, k, s, len(rim)); continue
            V = np.unique(rim); t = (P[V] - h) @ ax; lvl = np.median(t); cen = P[V].mean(0); cen = h + ax * ((cen - h) @ ax) + ((cen - h) - ax * ((cen - h) @ ax)); print(f'  {name} {k} {s}: rim of {len(rim)} edges, teeth {100 * (t.max() - t.min()):.1f} cm')
            for i, x in zip(V, t):
                if i not in moved: m.a['POSITION'][i] = P[i] + ax * (lvl - x); moved.add(i)
            todo = [i for i in V if i not in new]
            if todo:
                A = {n: v[todo].copy() for n, v in m.a.items()}; B = m.a['POSITION'][todo].astype(float); c0 = cen + ax * (lvl - (cen - h) @ ax); sleeve = np.unique(F[[s_ for s_ in np.flatnonzero(~c) if hand[F[s_]].mean() < .2 and np.linalg.norm(P[F[s_]].mean(0) - c0) < .13]]); u_ = (P[sleeve] - c0) @ ax; near = sleeve[(u_ > .2 * up) & (u_ < up + .03)]; W = P[near]; mid = c0 + (lambda d_: d_ - ax * (d_ @ ax))(W.mean(0) - c0)          # the bracer there, and its middle
                flat = lambda v: v - np.outer(v @ ax, ax); D = flat(W - mid); r = np.linalg.norm(D, axis=1); e = flat(B - c0); e /= np.linalg.norm(e, axis=1)[:, None]; cs = (D / r[:, None]) @ e.T
                room = np.array([r[cs[:, i_] > .8].min() if (cs[:, i_] > .8).any() else r.min() for i_ in range(len(e))]); A['POSITION'][:] = mid + e * (np.minimum(room, np.median(r)) * .62)[:, None] + ax * up
                A['JOINTS_0'][:] = 0; A['WEIGHTS_0'][:] = 0; A['JOINTS_0'][:, 0] = m.names.index('hand' + s); A['JOINTS_0'][:, 1] = m.names.index('fore' + s); A['WEIGHTS_0'][:, 0] = 77; A['WEIGHTS_0'][:, 1] = 178
                at = m.grow(A); new.update({i: at + n for n, i in enumerate(todo)})
            add += [t for a, b in rim for t in ((b, a, new[a]), (b, new[a], new[b]))]
        parts[id(d), k] = np.concatenate([F, np.array(add, np.int64).reshape(-1, 3)]) if add else F
    P2 = m.a['POSITION'].astype(float); q2 = np.unique(np.round(P2, 4), axis=0, return_inverse=True)[1].ravel(); hand = m.share([n for n in m.names if n[:4] in ('hand', 'fing', 'tipL', 'tipR')])
    head = m.share(['head']); tail = m.share([n for n in m.names if n.startswith('scarf')])
    def pick(F, strap):
        out = np.zeros(len(F), bool)
        for c in shells(F, q2):
            p = P2[F[c]].reshape(-1, 3); w = hand[F[c]].mean(); size = np.ptp(p, axis=0)
            if tail[F[c]].mean() > .8 and c.sum() > 50: out |= c          # the scarf's ends
            if head[F[c]].mean() > .99 and c.sum() > 50 and size[0] > .13 and size[1] < .09 and size[2] > .1: out |= c          # the feathers on the brow
            if w > .6 and np.abs(p[:, 0]).min() > .3: out |= c
            if strap and w < .1 and np.abs(p[:, 0]).min() > .17 and p[:, 1].min() > 1.28 and p[:, 1].max() < 1.335: out |= c
        return out
    for near, far, strap in (((m.ex['cuts'], 'gloves'), (m.ex['cutsLow'], 'gloves'), 0), ((m.ex['cuts'], 'helm'), (m.ex['cutsLow'], 'helm'), 0), ((m.ex['cuts'], 'chest'), (m.ex['cutsLow'], 'chest'), 0), ((m.ex, 'whole'), (m.ex, 'wholeLow'), 1)):
        N, L = parts[id(near[0]), near[1]], parts[id(far[0]), far[1]]; a, b = pick(N, strap), pick(L, strap); print(f'  far {far[1]}: {b.sum()} triangles go, {a.sum()} come, {len(L) - b.sum() + a.sum()} in all'); parts[id(far[0]), far[1]] = np.concatenate([L[~b], N[a]])
    if fix:
        at = 0
        for d, k in R: F = parts[id(d), k]; d[k] = [at, F.size]; at += F.size
        m.I = np.concatenate([parts[id(d), k].ravel() for d, k in R]); print('  written', m.save(f) // 1024, 'KB')


if __name__ == '__main__':
    K = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a)
    for n in [a for a in sys.argv[1:] if '=' not in a and a[0] != '-']: cuff(n, float(K.get('up', .045)), '--fix' in sys.argv)
