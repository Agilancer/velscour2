#!/bin/bash
# The critics' sheets of bodies: bash tools/review/ring.sh <folder> <name ...>
# makes <folder>/looks/<name>.jpg (front, side, back, face, sixteen steps round, from above, phone size) and <folder>/moves/<name>.jpg (walk, run, every deed in eight moments); one browser, about a minute a body; says DONE. Two side by side at most.
cd "$(dirname "$0")/../.."; . tools/meshy/env.sh; D=$1; shift; mkdir -p "$D/judge" "$D/looks" "$D/moves"; L=("$@")
for ((i = 0; i < ${#L[@]}; i += 6)); do node tools/review/judge.js "$D/judge" "${L[@]:i:6}" ring=1; done > "$D/ring.log" 2>&1
grep -h "FAILED\|errors [1-9]" "$D/ring.log"; $PY tools/review/court.py "$D/judge" "$D" ring "$@"; echo DONE
