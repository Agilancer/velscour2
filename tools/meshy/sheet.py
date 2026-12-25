"""One contact sheet of concept images. usage: sheet.py out.png name:stage [name:stage ...]"""
import sys, os, glob
from PIL import Image
RAW = os.environ['MESHY_RAW']; H = int(os.environ.get('H', 520)); rows = []
for a in sys.argv[2:]:
    n, st = (a.split(':') + ['concept'])[:2]; ims = [Image.open(f).convert('RGBA') for f in sorted(glob.glob(f'{RAW}/{n}/{st}_image_urls_[0-9].png'))]; ims = [i.crop(i.getbbox()) for i in ims]; ims = [i.resize((max(1, i.width * H // i.height), H)) for i in ims]
    w = sum(i.width + 16 for i in ims); r = Image.new('RGB', (w, H + 16), (92, 92, 98)); x = 8
    for i in ims: r.paste(i, (x, 8), i); x += i.width + 16
    rows.append(r)
cols = int(os.environ.get('COLS', 2)); W = max(r.width for r in rows); o = Image.new('RGB', (W * min(cols, len(rows)), (H + 16) * -(-len(rows) // cols)), (60, 60, 66))
for k, r in enumerate(rows): o.paste(r, ((k % cols) * W, (k // cols) * (H + 16)))
o.save(sys.argv[1]); print(o.size)
