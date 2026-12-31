"""Opens what Tripo Studio hands out: a GLB whose tables are squeezed by meshopt (Blender's module here cannot read that) becomes a plain one.
   . tools/meshy/env.sh; $PY tools/tripo/open.py raw.glb plain.glb"""
import json, struct, sys
import numpy as np
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4, MAT4=16)


def split(b): n = struct.unpack('<I', b[12:16])[0]; return json.loads(bytes(b[20:20 + n])), bytes(b[28 + n:])


def filtered(a, kind, stride):
    if kind == 'EXPONENTIAL': v = a.view('<i4').reshape(len(a), -1); return ((v << 8 >> 8).astype(np.float32) * np.exp2((v >> 24).astype(np.float32))).astype('<f4').view(np.uint8).reshape(len(a), stride)
    if kind == 'OCTAHEDRAL':
        t = np.int8 if stride == 4 else np.int16; v = a.view(t).reshape(len(a), 4).astype(np.float64); top = np.iinfo(t).max; one = np.maximum(v[:, 2], 1); x, y = v[:, 0] / one, v[:, 1] / one; z = 1 - np.abs(x) - np.abs(y); q = np.maximum(-z, 0); x = x - np.copysign(q, x); y = y - np.copysign(q, y); n = np.stack([x, y, z], 1); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
        o = v.copy(); o[:, :3] = np.round(n * top); return o.astype(t).view(np.uint8).reshape(len(a), stride)
    if kind and kind != 'NONE': raise ValueError(f'a filter nobody has needed yet: {kind}')
    return a


def plain(b):
    """The bytes of a GLB without EXT_meshopt_compression; one that never had it comes back as it is."""
    import meshoptimizer as mo
    j, B = split(b); squeezed = [v for v in j['bufferViews'] if 'EXT_meshopt_compression' in v.get('extensions', {})]
    if not squeezed: return b
    out = b''; off = {}
    def put(d): nonlocal out; out += b'\0' * (-len(out) % 8); o = len(out); out += d; return o
    for v in j['bufferViews']:
        e = v.get('extensions', {}).pop('EXT_meshopt_compression', None)
        if e:
            src = np.frombuffer(B, np.uint8, count=e['byteLength'], offset=e.get('byteOffset', 0)); n, st = e['count'], e['byteStride']
            if e['mode'] == 'ATTRIBUTES': a = np.asarray(mo.decode_vertex_buffer(n, st, src.tobytes())); a = np.frombuffer(a.tobytes(), np.uint8).reshape(n, st); d = filtered(a, e.get('filter'), st).tobytes()
            else: a = np.asarray((mo.decode_index_buffer if e['mode'] == 'TRIANGLES' else mo.decode_index_sequence)(n, st, src.tobytes())); d = a.astype('<u2' if st == 2 else '<u4').tobytes()
            if not v.get('extensions'): v.pop('extensions', None)
        else: o = v.get('byteOffset', 0); d = B[o:o + v['byteLength']]
        v['byteOffset'] = put(d); v['byteLength'] = len(d); v['buffer'] = 0
    j['buffers'] = [{'byteLength': len(out)}]
    for k in ('extensionsUsed', 'extensionsRequired'):
        if k in j: j[k] = [x for x in j[k] if x != 'EXT_meshopt_compression']; j[k] or j.pop(k)
    h = json.dumps(j, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); out += b'\0' * (-len(out) % 4)
    return struct.pack('<4sII', b'glTF', 2, 28 + len(h) + len(out)) + struct.pack('<I4s', len(h), b'JSON') + h + struct.pack('<I4s', len(out), b'BIN\0') + out


if __name__ == '__main__': d = plain(open(sys.argv[1], 'rb').read()); open(sys.argv[2], 'wb').write(d); print(f'{sys.argv[2]}: {len(d) // 1024} KB')
