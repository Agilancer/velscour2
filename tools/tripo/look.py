"""A body seen from sixteen sides, before it is in the game (raw from the Studio, or half-way): eight round it at eye level, four from the height the game looks from, two from above and below, two of the head near by.
   . tools/meshy/env.sh; $PY tools/tripo/look.py <plain.glb> <out.jpg> [turn=0] [size=420] [samples=12] [clay=1]        clay: without its paint, to judge the shape"""
import sys, math
import numpy as np
import bpy
from mathutils import Vector


def main(src, dst, turn=0., size=420, samples=12, clay=0):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src); O = [o for o in bpy.data.objects if o.type == 'MESH']; P = np.concatenate([np.array([o.matrix_world @ Vector(c) for c in o.bound_box]) for o in O]); lo, hi = P.min(0), P.max(0); mid = (lo + hi) / 2; H = hi[2] - lo[2]; R = np.linalg.norm(hi - lo) / 2; sc = bpy.context.scene
    if clay:
        m = bpy.data.materials.new('clay'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.35, .32, .28, 1); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .8
        for o in O: o.data.materials.clear(); o.data.materials.append(m)
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(samples); sc.cycles.use_denoising = False; sc.cycles.max_bounces = 3; sc.render.resolution_x = sc.render.resolution_y = int(size); sc.render.image_settings.file_format = 'PNG'; sc.view_settings.view_transform = 'Standard'; w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.10, .11, .13, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 2.2; sc.world = w; sc.render.film_transparent = False
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'
    for a, e, p, c in ((40, 45, 4., (1, .86, .7)), (-130, 35, 2.4, (.6, .75, 1)), (150, 10, 1.4, (1, .9, .8))):
        L = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); L.data.energy = p; L.data.color = c; L.data.angle = .2; sc.collection.objects.link(L); L['a'] = a; L['e'] = e
    lights = [o for o in bpy.data.objects if o.type == 'LIGHT']; views = [(a, 6, mid, 2.02 * R) for a in range(0, 360, 45)] + [(a, 48, mid, 2.02 * R) for a in (30, 120, 210, 300)] + [(20, 88, mid, 2.02 * R), (20, -50, mid, 2.02 * R)]; f = Vector((math.sin(math.radians(turn)), -math.cos(math.radians(turn)), 0)); top = []
    for o in O:
        v = np.zeros(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3) @ np.array(o.matrix_world)[:3, :3].T + np.array(o.matrix_world)[:3, 3]; top.append(v)
    v = np.concatenate(top); far = v @ np.array(f); long = np.ptp(far) > H * .8; hd = v[far > np.quantile(far, .985)].mean(0) if long else v[v[:, 2] > hi[2] - H * .10].mean(0); views += [(a, 8, hd, H * (.62 if long else .34)) for a in (25, 80)]; from PIL import Image, ImageDraw; import os, tempfile; T = tempfile.mkdtemp(); ims = []
    for i, (a, e, c, s) in enumerate(views):
        A, E = math.radians(a + turn), math.radians(e); d = Vector((math.sin(A) * math.cos(E), -math.cos(A) * math.cos(E), math.sin(E))); cam.location = Vector(c) + d * R * 6; cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); cam.data.ortho_scale = s; cam.data.clip_end = R * 20
        for l in lights: b, g = math.radians(l['a'] + a + turn), math.radians(l['e']); q = Vector((math.sin(b) * math.cos(g), -math.cos(b) * math.cos(g), math.sin(g))); l.rotation_euler = (-q).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(T, f'{i}.png'); bpy.ops.render.render(write_still=True); im = Image.open(sc.render.filepath).convert('RGB'); ImageDraw.Draw(im).text((8, 6), f'{i + 1}: {a} deg, {e} up', fill=(230, 210, 170)); ims.append(im)
    n = int(size); W = Image.new('RGB', (n * 4, n * 4)); [W.paste(im, (i % 4 * n, i // 4 * n)) for i, im in enumerate(ims)]; W.save(dst, quality=88); print(dst)


if __name__ == '__main__': main(sys.argv[1], sys.argv[2], **{k: float(v) for k, v in (a.split('=') for a in sys.argv[3:])})
