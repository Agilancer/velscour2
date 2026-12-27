"""Reads and writes the one kind of GLB this game uses: one mesh, WebP pictures, translation-only bones (tools/forge/forge.py writes the same)."""
import json, struct, io, os, sys
import numpy as np
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as packed

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}

class Glb:
    def __init__(self, name):
        self.name = name; self.path = name if name.endswith('.glb') else f'{ROOT}/assets/models/{name}.glb'; b = packed.read(self.path); n = struct.unpack('<I', b[12:16])[0]; self.g = json.loads(b[20:20 + n]); self.bin = b[20 + n + 8:]
        p = self.g['meshes'][0]['primitives'][0]; A = p['attributes']; self.att = A; self.pos = self.acc(A['POSITION']).astype(np.float64); self.nor = self.acc(A['NORMAL']).astype(np.float64)[:, :3] / 127; self.uv = self.acc(A['TEXCOORD_0']).astype(np.float64); c = self.g['accessors'][A['TEXCOORD_0']]
        if c.get('normalized'): self.uv /= 65535
        self.idx = self.acc(p['indices']).reshape(-1).astype(np.int64); self.extras = self.g['nodes'][0].get('extras', {}); self.height = self.extras.get('height', 1.); L = self.extras.get('lods'); self.tri = (self.idx[L[0][0]:L[0][0] + L[0][1]] if L else self.idx).reshape(-1, 3); self.bones = []
        if 'skins' in self.g:
            J = self.g['skins'][0]['joints']; N = self.g['nodes']; par = {c: i for i, x in enumerate(N) for c in x.get('children', [])}; at = {j: i for i, j in enumerate(J)}; W = {}
            for j in J: P = par.get(j); t = np.array(N[j].get('translation', [0, 0, 0])); W[j] = t + (W[P] if P in W else 0); self.bones.append((N[j]['name'], at.get(P, -1), W[j]))
            self.joints = self.acc(A['JOINTS_0']).astype(int); self.weights = self.acc(A['WEIGHTS_0']).astype(float) / 255
    def acc(self, i):
        a = self.g['accessors'][i]; v = self.g['bufferViews'][a['bufferView']]; T = CT[a['componentType']]; k = NC[a['type']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); s = v.get('byteStride', 0); z = T().itemsize
        if s and s != k * z: return np.frombuffer(self.bin, np.uint8, count=s * a['count'], offset=o).reshape(a['count'], s)[:, :k * z].copy().view(T).reshape(a['count'], k)
        return np.frombuffer(self.bin, T, count=a['count'] * k, offset=o).reshape(a['count'], k)
    def raw(self, view): v = self.g['bufferViews'][view]; o = v.get('byteOffset', 0); return self.bin[o:o + v['byteLength']]
    def skel(self): return {n: (self.bones[p][0] if p >= 0 else None, w) for n, p, w in self.bones}
    def texture(self):
        from PIL import Image; im = self.g['images'][self.g['textures'][self.g['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['extensions']['EXT_texture_webp']['source']]; return np.array(Image.open(io.BytesIO(self.raw(im['bufferView']))).convert('RGB'))

    def stand(self, turn=0, shift=(0, 0, 0)):
        """Turn the whole body about the upright axis and set it down elsewhere, once: extras.stood remembers it. Nothing is bent."""
        self.moved = None
        if self.extras.get('stood') or not (turn or any(shift)): return self
        a = np.radians(turn); c, s = np.cos(a), np.sin(a); R = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]); self.pos = (self.pos @ R.T + np.array(shift)); self.nor = self.nor @ R.T; T = self.acc(self.att['TANGENT']).astype(np.float64); t = np.concatenate([T[:, :3] @ R.T, T[:, 3:]], 1); self.extras = {**self.extras, 'stood': [turn, *shift]}
        n = np.zeros((len(self.pos), 4), np.int8); n[:, :3] = np.round(self.nor * 127).clip(-127, 127); self.moved = {'POSITION': self.pos.astype(np.float32).tobytes(), 'NORMAL': n.tobytes(), 'TANGENT': np.round(t).clip(-127, 127).astype(np.int8).tobytes()}; return self

    def write(self, bones, joints, weights, region, points=None, path=None):
        """bones: [(name, parent index, world position)], weights as whole numbers of 255. The mesh itself is passed on untouched, byte for byte."""
        g = self.g; p = g['meshes'][0]['primitives'][0]; A = p['attributes']; buf = bytearray(); views, accs = [], []
        def add(data, view, acc=None):
            while len(buf) % 4: buf.append(0)
            v = {'buffer': 0, 'byteOffset': len(buf), 'byteLength': len(data), **view}; buf.extend(data); views.append(v)
            if acc: accs.append({'bufferView': len(views) - 1, **acc}); return len(accs) - 1
            return len(views) - 1
        def keep(i): a = dict(g['accessors'][i]); v = dict(g['bufferViews'][a.pop('bufferView')]); d = self.raw(g['accessors'][i]['bufferView']); return add(d, {k: v[k] for k in ('target', 'byteStride') if k in v}, a)
        def own(k):
            if not getattr(self, 'moved', None) or k not in self.moved: return keep(A[k])
            a = dict(g['accessors'][A[k]]); v = g['bufferViews'][a.pop('bufferView')]
            if k == 'POSITION': a['min'] = [float(np.float32(x)) for x in self.pos.min(0)]; a['max'] = [float(np.float32(x)) for x in self.pos.max(0)]
            return add(self.moved[k], {q: v[q] for q in ('target', 'byteStride') if q in v}, a)
        n = len(self.pos); at = {k: own(k) for k in ('POSITION', 'NORMAL', 'TANGENT', 'TEXCOORD_0', '_AO') if k in A}
        at['JOINTS_0'] = add(joints.astype(np.uint8).tobytes(), {'target': 34962}, {'componentType': 5121, 'count': n, 'type': 'VEC4'}); at['WEIGHTS_0'] = add(weights.astype(np.uint8).tobytes(), {'target': 34962}, {'componentType': 5121, 'count': n, 'type': 'VEC4', 'normalized': True})
        r4 = np.zeros((n, 4), np.uint8); r4[:, 0] = region; at['_REGION'] = add(r4.tobytes(), {'target': 34962, 'byteStride': 4}, {'componentType': 5121, 'count': n, 'type': 'SCALAR'}); ix = keep(p['indices']); images = []
        for im in g['images']: images.append({**{k: im[k] for k in im if k != 'bufferView'}, 'bufferView': add(self.raw(im['bufferView']), {})})
        inv = np.tile(np.eye(4, dtype=np.float32), (len(bones), 1, 1))
        for i, b in enumerate(bones): inv[i, 3, :3] = -np.asarray(b[2], np.float32)
        ibm = add(inv.tobytes(), {}, {'componentType': 5126, 'count': len(bones), 'type': 'MAT4'}); kids = {}
        for i, b in enumerate(bones): kids.setdefault(b[1], []).append(i)
        nodes = [{'name': self.name, 'children': [1] + [2 + i for i in kids[-1]], 'extras': self.extras}, {'name': 'mesh', 'mesh': 0, 'skin': 0}]; pts = list((points or {}).items())
        for i, (nm, par, w) in enumerate(bones): t = np.asarray(w) - (np.asarray(bones[par][2]) if par >= 0 else 0); nodes.append({'name': nm, 'translation': [round(float(v), 6) for v in t], **({'children': c} if (c := [2 + k for k in kids.get(i, [])] + [2 + len(bones) + k for k, (_, (b, _)) in enumerate(pts) if b == nm]) else {})})
        for nm, (b, w) in pts: q = next(x for x in bones if x[0] == b); nodes.append({'name': '@' + nm, 'translation': [round(float(v), 6) for v in np.asarray(w) - np.asarray(q[2])]})
        out = {**{k: g[k] for k in ('asset', 'extensionsUsed', 'extensionsRequired', 'scene', 'scenes')}, 'nodes': nodes, 'images': images, 'textures': g['textures'], 'samplers': g['samplers'], 'materials': g['materials'], 'meshes': [{'name': self.name, 'primitives': [{**p, 'attributes': at, 'indices': ix}]}], 'skins': [{'joints': [2 + i for i in range(len(bones))], 'inverseBindMatrices': ibm, 'skeleton': 2}], 'accessors': accs, 'bufferViews': views}
        while len(buf) % 4: buf.append(0)
        out['buffers'] = [{'byteLength': len(buf)}]; j = json.dumps(out, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); f = path or self.path
        packed.write(f, struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(j) + 8 + len(buf)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(buf), 0x004E4942) + bytes(buf))
        return os.path.getsize(f)
