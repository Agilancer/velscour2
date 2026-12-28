"""Packs the rendered frames (tools/ui/frames.py) for the game: python3 tools/ui/pack.py <dir with the pngs>  -> assets/ui/frame/*.webp
Round pieces are cut square, bars lose the empty rows above and below, everything is brought to the size it is seen at on a phone with three pixels to the point."""
import sys, os
from PIL import Image, ImageEnhance, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../assets/ui/frame'); os.makedirs(OUT, exist_ok=True)
SIZE = dict(orb_life=(512, 512), orb_mana=(512, 512), ult=(400, 400), mini=(400, 400), seal=(168, 168), slot=(200, 200), panel=(448, 448), card=(240, 240), btn=(300, 100), chip=(240, 80), rule=(720, 96), boss=(1080, 108), rail=(720, 78), cell=(168, 168), tag=(480, 96), link=(48, 96), place=(132, 132), nub=(108, 108), stick=(480, 480), thumb=(240, 240), grip=(240, 240), socket=(200, 200))
LIFT = dict(panel=1.12, card=1.15, chip=1.1, tag=1.15, cell=1.1, mini=1.12)
total = 0
for n, s in SIZE.items():
    f = os.path.join(sys.argv[1], n + '.png')
    if not os.path.exists(f): print('missing', n); continue
    a = Image.open(f).convert('RGBA'); r, g, b, al = a.split(); c = Image.merge('RGB', (r, g, b)); c = ImageEnhance.Brightness(c).enhance(LIFT.get(n, 1.06)); c = ImageEnhance.Contrast(c).enhance(1.06)
    a = Image.merge('RGBA', (*c.split(), al)).resize(s, Image.LANCZOS); al = a.getchannel('A'); a = a.filter(ImageFilter.UnsharpMask(1.1, 55, 2)); a.putalpha(al); p = os.path.join(OUT, n + '.webp'); a.save(p, quality=86, method=6, alpha_quality=92); total += os.path.getsize(p); print(n, a.size, 'box', al.getbbox(), os.path.getsize(p))
print('bytes', total)
