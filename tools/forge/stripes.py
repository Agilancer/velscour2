#!/usr/bin/env python3
"""Cloth painted like a bar code: python tools/forge/stripes.py <suit ...> [over=5] [thin=12] [--fix]        without --fix it only counts

Where a gap between two folds was filled, or cloth was lined, a triangle here and there reaches from one patch of the paint sheet to another and shows everything that lies between: a row of coloured stripes (the Slime Lord's and the Wizard's skirts, 1 January 2027).
Such a triangle runs over more than `over` times as much of the sheet as is usual for its size, or lies on it `thin` times as long as it is wide. It gets three corners of its own and the paint of the nearest sound triangle that hangs on the same bone: one calm colour. Shape, weights and normals stay.
Afterwards: pack.py --check, relief.py --add."""
import io, os, sys
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools/rig')]
from fingers import Model


def stripes(name, over, thin, fix):
    f = os.path.join(ROOT, 'assets/models', name + '.glb'); m = Model(f)
    if fix and 'under' in m.ex['cuts']: [under(m, m.ex[c]['under']) for c in ('cuts', 'cutsLow') if 'under' in m.ex.get(c, {})]
    I = m.I.reshape(-1, 3); P = m.a['POSITION'].astype(float); U = m.uv(); d = lambda A, F: np.stack([np.linalg.norm(A[F[:, i]] - A[F[:, (i + 1) % 3]], axis=1) for i in range(3)], 1)
    e, u = d(P, I), d(U, I); r = (u / np.maximum(e, 1e-3)).max(1); a, b = P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]; la = np.linalg.norm(a, axis=1) + 1e-9; x = (a * b).sum(1) / la; y = np.linalg.norm(np.cross(a, b), axis=1) / la + 1e-9; ua, ub = U[I[:, 1]] - U[I[:, 0]], U[I[:, 2]] - U[I[:, 0]]
    J = np.stack([ua / la[:, None], (ub - ua * (x / la)[:, None]) / y[:, None]], 2); sv = np.linalg.svd(J, compute_uv=False); squeezed = (sv[:, 0] > thin * sv[:, 1]) & (u.max(1) > .006) & (np.linalg.norm(np.cross(a, b), axis=1) / 2 > 1e-4)
    bad = ((r > over * np.median(r)) & (u.max(1) > .02)) | squeezed
    for q, k in m.ranges():
        if k == 'under': bad[q[k][0] // 3:sum(q[k]) // 3] = False          # the body under the armour: see under() below
    area = lambda F: np.linalg.norm(np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]), axis=1) / 2
    w = m.ex['whole']; n = bad[w[0] // 3:sum(w) // 3]; print(f'{name:26} {n.sum()} striped triangles in the whole suit, {1e4 * area(I[w[0] // 3:sum(w) // 3][n]).sum():.0f} cm2; {bad.sum()} with its pieces and far levels')
    if not fix or not bad.any():
        if fix: m.save(f)
        return
    bone = m.a['JOINTS_0'][np.arange(len(P)), m.a['WEIGHTS_0'].argmax(1)]; mid = P[I].mean(1); big = area(I) > 2e-5; good = np.flatnonzero(~bad & big); todo = np.flatnonzero(bad); to = np.zeros(len(todo), int)
    for b in np.unique(bone[I[todo, 0]]):
        k = bone[I[todo, 0]] == b; g = good[bone[I[good, 0]] == b]; g = g if len(g) else good; to[k] = g[cKDTree(mid[g]).query(mid[todo[k]])[1]]
    flat = I[todo].ravel(); new = {k: v[flat].copy() for k, v in m.a.items()}; T = m.a['TEXCOORD_0']; c = T[I[to]].astype(float); c = c.mean(1, keepdims=True) * .9 + c * .1; c = np.round(c) if T.dtype.kind != 'f' else c; new['TEXCOORD_0'] = c.reshape(-1, T.shape[1]).astype(T.dtype); at = m.grow(new); I[todo] = np.arange(at, at + len(flat)).reshape(-1, 3); m.I = I.ravel(); print('   cured, written', m.save(f) // 1024, 'KB')


def under(m, q):
    """The body under the armour got its paint triangle by triangle from wherever it fitted: two thirds of it were stripes, and they show wherever a skirt is torn. Every triangle of it that spans too much of the sheet, or is motley, takes one calm patch for its whole limb: the suit's own colour there, a shade darker."""
    im = np.asarray(Image.open(io.BytesIO(m.pics[0])).convert('RGB')).astype(float) / 255; h = len(im); U = m.uv(); I = m.I.reshape(-1, 3); w = np.random.default_rng(1).dirichlet((1, 1, 1), 24); bone = m.a['JOINTS_0'][np.arange(len(U)), m.a['WEIGHTS_0'].argmax(1)]
    def look(T): uv = np.einsum('kj,tjc->tkc', w, U[T]); c = im[(uv[..., 1] * h).astype(int) % h, (uv[..., 0] * h).astype(int) % h]; return c.mean(1), c.std(1).max(1), np.linalg.norm(U[T] - U[np.roll(T, 1, 1)], axis=2).max(1)
    a = m.ex['whole']; S = I[a[0] // 3:sum(a) // 3]; c, sd, span = look(S); r = slice(q[0] // 3, sum(q) // 3); B = I[r]; cb, sb, pb = look(B); bad = (sb > .05) | (pb > .05); lum = c.mean(1); part = lambda b: {'sh': 'thigh', 'fo': 'arm'}.get(m.names[b][:2], m.names[b].rstrip('LR')) if m.names[b][:4] in ('shin', 'fore') else m.names[b].rstrip('LR')
    names = np.array([part(b) for b in range(len(m.names))]); sb_, bb = names[bone[S[:, 0]]], names[bone[B[:, 0]]]; I = I.copy()
    for g in np.unique(bb[bad]):
        k = np.flatnonzero(sb_ == g); k = k if len(k) > 30 else np.arange(len(S)); want = np.median(c[k], 0) * .75; calm = k[(sd[k] < .03) & (span[k] < .03)]; calm = calm if len(calm) else k[np.argsort(sd[k])[:20]]
        t = calm[np.linalg.norm(c[calm] - want, axis=1).argmin()]; n = np.flatnonzero(bad & (bb == g)); flat = B[n].ravel(); new = {x: v[flat].copy() for x, v in m.a.items()}; T = m.a['TEXCOORD_0']; uv = T[S[t]].astype(float); uv = uv.mean(0) * .5 + uv * .5; new['TEXCOORD_0'] = np.tile(np.round(uv) if T.dtype.kind != 'f' else uv, (len(n), 1)).astype(T.dtype); at = m.grow(new); F = np.arange(at, at + len(flat)).reshape(-1, 3)
        I[q[0] // 3 + n] = F
    print(f'   the body under it: {bad.sum()} of {len(B)} triangles were stripes or motley, calm now'); m.I = I.ravel()


if __name__ == '__main__':
    K = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a)
    for n in [a for a in sys.argv[1:] if '=' not in a and a[0] != '-']: stripes(n, float(K.get('over', 5)), float(K.get('thin', 12)), '--fix' in sys.argv)
