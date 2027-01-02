"""The Ninja's sword and what it sleeps in, out of numbers like his suit (ninja.py).
    py tools/forge/ninja_arms.py scabbard|katana [out=...]       -> assets/models/w_night_scabbard.glb, w_night_katana.glb
Both stand in one frame: grip at 0,0,0, blade along +Y, edge to -X. Hung with the same matrix the one lies in the other: the mouth is at y = .212, the end at y = .972, so 76 cm are to be drawn."""
import io, os, sys
import numpy as np
import ninja as J, ninja_shapes as N, ninja_paint as C, ninja_build as B
from ninja_shapes import sst, cham, smax, smin, noise, mix, A, curve
from tools.forge import glb
from PIL import Image
from scipy import ndimage as nd
MID = [(.10, .0), (.24, -.0020), (.36, -.0075), (.50, -.0060), (.64, .0000), (.76, .0085), (.84, .0175), (.93, .0350), (1.0, .0520)]
mid = lambda y: curve(y, MID)[:, 0]
sq = lambda x, z, a, b, e=2.4: ((np.abs(x / a) ** e + np.abs(z / b) ** e + 1e-9) ** (1 / e) - 1) * np.minimum(a, b)
hexa = lambda x, z, a, b: np.maximum(np.abs(z) - b, (np.abs(x) / a + np.abs(z) / b * .55 - 1.12) * a * .80)
def S(p): return p[:, 0] - mid(p[:, 1]), p[:, 1], p[:, 2]

# ---- scabbard
def body(p): x, y, z = S(p); t = np.clip((y - .21) / .74, 0, 1); w = 1 - .16 * t; return smax(sq(x, z, .0262 * w, .0185 * w, 2.7) - .0010 * np.abs(np.sin(np.pi * np.clip(y - .62, 0, .16) / .0123)), np.maximum(.214 - y, y - .955), .002)
def mouth(p): x, y, z = S(p); d = sq(x, z, .0282, .0205, 2.7); g = .0022 * np.exp(-((y - .247) / .0016) ** 2); o = np.maximum(.212 - y, y - .258 - .010 * np.abs(x) / .028); hole = np.maximum(sq(x, z, .0205, .0095), y - .236); return np.maximum(np.maximum(cham(d - .0012 + g, o, .003), -(d + .009) * (y > .24)), -hole)
def end(p): x, y, z = S(p); w = np.clip((.985 - y) / .10, .02, 1) ** .55; d = sq(x, z, .0255 * w, .0185 * w, 2.4); r = .0030 * np.exp(-((y - .884) / .0040) ** 2); return np.maximum(d - .0012 - r - .0022 * np.maximum(0, 1 - np.abs(x) / .008) * sst(.88, .90, y), np.maximum(.872 + .9 * np.abs(x) - y, y - .972)) * .8
def bands(p):
    x, y, z = S(p); d = sq(x, z, .0258, .0182, 2.7); return np.minimum(*[np.maximum(cham(d - .0045, np.abs(y - c) - .0105, .0025), -(d + .001)) for c in (.405, .600)])
def cord(p): x, y, z = S(p); d = sq(x, z, .0262, .0185, 2.7); u = np.arctan2(z / .0185, x / .0262) / (2 * np.pi); f = np.abs(((y + .0095 * u) / .0095) % 1 - .5) * 2; return np.maximum(smax(d - .0046 + .0026 * f ** 2, np.abs(y - .318) - .034, .002), -(d + .001))
def rings(p):
    """Two leather loops with a ring each: here the strap on his back takes hold."""
    x, y, z = S(p); d = np.full(len(p), 9., np.float32)
    for c in (.405, .600): q = p - np.stack([np.full(len(p), float(mid(np.array([c], np.float32))[0])), np.full(len(p), c), np.full(len(p), -.0275)], 1).astype(np.float32); r = np.hypot(np.hypot(q[:, 1], q[:, 2]) - .0105, q[:, 0]) - .0030; d = np.minimum(d, r)
    return d
