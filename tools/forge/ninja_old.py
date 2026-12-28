"""Keeps from the Ninja's first model what no formula makes better: the strip of face with his eyes, and the two hands with their fingers, thumbs and weights. Run once, on the old model (git show 020f1706:assets/models/ninja_shadow.glb > old.glb).
    py tools/forge/ninja_old.py old.glb          -> tools/forge/source/ninja_old.npz"""
import os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'forge')]
from tools.forge import glb; import ninja_shapes as N
b = glb.read(sys.argv[1]); j, B = glb.split(b); p = j['meshes'][0]['primitives'][0]; at = p['attributes']; T = {k: glb.table(j, B, i) for k, i in at.items()}; ex = j['nodes'][0]['extras']; I = glb.table(j, B, p['indices']).ravel().astype(int); a, n = ex['whole']; F = I[a:a + n].reshape(-1, 3)
bn = [j['nodes'][i]['name'] for i in j['skins'][0]['joints']]; par = {c: i for i, q in enumerate(j['nodes']) for c in q.get('children', [])}
def world(i): t = np.array(j['nodes'][i].get('translation', (0, 0, 0)), float); return t + (world(par[i]) if i in par else 0)
J = np.array([world(i) for i in j['skins'][0]['joints']]); V = T['POSITION'].astype(float); W = np.zeros((len(V), len(bn))); [np.add.at(W, (np.arange(len(V)), T['JOINTS_0'][:, c]), T['WEIGHTS_0'][:, c] / 255.) for c in range(4)]
ideal = np.array([N.BONE[q if q in N.BONE else q[:-1]] * [-1 if q[-1] == 'R' else 1, 1, 1] if (q in N.BONE or q[:-1] in N.BONE) else J[i] for i, q in enumerate(bn)]); off = J - ideal
for q in ('fing', 'tip'):
    for s in 'LR': off[bn.index(q + s)] = off[bn.index('hand' + s)]
C = V - W @ off; hd = W[:, [bn.index('head'), bn.index('neck')]].sum(1); hand = [W[:, [bn.index(q + s) for q in ('hand', 'fing', 'tip')]].sum(1) for s in 'LR']
face = (hd > .9) & (C[:, 2] > .035) & (np.abs(C[:, 0]) < .074) & (C[:, 1] > 1.640) & (C[:, 1] < 1.708); L = N.Limb(N.left(C), N.ELB, N.WRI, N.DORSAL); ha = (np.maximum(*hand) > .35) & (L.t > .955)
def take(m): f = F[m[F].all(1)]; u, k = np.unique(f, return_inverse=True); return u, k.reshape(-1, 3)
out = dict(bones=np.array(bn), joints=J, off=off); im = {i['name']: i for i in j['images']}
for k in ('base', 'normal', 'orm'): v = j['bufferViews'][im[k]['bufferView']]; out['pic_' + k] = np.frombuffer(bytes(B[v['byteOffset']:v['byteOffset'] + v['byteLength']]), np.uint8)
M = glb.marks(T['JOINTS_0'], T['WEIGHTS_0'])[:, 0]
for k, m in (('face', face), ('hand', ha)): u, f = take(m); out.update({k + '_V': C[u], k + '_F': f, k + '_N': T['NORMAL'][u][:, :3] / 127., k + '_T': T['TANGENT'][u] / 127., k + '_UV': T['TEXCOORD_0'][u] / 65535., k + '_W': W[u], k + '_M': M[u]}); print(k, len(u), len(f), C[u].min(0).round(3), C[u].max(0).round(3))
np.savez_compressed(os.path.join(ROOT, 'tools', 'forge', 'source', 'ninja_old.npz'), **out); print(off[[bn.index(q) for q in ('head', 'handL', 'handR', 'footL', 'footR', 'shinL', 'shinR')]].round(3))
from ninja import OUT
for k in ('face', 'hand'): np.savez(os.path.join(OUT, 'old_' + k + '.npz'), V=out[k + '_V'], F=out[k + '_F'])
