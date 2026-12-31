"""Cuts the sheets of judge.js for the critics, who look at one thing at a time.   python3 tools/review/court.py <dir with name.jpg> <court dir> [ring] <name...>
looks/<name>.jpg: four sides, the face, the game camera, phone size.   moves/<name>.jpg: walk, run, every deed in eight moments.   ring: judge.js was told ring=1, all the way round in sixteen steps.   How a round is held: docs/briefs/critics.md"""
import sys, os
from PIL import Image
src, out = sys.argv[1:3]
for d in ('looks', 'moves'): os.makedirs(os.path.join(out, d), exist_ok=True)
ring = 'ring' in sys.argv[3:]
for n in [a for a in sys.argv[3:] if a != 'ring']:
    i = Image.open(os.path.join(src, n + '.jpg')); cut = round((1620 if ring else 828) * i.width / 1760) - 4; i.crop((0, 0, i.width, min(cut, i.height))).save(os.path.join(out, 'looks', n + '.jpg'), quality=90)
    if i.height > cut + 6: i.crop((0, cut, i.width, i.height)).save(os.path.join(out, 'moves', n + '.jpg'), quality=88)
