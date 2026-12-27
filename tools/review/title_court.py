"""Lays the pictures of title_court.sh out as sheets.   python3 tools/review/title_court.py <outdir>"""
import sys, os
from PIL import Image, ImageDraw
O = sys.argv[1]; R = O + '/raw/'; os.makedirs(O, exist_ok=True); im = lambda n: Image.open(R + n + '.png').convert('RGB')


def sheet(name, tiles, cols, w, h):
    """tiles: (picture, crop box as shares of it or None, words)"""
    rows = -(-len(tiles) // cols); o = Image.new('RGB', (cols * (w + 6), rows * (h + 24)), '#1a1a1a'); d = ImageDraw.Draw(o)
    for i, (p, b, t) in enumerate(tiles):
        if b: p = p.crop([int(v * (p.width, p.height)[k % 2]) for k, v in enumerate(b)])
        q = p.copy(); q.thumbnail((w, h), Image.LANCZOS) if p.width > w or p.height > h else None; q = q if p.width > w or p.height > h else p.resize((round(p.width * min(w / p.width, h / p.height)), round(p.height * min(w / p.width, h / p.height))), Image.LANCZOS); x, y = i % cols * (w + 6), i // cols * (h + 24); o.paste(q, (x + (w - q.width) // 2, y + 20)); d.text((x + 4, y + 4), t, fill='#ddd')
    o.save(f'{O}/{name}.jpg', quality=93); print(name, o.size)


im('desk').save(O + '/desktop_1.jpg', quality=94); im('desk_1').save(O + '/desktop_2.jpg', quality=94); im('side').save(O + '/phone_side.jpg', quality=94)
sheet('phone_upright', [(im('up'), None, '390x844, 5.0 s'), (im('up_1'), None, '390x844, 8.5 s')], 2, 780, 1688)
D = im('desk'); sheet('close', [(D, (.08, .12, .38, .52), 'V E L'), (D, (.38, .02, .66, .40), 'skull, S C O'), (D, (.62, .10, .90, .50), 'U R'), (D, (.39, .37, .60, .82), 'the 2'), (D, (.300, .57, .425, .90), 'left arm'), (D, (.585, .57, .715, .90), 'right arm'), (D, (.05, .72, .45, 1), 'pool, left'), (D, (.55, .72, .95, 1), 'pool, right'), (im('side'), None, 'phone on its side, real size'), ], 3, 860, 620)
f = lambda n, i: im(n if i == 0 else f'{n}_{i}')
sheet('moves_drops_left', [(f('drop', i), (.06, .33, .36, .92), f'{4 + i * .1:.1f} s') for i in range(32)], 8, 300, 332)
sheet('moves_drops_right', [(f('drop', i), (.66, .33, .90, .92), f'{4 + i * .1:.1f} s') for i in range(32)], 8, 300, 415)
sheet('moves_haul', [(f('haul', i), (.22, .02, .78, .92), f'{2 + i * .0667:.2f} s') for i in range(32)], 8, 330, 398)
sheet('moves_tap', [(f('tap', i), (0, .22, 1, .62), f'tap + {max(0, i * .134):.2f} s') for i in range(16)], 8, 380, 330)
