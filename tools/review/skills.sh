#!/bin/bash
# Films every skill of a class, three pictures at a time: tools/review/skills.sh paladin [zoom] [more key=value ...]
cd "$(dirname "$0")/../.."; c=${1:-paladin}; z=${2:-.72}; shift 2 2>/dev/null
for a in "0-11" "12-23 tag=b" "24-35 tag=c"; do node tools/review/skills.js class=$c skills=$a zoom=$z cell=330x260 "$@" & done; wait
