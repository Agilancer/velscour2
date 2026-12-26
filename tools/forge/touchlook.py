"""Looking at a suit on the painter's table, before the game sees it. Pictures of the body at rest, with a ruler in centimetres.

    . tools/meshy/env.sh
    $PY tools/forge/touchlook.py map <suit> out.jpg raw|now  yaw,x0,x1,y0,y1,px[,pitch[,grid]] ...     the untouched sheet (raw) or the one in the .glb (now): read places for t.cut(...) off the ruler
    $PY tools/forge/touchlook.py try <suit> out.jpg          yaw,x0,x1,y0,y1,px ...                      the recipe of touchbook.py as it would look; the .glb keeps its paint
    $PY tools/forge/touchlook.py loose <suit>                                                           pieces of skin that touch nothing (for t.shed)
    $PY tools/forge/touchlook.py pair <suit or weapon> out.jpg <folder of older .glb> try|now yaw,... ...   above as it was, below as it is or would be; no ruler. A map of the sheet instead of the colour: SHEET=orm|normal|emissive; in a step instead of at rest: POSE=stride|astride|reach|wide
    $PY tools/forge/touchlook.py thing <weapon> out.jpg [-] yaw,x0,x1,y0,y1,px[,pitch[,grid]] ...          a weapon with the ruler, from its own zero point
yaw: 0 front, 90 his left side, 180 back. A whole hero: 0,-45,45,0,200,8 ; a face: 0,-12,12,155,188,34 ."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import touch, touchbook


def posed(s):
    """POSE=stride (or astride, reach, wide, run, run2, fore, back, lunge, lunge2: Hand.steps in touchhand.py; look, look2, nod: the head alone): the same body in a step, so that one sees which rag flies up."""
    import stretch; k = os.environ.get('POSE'); n = len(getattr(s, 'W', ()))
    if not k or not n: return s
    G = s.G.body(); G['V'] = s.V[:len(G['V'])]; M = s.V.copy(); M[:len(G['V'])] = stretch.bend(G, {**stretch.POSES, **s.steps(), 'look': dict(head=((0, 1, 0), 45)), 'look2': dict(head=((0, 1, 0), -45)), 'nod': dict(head=((1, 0, 0), 30))}[k]); s.V = M; f = M[s.F]; N = np.zeros_like(M); q = np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]); [np.add.at(N, s.F[:, i], q) for i in range(3)]; s.NV = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12); return s
def rulers(s, B, L, out):
    I = []; posed(s)
    for l in L: v = [float(x) for x in l.split(',')]; I.append(s.ruler(B, v[0], v[1:5], v[5], v[6] if len(v) > 6 else 0, v[7] if len(v) > 7 else 5))
    im = Image.new('RGB', (sum(x.width for x in I), max(x.height for x in I))); q = 0
    for x in I: im.paste(x, (q, 0)); q += x.width
    im.save(out, quality=90)


class Sight(touch.Hand):
    """Any model of ours, only to be looked at."""
    def __init__(s, f):
        s.G = G = touch.Glb(f); p = G.g['meshes'][0]['primitives'][0]; a = p['attributes']; ex = next(x['extras'] for x in G.g['nodes'] if 'extras' in x); s.V, s.NV, s.UV = (G.view(a[k]).astype(float)[:, :m] for k, m in (('POSITION', 3), ('NORMAL', 3), ('TEXCOORD_0', 2))); F = G.view(p['indices']).reshape(-1, 3).astype(int); o, c = ex['lods'][0] if 'lods' in ex else ex['whole']; s.F = F[o // 3:(o + c) // 3]; s.k = ex['neck'] / 1.5 if 'neck' in ex else 1.; s.B = s.sheet(os.environ.get('SHEET', 'base'))
    def sheet(s, k): return np.asarray(touch.Body.pic(s, k).convert('RGB').resize((touch.S,) * 2), np.float32) / 255


def pair(n, out, old, how, L):
    k = os.environ.get('SHEET', 'base'); suit = n in touchbook.BOOK
    def body(d): touch.OUT, o = d, touch.OUT; s = touch.Body(n, read=True); touch.OUT = o; s.B = Sight.sheet(s, k); return s
    A = body(old) if suit else Sight(os.path.join(old, n + '.glb'))
    if how == 'try':
        touch.Body.dry = True; s = touch.Body(n); touchbook.BOOK[n](s); touchbook.after(s); s.fasten(); B = np.clip(dict(base=s.B, orm=s.O, normal=s.H, emissive=s.E)[k], 0, 1)
    else: s = body(touch.OUT) if suit else Sight(os.path.join(touch.OUT, n + '.glb')); B = s.B
    L = [l if l.count(',') > 6 else l + (',0' if l.count(',') < 6 else '') + ',999' for l in L]; T = [out + '~1.jpg', out + '~2.jpg']; rulers(A, A.B, L, T[0]); rulers(s, B, L, T[1]); I = [Image.open(t) for t in T]; im = Image.new('RGB', (I[0].width, I[0].height * 2 + 6), (200, 160, 0)); im.paste(I[0], (0, 0)); im.paste(I[1], (0, I[0].height + 6)); im.save(out, quality=90); [os.remove(t) for t in T]


def loose(n):
    from scipy.spatial import cKDTree; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    s = touch.Body(n, read=True); k = len(s.W); F = s.F[s.F.max(1) < k]; X = s.V[:k] / s.k * 100; e = np.concatenate([F[:, :2], F[:, 1:], cKDTree(X).query_pairs(.1, output_type='ndarray')]); lab = cc(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(k, k)), directed=False)[1]; used = np.zeros(k, bool); used[F.ravel()] = True; u, c = np.unique(lab[used], return_counts=True); P = X[F].mean(1); fl = lab[F[:, 0]]
    for q in u[np.argsort(-c)][1:]: i = (lab == q) & used; x = X[i]; w = s.W[i].mean(0); print(int((fl == q).sum()), 'triangles, middle', x.mean(0).round(1), 'size', np.ptp(x, axis=0).round(1), 'gap %.1f' % cKDTree(P[fl != q]).query(x)[0].min(), [(s.bn[j], round(float(w[j]), 2)) for j in np.argsort(-w)[:3]])


if __name__ == '__main__':
    what, n, *a = sys.argv[1:]; n = next((k for k in touchbook.BOOK if k.startswith(n)), n)
    if what == 'loose': loose(n)
    elif what == 'pair': pair(n, a[0], a[1], a[2], a[3:])
    elif what == 'thing': s = Sight(os.path.join(touch.OUT, n + '.glb') if a[1] == '-' else os.path.join(a[1], n + '.glb')); rulers(s, s.B, a[2:], a[0])
    elif what == 'map': s = touch.Body(n, read=True); rulers(s, s.B if a[1] == 'raw' else np.asarray(s.pic('base').convert('RGB').resize((touch.S,) * 2), np.float32) / 255, a[2:], a[0])
    elif what == 'try': touch.Body.dry = True; s = touch.Body(n); touchbook.BOOK[n](s); touchbook.after(s); s.fasten(); rulers(s, np.clip(s.B, 0, 1), a[1:], a[0])
    else: sys.exit(__doc__)
