"""How models are painted, in numbers: python tools/borrow/measure.py <glob> [...]   lightness, saturation, roughness, metal (median and spread over the used texels), triangles, detail per metre."""
import glob, io, os, sys
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy')]
import intake as I


def pic(G, t):
    x = G.g['textures'][t['index']]; s = x.get('extensions', {}).get('EXT_texture_webp', {}).get('source', x.get('source')); v = G.g['bufferViews'][G.g['images'][s]['bufferView']]; o = v.get('byteOffset', 0); return Image.open(io.BytesIO(G.b[o:o + v['byteLength']])).convert('RGB')


def stats(f):
    m = I.load(f); p = m['mat']['pbrMetallicRoughness']; b = pic(m['G'], p['baseColorTexture']); w = b.width; b = np.asarray(b.resize((256, 256))) / 255.; o = np.asarray(pic(m['G'], p['metallicRoughnessTexture']).resize((256, 256))) / 255. if 'metallicRoughnessTexture' in p else np.zeros((256, 256, 3)) + [1, .8, 0]
    uv = m['UV'][m['F']].mean(1) % 1; e = m['V'][m['F']]; A = np.linalg.norm(np.cross(e[:, 1] - e[:, 0], e[:, 2] - e[:, 0]), axis=1); i = np.random.default_rng(1).choice(len(A), 6000, p=A / A.sum()); x, y = (uv[i] * 255).astype(int).T; c = b[y, x]; q = o[y, x]; L = c @ [.30, .59, .11]; S = (c.max(1) - c.min(1)) / (c.max(1) + 1e-3)
    n = np.asarray(pic(m['G'], m['mat']['normalTexture']).resize((256, 256))) / 127.5 - 1 if 'normalTexture' in m['mat'] else np.zeros((256, 256, 3)); return dict(L=np.quantile(L, (.1, .5, .9)), S=np.quantile(S, (.1, .5, .9)), R=np.quantile(q[:, 1], (.1, .5, .9)), M=np.quantile(q[:, 2], (.1, .5, .9)), n=np.hypot(n[y, x, 0], n[y, x, 1]).mean(), tris=len(m['F']), tex=w, h=float(np.ptp(m['V'][:, 1])), kb=os.path.getsize(f) // 1024)


if __name__ == '__main__':
    for g in sys.argv[1:]:
        R = [stats(f) for f in sorted(glob.glob(g))]
        if not R: print('nothing at', g); continue
        z = {k: np.median([r[k] for r in R], 0) for k in R[0]}; print(f"{g.split('/')[-2][:12]}/{os.path.basename(g):22s} {len(R):3d} models  " + '  '.join(f'{k} ' + ' '.join(f'{v:.2f}' for v in np.atleast_1d(z[k])) for k in 'LSRMn') + f"  tris {z['tris']:.0f} tex {z['tex']:.0f} h {z['h']:.2f} kb {z['kb']:.0f}")
