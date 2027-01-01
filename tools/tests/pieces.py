"""Is everything a whole suit has in one of its pieces? On 31 December 2026 170 of 180 suits had lost skin when they were cut up, whole upper arms of it, and one looked through whoever wore pieces of two suits.

    python tools/tests/pieces.py [suit ...] [part=1/3]          no name: all 180, a minute; numpy and scipy

Also: each class's first suit has a body under it (cuts.under), long hair of its own is a part by itself with a back for the coat under it (cuts.hair, cuts.back), and the far level has the same parts as the near one.
The cure: tools/forge/zones.py, recast.py and loose.py, with tools/forge/under.py, from the suit as it was before (git)."""
import os, sys
import numpy as np
from concurrent.futures import ProcessPoolExecutor
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [os.path.join(ROOT, 'tools', 'forge'), os.path.join(ROOT, 'tools', 'rig')]
import hale, zones, loose, recast
MOST = 250          # cm2 of the body that may be in no piece. Strips of cape that hung on a sleeve do not count: they stand off the arm and leave no hole (they are told apart by how far). Below the belt nothing is counted: there hems are torn and rags cut off on purpose (hems, bars, RAGS in zones.py)


def one(n):
    try:
        s = hale.Suit(os.path.join(ROOT, 'assets', 'models', n + '.glb'), n); X = s.X; bad = []; C = X['cuts']; F = s.tri(X['whole']); A = np.concatenate([s.tri(r) for k, r in C.items() if k != 'under']); p, i = zones.samples(s.V, F, .012); d = cKDTree(zones.samples(s.V, A, .007)[0]).query(p)[0] > ((.14 if n in loose.THINGS else .05) if 'recast' in X else .012)          # a suit cast anew has other gloves, sleeves and a drawn-in hem where its own were: there something must lie within a hand's breadth
        a = zones.area(s.V, F) / np.bincount(i, minlength=len(F)); miss = a[i][d].sum() * 1e4; L = p[:, 0] > 0; off = np.min([np.where(L, hale.along(p, s.at[x + 'L'], s.at[y + 'L'])[0], hale.along(p, s.at[x + 'R'], s.at[y + 'R'])[0]) for x, y in (('arm', 'fore'), ('fore', 'hand'), ('hand', 'tip'))], 0); strip = (s.w('arm', 'fore', 'hand', 'fing', 'tip')[F].mean(1)[i] > .5) & (off > .115 * s.s); body = s.w('hips', 'thigh', 'shin', 'foot', 'sk')[F].mean(1)[i] < .5; mane = (p[:, 1] > s.at['head'][1]) & (p[:, 2] < s.at['head'][2] + .05) & (cKDTree(zones.samples(s.V, s.tri(C['helm']), .007)[0]).query(p)[0] < .14) if n in recast.MANE or n in recast.SKULL else np.zeros(len(p), bool); miss = a[i][d & ~strip & body & ~mane].sum() * 1e4          # the mane at the back of two helmets was taken off on purpose, and hair sculpted into six was pressed flat; the closed helmet must lie within a hand's breadth under it
        if miss > (500 if 'recast' in X else MOST): bad.append(f'{miss:.0f} cm2 of the body in no piece')          # what was taken off a recast suit on purpose (a collar, a rag behind one shoulder) is no hole: his body lies under it
        if X.get('zones') != 2: bad.append('zones.py has not been here')
        if set(C) != set(X['cutsLow']): bad.append('near and far have different parts')
        if n in zones.FIRST and 'under' not in C: bad.append('no body under it')
        if n in zones.HAIR and 'gone' not in zones.HAIR[n] and not {'hair', 'back'} <= set(C): bad.append('hair is no part of its own')
        return n, bad, miss
    except Exception as e: return n, [repr(e)], 0
if __name__ == '__main__':
    a = sys.argv[1:]; part = next((x[5:] for x in a if x.startswith('part=')), '1/1'); k, m = map(int, part.split('/')); N = [x for x in a if '=' not in x] or hale.suits(); N = N[k - 1::m]
    with ProcessPoolExecutor(8) as ex: R = list(ex.map(one, N))
    for n, bad, _ in R:
        if bad: print(n + ': ' + '; '.join(bad))
    f = sum(bool(b) for _, b, _ in R); print(f'{len(R)} suits, {f} faults; most in no piece: ' + ', '.join(f'{n} {x:.0f} cm2' for n, _, x in sorted(R, key=lambda r: -r[2])[:3])); sys.exit(f > 0)