def peg(p): x, y, z = S(p); q = np.stack([x + .000, y - .283, z - .0225], 1); return np.maximum(cham(np.abs(q[:, 2]) - .0065, sq(q[:, 0], q[:, 1], .0085, .0125, 2.2), .0025), -(np.hypot(q[:, 2] - .001, q[:, 1]) - .0030))
def tie(p):
    """The two ends of the cord."""
    x, y, z = S(p); d = np.full(len(p), 9., np.float32)
    for s, l in ((1, .120), (-1, .092)): t = np.clip((y - .345) / l, 0, 1.2); X = x - s * .0075 - .010 * np.sin(3 * t + s) * s * t; Z = z - .0225 - .0015 * np.sin(6 * t); d = np.minimum(d, np.maximum(np.hypot(X, Z) - .0034 - .0022 * sst(.86, .92, t), np.maximum(.336 - y, y - .345 - l)))
    return d
# ---- sword
def blade(p):
    x, y, z = S(p); t = np.clip((y - .20) / .70, 0, 1); w = mix(.0182, .0140, t); tip = sst(.862, .924, y); e = x + w; b = (.0078 - .0018 * t) * (1 - .35 * tip); prof = b * np.clip(e / (w * 1.35), 0, 1) ** .72; prof = np.where(x > w * .35, b - (x - w * .35) * .32, prof); groove = .0014 * np.exp(-((x - w * .42) / .0024) ** 2) * sst(.80, .76, y); d = np.maximum(np.abs(z) - np.maximum(prof - groove, .0004), np.maximum(-e, x - w)); return np.maximum(d * .85, np.maximum(.195 - y, (y - .885 - 1.05 * (x + w)) * .69))
def collar(p): x, y, z = S(p); return cham(hexa(x, z, .0212, .0108), np.maximum(.203 - y, y - .232), .0022)
def guard(p):
    """Four swept points round the blade: the same feathers as on his brow."""
    x, y, z = p.T; x = x + .001; r = np.hypot(x, z * 1.12); a = np.arctan2(z, x); R = .040 + .0125 * np.abs(np.cos(1.0 * a)) ** 3 + .0050 * np.abs(np.cos(3 * a + .0)); o = r - R; h = .0052 - .0018 * sst(-.004, -.012, o) + .0010 * np.exp(-((o + .010) / .003) ** 2) * 0; hole = .0065 - np.hypot(np.abs(x) - .029, z); return np.maximum(cham(np.abs(y - .190) - h, o, .0022), hole)
def ferrule(p): x, y, z = p.T; return cham(sq(x, z, .0222, .0180, 2.3), np.maximum(.150 - y, y - .185), .003)
def haft(p):
    x, y, z = p.T; d = sq(x, z, .0186, .0150, 2.2); u = np.arctan2(z, x) / np.pi; k = .5 * (y / .0245); a = np.abs(((k + u * .5) % 1) - .5) * 2; b = np.abs(((k - u * .5) % 1) - .5) * 2; h = np.maximum(sst(.50, .62, a), sst(.50, .62, b)); return np.maximum(d - .0020 * h, np.maximum(-.098 - y, y - .152))
def butt(p): x, y, z = p.T; w = np.clip((y + .137) / .018, .02, 1) ** .4; return np.maximum(sq(x, z, .0226 * w, .0190 * w, 2.3) - .0012 * np.exp(-((y + .104) / .002) ** 2), np.maximum(-.132 - y, y + .094))
SETS = {'scabbard': {'body': (body, 620, 1.), 'mouth': (mouth, 300, 1.3), 'end': (end, 260, 1.2), 'bands': (bands, 300, 1.), 'cord': (cord, 1100, 1.4), 'rings': (rings, 260, .8), 'peg': (peg, 130, 1.), 'tie': (tie, 260, .8)},
        'katana': {'blade': (blade, 900, 1.6), 'collar': (collar, 120, 1.2), 'guard': (guard, 760, 1.4), 'ferrule': (ferrule, 160, 1.), 'haft': (haft, 1100, 1.2), 'butt': (butt, 240, 1.)}}


