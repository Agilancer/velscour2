# film9.sh <hero>: every deed from eight sides and from above (sheets k_<deed>.jpg), four lanes, then stand, walk and run, armed and at peace (f_*.jpg); prints how many sheets are new. Some minutes: run it in the background
. "$(dirname "$0")/env.sh"; export PYTHONUTF8=1; H=$1; L="$LAB/list9_$H.txt"; node tools/motion/lab/deeds.mjs $H 2>/dev/null | sort -u > "$L"; wc -l < "$L"; touch "$LAB/mark9_$H"
lane() { awk -v i=$1 'NR%4==i' "$L" | while IFS='|' read -r n d; do to=$(awk -v d=$d 'BEGIN{printf "%.2f", d+.05}'); bash tools/motion/lab/film.sh $H k_ "$n" 0 $to 12 < /dev/null > /dev/null 2>&1; done; }
lane 0 & lane 1 & lane 2 & lane 3 & wait
for w in stand walk run; do for p in "" peace; do k=f_$p$w; mkdir -p "$LAB/sheets/raw/${H}_$k"; bash tools/motion/lab/gate.sh node tools/review/bench.mjs "$LAB/sheets/raw/${H}_$k" $H rows=ways ways=$w ${p:+peace=1} round=9 n=12 z=1.2 > /dev/null 2>&1; "$PY" tools/motion/lab/sheet.py $H $k; done & done; wait
find "$LAB/sheets/$H" -name '*.jpg' -newer "$LAB/mark9_$H" | wc -l
