#!/usr/bin/env python3
"""No model may ship with an empty, black or one-coloured skin: a bake that failed leaves exactly that. And no body whose points hang on nothing, on a bone that is not there, or whose shin, foot or arm holds
nothing while its twin on the other side does (then the limb hangs on the skirt and the foot walks alone).
   python3 tools/tests/skins.py [name...]      every .glb in assets/models, or the ones named"""
import glob, io, json, os, struct, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageStat
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as G
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models')
ONE = {'dead_tuesday': 'L', 'dead_wednesday': 'R', 'dead_purser': 'R', 'v_silk_knight': 'L', 'mill_sackman': 'L'}                                                # who was made with one arm: the side where nothing hangs
KIND = {5121: 'u1', 5123: '<u2', 5126: '<f4'}
def bones(j, b, o, who=''):
    """What is wrong with how the skin hangs on the bones."""
    m = next((n for n in j['nodes'] if 'mesh' in n and 'skin' in n), None); bad = []
    if not m: return bad
    p = j['meshes'][m['mesh']]['primitives'][0]['attributes']; name = [j['nodes'][i]['name'] for i in j['skins'][m['skin']]['joints']]
    def get(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(KIND[a['componentType']]); s = v.get('byteStride', t.itemsize * 4); q = np.frombuffer(b, 'u1', s * (a['count'] - 1) + t.itemsize * 4, o + v.get('byteOffset', 0) + a.get('byteOffset', 0)); return np.lib.stride_tricks.as_strided(q, (a['count'], t.itemsize * 4), (s, 1)).copy().view(t).reshape(-1, 4), t
    J, _ = get(p['JOINTS_0']); W, t = get(p['WEIGHTS_0']); W = W.astype(float) / (1 if t.kind == 'f' else np.iinfo(t).max); J = J.astype(int)
    if J.max() >= len(name): return [f'hangs on bone {J.max()} of {len(name)}']
    if not np.isfinite(W).all() or (abs(W.sum(1) - 1) > .03).any(): bad.append(f'{int((~(abs(W.sum(1) - 1) <= .03)).sum())} points do not hang on their bones whole')
    held = np.bincount(J.ravel(), W.ravel(), len(name)); has = dict(zip(name, held))
    for q in ('thigh', 'shin', 'foot', 'arm', 'fore', 'hand'):
        l, r = has.get(q + 'L'), has.get(q + 'R')
        if l is not None and r is not None and max(l, r) > 40 and min(l, r) < max(l, r) * .02 and not (q in ('arm', 'fore', 'hand') and ONE.get(who) == ('L' if l < r else 'R')): bad.append(f"{q}{'L' if l < r else 'R'} holds nothing, its twin {max(l, r):.0f} points")
    return bad
def look(f):
    n = os.path.basename(f)[:-4]; b = b''
    try:
        b = G.read(f)
        l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l]); o = 20 + l + 8; bad = []
        for m in j.get('materials', []):
            p = m.get('pbrMetallicRoughness', {}); T = {'colour': p.get('baseColorTexture'), 'metal and rough': p.get('metallicRoughnessTexture'), 'normal': m.get('normalTexture')}
            for k, t in T.items():
                if not t: continue
                i = j['textures'][t['index']]; i = i.get('source', i.get('extensions', {}).get('EXT_texture_webp', {}).get('source')); v = j['bufferViews'][j['images'][i]['bufferView']]; a = o + v.get('byteOffset', 0); s = ImageStat.Stat(Image.open(io.BytesIO(b[a:a + v['byteLength']])).convert('RGB').resize((128, 128)))
                if k == 'colour' and (max(s.mean) < 9 or max(s.stddev) < 2.5): bad.append(f'colour is empty (mean {max(s.mean):.0f}, spread {max(s.stddev):.1f})')
                if k == 'normal' and s.mean[2] < 150: bad.append(f'normals are empty (blue {s.mean[2]:.0f})')
                if k == 'metal and rough' and s.mean[1] < 6: bad.append(f'roughness is nought (mean {s.mean[1]:.0f})')
        return n, bad + bones(j, b, o, n)
    except Exception as e: return n, [f'cannot be read: {e}']
if __name__ == '__main__':
    F = [os.path.join(D, a + '.glb') for a in sys.argv[1:]] or sorted(glob.glob(D + '/*.glb'))
    with ProcessPoolExecutor(3) as ex: R = list(ex.map(look, F, chunksize=8))
    B = [r for r in R if r[1]]
    for n, b in B: print(f'   {n}: ' + '; '.join(b))
    print(f'{len(R)} models, {len(B)} with a skin that failed'); sys.exit(bool(B))
