"""The skin over the knuckles of a finished suit, made soft: python tools/rig/knuckles.py <model>... [--try] [times=3]

Where one point of the hand belongs wholly to the palm and the next one to the finger, the skin folds over itself as soon as the fist closes, and one looks through a slit at the root of the first finger. Here every point of a hand that hangs on both
takes a part of its neighbours' weights (welded by place, so no seam opens), a few times over. The thumb (it hangs on the hand alone and is marked, see thumb.py), the wrist and whatever hangs on other bones stay as they are. Only weights change, near and far.
May be run again, but each time it is a little softer. Afterwards: python tools/tests/skins.py and python tools/forge/pack.py --check."""
import sys, os, numpy as np
from scipy.sparse import coo_matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glb, thumb
from rerig import read


def soften(name, times=3, dry=False):
    f = os.path.join(thumb.ROOT, name + '.glb'); raw = glb.packed.read(f); m = read(f); j, b, at, names, P = m['j'], m['b'], m['at'], m['names'], m['P']; ex = m['N'][0]['extras']
    full = np.zeros((len(P), len(names))); np.add.at(full, (np.arange(len(P))[:, None], m['J']), m['Wt']); full /= full.sum(1, keepdims=True); was = full.copy(); I = glb.get(j, b, j['meshes'][0]['primitives'][0]['indices']).reshape(-1, 3).astype(int)
    _, inv = np.unique(np.round(P, 5), axis=0, return_inverse=True); inv = inv.ravel(); n = inv.max() + 1; marked = (m['J'][:, 3] == m['J'][:, 0]) & (m['Wt'][:, 3] == 0)
    T = np.concatenate([I[a // 3:(a + c) // 3] for a, c in (ex['whole'], ex['wholeLow'])]); g = inv[T]; e = np.concatenate([g[:, [0, 1]], g[:, [1, 2]], g[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); N = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); N.data[:] = 1; deg = np.maximum(np.asarray(N.sum(1)).ravel(), 1)
    first = np.zeros(n, int); first[inv] = np.arange(len(P)); w = full[first].copy()
    for s in 'RL':
        ids = [names.index(k + s) for k in ('hand', 'fing', 'tip')]; own = w[:, ids].sum(1); held = np.zeros(n, bool); held[inv[marked & (m['J'][:, 0] == ids[0])]] = True; near = (N @ (w[:, ids[1]] > .05).astype(float)) > 0; go = (own > .9) & ~held & near
        for _ in range(times): q = (N @ w[:, ids]) / deg[:, None]; q /= np.maximum(q.sum(1, keepdims=True), 1e-9); w[np.ix_(go, ids)] = (w[np.ix_(go, ids)] + q[go] * own[go, None]) / 2
        print(f'  {name} {s}: {int(go.sum())} places over the knuckles made soft, by {np.abs(w - was[first])[go].max() if go.any() else 0:.2f} at most')
    full = w[inv]; anew = np.abs(full - was).max(1) > .004
    if dry or not anew.any(): return
    i4, q = thumb.pack(full)
    for k, x in (('JOINTS_0', i4), ('WEIGHTS_0', q)): old = glb.get(j, b, at[k]); out = old.copy(); out[anew] = x[anew].astype(old.dtype); glb.put(j, b, at[k], out)
    thumb.write(f, raw, bytes(raw[:len(raw) - len(b)]) + bytes(b)); print('  written')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for n in [a for a in A if a[0] != '-' and '=' not in a]: soften(n, int(K.get('times', 3)), '--try' in A)
