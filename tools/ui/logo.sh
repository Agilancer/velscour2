#!/bin/bash
# The picture of the title that the hall of heroes wears, taken from the living sculpture, without its arms (they would end cut off): tools/ui/logo.sh   -> assets/ui/title/logo.webp      after every change of tools/forge/logo.py or src/ui/title.js
cd "$(dirname "$0")/../.."; T=$(mktemp -d); node tools/review/title.js $T/a.png 1000 567 "alpha&bare&t=3&dpr=2&seed=3&still&look=0,0" && python3 - $T/a.png <<'P'
import sys
from PIL import Image, ImageChops
a = Image.open(sys.argv[1]).convert('RGBA'); w, h = a.size; m = Image.new('L', (w, h), 255); m.paste(0, (0, int(h * .955), w, h)); [m.paste(0, tuple(int(v * (w, h)[i % 2]) for i, v in enumerate(b))) for b in ((0, .76, .30, 1), (0, .87, .36, 1), (.70, .74, 1, 1), (.595, .90, 1, 1))]      # what falls and splashes beside the 2 stays out
a.putalpha(ImageChops.multiply(a.getchannel('A'), m)); a = a.crop(a.getbbox()); a = a.resize((1000, round(a.height * 1000 / a.width)), Image.LANCZOS); a.save('assets/ui/title/logo.webp', quality=88, method=6); print('assets/ui/title/logo.webp', a.size)
P
rm -r $T
