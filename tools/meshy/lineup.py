"""Contact sheet of concept art: python tools/meshy/lineup.py out.png per_row cell_width name [name...]   (@hero, @set, @folk... take a whole route)"""
import glob, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import assets as a
R = os.environ['MESHY_RAW']; out, per, cw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); H = int(os.environ.get('H', 420))
N = [n for w in sys.argv[4:] for n in ([k for k, v in a.A.items() if v['route'] == w[1:] or v.get('cls') == w[1:]] if w[0] == '@' else [w])]; N = [n for n in N if glob.glob(f'{R}/{n}/concept_image_urls_?.png')]
o = Image.new('RGB', (per * cw, -(-len(N) // per) * (H + 14)), (96, 94, 102)); d = ImageDraw.Draw(o)
for q, k in enumerate(N):
    x0, y0 = q % per * cw, q // per * (H + 14); F = sorted(glob.glob(f'{R}/{k}/concept_image_urls_?.png')); w = cw // len(F)
    for j, f in enumerate(F):
        i = Image.open(f).convert('RGBA'); i = i.crop(i.getbbox()); i.thumbnail((w - 4, H - 6), Image.LANCZOS); o.paste(i, (x0 + j * w + (w - i.width) // 2, y0 + H - i.height), i); d.text((x0 + j * w + 2, y0 + 2), str(j) if len(F) > 1 else '', fill=(255, 255, 0))
    d.text((x0 + 2, y0 + H), k, fill=(255, 255, 255))
o.save(out); print(len(N), o.size)
