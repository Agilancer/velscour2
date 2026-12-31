# suite.sh <hero>: every test of one hero that needs no browser, five lanes side by side, four minutes: $LAB/tf/<hero>/<name>.txt, one line each in $LAB/tf/<hero>.sum
. "$(dirname "$0")/env.sh"; h=$1; T="$LAB/tf/$h"; mkdir -p "$T"
r() { n=$1; f=$2; shift 2; node tools/tests/$f.mjs "$@" > "$T/$n.txt" 2>"$T/$n.err"; echo "exit $?" >> "$T/$n.txt"; }
( r flesh flesh $h; r syntax syntax; r style style; r poses poses $h blows=1 faces=1; r feet feet $h ) &
( r clash clash $h wait=60; r human human $h skills=1; r stance stance $h; r wrists wrists $h; r hilt elbows $h ) &
( r inside inside $h skills=1; r home home $h all=1; r whips whips $h; r twins twins $h; r fallen fallen $h; r faces faces $h ) &
( r jerk1 jerk $h part=1/2; r landed landed $h; r glide glide $h; r glide_s glide $h skills=1; r ankles ankles $h; r seams seams $h; r weight weight $h; r weight_s weight $h skills=1 ) &
( r jerk2 jerk $h part=2/2; r stowed stowed $h; r hafts hafts $h; r hops hops $h; r bites bites $h; r covered covered $h; r surge surge $h; r rigid rigid $h; r arrives arrives $h skills=1; r shiver shiver $h; r flinch flinch $h; r struck struck $h; r limp limp $h; r pace pace $h; r upright upright $h; r folded folded $h; r sense sense $h; r whole whole $h; r edges edges skills=1; r unique unique $h --all ) &
wait; for f in "$T"/*.txt; do printf '%-9s %s | %s\n' "$(basename "$f" .txt)" "$(tail -1 "$f")" "$(tail -2 "$f" | head -1 | cut -c1-230)"; done > "$LAB/tf/$h.sum"; echo done

grep -v "^[a-z_0-9]* *exit 0" "$LAB/tf/$h.sum" | cut -c1-260
