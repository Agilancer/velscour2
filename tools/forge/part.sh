#!/bin/bash
# part.sh <names...> : grips, cuts, mends and measures (see part.py). The softening at the end is kept only where it helped.
cd "$(dirname "$0")/../.."; . tools/meshy/env.sh; T=$(mktemp -d); O=$(echo "$*" | tr ' ' ',')
W() { node tools/tests/webs.mjs only=$O out=$T/$1.json > $T/$1.txt; }
W 1; $PY tools/forge/part.py grip $T/1.json; W 2; $PY tools/forge/part.py cut $T/2.json; W 3; for n in $*; do cp assets/models/$n.glb $T/; done; $PY tools/forge/mend.py $T/3.json --rings 2 --rounds 4 > /dev/null; W 4
for n in $*; do a() { v=$(grep "^$n " $T/$1.txt | awk '{print $2}'); echo ${v:-0}; }; k=mended; [ $(a 4) -ge $(a 3) ] && { cp $T/$n.glb assets/models/; k=cut; }; echo "$n: $(a 1) cm2 of web -> cut $(a 3) -> mended $(a 4), kept: $k"; done; $PY tools/forge/part.py crumbs $*; rm -r $T
