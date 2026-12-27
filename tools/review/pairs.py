"""Before and after, side by side: the sheets of tools/review/judge.js, many in one picture.

    NODE_PATH=$(npm root -g) node tools/review/judge.js <before> <name>... rows=stand,cam      once with the old models in place, once more into <after> with the new ones
    python3 tools/review/pairs.py out.jpg <before>[,<after>] <name>... [wide=1000] [cols=1]    needs Pillow (. tools/meshy/env.sh; $PY has it); a second or two
One folder: only what lies in it. cols=2 puts two rows of names beside each other. Sheets of rows=stand,cam are 1760 by 828; of longer ones the lower part is left out."""
import os, sys
from PIL import Image, ImageDraw

a = [q for q in sys.argv[1:] if '=' not in q]; o = dict(q.split('=') for q in sys.argv[1:] if '=' in q); w, cols = int(o.get('wide', 1000)), int(o.get('cols', 1))
if len(a) < 3: sys.exit(__doc__)
R = []
for n in a[2:]:
    I = [Image.open(os.path.join(d, n + '.jpg')).convert('RGB').crop((0, 0, 1760, 828)) for d in a[1].split(',')]; h = round(828 * w / 1760); c = Image.new('RGB', ((w + 4) * len(I), h + 4)); [c.paste(i.resize((w, h), Image.LANCZOS), (k * (w + 4), 0)) for k, i in enumerate(I)]; ImageDraw.Draw(c).text((w // 2, 2), n, fill=(255, 240, 120)); R.append(c)
rows = -(-len(R) // cols); im = Image.new('RGB', (R[0].width * cols, R[0].height * rows)); [im.paste(r, (i // rows * r.width, i % rows * r.height)) for i, r in enumerate(R)]; im.save(a[0], quality=88); print(a[0], im.size)
