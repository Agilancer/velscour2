"""Paints the Nailed Eye, the mark of Velscour, over a sign on a prop that looked like something else: $PY tools/forge/marks.py
The place is found on the model itself: the triangles under the old sign say which way the sheet lies on the table, so the eye looks at whoever plays."""
import io, json, os, struct, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pets'))
from glb import Glb, packed  # noqa
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
line = lambda d, w: np.exp(-(d / w) ** 2)


def eye(x, y):
    """How strong the ink is (the disc has the radius 1): a slit eye held open by seven nails, the same drawing as M.circle in src/render/forms.js."""
    s = 2 * np.pi / 7; an = np.floor((np.arctan2(y, x) - np.pi / 2) / s + .5) * s + np.pi / 2; dx, dy = np.cos(an), np.sin(an); l = x * dx + y * dy; q = np.abs(-x * dy + y * dx); e = 1 / np.hypot(dx / .62, dy / .46); f = np.clip((l - e) / (.84 - e), 0, 1); W = .012 + .036 * f
    k = (1 - sst(W - .014, W + .02, q)) * (l > e) * (l < .84) + (1 - sst(.10, .125, q)) * (1 - sst(.03, .055, np.abs(l - .87))) * 1.1
    w1 = np.maximum(0, 1 - x * x / .31); L = .39 * w1; ri = np.hypot(x, y); inn = sst(0, .03, L - np.abs(y)); iris = 1 - sst(.265, .29, ri); pu = np.abs(x) / np.maximum(.004, .085 * (1 - y * y / .078))
    return np.clip(k + line(np.abs(y) - L, .045) * (np.abs(x) < .557) * 1.25 + inn * (iris * sst(.8, 1.2, pu) * .60 + line(ri - .275, .03) * 1.1 + (1 - iris) * .12), 0, 1.2)


def swap(G, new):
    """The same file with other pictures in it."""
    g = G.g; im = {i['name']: i['bufferView'] for i in g['images']}; b = bytearray()
    for i, v in enumerate(g['bufferViews']):
        d = next((new[k] for k in new if im[k] == i), None) or G.raw(i); b += b'\0' * (-len(b) % 4); v['byteOffset'], v['byteLength'] = len(b), len(d); b += d
    b += b'\0' * (-len(b) % 4); g['buffers'][0]['byteLength'] = len(b); j = json.dumps(g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
    packed.write(G.path, struct.pack('<4sIIII', b'glTF', 2, 20 + len(j) + 8 + len(b), len(j), 0x4E4F534A) + j + struct.pack('<II', len(b), 0x4E4942) + bytes(b))


def table():
    """The enchanter's table: a blot with six points lay under the crystal."""
    G = Glb('h_enchant_table'); im = {i['name']: Image.open(io.BytesIO(G.raw(i['bufferView']))) for i in G.g['images']}; B = np.asarray(im['base'].convert('RGB')).astype(float) / 255; S = B.shape[0]; c, R = np.array([148.5, 244.5]), 34.
    T = G.tri.reshape(-1, 3); uv = G.uv[T] * S; m = uv.mean(1); q = (np.linalg.norm(m - c, axis=1) < 60) & (G.nor[T].mean(1)[:, 1] > .9); w = np.unique(T[q]); X = np.column_stack([G.uv[w] * S - c, np.ones(len(w))]); K = np.linalg.lstsq(X, G.pos[w][:, [0, 2]], rcond=None)[0]; print('table:', q.sum(), 'triangles, error', np.abs(X @ K - G.pos[w][:, [0, 2]]).max().round(4), 'm')
    Y, x = np.mgrid[:S, :S]; P = np.stack([x + .5 - c[0], Y + .5 - c[1]], -1) @ K[:2]; r_ = R * np.sqrt(abs(np.linalg.det(K[:2]))); u, v = (P[..., 0] - P[..., 1]) * .7071 / r_, (-P[..., 0] - P[..., 1]) * .7071 / r_; r = np.hypot(u, v)
    rs = np.random.RandomState(4); ring = (r > 1.02) & (r < 1.13); base = np.median(B[ring], 0); n = Image.fromarray((rs.rand(S // 3 + 1, S // 3 + 1) * 255).astype(np.uint8)).resize((S, S), Image.BICUBIC); n = np.asarray(n) / 255.; g = .78 + .30 * n + .10 * rs.rand(S, S) + .06 * np.sin(r * 46)
    wood = base * g[..., None] * (.72 + .28 * sst(0, 1, r))[..., None]; a = (1 - sst(1.0, 1.08, r))[..., None]; B = B * (1 - a) + wood * a; k = (eye(u, v) * (r < 1.0) * (.82 + .3 * n))[..., None]; ink = np.array([.62, .36, .78]) * np.clip(k, 0, 1) + np.array([.25, .22, .16]) * np.clip(k - .95, 0, 1); B = B * (1 - np.clip(k, 0, 1) * .94) + ink
    f = io.BytesIO(); Image.fromarray((np.clip(B, 0, 1) * 255 + .5).astype(np.uint8)).save(f, 'WEBP', quality=88, method=5); swap(G, {'base': f.getvalue()})


if __name__ == '__main__': table()
