# path.sh <hero> "<deed>" <R|L> <from> <to>: where the head of that weapon is from hundredth to hundredth (x beside him, y high, z before him, in cm), its haft, its edge and its flight: finds the moment at which it crosses the foe
. "$(dirname "$0")/env.sh"; cd "$ROOT" 2>/dev/null || true
echo "== $2 $3"; node tools/tests/bites.mjs $1 "only=$2" show=$3 2>/dev/null | awk -v s="$3" -v a=$4 -v b=$5 '$1==s && $2>=a && $2<=b && $3=="head"{print $2, "x"$4,"y"$5,"z"$6," fist",$8,$9,$10," haft",$12,$13,$14," edge",$16,$17,$18," flies",$20,$21,$22,"|",$23,$24,$25,$26,$27,$28,$29,$30,$31}'