def paint(n, p, g, bend, o):
    n1, n2, n3 = noise(p, 14, 1, 3), noise(p, 60, 2, 3), noise(p, 220, 3, 2); Z = len(p); L = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[:, None]; tone = lambda c, a: np.tile(c, (Z, 1)) * (1 + a)[:, None]; hollow = sst(-.02, -.14, bend); edge = np.clip(sst(.03, .15, bend + .04 * n2 + .03 * n3) * (.7 + .5 * n2), 0, 1); deep = sst(.75, .3, o); m = np.zeros(Z)
    if n in ('body', 'bands'): c = C.LACK * (1.15 if n == 'body' else 1.6); B_ = tone(c, .12 * n1 + .16 * n2); r = .34 + .10 * n2; m = np.full(Z, .25); B_ = L(B_, C.SOOT, .7 * hollow + .4 * deep); B_ = L(B_, C.LACKEDGE, np.maximum(edge * .7, C.scratch(p) * .10)); r = r + .2 * hollow
    elif n in ('cord', 'tie', 'haft'):
        c = C.VIOLET * .60 if n != 'haft' else C.CLOTH * .95; B_ = tone(c, .18 * n2 + .12 * n3); r = .86 + .05 * n2; B_ = L(B_, C.SOOT * .8, .7 * hollow + .4 * deep); B_ = L(B_, c * 1.9, edge * .5)
        if n == 'haft': low = p[:, 1] * 0 + sst(.0012, -.0002, haft_h(p)); B_ = L(B_, tone(C.c_(.30, .275, .26), .2 * n2), low * .9); r = mix(r, .7, low)
    else:
        c = C.STEEL * 1.2; B_ = tone(c, .14 * n1 + .16 * n2 + .06 * n3); r = .40 + .08 * n2; m = np.full(Z, .92); B_ = L(B_, C.SOOT, .75 * hollow + .5 * deep); B_ = L(B_, C.EDGE, edge * .85); r = r + .25 * hollow - .08 * edge
        if n == 'blade': x, y, z = S(p); w = mix(.0182, .0140, np.clip((y - .20) / .70, 0, 1)); e = (x + w) / (2 * w); wave = .27 + .035 * np.sin(y * 150 + 2 * noise(p, 20, 9, 1)) + .02 * np.sin(y * 410); ham = sst(wave + .03, wave - .03, e); B_ = tone(C.c_(.36, .375, .43), .10 * n1 + .10 * n2 + .05 * noise(p * A(1, .06, 1), 900, 5, 1)); r = .36 + .06 * n2; B_ = L(B_, C.c_(.70, .72, .78), ham * .9); r = r - .06 * ham; B_ = L(B_, C.c_(.84, .86, .92), sst(.075, .035, e)); B_ = L(B_, C.SOOT, .8 * hollow); m = np.full(Z, .50); bl = sst(.35, .62, noise(p * A(1, .35, 1), 42, 21, 3) + .15 * sst(.5, .22, y)) * .45; B_ = L(B_, C.c_(.16, .020, .018), bl); m = m * (1 - .8 * bl); r = r + .12 * bl
    return np.clip(B_, .012, 1), np.clip(r, .12, .95), np.clip(m, 0, 1), None, np.zeros((Z, 3))
def haft_h(p): return haft(p) * 0 + (sq(p[:, 0], p[:, 2], .0186, .0150, 2.2))
def grain(n, p): return ((.00012 * C.weave(p, 1400) + .0003 * noise(p, 240, 5, 2)) if n in ('cord', 'tie', 'haft') else .00016 * noise(p, 160, 12, 2) - .00004 * C.scratch(p) * (n != 'blade')).astype(np.float32)


