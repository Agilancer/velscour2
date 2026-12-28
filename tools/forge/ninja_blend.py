"""The half of tools/forge/ninja.py that Blender does, without a window: thinning, spreading over the sheet, and a look at the bare shape."""
import bpy, sys, os, glob, math
import numpy as np
from mathutils import Vector
A = sys.argv[sys.argv.index('--') + 1:]


def mesh(name, V, F):
    m = bpy.data.meshes.new(name); m.from_pydata(V.tolist(), [], F.tolist()); m.update(); o = bpy.data.objects.new(name, m); bpy.context.scene.collection.objects.link(o); return o


def clay(folder, out, views='0,45,90,180,225', box='', px='900', *_):
    """Grey pictures from all sides. box: x0,x1,y0,y1 in metres: only that part."""
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    col = dict(hood=(.10, .10, .12), brow=(.45, .46, .55), crest=(.45, .46, .55), fins=(.45, .46, .55), temple=(.5, .5, .5), scarf=(.42, .03, .03), tail=(.42, .03, .03), cuirass=(.09, .085, .10), chest_plate=(.25, .26, .31), scales=(.20, .20, .25), back_plate=(.25, .26, .31), strap=(.16, .10, .07), buckle=(.5, .5, .5), girdle=(.16, .10, .07), clasp=(.5, .5, .55), arm_skin=(.55, .36, .27), band_red=(.42, .03, .03), shoulder=(.25, .26, .31), bracer=(.30, .31, .37), hand_plate=(.3, .31, .37), trousers=(.13, .13, .15), side=(.25, .26, .31), panel=(.10, .09, .13), thigh=(.16, .10, .07), shin_guard=(.3, .31, .37), knee_plate=(.36, .37, .44), boot=(.09, .09, .10), old=(.4, .3, .25))
    from importlib import util
    for f in glob.glob(folder + '/*.npz'):
        n = os.path.basename(f)[:-4]
        if n.startswith('_') or n.startswith('.'): continue
        z = np.load(f); o = mesh(n, z['V'][:, [0, 2, 1]] * [1, -1, 1], z['F']); o.data.shade_smooth() if hasattr(o.data, 'shade_smooth') else None; k = max((c for c in col if n.startswith(c)), key=len, default=None); o.color = (*(col[k] if k else (.6, .6, .6)), 1)
    S = bpy.context.scene; S.render.engine = 'BLENDER_WORKBENCH'; sh = S.display.shading; sh.light = 'STUDIO'; sh.color_type = 'OBJECT'; sh.show_cavity = True; sh.cavity_type = 'BOTH'; sh.show_shadows = True; sh.show_specular_highlight = True; S.display.render_aa = '16'; S.view_settings.view_transform = 'Standard'
    S.world = S.world or bpy.data.worlds.new('w'); S.render.film_transparent = False; S.world.color = (.18, .18, .19); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera = cam; cam.data.type = 'ORTHO'; x0, x1, y0, y1 = [float(v) for v in box.split(',')] if box else (-.55, .55, -.03, 1.87); H = int(px); W = int(H * (x1 - x0) / (y1 - y0)); S.render.resolution_x, S.render.resolution_y = W, H; cam.data.ortho_scale = max(x1 - x0, y1 - y0); L = []
    for v in views.split(','):
        a, e = (v.split('@') + ['0'])[:2]; a, e = math.radians(float(a)), math.radians(float(e)); c = Vector(((x0 + x1) / 2 * math.cos(a), (x0 + x1) / 2 * math.sin(a), (y0 + y1) / 2)); d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))); cam.location = c + d * 5; cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); S.render.filepath = f'{out}_{len(L)}.png'; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(S.render.filepath); L.append(np.array(im.pixels[:], np.float32).reshape(H, W, 4)); os.remove(S.render.filepath)
    P = np.concatenate(L, 1); im = bpy.data.images.new('o', P.shape[1], P.shape[0]); im.pixels[:] = P.ravel(); im.filepath_raw = out; im.file_format = 'PNG'; im.save(); print('> wrote', out, P.shape)


def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)


def back(o):
    """Triangles again, as tables."""
    m = o.data; m.calc_loop_triangles(); V = np.zeros(len(m.vertices) * 3, np.float32); m.vertices.foreach_get('co', V); F = np.zeros(len(m.loop_triangles) * 3, np.int32); m.loop_triangles.foreach_get('vertices', F); L = np.zeros(len(F), np.int32); m.loop_triangles.foreach_get('loops', L); return V.reshape(-1, 3), F.reshape(-1, 3), L.reshape(-1, 3)


def thin(folder, plan):
    """Every fine net down to its number of triangles. plan: name:count,..."""
    clear()
    for q in plan.split(','):
        n, k = q.split(':'); z = np.load(f'{folder}/{n}.npz'); o = mesh(n, z['V'], z['F']); bpy.context.view_layer.objects.active = o; d = o.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, int(k) / (2 * len(z['F']))); d.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d'); V, F, _ = back(o); np.savez(f'{folder}/_{n}.npz', V=V, F=F); bpy.data.objects.remove(o)
    print('> thinned', len(plan.split(',')))


def spread(folder, margin='.0022'):
    """One sheet for everything: each piece opened by itself, sized by what it is worth, then laid side by side. in _all.npz: V F piece(face) worth(face)"""
    clear(); z = np.load(folder + '/_all.npz'); V, F, P, K = z['V'], z['F'], z['piece'], z['worth']; o = mesh('all', V, F); bpy.context.view_layer.objects.active = o; o.select_set(True); m = o.data; m.uv_layers.new(name='uv'); bpy.context.scene.tool_settings.use_uv_select_sync = False
    import bmesh
    m.attributes.new('piece', 'INT', 'FACE').data.foreach_set('value', P.astype(np.int32)); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE')
    K = z['patch']; bm = bmesh.from_edit_mesh(m); L = bm.faces.layers.int['piece']; bm.faces.ensure_lookup_table()
    for e in bm.edges: f = e.link_faces; e.seam = bool(len(f) != 2 or K[f[0].index] != K[f[1].index])
    [f.select_set(bool(K[f.index] >= 0)) for f in bm.faces]; bmesh.update_edit_mesh(m); bpy.ops.uv.unwrap(method='ANGLE_BASED', fill_holes=False, correct_aspect=False, margin=0)
    bm = bmesh.from_edit_mesh(m); [f.select_set(bool(K[f.index] < 0)) for f in bm.faces]; bmesh.update_edit_mesh(m); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0, area_weight=0, correct_aspect=False, scale_to_bounds=False)
    bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bm = bmesh.from_edit_mesh(m); L = bm.faces.layers.int['piece']; uv = bm.loops.layers.uv.active; w = z['by']
    for f in bm.faces:
        for l in f.loops: l[uv].uv = l[uv].uv * float(w[f[L]])
    bmesh.update_edit_mesh(m); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=float(margin), shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT'); W, T, Q = back(o); U = np.zeros(len(m.loops) * 2, np.float32); m.uv_layers.active.data.foreach_get('uv', U); np.savez(folder + '/_uv.npz', F=T, UV=U.reshape(-1, 2)[Q]); print('> spread', len(T))


globals()[A[0]](*A[1:])
