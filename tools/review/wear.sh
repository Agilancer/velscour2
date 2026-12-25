#!/bin/bash
# Every armour set of a class, dressed, front and back. usage: tools/review/wear.sh <out prefix> <class> <set...>
O=$1; C=$2; shift 2; q=""; for s in "$@"; do q="$q,${C}_body~${C}_$s"; done
node tools/review/shot.js "${O}_front.png" "m=${q:1}&yaws=25&cols=$#&cell=400x640&pitch=6&zoom=1.2" & node tools/review/shot.js "${O}_back.png" "m=${q:1}&yaws=200&cols=$#&cell=400x640&pitch=6&zoom=1.2" & wait
