"""Blender's part of the way from Tripo Studio into the game: the heavy body is cleaned and set on its feet, a light one is drawn over it, unwrapped, and everything the heavy one shows
(colour, relief, roughness, metal) is baked onto the light one's sheet by rays. Nothing is painted here and nothing gets bones; that is into.py.
   . tools/meshy/env.sh; $PY tools/tripo/bake.py v_wood_wolf ...                      by the book (bodies.py), from $TRIPO/<name>/plain.glb to $TRIPO/<name>/low.npz
   $PY tools/tripo/bake.py <plain.glb> <out.npz> h=1.3 tris=15000 [size=1024] [turn=0] [keep=.004] [ao=1]        before it is in the book, to measure it
   h: metres from the floor to the highest point   turn: degrees about the upright axis until it looks along +Z   keep: loose pieces smaller than this share of the body's surface are dropped"""
import sys, os, math, time
import numpy as np
import bpy, bmesh

UP = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float)                                       # Blender's axes to the game's: x, z, -y


def heavy(path, h, turn):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=path); L = [o for o in bpy.data.objects if o.type == 'MESH']; bpy.ops.object.select_all(action='DESELECT')
    for o in L: o.select_set(True)
    bpy.context.view_layer.objects.active = L[0]
    if len(L) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for x in list(bpy.data.objects):
        if x is not o: bpy.data.objects.remove(x, do_unlink=True)
    n = len(o.data.vertices); v = np.zeros(n * 3); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3); a = math.radians(turn); c, s = math.cos(a), math.sin(a); v = v @ np.array([[c, s, 0], [-s, c, 0], [0, 0, 1]]); lo, hi = v.min(0), v.max(0); k = h / (hi[2] - lo[2]); v = (v - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]]) * k
    o.data.vertices.foreach_set('co', v.reshape(-1)); o.data.update(); o.name = 'heavy'; return o


def crumbs(o, keep):
    """Loose pieces too small to be anything are dropped from the heavy body, before anything is built on it."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    m = o.data; n = len(m.vertices); v = np.zeros(n * 3, np.float32); m.vertices.foreach_get('co', v); v = v.reshape(-1, 3); m.calc_loop_triangles(); t = np.zeros(len(m.loop_triangles) * 3, np.int64); m.loop_triangles.foreach_get('vertices', t); t = t.reshape(-1, 3)
    _, w = np.unique(np.round(v / 1e-5).astype(np.int64), axis=0, return_inverse=True); w = w.reshape(-1); e = w[np.concatenate([t[:, :2], t[:, 1:]])]; k = w.max() + 1; g = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (k, k)), False)[1][w]
    a = np.linalg.norm(np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]), axis=1) / 2; A = np.bincount(g[t[:, 0]], a, g.max() + 1); bad = A < keep * A.sum(); print(f'pieces {len(A)}, of them dropped {int(bad.sum())} ({A[bad].sum() / A.sum() * 100:.2f} % of the skin)', flush=True)
    if bad.any(): b = bmesh.new(); b.from_mesh(m); b.verts.ensure_lookup_table(); d = [b.verts[i] for i in np.flatnonzero(bad[g])]; bmesh.ops.delete(b, geom=d, context='VERTS'); b.to_mesh(m); b.free()


def limb(b, tip, far):
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra
    P = np.array([v.co for v in b.verts]); P = np.column_stack([P[:, 0], P[:, 2], -P[:, 1]]); _, w = np.unique(np.round(P / 1e-5).astype(np.int64), axis=0, return_inverse=True); w = w.reshape(-1); b.verts.index_update(); E = np.array([[v.index for v in e.verts] for e in b.edges]); l = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) + 1e-9; n = w.max() + 1
    d = dijkstra(coo_matrix((l, (w[E[:, 0]], w[E[:, 1]])), (n, n)).tocsr(), directed=False, indices=w[((P - tip) ** 2).sum(1).argmin()], limit=far)[w]; return [f for f in b.faces if all(np.isfinite(d[v.index]) for v in f.verts)]


def twins(o, L):
    """A limb it came without, copied from its neighbour before anything is baked: the faces in `box` (metres of the game, both sides in the mirror), or all that is nearer than `reach` to its `tip` by the way over the skin, turned about the upright axis at `about` (x, z) and shifted."""
    m = o.data
    for t in L:
        for g in (1, -1):
            b = bmesh.new(); b.from_mesh(m); (x0, x1), (y0, y1), (z0, z1) = t.get('box', ((0, 0),) * 3); F = limb(b, [t['tip'][0] * g, *t['tip'][1:]], t['reach']) if 'tip' in t else [f for f in b.faces if x0 < (c := f.calc_center_median()).x * g < x1 and y0 < c.z < y1 and z0 < -c.y < z1]; q = bmesh.ops.duplicate(b, geom=F + list({v for f in F for v in f.verts}) + list({e for f in F for e in f.edges})); a = math.radians(t['turn']) * g; c, s = math.cos(a), math.sin(a); ox, oz = t['about'][0] * g, t['about'][1]; dx, dy, dz = t['shift']
            for v in q['geom']:
                if isinstance(v, bmesh.types.BMVert): x, z = v.co.x - ox, -v.co.y - oz; v.co = (ox + x * c - z * s + dx * g, -(oz + x * s + z * c + dz), v.co.z + dy)
            b.to_mesh(m); b.free(); print(f'twin: {len(F)} faces', flush=True)


def light(o, tris):
    """The body the game draws: welded, collapsed by Blender's own decimation, no slivers, no loose edges."""
    m = o.data.copy(); q = bpy.data.objects.new('light', m); bpy.context.collection.objects.link(q); bpy.ops.object.select_all(action='DESELECT'); q.select_set(True); bpy.context.view_layer.objects.active = q
    b = bmesh.new(); b.from_mesh(m); bmesh.ops.remove_doubles(b, verts=b.verts, dist=2e-5); bmesh.ops.triangulate(b, faces=b.faces); b.to_mesh(m); n = len(b.faces); b.free()
    if n > tris: d = q.modifiers.new('d', 'DECIMATE'); d.ratio = tris / n; d.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    b = bmesh.new(); b.from_mesh(m); bmesh.ops.dissolve_degenerate(b, dist=1e-4, edges=b.edges); bmesh.ops.triangulate(b, faces=b.faces); bmesh.ops.delete(b, geom=[x for x in b.verts if not x.link_faces], context='VERTS'); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(m); b.free(); print(f'{n} triangles -> {len(m.polygons)}', flush=True); return q


