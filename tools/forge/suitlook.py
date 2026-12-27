"""Finding a fault on a hero's suit before one paints or cuts: which triangle, which bone, what tears when he moves. Nothing here writes a model. Pictures of a suit with the ruler: touchlook.py.

    . tools/meshy/env.sh
    $PY tools/forge/suitlook.py clasps out.jpg <suit> ...                          every round clasp of ROUND (touchbook.py): above as the model is, below after clasp() alone, without the rest of the recipe
    $PY tools/forge/suitlook.py seen <suit> <yaw> <x0,x1,y0,y1> ["b > r + .1"] [n]    the n triangles seen largest in this window of the ruler, those whose paint fits the rule: middle, normal, colour, bone
    $PY tools/forge/suitlook.py webs <suit> ...                                    triangles that are drawn out like webs when an arm goes up or both go forward: how many, how large, the worst eight with their bones
    $PY tools/forge/suitlook.py loose <suit> ...                                   pieces that touch nothing: size, gap at rest and the widest gap in any pose of Hand.steps
Half a minute to two minutes a suit; a short name is enough (bard for bard_tragedian). A triangle's place is where to look for a hole, a splinter, a thread; its bones say why it flies."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import stretch, touch, touchbolts as TB, touchbook as T, touchlook as L
touch.Body.dry = True
suit = lambda a: next((k for k in T.BOOK if k.startswith(a)), a)
bones = lambda s, w, k=3: [(s.bn[j], round(float(w[j]), 2)) for j in np.argsort(-w)[:k] if w[j] > .05]


def clasps(out, *A):
    R = []
    for n in map(suit, A or T.ROUND):
        s = touch.Body(n); s.B, s.O = L.Sight.sheet(s, 'base'), L.Sight.sheet(s, 'orm'); eye = lambda: [s.ruler(s.B, yw, (x * f - 7, x * f + 7, y - 7, y + 7), 17, 0, 999) for x, y, *_ in T.ROUND[n] for yw, f in ((0, 1), (-35 if x < 0 else 35, .82))]
        a = eye(); [TB.clasp(s, *q[:3], **q[3]) for q in T.ROUND[n]]; s.fasten()
        for p, q in zip(a, eye()): im = Image.new('RGB', (p.width + 3, p.height * 2 + 6), (200, 160, 0)); im.paste(p, (0, 0)); im.paste(q, (0, p.height + 3)); ImageDraw.Draw(im).text((4, 4), n[:16], fill=(255, 255, 0)); R.append(im)
    w, h = R[0].size; c = min(8, len(R)); o = Image.new('RGB', (w * c, h * -(-len(R) // c))); [o.paste(q, (i % c * w, i // c * h)) for i, q in enumerate(R)]; o.save(out, quality=90); print(out, o.size)


def seen(n, yaw, box, rule='r > -1', k=14):
    s = touch.Body(suit(n), read=True); B = L.Sight.sheet(s, 'base'); I = s.look(float(yaw), 0, tuple(float(v) for v in box.split(',')), 12)[1]; f, c = np.unique(I[I >= 0], return_counts=True); X = s.V / s.k * 100; t = s.F[f]; u = s.UV[t].mean(1) % 1; q = B[tuple(np.clip((u[:, i] * touch.S).astype(int), 0, touch.S - 1) for i in (1, 0))]; r, g, b = q.T; ok = np.flatnonzero(eval(rule, {'np': np}, dict(r=r, g=g, b=b, l=q @ TB.LUM))); M = X[t].mean(1); N = np.cross(X[t[:, 1]] - X[t[:, 0]], X[t[:, 2]] - X[t[:, 0]]); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    for i in ok[np.argsort(-c[ok])][:int(k)]: print('triangle', f[i], 'dots', c[i], 'middle', M[i].round(1), 'normal', N[i].round(1), 'colour', q[i].round(2), bones(s, s.W[t[i][0]], 2) if t[i][0] < len(s.W) else 'bolted on')


def body(n): s = touch.Body(suit(n), read=True); G = s.G.body(); m = len(s.W); G['V'], G['W'] = G['V'][:m], s.W; return s, G, 100 / s.k, s.F[s.F.max(1) < m]


def webs(n):
    s, G, k, F = body(n); X = G['V'] * k; D = lambda V: np.stack([np.linalg.norm(V[F[:, a]] - V[F[:, b]], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], 1); l0 = D(X); ar = .5 * np.linalg.norm(np.cross(X[F[:, 1]] - X[F[:, 0]], X[F[:, 2]] - X[F[:, 0]]), axis=1); Z, Y = (0, 0, 1), (1, 0, 0)
    for name, p in dict(right_up=dict(armR=(Z, -95), foreR=(Z, -20)), left_up=dict(armL=(Z, 95), foreL=(Z, 20)), forward=dict(armR=(Y, -85), armL=(Y, -85))).items():
        l = D(stretch.bend(G, p) * k); z = np.flatnonzero(((l > 2.5 * l0) & (l - l0 > 6)).any(1)); print(s.n, name, len(z), 'triangles, %.0f cm2 at rest' % ar[z].sum())
        for j in z[np.argsort(-l[z].max(1))][:8]: print('   middle', X[F[j]].mean(0).round(0), 'drawn to %.0f cm' % l[j].max(), [bones(s, s.W[v]) for v in F[j]])


def loose(n):
    s, G, k, F = body(n); X = G['V'] * k; PO = s.steps(); P = [X] + [stretch.bend(G, p) * k for p in PO.values()]; key = np.unique(np.round(X * 200).astype(int), axis=0, return_inverse=True)[1].ravel(); m = key.max() + 1; f = key[F]; e = np.concatenate([f[:, :2], f[:, 1:]]); lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(m, m)), directed=False)[1][key]; num = np.bincount(lab[F[:, 0]], minlength=lab.max() + 1); used = np.zeros(len(X), bool); used[F.ravel()] = True; whole = used & (num[lab] >= 250); trees = [cKDTree(V[whole]) for V in P]
    for q in np.unique(lab[used & ~whole]): i = np.flatnonzero((lab == q) & used); g = [t.query(V[i])[0].min() for t, V in zip(trees, P)]; print(s.n, num[q], 'triangles, middle', X[i].mean(0).round(0), 'size %.1f, gap at rest %.1f, widest %.1f in %s' % (np.ptp(X[i], axis=0).max(), g[0], max(g), (['rest'] + list(PO))[int(np.argmax(g))]), bones(s, s.W[i].mean(0)))


if __name__ == '__main__':
    what, *a = sys.argv[1:] or ['']
    if what in ('clasps', 'seen') and a: dict(clasps=clasps, seen=seen)[what](*a)
    elif what in ('webs', 'loose') and a: [dict(webs=webs, loose=loose)[what](n) for n in a]
    else: sys.exit(__doc__)
