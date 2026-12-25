"""Takes the wings of a winged man off his arms and gives them bones of their own: shoulder, bend and tip on each side, hung from the chest.
   . tools/meshy/env.sh; $PY tools/pets/wings.py minion_guardian [out.glb]      (without a second name it writes the model itself; a model that has them is left alone)"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rig import *

name = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else None; G = Glb(name); F = Flesh(G); names = [b[0] for b in G.bones]
if 'wingL1' in names: print(name, 'has its wings'); sys.exit()
JOINT = [(.09, 1.70, -.06), (.36, 1.99, -.14), (.62, 1.62, -.17), (.62, .82, -.20)]                       # where a wing is held, its crest, its bend, its tip
wing = np.zeros(len(F.P), int)
for c in range(F.nc):
    m = F.comp == c; P = F.P[m]
    if P[:, 2].mean() < -.045 and abs(P[:, 0].mean()) > .16 and P[:, 1].min() > .74 and P[:, 2].max() < .05: wing[m] = 1 if P[:, 0].mean() > 0 else -1
bones = list(G.bones); chest = names.index('chest'); at = {}
for s, g in (('L', 1), ('R', -1)):
    for k in range(3): at[s, k] = len(bones); bones.append((f'wing{s}{k + 1}', chest if k == 0 else len(bones) - 1, np.array(JOINT[k]) * [g, 1, 1]))
J = G.joints.copy(); W = np.round(G.weights * 255).astype(int); w = wing[F.of]; E = np.array(JOINT)
for s, g in (('L', 1), ('R', -1)):
    for v in np.nonzero(w == g)[0]:
        p = G.pos[v] * [g, 1, 1]; best = (9, 0, 0.)
        for k in range(3): d = E[k + 1] - E[k]; t = float(np.clip((p - E[k]) @ d / (d @ d), 0, 1)); q = np.linalg.norm(p - E[k] - d * t); best = min(best, (q, k, t))
        u = best[1] + best[2]; h = [0., 0., 0.]                                                        # how far along the wing it lies: its hold passes from bone to bone over a stretch round each joint
        for k in range(3): a = 1 if k == 0 else np.clip((u - k + .28) / .56, 0, 1); b = 0 if k == 2 else np.clip((u - k - 1 + .28) / .56, 0, 1); a, b = (x * x * (3 - 2 * x) for x in (a, b)); h[k] = a * (1 - b)
        h = np.array(h) / sum(h); q = np.round(h * 255).astype(int); q[q.argmax()] += 255 - q.sum(); J[v] = [at[s, 0], at[s, 1], at[s, 2], 0]; W[v] = [*q, 0]
A = G.att; region = G.acc(A['_REGION']).reshape(len(G.pos), -1)[:, 0] if '_REGION' in A else np.zeros(len(G.pos), np.uint8); N = G.g['nodes']; par = {c: i for i, x in enumerate(N) for c in x.get('children', [])}; pts = {}
for i, x in enumerate(N):
    if x.get('name', '')[:1] == '@': b = N[par[i]]['name']; pts[x['name'][1:]] = (b, np.array(x['translation']) + dict((q[0], q[2]) for q in bones)[b])
print(name, 'wing points', int((w == 1).sum()), int((w == -1).sum()), 'of', len(w), '|', G.write(bones, J, W, region, pts, out) // 1024, 'KB')