def unwrap(q, S, rounds=6):
    """The sheet is cut over a smoothed copy of the body: bark, fur and rags do not break it into a thousand crumbs that way, and the islands are laid over the true one. No corner is split for a crease: the
    baked relief knows them all."""
    import xatlas; from scipy.sparse import coo_matrix, diags
    m = q.data; V = np.zeros(len(m.vertices) * 3); m.vertices.foreach_get('co', V); V = V.reshape(-1, 3); F = np.zeros(len(m.polygons) * 3, np.int64); m.polygons.foreach_get('vertices', F); F = F.reshape(-1, 3); T = V[F]; c = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); a = np.linalg.norm(c, axis=1); ok = a > 1e-12; F, T, c, a = F[ok], T[ok], c[ok], a[ok]
    N = np.zeros_like(V); unit = lambda x: x / (np.linalg.norm(x, axis=1, keepdims=True) + 1e-12)
    for i in range(3): np.add.at(N, F[:, i], c / a[:, None] * np.arccos(np.clip((unit(T[:, (i + 1) % 3] - T[:, i]) * unit(T[:, (i + 2) % 3] - T[:, i])).sum(1), -1, 1))[:, None])      # each corner by its angle, so that a sliver says no more than it is
    N = unit(N); E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); A = coo_matrix((np.ones(len(E)), (E[:, 0], E[:, 1])), (len(V),) * 2).tocsr(); A = ((A + A.T) > 0).astype(float); M = diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A; U = V / np.ptp(V[:, 2])
    for _ in range(rounds): U = U + .6 * (M @ U - U); U = U - .45 * (M @ U - U)
    at = xatlas.Atlas(); at.add_mesh(U.astype(np.float32), F.astype(np.uint32)); co = xatlas.ChartOptions(); co.max_iterations = 2; co.max_cost = 8.; co.normal_seam_weight = 0.; po = xatlas.PackOptions(); po.resolution = S; po.padding = 4; po.bilinear = True; po.create_image = False; at.generate(co, po)
    for _ in range(40):
        if at.atlas_count == 1 and max(at.width, at.height) <= S: break
        po.texels_per_unit = at.texels_per_unit * (.96 if at.atlas_count == 1 and max(at.width, at.height) < S * 1.1 else .93); at.generate(co, po)
    vm, fi, uv = at[0]; assert at.atlas_count == 1 and max(at.width, at.height) <= S, 'the sheet is too small'; print(f'sheet: {at.chart_count} islands, {len(V)} points, {len(vm)} corners', flush=True); return V[vm], N[vm], np.asarray(uv, float) * [at.width / S, at.height / S], fi.astype(np.int64)


def told(V, N, UV, F):
    m = bpy.data.meshes.new('low'); m.from_pydata(V.tolist(), [], F.tolist()); m.uv_layers.new(name='u'); m.uv_layers[0].data.foreach_set('uv', UV[F.reshape(-1)].astype(np.float32).reshape(-1)); m.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); m.normals_split_custom_set_from_vertices(N.tolist()); m.update(); o = bpy.data.objects.new('low', m); bpy.context.collection.objects.link(o); return o


