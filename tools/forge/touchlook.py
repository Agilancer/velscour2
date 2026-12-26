"""Looking at a suit on the painter's table, before the game sees it. Pictures of the body at rest, with a ruler in centimetres.

    . tools/meshy/env.sh
    $PY tools/forge/touchlook.py map <suit> out.jpg raw|now  yaw,x0,x1,y0,y1,px[,pitch[,grid]] ...     the untouched sheet (raw) or the one in the .glb (now): read places for t.cut(...) off the ruler
    $PY tools/forge/touchlook.py try <suit> out.jpg          yaw,x0,x1,y0,y1,px ...                      the recipe of touchbook.py as it would look; the .glb keeps its paint
    $PY tools/forge/touchlook.py loose <suit>                                                           pieces of skin that touch nothing (for t.shed)
yaw: 0 front, 90 his left side, 180 back. A whole hero: 0,-45,45,0,200,8 ; a face: 0,-12,12,155,188,34 ."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import touch, touchbook


def rulers(s, B, L, out):
    I = []
    for l in L: v = [float(x) for x in l.split(',')]; I.append(s.ruler(B, v[0], v[1:5], v[5], v[6] if len(v) > 6 else 0, v[7] if len(v) > 7 else 5))
    im = Image.new('RGB', (sum(x.width for x in I), max(x.height for x in I))); q = 0
    for x in I: im.paste(x, (q, 0)); q += x.width
    im.save(out, quality=90)


def loose(n):
    from scipy.spatial import cKDTree; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    s = touch.Body(n, read=True); k = len(s.W); F = s.F[s.F.max(1) < k]; X = s.V[:k] / s.k * 100; e = np.concatenate([F[:, :2], F[:, 1:], cKDTree(X).query_pairs(.1, output_type='ndarray')]); lab = cc(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(k, k)), directed=False)[1]; used = np.zeros(k, bool); used[F.ravel()] = True; u, c = np.unique(lab[used], return_counts=True); P = X[F].mean(1); fl = lab[F[:, 0]]
    for q in u[np.argsort(-c)][1:]: i = (lab == q) & used; x = X[i]; w = s.W[i].mean(0); print(int((fl == q).sum()), 'triangles, middle', x.mean(0).round(1), 'size', np.ptp(x, axis=0).round(1), 'gap %.1f' % cKDTree(P[fl != q]).query(x)[0].min(), [(s.bn[j], round(float(w[j]), 2)) for j in np.argsort(-w)[:3]])


if __name__ == '__main__':
    what, n, *a = sys.argv[1:]; n = next((k for k in touchbook.BOOK if k.startswith(n)), n)
    if what == 'loose': loose(n)
    elif what == 'map': s = touch.Body(n, read=True); rulers(s, s.B if a[1] == 'raw' else np.asarray(s.pic('base').convert('RGB').resize((touch.S,) * 2), np.float32) / 255, a[2:], a[0])
    elif what == 'try': touch.Body.dry = True; s = touch.Body(n); touchbook.BOOK[n](s); touchbook.after(s); s.fasten(); rulers(s, np.clip(s.B, 0, 1), a[1:], a[0])
    else: sys.exit(__doc__)
