#!/bin/bash
# Pictures of things breaking, close by: a row for each thing, before the finger and .1, .3, .8 and 3 seconds after it, all on one sheet.
#   bash tools/review/breaks.sh <folder> <area or -> t_crate,t_urn        25 to 40 seconds a thing, on a busy machine a minute     SIZE=300x260 ZOOM=.27 SEED=3 Q=mid
# Needs a python with Pillow: PY=... (`. tools/meshy/env.sh` sets it). Only things that stand in that area can be shown: the names are in src/data/brittle.js (LITTER).
cd "$(dirname "$0")/../.."; D=$1; mkdir -p "$D"; S=${SIZE:-300x260}; A=""; [ "$2" != "-" ] && A="area=$2"
node tools/tests/smash.js look=$3 out="$D" q=${Q:-mid} size=$S near=1 zoom=${ZOOM:-.27} stream=1 seed=${SEED:-3} $A
${PY:-python3} - "$D/breaks.png" "$D" "${S%x*}" "$3" <<'P'
import sys, os
from PIL import Image
out, d, w, names = sys.argv[1:]; rows = [[f'{d}/{n}_{w}_{t}.png' for t in ('0', '0.1', '0.3', '0.8', '3')] for n in names.split(',')]; rows = [r for r in rows if all(map(os.path.exists, r))]
if not rows: sys.exit('no pictures')
I = [[Image.open(f).convert('RGB') for f in r] for r in rows]; W, H = I[0][0].size; S = Image.new('RGB', ((W + 4) * 5 - 4, (H + 4) * len(I) - 4), (90, 90, 90))
for j, r in enumerate(I):
    for i, p in enumerate(r): S.paste(p, (i * (W + 4), j * (H + 4)))
S.save(out); print(out)
P