def rays(o, low, S, reach, ao=True, samples=16, more=()):
    """From every texel of the light body to the heavy one. Object-space normals: the game's own tangents turn them afterwards."""
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 1; sc.cycles.use_denoising = False; bpy.context.preferences.edit.use_global_undo = False
    if sc.world is None: sc.world = bpy.data.worlds.new('w')
    mt = bpy.data.materials.new('low'); mt.use_nodes = True; low.data.materials.append(mt); nt = mt.node_tree; tx = nt.nodes.new('ShaderNodeTexImage'); nt.nodes.active = tx; out = {}
    bpy.ops.object.select_all(action='DESELECT'); [q.select_set(True) for q in (o, *more, low)]; bpy.context.view_layer.objects.active = low; b = sc.render.bake; b.use_selected_to_active = True; b.cage_extrusion = reach; b.max_ray_distance = reach * 2.4; b.margin = 6; b.margin_type = 'EXTEND'
    def shot(name, kind, colour=False, **kw):
        im = bpy.data.images.new(name, S, S, alpha=True, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; tx.image = im; b.use_clear = True; bpy.ops.object.bake(type=kind, **kw); a = np.zeros(S * S * 4, np.float32); im.pixels.foreach_get(a); out[name] = a.reshape(S, S, 4)[::-1].copy()
    def wire(find):
        """What the heavy body's material reads for one thing is sent out as light, so that it is baked as it is and not as it looks lit."""
        back = []
        for mat in {s.material for q in (o, *more) for s in q.material_slots if s.material}:
            t = mat.node_tree; p = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); to = next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL'); e = t.nodes.new('ShaderNodeEmission'); i = p.inputs[find]
            if i.is_linked: t.links.new(i.links[0].from_socket, e.inputs['Color'])
            else: v = i.default_value; e.inputs['Color'].default_value = tuple(v) if hasattr(v, '__len__') else (v, v, v, 1)
            t.links.new(e.outputs[0], to.inputs['Surface']); back.append((t, e, p, to))
        return back
    def unwire(B):
        for t, e, p, to in B: t.links.new(p.outputs[0], to.inputs['Surface']); t.nodes.remove(e)
    for nm, f in (('base', 'Base Color'), ('rough', 'Roughness'), ('metal', 'Metallic')): B = wire(f); shot(nm, 'EMIT'); unwire(B)
    shot('norm', 'NORMAL', normal_space='OBJECT', normal_r='POS_X', normal_g='POS_Y', normal_b='POS_Z')
    if ao: sc.cycles.samples = samples; sc.world.light_settings.distance = reach * 14; shot('ao', 'AO')
    return out


def srgb(x): x = np.clip(x, 0, 1); return np.where(x <= .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)


def run(src, dst, h=1.8, tris=15000, size=1024, turn=0., keep=.0015, ao=1, reach=.03, things=(), twin=()):
    t = time.time(); o = heavy(src, h, turn); crumbs(o, keep); twins(o, twin); q = light(o, int(tris)); more = []; ends = [len(q.data.vertices)]
    if things:
        import things as T; from mathutils.bvhtree import BVHTree; T.SKIN = BVHTree.FromObject(o, bpy.context.evaluated_depsgraph_get()); pairs = [T.place(k) for k in things]; more = [a for a, _ in pairs]; bpy.ops.object.select_all(action='DESELECT'); [bpy.context.view_layer.objects.active.select_set(False)]
        for _, b in pairs: bm = bmesh.new(); bm.from_mesh(b.data); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(b.data); bm.free(); ends.append(ends[-1] + len(b.data.vertices)); b.select_set(True)
        q.select_set(True); bpy.context.view_layer.objects.active = q; bpy.ops.object.join()
    P = np.zeros(len(q.data.vertices) * 3); q.data.vertices.foreach_get('co', P); P = P.reshape(-1, 3); V, N, UV, F = unwrap(q, int(size)); bpy.data.objects.remove(q, do_unlink=True); low = told(V, N, UV, F); R = rays(o, low, int(size), reach * h, bool(ao), more=more)
    from scipy.spatial import cKDTree; own = np.searchsorted(ends, cKDTree(P).query(V)[1], side='right') if things else np.zeros(len(V), int)
    U8 = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8); n = R['norm'][..., :3] * 2 - 1; n = n @ UP.T; hit = R['norm'][..., 3] > .5
    np.savez_compressed(dst, V=(V @ UP.T).astype(np.float32), N=(N @ UP.T).astype(np.float32), UV=np.column_stack([UV[:, 0], 1 - UV[:, 1]]).astype(np.float32), F=F, own=own, base=U8(srgb(R['base'][..., :3])), rough=U8(R['rough'][..., 0]), metal=U8(R['metal'][..., 0]), norm=n.astype(np.float16), hit=hit, ao=U8(R['ao'][..., 0]) if ao else np.full((int(size),) * 2, 255, np.uint8)); print(f'{dst}: {len(F)} triangles, {len(V)} corners, {time.time() - t:.0f} s', flush=True)


if __name__ == '__main__':
    if sys.argv[1].endswith('.glb'): run(sys.argv[1], sys.argv[2], **{k: float(v) for k, v in (a.split('=') for a in sys.argv[3:])})
    else:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bodies import BODIES; D = os.environ.get('TRIPO', '/ext/tripo')
        for n in sys.argv[1:]: r = BODIES[n]; os.makedirs(f'{D}/{n}', exist_ok=True); run(f"{D}/{r.get('like', n)}/plain.glb", f'{D}/{n}/low.npz', h=r['h'], tris=r['tris'], turn=r.get('bake', 0), things=r.get('things', ()), twin=r.get('twins', ()), **{k: r[k] for k in ('keep', 'reach', 'size') if k in r})
