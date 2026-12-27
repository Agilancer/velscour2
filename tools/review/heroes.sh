#!/bin/bash
# Several heroes in the game renderer, one browser after another, one under the other in one picture. About half a minute a hero on a free machine.
#   tools/review/heroes.sh out.jpg <shots> <class>...      shots: names of tools/forge/touchview.js, with a moment of a deed if wanted: front,back,face,faceR,bust@cast:.4,gameB
#   PX=480 (one shot, dots), COLS=6 (shots in a row). Example: tools/review/heroes.sh out.jpg front,face,gameB bard monk
[ $# -lt 3 ] && { sed -n 2,4p "$0"; exit 1; }
R="$(cd "$(dirname "$0")/../.." && pwd)"; out="$1"; shots="$2"; shift 2; . "$R/tools/meshy/env.sh"; T="$(mktemp -d)"; L=()
for c in "$@"; do (cd "$R" && NODE_PATH="$(npm root -g)" COLS="${COLS:-6}" PX="${PX:-480}" timeout 240 node tools/forge/touchview.js "$T/$c.jpg" "$c" "$shots" 2>&1 | tail -1); [ -f "$T/$c.jpg" ] && L+=("$T/$c.jpg"); done
"$PY" -c 'import sys
from PIL import Image
I = [Image.open(f) for f in sys.argv[2:]]; c = Image.new("RGB", (max(i.width for i in I), sum(i.height + 4 for i in I))); y = 0
for i in I: c.paste(i, (0, y)); y += i.height + 4
c.save(sys.argv[1], quality=88); print(sys.argv[1], c.size)' "$out" "${L[@]}"; rm -r "$T"