def main(kind, out):
    T = SETS[kind]; names = list(T); s = 768; O = os.path.join(J.OUT, 'arms'); os.makedirs(O, exist_ok=True); lo, hi = np.array([-.075, -.14, -.075]), np.array([.10, .99, .075])
    for n, (f, k, w) in T.items():
        c = np.stack(np.meshgrid(*[np.arange(a, b, .006) for a, b in zip(lo, hi)], indexing='ij'), -1).reshape(-1, 3).astype(np.float32); d = f(c); q = c[d < .006]; V, F = J.net(f, q.min(0) - .008, q.max(0) + .008, .0011 if n not in ('body', 'blade', 'haft') else .0013); np.savez(f'{O}/{n}.npz', V=V.astype(np.float32), F=F)
    J.blender('ninja_blend.py', 'thin', O, ','.join(f'{n}:{T[n][1]}' for n in names)); VV, FF, PP, LL, o = [], [], [], [], 0; hide = dict(bands=['body'], cord=['body'], peg=['body'], rings=['body', 'bands'], mouth=[], end=['body'], tie=['cord'], body=['mouth', 'end', 'cord'], blade=['collar', 'guard'], collar=['guard'], haft=['ferrule', 'butt'], ferrule=['haft', 'guard'], butt=['haft'], guard=['ferrule'])
    for i, n in enumerate(names):
        z = np.load(f'{O}/_{n}.npz'); f = T[n][0]; V = J.snap(f, z['V'], most=.0010); F = z['F']; c = V[F]; h = np.zeros(len(F), bool)
        for g in hide[n]: h |= np.max([T[g][0]((c[:, j] * .7 + c.mean(1) * .3).astype(np.float32)) for j in range(3)], 0) < -.0008
        F = F[~h]; u, q = np.unique(F, return_inverse=True); V, F = V[u], q.reshape(-1, 3); nn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); VV.append(V); FF.append(F + o); PP.append(np.full(len(F), i)); o += len(V); zz = V[F].mean(1)[:, 2]; LL.append((zz > 0).astype(int) if n in ('body', 'blade', 'haft', 'cord', 'collar', 'ferrule', 'butt', 'end') else np.where(np.abs(nn[:, 1]) > .7 * np.linalg.norm(nn, axis=1), nn[:, 1] > 0, 2 + (zz > 0)).astype(int) if n == 'guard' else np.full(len(F), -1))
    V, F, P = map(np.concatenate, (VV, FF, PP)); np.savez(f'{O}/_all.npz', V=V, F=F, piece=P, patch=np.concatenate(LL), worth=P, by=np.sqrt([T[n][2] for n in names]), angle=[66] * len(names)); J.blender('ninja_blend.py', 'spread', O, .004); print(len(F), 'triangles')
    u = np.load(f'{O}/_uv.npz'); F = u['F'].astype(int); UV = u['UV'].astype(float); UV[..., 1] = 1 - UV[..., 1]; own = np.zeros(len(V), int); own[F.ravel()] = np.repeat(P, 3); key = np.column_stack([F.ravel(), np.round(UV.reshape(-1, 2) * 65535).astype(int)]); q, inv = np.unique(key, axis=0, return_inverse=True); F = inv.ravel().reshape(-1, 3); V, own = V[q[:, 0]], own[q[:, 0]]; UV = q[:, 1:] / 65535.
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); _, w = np.unique(np.round(V, 5), axis=0, return_inverse=True); w = w.ravel(); vn = np.zeros((w.max() + 1, 3)); [np.add.at(vn, w[F[:, c]], fn) for c in range(3)]; Nn = vn[w]; Nn /= np.linalg.norm(Nn, axis=1, keepdims=True) + 1e-12; Tg = B.tangents(V, Nn, UV, F); X, who = B.raster(UV[F], F, np.concatenate([V, Nn, Tg], 1)[F], s); hit = who >= 0; pc = np.where(hit, own[F[:, 0]][who], -1); print(f'sheet {hit.mean():.0%} full')
    def near(P_, G):                                                      # how shut in: against the whole thing
        o_ = 0
        for d, w_ in ((.004, .35), (.010, .35), (.025, .30)): o_ = o_ + w_ * np.clip((d - np.min([T[n][0]((P_ + G * d).astype(np.float32)) for n in names], 0)) / d, 0, 1)
        return np.clip(1 - o_, .1, 1)
    R = np.zeros((s, s, 12), np.float32); B.f_ = {n: T[n][0] for n in names}; B.shut = near; C.paint, C.grain = paint, grain
    for i, n in enumerate(names):
        ij = np.argwhere(pc == i)
        for a in range(0, len(ij), 60000): q = tuple(ij[a:a + 60000].T); g = X[q][:, 3:6]; R[q] = B.dots((n, X[q][:, :3], g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9)))
    n = X[..., 3:6] / (np.linalg.norm(X[..., 3:6], axis=-1, keepdims=True) + 1e-9); t = X[..., 6:9]; t = t - n * (t * n).sum(-1, keepdims=True); t /= np.linalg.norm(t, axis=-1, keepdims=True) + 1e-9; b = np.cross(n, t) * np.sign(X[..., 9:10]); g = R[..., 6:9]; M = np.stack([.45 * (g * t).sum(-1), .45 * (g * b).sum(-1), np.maximum((g * n).sum(-1), .05)], -1); M /= np.linalg.norm(M, axis=-1, keepdims=True) + 1e-9; M[~hit] = (0, 0, 1)
    nr = nd.distance_transform_edt(~hit, return_distances=False, return_indices=True); fill = lambda a: a[tuple(nr)]; im = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)); tex = dict(base=(im(fill(R[..., :3])), 84), orm=(im(fill(R[..., [5, 3, 4]])).resize((s // 2, s // 2), Image.LANCZOS), 76), normal=(im(fill(M) * .5 + .5), 80))
    L, D, o = [F], [[0, 3 * len(F)]], 3 * len(F)
    for k in (.42, .16): q = B.fewer(V, F, len(F) * k, UV); D.append([o, 3 * len(q)]); o += 3 * len(q); L.append(q)
    I = np.concatenate(L); bx = [[round(float(v), 3) for v in V.min(0)], [round(float(v), 3) for v in V.max(0)]]; ex = dict(height=round(bx[1][1] - bx[0][1], 3), regions=['torso', 'head', 'armL', 'armR', 'legL', 'legR', 'gear', 'extra'], tris=len(I), lods=D, kind='blade' if kind == 'katana' else 'scabbard', box=bx, relief=1, shape=1)
    b = bytearray(); views, acc = [], []
    def add(a, ct, ty, norm=False, st=None, mm=False, tg=34962):
        while len(b) % 4: b.append(0)
        r = a.tobytes(); v = dict(buffer=0, byteOffset=len(b), byteLength=len(r), target=tg); st and v.update(byteStride=st); b.extend(r); views.append(v); A_ = dict(bufferView=len(views) - 1, componentType=ct, count=len(a), type=ty); norm and A_.update(normalized=True); mm and A_.update(min=[float(x) for x in a.min(0)], max=[float(x) for x in a.max(0)]); acc.append(A_); return len(acc) - 1
    i8 = lambda x: (lambda z: (z.__setitem__((slice(None), slice(0, x.shape[1])), np.clip(np.round(x * 127), -127, 127)), z)[1])(np.zeros((len(x), 4), np.int8)); name = 'w_rogue_sheath' if kind == 'sheath' else 'w_night_' + kind
    at = dict(POSITION=add(V.astype(np.float32), 5126, 'VEC3', mm=True), NORMAL=add(i8(Nn), 5120, 'VEC3', True, 4), TANGENT=add(i8(Tg), 5120, 'VEC4', True), TEXCOORD_0=add(np.clip(np.round(UV * 65535), 0, 65535).astype(np.uint16), 5123, 'VEC2', True)); idx = add(I.ravel().astype(np.uint16), 5123, 'SCALAR', tg=34963); im_, tx, ti = [], [], {}
    for k, (p, q) in tex.items():
        f = io.BytesIO(); p.save(f, 'WEBP', quality=q, method=6, exact=True)
        while len(b) % 4: b.append(0)
        views.append(dict(buffer=0, byteOffset=len(b), byteLength=len(f.getvalue()))); b.extend(f.getvalue()); im_.append(dict(name=k, mimeType='image/webp', bufferView=len(views) - 1)); tx.append(dict(sampler=0, extensions=dict(EXT_texture_webp=dict(source=len(im_) - 1)))); ti[k] = len(tx) - 1
    j = dict(asset=dict(version='2.0', generator='Velscour 2 Forge'), extensionsUsed=['EXT_texture_webp', 'KHR_mesh_quantization'], extensionsRequired=['EXT_texture_webp', 'KHR_mesh_quantization'], scene=0, scenes=[dict(nodes=[0])], nodes=[dict(name=name, mesh=0, extras=ex)], buffers=[], images=im_, textures=tx, samplers=[dict(magFilter=9729, minFilter=9987, wrapS=10497, wrapT=10497)], accessors=acc, bufferViews=views, meshes=[dict(name=name, primitives=[dict(attributes=at, indices=idx, material=0)])],
             materials=[dict(name=name, pbrMetallicRoughness=dict(baseColorTexture=dict(index=ti['base']), metallicRoughnessTexture=dict(index=ti['orm'])), normalTexture=dict(index=ti['normal']), occlusionTexture=dict(index=ti['orm']))])
    glb.write(out, glb.join(j, b)); print(name, bx, [d[1] // 3 for d in D], os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__': k = sys.argv[1]; main(k, next((a[4:] for a in sys.argv if a.startswith('out=')), os.path.join(J.ROOT, 'assets', 'models', f'w_night_{k}.glb')))
