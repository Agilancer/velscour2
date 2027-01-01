"""Torn strips that begin in the air, hung on the skirt: python tools/forge/tuck.py <model> [out=.195] [behind=-.075] [low=.80] [high=.95] [to=.165,-.135] [--fix]

The Dragoon's outer strips were modelled in one piece with his sleeves. src/anim/cloth.js lets go of the sleeve and cuts them off at the height of the hand, so each began with a ruler-straight edge in mid-air, 10 cm beside the skirt (two critics, rounds 14 and 15). Here what belongs to the skirt further out than out=
and further back than behind= is drawn in, the more the higher it lies: nothing at low=, at high= altogether, where it lies folded together at to= (out, ahead), under the edge of the coat, and there it goes with the hips. Metres in the model as it was bound, both sides alike, near and far share their points."""
import sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale


def tuck(name, out, behind, low, high, to, fix):
    p = f'assets/models/{name}.glb'; s = hale.Suit(p, name); V = s.V; cloth = s.W[:, [i for i, b in enumerate(s.bn) if b[:2] == 'sk' or b[:5] == 'thigh' or b == 'hips']].sum(1); top = s.W.argmax(1); sleeve = np.array([b[:-1] in ('fore', 'hand', 'fing', 'tip') for b in s.bn])[top]
    m = (cloth > .25) & ~sleeve & (np.abs(V[:, 0]) > out) & (V[:, 2] < behind) & (V[:, 1] > low) & (V[:, 1] < high + .12); m[np.unique(s.tri(s.X['cuts']['under']))] = False; t = np.clip((V[m, 1] - low) / (high - low), 0, 1); k = t * t * (3 - 2 * t); sg = np.sign(V[m, 0]); x = np.abs(V[m, 0])
    Y = V[m].copy(); Y[:, 0] = sg * (x + (to[0] + (x - out) * .35 - x) * k); Y[:, 2] = V[m, 2] + (to[1] + (V[m, 2] + .16) * .5 - V[m, 2]) * k; print(f'{name}: {int(m.sum())} points drawn in, {np.linalg.norm(Y - V[m], axis=1).max() * 100:.0f} cm at most')
    if not fix: return
    s.A['POSITION'][m] = Y; h = s.bn.index('hips'); w = s.W[m] * (1 - .85 * k)[:, None]; w[:, h] += .85 * k; s.W[m] = w; s.turned = m.copy(); hale.save(s, {a: (s.tri(s.X[b]), {q: s.tri(r) for q, r in s.X[a].items()}) for a, b in (('cuts', 'whole'), ('cutsLow', 'wholeLow'))}, p); print('  written')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for n in [a for a in A if a[0] != '-' and '=' not in a]: tuck(n, float(K.get('out', .195)), float(K.get('behind', -.075)), float(K.get('low', .80)), float(K.get('high', .95)), [float(q) for q in K.get('to', '.165,-.135').split(',')], '--fix' in A)
