# Writes onto the sheets of tools/review/blend.py what stands on them: the name of each move, the second of each moment, a red frame round the moment of the hit. Blender's own python has no Pillow, so this runs outside it.
#   python tools/review/blend_names.py <out>.json [<out>.json ...]          the sheets lie beside it and are written over
import json, os, sys
from PIL import Image, ImageDraw
for f in sys.argv[1:]:
    J = json.load(open(f))
    if isinstance(J, dict):          # sixteen(): one sheet a moment, the name of the side on every tile
        for fn, S in J.items():
            p = os.path.join(os.path.dirname(f), fn); im = Image.open(p).convert('RGB'); d = ImageDraw.Draw(im); w, h, n = S['w'], S['h'], S['cols']
            for i, t in enumerate(S['tiles']):
                x, y = i % n * w, i // n * h; d.rectangle([x, y, x + w - 1, y + h - 1], outline=(20, 16, 14)); d.rectangle([x, y, x + 8 + 6 * len(t), y + 13], fill=(20, 16, 14)); d.text((x + 4, y + 1), t, fill=(255, 217, 138))
            d.rectangle([0, h - 14, 10 + 6 * len(S['title']), h - 1], fill=(20, 16, 14)); d.text((4, h - 13), S['title'], fill=(255, 255, 255)); im.save(p, quality=90)
        print(f, len(J)); continue
    for S in J:
        p = os.path.join(os.path.dirname(f), S['file']); im = Image.open(p).convert('RGB'); d = ImageDraw.Draw(im); w, h, n = S['w'], S['h'], S['n']
        for i, c in enumerate(S['cells']):
            if not c: continue
            x0, y0 = (i % 2) * n * w, (i // 2) * h; d.rectangle([x0, y0, x0 + n * w - 1, y0 + 13], fill=(20, 16, 14)); d.text((x0 + 4, y0 + 1), c['move'], fill=(255, 217, 138))
            for k, t in enumerate(c['t']):
                d.text((x0 + k * w + 4, y0 + h - 13), '%.2f' % t, fill=(255, 255, 255))
                if k == c['red']: d.rectangle([x0 + k * w + 1, y0 + 15, x0 + (k + 1) * w - 2, y0 + h - 2], outline=(220, 40, 30), width=2)
            if i % 2: d.line([x0, y0, x0, y0 + h], fill=(20, 16, 14), width=2)
        im.save(p, quality=88)
    print(f)
