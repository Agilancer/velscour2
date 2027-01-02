#!/usr/bin/env python3
"""The body under the armour comes through the skin of the throat: python tools/forge/throat.py <suit> [from=1.47] [in=.010] [--fix]        without --fix it only says what it would do

Under a hero's open collar lies his own throat, and a finger's breadth behind it the body that every suit has beneath it (`cuts.under`). Where that body is thicker it stands through the skin as a dark slash (the Bard, round 16).
Its triangles on neck and head, and those of the breast that reach above `from`, are drawn in towards the axis of the neck by `in` metres, the more the higher, and take the colour of the throat before them: what still touches is skin on skin.
Afterwards: pack.py --check, skins.py, relief.py --add, and look (bench.mjs rows=clay, near and lod=1)."""
import io, os, sys
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools/rig')]
from fingers import Model


def throat(name, y0, deep, fix):
    f = os.path.join(ROOT, 'assets/models', name + '.glb'); m = Model(f); I = m.I.reshape(-1, 3).copy(); P = m.a['POSITION'].astype(float); U = m.uv(); bone = np.array(m.names)[m.a['JOINTS_0'][np.arange(len(P)), m.a['WEIGHTS_0'].argmax(1)]]
    im = np.asarray(Image.open(io.BytesIO(m.pics[0])).convert('RGB')).astype(float); h = len(im); c, mid = P[I].mean(1), m.X['neck']; uv = U[I].mean(1); col = im[(uv[:, 1] * h).astype(int) % h, (uv[:, 0] * h).astype(int) % h]
    w = m.ex['whole']; k = np.arange(w[0] // 3, sum(w) // 3); span = np.linalg.norm(U[I[k]] - U[np.roll(I[k], 1, 1)], axis=2).max(1)
    k = k[(c[k, 1] > mid[1] - .02) & (c[k, 1] < mid[1] + .09) & (abs(c[k, 0] - mid[0]) < .04) & (c[k, 2] > mid[2] + .02) & (span < .03)]; r, g, b = col[k].T; k = k[(r > 90) & (r > g * 1.15) & (g > b) & (r < g * 2.2)]          # skin: redder than green, greener than blue, neither blood nor cloth
    if not len(k): sys.exit('no bare throat found')
    want = np.median(col[k], 0); t = k[np.linalg.norm(col[k] - want, axis=1).argmin()]; print(name, 'skin of the throat', want.round(), 'from', len(k), 'triangles')
    for C in ('cuts', 'cutsLow'):
        q = m.ex[C]['under']; n = np.arange(q[0] // 3, sum(q) // 3); hit = (np.isin(bone[I[n]], ['neck', 'head']).any(1)) | (P[I[n], 1].max(1) > y0) & (abs(c[n, 0] - mid[0]) < .09); hit &= ~np.char.startswith(bone[I[n, 0]].astype(str), 'arm'); n = n[hit]; print('  ', C, len(n), 'triangles')
        # neighbours that stay must keep their seam: a point goes in by how high it lies, and every point of the under-body at that place goes with it
        v = np.unique(I[q[0] // 3:sum(q) // 3]); v = v[(P[v, 1] > y0 - .04) & (abs(P[v, 0] - mid[0]) < .10)]; go = deep * np.clip((P[v, 1] - y0 + .04) / .05, 0, 1); d = P[v][:, [0, 2]] - mid[[0, 2]]; l = np.linalg.norm(d, axis=1) + 1e-9; s = (np.minimum(go, l * .7) / l)[:, None]; P[np.ix_(v, [0, 2])] -= d * s
        m.a['POSITION'] = P.astype(m.a['POSITION'].dtype); flat = I[n].ravel(); new = {x: a[flat].copy() for x, a in m.a.items()}; T = m.a['TEXCOORD_0']; x = T[I[t]].astype(float); x = x.mean(0) * .7 + x * .3; new['TEXCOORD_0'] = np.tile(np.round(x) if T.dtype.kind != 'f' else x, (len(n), 1)).astype(T.dtype); at = m.grow(new); I[n] = np.arange(at, at + len(flat)).reshape(-1, 3); P = m.a['POSITION'].astype(float); bone = np.concatenate([bone, bone[flat]])
    if fix: m.I = I.ravel(); print('   written', m.save(f) // 1024, 'KB')


if __name__ == '__main__':
    K = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a)
    for n in [a for a in sys.argv[1:] if '=' not in a and a[0] != '-']: throat(n, float(K.get('from', 1.47)), float(K.get('in', .010)), '--fix' in sys.argv)
