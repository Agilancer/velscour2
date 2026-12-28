"""A staff that is too short to be leaned on is made longer below the fist: python tools/forge/shaft.py <name> <length> [name length ...] [--dry]
length: metres from the bone of the hand to the foot of the shaft, as it shall be. Where that foot is today: src/anim/lines/tips.js (so tools/motion/tips.mjs first; afterwards once more, the foot has moved).
Only what hangs on the hand alone and lies further than a fist (12 cm) down the shaft is pulled, and only along the shaft, so it gets no thicker; every level of detail with it. How long it has to be: the height of the shoulder less three quarters of the arm, or the elbow is stretched."""
import os, sys, re, numpy as np
from scipy.sparse.csgraph import connected_components
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from part import Skin
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def longer(n, want, dry=False):
    tips = open(os.path.join(ROOT, 'src/anim/lines/tips.js'), encoding='utf8').read(); m = re.search(rf'\b{n}: \[([^\]]+)\]', tips); tip = np.array([float(x) for x in m[1].split(',')])
    s = Skin(n); h = s.bn.index('handR'); hand = np.array(s.at[h] if not isinstance(s.at, dict) else s.at['handR'])[:3]; have = np.linalg.norm(tip); w = s.W[:, h] / np.maximum(s.W.sum(1), 1e-9); r = s.V - hand; own = w > .9
    # the axis is taken from the mesh: tips.js speaks in the turned frame of the bone, so only the DISTANCE of the foot can be used from it, to tell which end of the shaft is the foot
    q = r[own]; c = np.median(q, axis=0); d = np.linalg.svd(q - c, full_matrices=False)[2][0]; ends = []
    for e in (d, -d): t = q @ e; z = q[t > t.max() - .08]; i = np.argmin(np.abs(np.linalg.norm(z, axis=1) - have)); ends.append((abs(np.linalg.norm(z[i]) - have), e, z[i]))
    miss, d, foot = min(ends, key=lambda x: x[0]); assert miss < .06, f'{n}: no end of the shaft lies {have:.2f} m from the hand (tips.js old, or not a shaft)'
    # a flat scrap that floats beyond the end of the shaft (lost_pilgrim) is no foot: it goes into the end of the shaft, and that is the foot
    t = r @ d; C = connected_components(s.Q, directed=False)[1][s.w]; far = [q for q in (np.where((C == c) & own)[0] for c in np.unique(C[own & (t > .12)]))]; main = max(far, key=lambda q: np.ptp(t[q])); end = main[np.argmax(t[main])]; lost = [q for q in far if q is not main and np.ptp(t[q]) < .06 and t[q].mean() > t[end] + .01]
    for q in lost: r[q] = r[end]; s.V[q] = s.V[end]
    if lost: foot = r[end]; t = r @ d; have = np.linalg.norm(foot); print(f'{n}: {sum(map(len, lost))} points of a scrap below the shaft put away')
    t0 = .12; k = own & (t > t0); top = foot @ d; side = np.linalg.norm(foot - d * (foot @ d)); goal = np.sqrt(max(want ** 2 - side ** 2, .01)); f = (goal - t0) / (top - t0); V = s.V.copy(); V[k] += np.outer((t[k] - t0) * (f - 1), d); u = foot / np.linalg.norm(foot)
    say = f'{n}: shaft below the hand {have:.2f} -> {want:.2f} m, pulled {f:.2f} times, {int(k.sum())} points, axis {d.round(2).tolist()}, off the line hand to foot by {np.degrees(np.arccos(min(1, d @ u))):.0f} degrees, end found within {miss * 100:.0f} cm'
    if not dry:
        g = s.G.g; a = g['accessors'][s.p['attributes']['POSITION']]; v = g['bufferViews'][a['bufferView']]; assert a['componentType'] == 5126; z = v.get('byteStride') or 12; o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
        for i in np.where(own)[0]: s.G.b[o + i * z:o + i * z + 12] = V[i].astype(np.float32).tobytes()
        a['min'], a['max'] = V.min(0).tolist(), V.max(0).tolist(); s.save(g['asset'].get('generator', '').endswith('*'))
    return say


if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if a != '--dry']
    for n, L in zip(A[::2], A[1::2]): print(longer(n, float(L), '--dry' in sys.argv), flush=True)
