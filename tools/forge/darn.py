#!/usr/bin/env python3
"""Small holes in a suit, darned: python tools/forge/darn.py <name>... [--fix] [wide=.09]        without --fix it only counts; no name: the first suit of every hero

Found in clay on 30 December 2026: where the far level of a suit was made coarser, a triangle here and there was left out, and one looks through the fur into the dark. A hole is a closed round of three to ten open edges, not longer than `wide` metres all round.
It is shut with the points of its own rim, so nothing moves and no new paint is needed; where the rim lies in different patches of the sheet (it would show as a barcode) the darn has the colour of one neighbour. Left alone: rims that are meant to be open (neck, wrists, hems: longer than that).
Tried and dropped: turning round the triangles that look inwards (148 in the Barbarian's far level). It tears more than it mends, for their neighbours hang on them as they are; wide=.14 and more shuts gaps between tufts of fur that belong there.
Each piece and the whole, near and far, by itself. Afterwards: python tools/forge/pack.py --check."""
import glob, os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools/rig')]
from fingers import Model


def rims(F, inv, P, wide):
    """Closed rounds of open edges, as corners of the file (a corner of the triangle each edge belongs to)."""
    f = inv[F]; ok = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2]); f, F = f[ok], F[ok]; E = {}
    for t, T in zip(f, F):
        for i in range(3): E.setdefault((t[i], t[(i + 1) % 3]), []).append((T[i], T[(i + 1) % 3]))
    n = {}
    for (a, b), v in E.items():
        if (b, a) not in E: n.setdefault(a, []).append((b, v[0]))
    out, used = [], set()
    for a in n:
        for b, e in n[a]:          # from the end of this edge the shortest way back to its beginning: where rims touch there is more than one
            if (a, b) in used: continue
            q, way = [b], {b: None}
            while q and a not in way:
                r = []
                for x in q:
                    for y, g in n.get(x, ()):
                        if y not in way and (x, y) not in used: way[y] = (x, g); r.append(y)
                q = r if len(way) < 400 else []
            if a not in way: continue
            L, at = [], a
            while at != b: x, g = way[at]; L.append((x, at, g)); at = x
            L = [(a, b, e)] + L[::-1]; s = sum(np.linalg.norm(P[g[0]] - P[g[1]]) for _, _, g in L)
            if 3 <= len(L) <= 10 and s < wide: out.append(L); used.update((x, y) for x, y, _ in L)
    return out


def darn(name, fix, wide):
    f = os.path.join(ROOT, 'assets/models', name + '.glb'); m = Model(f); P = m.a['POSITION'].astype(float); inv = np.unique(np.round(P, 5), axis=0, return_inverse=True)[1].ravel(); U = m.uv(); I = m.I.reshape(-1, 3); R = [(d, k, *d[k]) for d, k in m.ranges()]; parts, say, shut, plain = [], [], 0, 0; at_ = {}
    for i in np.unique(m.I): at_.setdefault(inv[i], []).append(int(i))
    for d, k, a, c in R:
        F = I[a // 3:(a + c) // 3].copy(); new = []
        for L in rims(F, inv, P, wide):
            q = [x for x, _, _ in L][::-1]          # the other way round than the edges beside it
            here = [at_[x] for x in q]; best = None
            for r in here[0] + here[1]:          # the same place has a corner for every patch that meets there: those that lie together
                c = [min(h, key=lambda i: np.linalg.norm(U[i] - U[r])) for h in here]; g = max(np.linalg.norm(U[x] - U[y]) for x in c for y in c)
                if best is None or g < best[0]: best = (g, c)
            c0 = best[1]
            if best[0] > .06:          # no patch has the whole rim: the colour of one neighbour for all of it
                r = c0[0]; n0 = len(m.a['POSITION']); G_ = {k_: v[c0].copy() for k_, v in m.a.items()}; G_['TEXCOORD_0'][:] = m.a['TEXCOORD_0'][r]; G_['TANGENT'][:] = m.a['TANGENT'][r]; m.grow(G_); c0 = list(range(n0, n0 + len(c0))); plain += 1
            new += [(c0[0], c0[i], c0[i + 1]) for i in range(1, len(c0) - 1)]
            if k in ('whole', 'wholeLow'): say.append(f"{k} {np.round(m.a['POSITION'][c0].mean(0), 2)}")
            shut += 1
        parts.append(np.concatenate([F, np.array(new, np.int64).reshape(-1, 3)]) if new else F)
    print(f'{name:28} {shut} holes{" shut" if fix else ""} in pieces and wholes, {plain} of them in the colour of one neighbour', *say[:6], flush=True)
    if fix and shut:
        at = 0
        for (d, k, *_), F in zip(R, parts): d[k] = [at, F.size]; at += F.size
        m.I = np.concatenate([F.ravel() for F in parts]); print('   written', m.save(f) // 1024, 'KB')
    return shut


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a); N = [a for a in A if a[0] != '-' and '=' not in a]
    if not N:
        import re; s = open(os.path.join(ROOT, 'src/data/items.js'), encoding='utf8').read(); s = s[s.index('SUITS = {'):]; s = s[:s.index('};')]; N = [f'{c}_{v}' for c, v in re.findall(r"(\w+): \['(\w+)'", s)]
    for n in N: darn(n, '--fix' in A, float(K.get('wide', .09)))
