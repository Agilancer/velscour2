# hero.sh <hero> "Deed:from:to" ...: up to three films of one hero side by side, closely (sheets b_<deed>.jpg); CLAY=1: the clay too
. "$(dirname "$0")/env.sh"; H=$1; shift
for q in "$@"; do IFS=: read d a b <<<"$q"; (timeout 100 bash tools/motion/lab/film.sh $H b_ "$d" $a $b 12 </dev/null >/dev/null 2>&1) & done
[ -n "$CLAY" ] && (timeout 100 node tools/review/bench.mjs "$LAB/clay2/$H" $H rows=clay z=1 >/dev/null 2>&1) &
wait
