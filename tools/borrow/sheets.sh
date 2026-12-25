#!/bin/bash
# tools/borrow/sheets.sh <out prefix> <dir of GLBs> <per sheet> <cols> <cell> [names...]      what was brought, in sheets, three at a time
O=$1; D=$2; N=$3; C=$4; X=$5; shift 5; cd "$(dirname "$0")/../.."; L=("$@"); [ ${#L[@]} = 0 ] && L=($(python3 -c "
import re,sys; print(' '.join(re.findall(r\"'(w_[a-z0-9_]+)':\", open('tools/borrow/recipes.py').read())))"))
i=0; k=0; while [ $i -lt ${#L[@]} ]; do M=$(printf ",../../$D/%s" "${L[@]:$i:$N}"); node tools/review/lineup.js ${O}_$k.png "m=${M:1}&cols=$C&cell=$X&yaw=-20" & i=$((i+N)); k=$((k+1)); [ $((k%3)) = 0 ] && wait; done; wait
