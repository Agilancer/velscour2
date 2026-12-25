"""Softens the grip of the bones where skin was seen to tear: node tools/tests/webs.mjs only=<names> out=/tmp/webs.json; python tools/forge/mend.py /tmp/webs.json [--rings 6] [--rounds 14] [names...]
Around every torn triangle the weights are averaged with their neighbours (points that share a place count as one), strongest at the tear and not at all some rings away. Only the weights in the file change."""
import os, sys, json, struct, numpy as np
from scipy.sparse import coo_matrix, diags
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from stretch import Glb, OUT


def mend(n, faces, rings=6, rounds=14, only=None):
    G = Glb(os.path.join(OUT, n + '.glb')); B = G.body(); V, W = B['V'], B['W']; p = B['prim']; a = p['attributes']; F = G.view(p['indices']).reshape(-1, 3).astype(int); _, w = np.unique(np.round(V / 5e-4).astype(int), axis=0, return_inverse=True); w = w.ravel(); N = w.max() + 1
    X = np.zeros((N, W.shape[1])); np.add.at(X, w, W); X /= np.maximum(X.sum(1, keepdims=True), 1e-9); E = w[np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]])]; E = E[E[:, 0] != E[:, 1]]; A = coo_matrix((np.ones(len(E) * 2), (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), (N, N)).tocsr(); A.data[:] = 1; A = diags(1 / np.maximum(A.sum(1).A1 if hasattr(A.sum(1), 'A1') else np.asarray(A.sum(1)).ravel(), 1)) @ A
    k = np.zeros(N); T = np.array(faces, float).reshape(-1, 4)
    for f in T: v = w[f[:3].astype(int)]; k[v] = np.maximum(k[v], np.clip(f[3] / .12, .45, 1))
    for _ in range(rings): k = np.maximum(k, (A @ k) * .5 + np.asarray((A > 0).multiply(k[None, :]).max(1).todense()).ravel() * .32)
    head = [B['bn'].index(b) for b in ('head', 'handL', 'handR') if b in B['bn']]; k *= 1 - np.clip(X[:, head].sum(1) * 1.5, 0, 1)
    for _ in range(rounds): X = X * (1 - k[:, None]) + (A @ X) * k[:, None]
    W1 = X[w]; m = k[w] > .02; W1 = np.where(m[:, None], W1, W); top = np.argsort(-W1, 1)[:, :4]; tw = np.take_along_axis(W1, top, 1); tw /= tw.sum(1, keepdims=True)
    aj, aw = G.g['accessors'][a['JOINTS_0']], G.g['accessors'][a['WEIGHTS_0']]; q = {5121: 255, 5123: 65535, 5126: None}[aw['componentType']]
    if q: i = np.floor(tw * q + .5).astype(int); i[:, 0] += q - i.sum(1); tw = i
    for ac, val in ((aj, top), (aw, tw)):
        v = G.g['bufferViews'][ac['bufferView']]; t = {5121: np.uint8, 5123: np.uint16, 5126: np.float32}[ac['componentType']]; z = np.dtype(t).itemsize; st = v.get('byteStride') or z * 4; o = v.get('byteOffset', 0) + ac.get('byteOffset', 0); raw = val.astype(t)
        for i in np.where(m)[0]: G.b[o + i * st:o + i * st + z * 4] = raw[i].tobytes()
    b = open(G.path, 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; h = b[:20 + l + 8]; open(G.path, 'wb').write(h + bytes(G.b) + b[len(h) + len(G.b):]); return int(m.sum()), len(V)


if __name__ == '__main__':
    a = sys.argv[1:]; o = dict(rings=6, rounds=14)
    for q in o:
        if '--' + q in a: i = a.index('--' + q); o[q] = int(a[i + 1]); del a[i:i + 2]
    D = json.load(open(a[0]))
    for n in a[1:] or D:
        if D.get(n): print(n, 'softened %d of %d points' % mend(n, D[n], **o))
