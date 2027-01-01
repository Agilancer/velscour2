"""Colours a suit does not own, hushed: python tools/forge/hush.py <model>... [blue=1] [red=1] [upto=50] [--fix] [see=folder]

blue=1: blue cloth or mail on a hero who owns no blue becomes the grey-brown of his other mail, as light as it was. red=1: fresh red strokes of blood (they read as brushed on) become dried blood, about #4a1a14, darker where they were darker. Skin, hair and leather are left alone:
there red is never without yellow. Only the colour sheet changes, at its own size. upto=: how light the blood may be (strokes over bright steel are lighter than 50). Without --fix it counts; see= writes the changed sheet and, white on black, what was changed. Afterwards: python tools/tests/paint.py <model>."""
import io, os, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale
from PIL import Image
from scipy.ndimage import gaussian_filter


def hush(name, blue, red, fix, see, upto=50):
    p = f'assets/models/{name}.glb'; s = hale.Suit(p, name); j = s.j; t = j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]; n = j['images'][t['extensions']['EXT_texture_webp']['source'] if 'extensions' in t else t['source']]['bufferView']
    v = j['bufferViews'][n]; o = v.get('byteOffset', 0); raw = bytes(s.b[o:o + v['byteLength']]); A = np.asarray(Image.open(io.BytesIO(raw)).convert('RGB')).astype(float); r, g, b = (A[..., i] for i in range(3)); lum = A @ [.3, .59, .11]; out = A.copy(); all = np.zeros(lum.shape)
    def lay(m, to): k = np.clip(gaussian_filter(m.astype(float), 1.5) * 1.8, 0, 1)[..., None]; out[:] = out * (1 - k) + to * k; np.maximum(all, k[..., 0], out=all); return int(m.sum())
    if blue: print(f'  {name}: blue on', lay(gaussian_filter(b - r, 2) > 1.5, lum[..., None] * [1.10, .98, .84]), 'points')
    if red: print(f'  {name}: fresh blood on', lay((r - g > 30) & (g - b < 7) & (g < upto), np.clip(r / 105, .55, 1.15)[..., None] * [74, 26, 20]), 'points')
    if see: os.makedirs(see, exist_ok=True); Image.fromarray(out.clip(0, 255).astype('u1')).save(f'{see}/{name}_sheet.png'); Image.fromarray((all * 255).astype('u1')).save(f'{see}/{name}_where.png')
    if not fix: return
    f = io.BytesIO(); Image.fromarray(out.clip(0, 255).round().astype('u1')).save(f, 'WEBP', quality=90, method=6); s.swap = {n: f.getvalue()}; hale.save(s, {w: (s.tri(s.X[q]), {k: s.tri(z) for k, z in s.X[w].items()}) for w, q in (('cuts', 'whole'), ('cutsLow', 'wholeLow'))}, p); print(f'  written, sheet {len(raw) // 1024} -> {len(f.getvalue()) // 1024} KB')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for m in [a for a in A if a[0] != '-' and '=' not in a]: hush(m, K.get('blue') == '1', K.get('red') == '1', '--fix' in A, K.get('see'), float(K.get('upto', 50)))
