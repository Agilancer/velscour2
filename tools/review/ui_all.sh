#!/bin/bash
# Every screen of the interface at all four sizes, two browsers at a time, and what ui.js found wrong at the end.   bash tools/review/ui_all.sh <outdir> [class]   (8 to 12 minutes; start it in the background)
D=$(cd "$(dirname "$0")" && pwd); O=${1:?outdir}; C=${2:-vampire}; mkdir -p "$O"
lane() { for s in $1; do for g in fight,ask,boss,stagger,dead,doors skills,tree,map,options,book,row,bag shop,title,hall; do timeout 900 node "$D/ui.js" "$O" size=$s class=$C only=$g; done; done; }
lane "390x844 844x390" > "$O/a.log" 2>&1 & lane "1280x720 390x664" > "$O/b.log" 2>&1 & wait; cat "$O/a.log" "$O/b.log"; ! grep -hE ': [1-9][0-9]* wrong| [1-9][0-9]* errors' "$O/a.log" "$O/b.log"
