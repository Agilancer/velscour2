"""The closed fist, rounded: python tools/forge/fist.py <class> [side=R] [times=6] [under=.3] [sharp=12] [clean=1] [--fix]

Fingers were modelled open and close by turning about two joints. What is smooth in the open hand may stand out of the closed one as a sheet or a corner, through the plate on its back too (the artist, round 15, Lancer). Here the fist is closed by the game's own rig (falls.mjs), and in the closed fist
the points of the fingers are drawn towards their neighbours, times= over (only those that stand more than sharp= millimetres off the middle of their neighbours), and then pressed under the plate by under= centimetres; then every point is carried back to where it must lie in the open hand. Plate, palm and wrist stay where they are; near and far, for both share their points. clean=1: dried blood on the finger tips becomes the brown of the glove (only on the piece of the sheet the fingers use): a red patch on a tip reads as a wound or a hole.
Afterwards: tools/tests/hafts.mjs (does the fist still close on the shaft), skins.py, and a look at rows=grips."""
import io, json, os, subprocess, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
from scipy.sparse import coo_matrix


def closed(c):
    f = f'.lab/out/fist_{c}'; os.makedirs('.lab/out', exist_ok=True); r = subprocess.run(['node', '--no-warnings', 'tools/forge/falls.mjs', c, f, 'deeds=great,swing1', 'every=.3', 'bones=1'], capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stderr[-500:])
    L = json.load(open(f + '.json')); B = np.fromfile(f + '.bin', 'f4').reshape(len(L), -1, 3); os.remove(f + '.bin'); return L, B


def near(P, T):
    """The nearest place on the triangles T (n,3,3) for each point of P, and the outward normal there."""
    a, b, c = T[:, 0], T[:, 1], T[:, 2]; N = np.cross(b - a, c - a); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; g = np.stack([(a * (1 - u - v) + b * u + c * v) for u, v in [(i / 6, j / 6) for i in range(7) for j in range(7 - i)]], 1); Q = g.reshape(-1, 3); k = np.repeat(np.arange(len(T)), g.shape[1])
    from scipy.spatial import cKDTree; d, i = cKDTree(Q).query(P); return Q[i], N[k[i]], d


def clean(s, F):
    """No blood on the piece of the sheet these triangles are painted from."""
    j = s.j; t = j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]; n = j['images'][t['extensions']['EXT_texture_webp']['source'] if 'extensions' in t else t['source']]['bufferView']; v = j['bufferViews'][n]; o = v.get('byteOffset', 0); A = np.asarray(Image.open(io.BytesIO(bytes(s.b[o:o + v['byteLength']]))).convert('RGB')).astype(float)
    im = Image.new('L', A.shape[1::-1]); d = ImageDraw.Draw(im); uv = s.A['TEXCOORD_0'][F].astype(float) / 65535 * A.shape[1::-1]; [d.polygon([tuple(q) for q in z], fill=1, outline=1) for z in uv]; on = np.asarray(im) > 0; r, g, b = (A[..., i] for i in range(3)); red = on & (r - g > 1.45 * np.maximum(g - b, 0) + 14); hue = A[on & ~red].mean(0); k = np.clip(gaussian_filter(red.astype(float), 2) * 2, 0, 1)[..., None] * on[..., None]
    L = (A @ [.3, .59, .11])[..., None] / (hue @ [.3, .59, .11]); out = A * (1 - k) + hue * np.clip(L, .6, 1.3) * k; f = io.BytesIO(); Image.fromarray(out.clip(0, 255).round().astype('u1')).save(f, 'WEBP', quality=90, method=6); s.swap = {n: f.getvalue()}; print(f'  blood off {int(red.sum())} of {int(on.sum())} points of the fingers\' sheet; the glove there is {hue.round().astype(int).tolist()}')


