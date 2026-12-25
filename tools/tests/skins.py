#!/usr/bin/env python3
"""No model may ship with an empty, black or one-coloured skin: a bake that failed leaves exactly that.
   python3 tools/tests/skins.py [name...]      every .glb in assets/models, or the ones named"""
import glob, io, json, os, struct, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageStat
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models')
def look(f):
    n = os.path.basename(f)[:-4]; b = open(f, 'rb').read()
    try:
        l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l]); o = 20 + l + 8; bad = []
        for m in j.get('materials', []):
            p = m.get('pbrMetallicRoughness', {}); T = {'colour': p.get('baseColorTexture'), 'metal and rough': p.get('metallicRoughnessTexture'), 'normal': m.get('normalTexture')}
            for k, t in T.items():
                if not t: continue
                i = j['textures'][t['index']]; i = i.get('source', i.get('extensions', {}).get('EXT_texture_webp', {}).get('source')); v = j['bufferViews'][j['images'][i]['bufferView']]; a = o + v.get('byteOffset', 0); s = ImageStat.Stat(Image.open(io.BytesIO(b[a:a + v['byteLength']])).convert('RGB').resize((128, 128)))
                if k == 'colour' and (max(s.mean) < 9 or max(s.stddev) < 2.5): bad.append(f'colour is empty (mean {max(s.mean):.0f}, spread {max(s.stddev):.1f})')
                if k == 'normal' and s.mean[2] < 150: bad.append(f'normals are empty (blue {s.mean[2]:.0f})')
                if k == 'metal and rough' and s.mean[1] < 6: bad.append(f'roughness is nought (mean {s.mean[1]:.0f})')
        return n, bad
    except Exception as e: return n, [f'cannot be read: {e}']
if __name__ == '__main__':
    F = [os.path.join(D, a + '.glb') for a in sys.argv[1:]] or sorted(glob.glob(D + '/*.glb'))
    with ProcessPoolExecutor(3) as ex: R = list(ex.map(look, F, chunksize=8))
    B = [r for r in R if r[1]]
    for n, b in B: print(f'   {n}: ' + '; '.join(b))
    print(f'{len(R)} models, {len(B)} with a skin that failed'); sys.exit(bool(B))
