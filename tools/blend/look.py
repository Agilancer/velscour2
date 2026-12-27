"""A quick look at what was just modelled, in clay, without paint: blender -b --factory-startup -P tools/blend/look.py -- <book> <name> <out.png> [views: yaw,pitch,zoom,height ...]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib, math, bpy, time
import atelier as A, numpy as np
a = sys.argv[sys.argv.index('--') + 1:]; B = importlib.import_module(a[0]); t = time.time(); A.tidy(); T = B.BOOK[a[1]](); print('MADE', a[1], sum(len(p['F']) for p in T.P), 'triangles', f'{time.time() - t:.1f} s')
import colorsys; s = bpy.context.scene; [bpy.data.objects.remove(o, do_unlink=True) for o in list(s.objects)]; V = [p['V'] for p in T.P]; lo, hi = np.min([v.min(0) for v in V], 0), np.max([v.max(0) for v in V], 0); H = hi[1] - lo[1]; fine = os.environ.get('FINE')
for p in T.P:
    v, f = p['full'] if fine and 'full' in p else (p['V'], p['F'])
    me = bpy.data.meshes.new('m'); me.from_pydata(A.to_b(v).tolist(), [], f.tolist()); me.update(); o = bpy.data.objects.new('m', me); s.collection.objects.link(o); h = (hash(p['stuff']) % 997) / 997; c = colorsys.hsv_to_rgb(h, .25, .75) if p['stuff'] not in ('flesh', 'bone') else (.78, .66, .55); o.color = (*c, 1)
    if len(f) > 400: me.shade_smooth()
s.render.engine = 'BLENDER_WORKBENCH'; sh = s.display.shading; sh.light = 'STUDIO'; sh.color_type = 'OBJECT'; sh.show_cavity = True; sh.cavity_type = 'BOTH'; sh.show_shadows = True; cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera = cam; cam.data.type = 'ORTHO'; W = [tuple(float(x) for x in q.split(',')) for q in a[3:]] or [(20, 5, 1.1, .5), (110, 5, 1.1, .5), (200, 5, 1.1, .5), (15, 5, .32, .92)]; s.render.resolution_x, s.render.resolution_y = 760, 800; L = []
for i, (y, p, z, m) in enumerate(W):
    y, p = math.radians(y), math.radians(p); d = np.array([math.sin(y) * math.cos(p), math.sin(p), math.cos(y) * math.cos(p)]); c = np.array([(lo[0] + hi[0]) / 2 if z > .6 else 0, lo[1] + H * m, (lo[2] + hi[2]) / 2]); q = A.to_b((c + d * 8)[None])[0]; cam.location = q; from mathutils import Vector; cam.rotation_euler = (Vector(A.to_b(c[None])[0]) - Vector(q)).to_track_quat('-Z', 'Y').to_euler(); cam.data.ortho_scale = max(H, (hi[0] - lo[0]) * .98) * z; s.render.filepath = f = a[2] + f'.{i}.png'; bpy.ops.render.render(write_still=True); L.append(f)
print('LOOK', *L)
