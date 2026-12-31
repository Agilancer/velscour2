"""One place of a raw body from six sides, large: a fist that is to hold something, a mouth, a joint.
   $PY tools/tripo/near.py plain.glb out.jpg h=2.5 turn=-90 at=.9,1.25,.32 wide=.5      in metres of the baked body, before `turn` of the book (x left, y up, z forward)"""
import sys, math
import numpy as np
import bpy, os, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
from PIL import Image, ImageDraw
import bake


def main(src, dst, h, turn, at, wide=.5, size=420):
    o = bake.heavy(src, float(h), float(turn)); x, y, z = map(float, at.split(',')); c = Vector((x, -z, y)); w = float(wide); n = int(size); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 16; sc.cycles.use_denoising = False; sc.render.resolution_x = sc.render.resolution_y = n; sc.view_settings.view_transform = 'Standard'; wd = bpy.data.worlds.new('w'); wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (.7, .75, .8, 1); sc.world = wd
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = w; cam.data.clip_start = .001; T = tempfile.mkdtemp(); W = Image.new('RGB', (n * 3, n * 2))
    for i, (nm, d, r, u) in enumerate((('front', (0, -1, 0), 'x', 'y'), ('its left', (1, 0, 0), '-z', 'y'), ('back', (0, 1, 0), '-x', 'y'), ('its right', (-1, 0, 0), 'z', 'y'), ('above', (0, 0, 1), 'x', '-z'), ('below', (0, 0, -1), 'x', 'z'))):
        d = Vector(d); cam.location = c + d * w * 1.2; cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f'{T}/{i}.png'; bpy.ops.render.render(write_still=True); im = Image.open(sc.render.filepath).convert('RGB'); D = ImageDraw.Draw(im); D.line([(n / 2, 0), (n / 2, n)], fill=(90, 160, 90)); D.line([(0, n / 2), (n, n / 2)], fill=(90, 160, 90)); D.text((6, 6), f'{nm}: right {r}, up {u}, a tenth = {w / 10:.3f} m', fill=(255, 40, 40)); W.paste(im, (i % 3 * n, i // 3 * n))
    W.save(dst, quality=90); print(dst)


if __name__ == '__main__': main(sys.argv[1], sys.argv[2], **dict(a.split('=') for a in sys.argv[3:]))
