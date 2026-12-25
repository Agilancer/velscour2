#!/bin/bash
# Contact sheets for the critics: every angle, clay, game camera. usage: tools/review/sheets.sh <outdir> model...
O=$1; shift; mkdir -p "$O"
one() { m=$1; O=$2
  node tools/review/shot.js "$O/$m.png" "m=$m&yaws=20,-35,90,200&cols=4&cell=560x760&pitch=8&zoom=1.18" >/dev/null
  node tools/review/shot.js "$O/${m}_detail.png" "m=$m&yaws=15,-40,160&cols=3&cell=560x560&pitch=12&focus=.80&zoom=2.4" >/dev/null
  node tools/review/shot.js "$O/${m}_game.png" "m=$m&yaws=45,-20,135,225&cols=4&cell=300x300&pitch=50&zoom=.8" >/dev/null
  node tools/review/shot.js "$O/${m}_clay.png" "m=$m&yaws=20,110,200&cols=3&cell=480x640&pitch=8&view=clay&zoom=1.15" >/dev/null; }
export -f one; printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'one {} '"$O"
