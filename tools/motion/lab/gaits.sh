# gaits.sh <hero>: stand, walk and run, armed and at peace, eighteen views on one sheet each: $LAB/sheets/<hero>/f_<what>.jpg
. "$(dirname "$0")/env.sh"; h=$1; mkdir -p "$LAB/sheets/$h"
one() { bash "$R/tools/motion/lab/gate.sh" node tools/review/bench.mjs "$LAB/sheets/raw/${h}_f_$1" $h rows=ways round=16 ways=$2 n=12 wide=1.3 $3 2>&1 | grep -iE "error|cannot|undefined" | head -3; "$PY" "$R/tools/motion/lab/sheet.py" "$h" "f_$1"; }
one stand stand & one walk walk & wait; one run run & one peace run peace=1 & wait; one peacestand stand peace=1 & one peacewalk walk peace=1 & wait
