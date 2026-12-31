# film.sh <hero> <prefix> <deed> <from> <to> [n]: ONE deed from sixteen sides and both shoulders, n moments, on one sheet: $LAB/sheets/<hero>/<prefix><deed>.jpg
# deeds: a clip (swing1, whirl, die ...), "Leap Attack", signature, great. Ten seconds. The owner's order: all sixteen, every single time.
. "$(dirname "$0")/env.sh"; h=$1; c="$3"; k="$2$(echo "$3" | tr -d " :'~")"; mkdir -p "$LAB/sheets/$h" "$LAB/sheets/raw/${h}_$k"
case "$c" in great) sel="skills=great_stroke";; [A-Z]*|signature) sel="skills=$(echo "$c" | tr " " "_")";; *) sel="clips=$c";; esac
bash "$R/tools/motion/lab/gate.sh" node tools/review/bench.mjs "$LAB/sheets/raw/${h}_$k" $h rows=deeds "$sel" from=$4 to=$5 n=${6:-12} round=16 z=1.2 wide=1.7 2>&1 | grep -iE "error|cannot|undefined|no such" | head -3
"$PY" "$R/tools/motion/lab/sheet.py" "$h" "$k"