def round_(c, side, times, under, fix, wash, sharp):
    n = next(x for x in hale.suits() if x.rsplit('_', 1)[0] == c); p = f'assets/models/{n}.glb'; s = hale.Suit(p, n); L, B = closed(c)
    if B.shape[1] != len(s.V): raise RuntimeError('the game has another body than the file')
    h = s.bn.index('hand' + side); fi = [s.bn.index(b + side) for b in ('fing', 'tip')]; curl = [np.degrees(np.arccos(np.clip((np.trace(np.array(l['M'][h]).reshape(4, 4)[:3, :3] @ np.array(l['M'][fi[1]]).reshape(4, 4)[:3, :3].T) - 1) / 2, -1, 1))) for l in L]; i = int(np.argsort(curl)[len(curl) // 2]); print(f'{c} {side}: tips turned {min(curl):.0f} to {max(curl):.0f} degrees against the hand; taken {L[i]["deed"]} {L[i]["t"]}')
    M = np.array(L[i]['M']).reshape(-1, 4, 4).transpose(0, 2, 1)[:len(s.bn)]; G = np.einsum('vb,bij->vij', s.W, M); X = np.einsum('vij,vj->vi', G[:, :3, :3], s.V) + G[:, :3, 3]; F = np.concatenate([s.tri(s.X[k]['gloves']) for k in ('cuts', 'cutsLow')]); w = s.W[:, [h] + fi].sum(1); F = F[w[F].min(1) > .5]; v = np.unique(F); off = np.linalg.norm(X[v] - B[i][v], axis=1).max()
    if off > .002: raise RuntimeError(f'posed here and in the game {off * 1000:.1f} mm apart')
    _, inv = np.unique(np.round(s.V[v], 4), axis=0, return_inverse=True); inv = inv.ravel(); m = inv.max() + 1; at = np.zeros(len(s.V), int); at[v] = inv; f = at[F]; P = np.zeros((m, 3)); P[inv] = X[v]; was = P.copy(); wf = np.zeros(m); wf[inv] = s.W[v][:, fi].sum(1); go = np.clip((wf - .5) / .3, 0, 1)
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); A = (coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (m, m)).tocsr() > 0).astype(float); dg = np.maximum(np.asarray(A.sum(1)).ravel(), 1)
    plate = f[wf[f].max(1) < .15]; c0 = P[wf > .5].mean(0); T = P[plate]
    def through(Q): q, N, d = near(Q, T); o = ((Q - q) * N).sum(1); return q, N, (o > -under / 100) & (d < .02) & (((q - c0) * N).sum(1) > 0) & (wf > .5)
    lap = lambda Q: A @ Q / dg[:, None]; rough = lambda Q: np.linalg.norm(lap(Q) - Q, axis=1)[wf > .5]; print(f'  before: {int(through(P)[2].sum())} of {int((wf > .5).sum())} finger points through the plate, furthest from their neighbours {rough(P).max() * 1000:.0f} mm')
    out = np.zeros(m); out[wf > .5] = rough(P); out[through(P)[2]] = 1; go *= np.clip((out * 1000 - sharp) / 6, 0, 1); print(f'  {int((go > 0).sum())} points stand out by more than {sharp:.0f} mm')          # only what sticks out is moved: a finger that lies well holds the shaft
    for t in range(times):
        for k in (.5, -.34): P = P + go[:, None] * k * (lap(P) - P)          # there and a little back: round, not thin
        q, N, b = through(P); P[b] = q[b] - N[b] * under / 100
    d = np.linalg.norm(P - was, axis=1) * 1000; print(f'  after:  {int(through(P)[2].sum())} through, furthest {rough(P).max() * 1000:.0f} mm; moved {np.median(d[go > 0]):.1f} mm in the middle, {d.max():.0f} at most')
    if not fix: return
    Y = s.V.copy(); Y[v] = np.einsum('vij,vj->vi', np.linalg.inv(G[v][:, :3, :3]), P[inv] - G[v][:, :3, 3]); s.A['POSITION'][:] = Y
    n3 = np.zeros((m, 3)); cr = np.cross(P[f[:, 1]] - P[f[:, 0]], P[f[:, 2]] - P[f[:, 0]]); [np.add.at(n3, f[:, q], cr) for q in range(3)]; n3 /= np.linalg.norm(n3, axis=1, keepdims=True) + 1e-12; mv = d[inv] > .5; back = np.einsum('vji,vj->vi', G[v][:, :3, :3], n3[inv]); back /= np.linalg.norm(back, axis=1, keepdims=True) + 1e-12; s.A['NORMAL'][v[mv]] = np.round(back[mv] * 127)          # and the light falls on it as it lies now
    if wash: clean(s, F[s.W[F][:, :, fi].sum(2).min(1) > .5])
    s.turned = np.zeros(s.n0, bool); s.turned[v[d[inv] > .5]] = True
    hale.save(s, {k: (s.tri(s.X[q]), {x: s.tri(r) for x, r in s.X[k].items()}) for k, q in (('cuts', 'whole'), ('cutsLow', 'wholeLow'))}, p); print('  written')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for c in [a for a in A if a[0] != '-' and '=' not in a]: round_(c, K.get('side', 'R'), int(K.get('times', 6)), float(K.get('under', .3)), '--fix' in A, K.get('clean') == '1', float(K.get('sharp', 12)))
