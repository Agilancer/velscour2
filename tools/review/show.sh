#!/bin/sh
# tools/review/show.sh out.png "cols=8&cell=400x560" name ...      names are looked for in the newest places first: finished borrowed ones, grafts, the game's own
o=$1; q=$2; shift 2; m=""
for n in "$@"; do case $n in w_*) ;; *) n=w_$n;; esac; for d in tools/tests/out/fin tools/tests/out/graft2 assets/models; do [ -f $d/$n.glb ] && { m="$m,../../$d/$n"; break; }; done; done
node tools/review/rack.js "$o" "m=${m#,}&yaw=-20&$q"
