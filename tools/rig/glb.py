"""A .glb as its JSON and its one buffer, whether it lies packed or plain (tools/forge/glb.py); saved, it is packed. Its pictures are never pressed again, so paint, far levels and cuts of a model stay untouched."""
import json, os, struct, sys, numpy as np
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as packed
KIND = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}; NC = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4, MAT4=16)
def load(f):
    b = packed.read(f); l = struct.unpack('<I', b[12:16])[0]; return json.loads(b[20:20 + l]), bytearray(b[20 + l + 8:])
def where(j, i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(KIND[a['componentType']]); n = NC[a['type']]; return a, t, n, v.get('byteStride', t.itemsize * n), v.get('byteOffset', 0) + a.get('byteOffset', 0)
def get(j, b, i):
    a, t, n, s, o = where(j, i); q = np.frombuffer(bytes(b), 'u1', s * (a['count'] - 1) + t.itemsize * n, o); return np.lib.stride_tricks.as_strided(q, (a['count'], t.itemsize * n), (s, 1)).copy().view(t).reshape(a['count'], n)
def put(j, b, i, v):
    a, t, n, s, o = where(j, i); v = np.ascontiguousarray(v, t).reshape(a['count'], n); w = t.itemsize * n
    for k in range(a['count']): b[o + k * s:o + k * s + w] = v[k].tobytes()
def save(f, j, b):
    js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4); b = bytes(b) + b'\0' * (-len(b) % 4)
    packed.write(f, b'glTF' + struct.pack('<II', 2, 28 + len(js) + len(b)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(b)) + b'BIN\0' + b)
