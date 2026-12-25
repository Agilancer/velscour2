"""What gives a borrowed model away, in numbers. Everything is measured on the surface at real size, not in the picture, so a crowded sheet does not hide it.

    $PY tools/borrow/tell.py <name=glob[,glob...]> ...      one line per group: the median of its models

fine / mid / broad: how much the paint's lightness changes over about 3 mm, 1 cm and 4 cm; nfine / nbroad: the same for the slope of the normal map; metal: share of the surface that is metal;
rough and its spread; hues: how many different colours it is made of; thick: volume over surface (cm)."""
import glob, os, sys
import numpy as np
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
import intake as I
from measure import pic


def tell(f, n=24000):
    m = I.load(f); V, F, UV, N = m['V'], m['F'], m['UV'], m['N']; ex = next((q['extras'] for q in m['G'].g['nodes'] if 'extras' in q), {}); L = ex.get('lods'); F = F[:L[0][1] // 3] if L else F; p = m['mat']['pbrMetallicRoughness']; r = np.random.default_rng(1)
    T = V[F]; c = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); A = np.linalg.norm(c, axis=1) / 2; S = A.sum(); vol = abs((T[:, 0] * np.cross(T[:, 1], T[:, 2])).sum()) / 6; i = r.choice(len(F), n, p=A / S); u = r.random((n, 2)); u = np.where(u.sum(1, keepdims=True) > 1, 1 - u, u); w = np.column_stack([1 - u.sum(1), u]); P = (T[i] * w[..., None]).sum(1); uv = (UV[F[i]] * w[..., None]).sum(1) % 1
    def tex(t, d):
        if not t: return np.tile(np.array(d, float), (n, 1))
        a = np.asarray(pic(m['G'], t)).astype(float) / 255; h, q = a.shape[:2]; return a[np.minimum((uv[:, 1] * h).astype(int), h - 1), np.minimum((uv[:, 0] * q).astype(int), q - 1)]
    b, o, nm = tex(p['baseColorTexture'], 0), tex(p.get('metallicRoughnessTexture'), (1, .8, 0)), tex(m['mat'].get('normalTexture'), (.5, .5, 1)); l = b @ [.30, .59, .11]; sl = np.hypot(nm[:, 0] * 2 - 1, nm[:, 1] * 2 - 1); K = cKDTree(P)
    def smooth(x, d): q = K.query_ball_point(P[:4000], d); return np.array([x[k].mean(0) for k in q])
    s = {}; ls = {d: smooth(l, d) for d in (.004, .012, .035)}; s['fine'] = np.abs(l[:4000] - ls[.004]).mean() / l.mean(); s['mid'] = np.abs(ls[.004] - ls[.012]).mean() / l.mean(); s['broad'] = np.abs(ls[.012] - ls[.035]).mean() / l.mean(); ns = {d: smooth(nm[:, :2] * 2 - 1, d) for d in (.004, .012)}; s['nfine'] = np.hypot(*(nm[:4000, :2] * 2 - 1 - ns[.004]).T).mean(); s['nbroad'] = np.hypot(*ns[.004].T).mean(); s['slope'] = sl.mean()
    s['light'] = np.median(l); s['metal'] = o[:, 2].mean(); s['rough'] = np.median(o[:, 1]); s['rspread'] = np.quantile(o[:, 1], .9) - np.quantile(o[:, 1], .1); mx, mn = b.max(1), b.min(1); s['sat'] = np.median((mx - mn) / (mx + 1e-3)); s['satmax'] = np.quantile((mx - mn) / (mx + 1e-3), .95)
    c2 = b / (b.sum(1, keepdims=True) + .03); s['hues'] = np.sqrt(np.linalg.det(np.cov((c2 * 100)[:, :2].T) + 1e-9 * np.eye(2))); s['thick'] = vol / S * 100; s['tris'] = len(F); return s


if __name__ == '__main__':
    import multiprocessing as mp; J = [(a.split('=')[0], f) for a in sys.argv[1:] for g in a.split('=', 1)[1].split(',') for f in sorted(glob.glob(g))]
    with mp.Pool(3) as P: R = P.map(tell, [f for _, f in J])
    K = list(R[0]); print(f"{'':16s}   n " + ' '.join(f'{k:>7s}' for k in K))
    for g in dict.fromkeys(a for a, _ in J): L = [r for (a, _), r in zip(J, R) if a == g]; print(f'{g:16s} {len(L):3d} ' + ' '.join(f'{np.median([r[k] for r in L]):7.3f}' if k != 'tris' else f'{np.median([r[k] for r in L]):7.0f}' for k in K))
