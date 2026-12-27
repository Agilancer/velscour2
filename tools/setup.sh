#!/bin/bash
# Makes a fresh machine ready to work on Velscour 2.   bash tools/setup.sh [models]        safe to run again; about three minutes
# Node 22 and Chromium with Playwright are already in Claude's cloud machines: never install another browser.
set -e; cd "$(dirname "$0")/.."
PYV=$(command -v python3.13 || true); [ -n "$PYV" ] || { echo "python3.13 is needed: Blender's module (bpy 5.3.1) is built for it"; exit 1; }
[ -x /opt/bl/venv/bin/python ] || "$PYV" -m venv /opt/bl/venv
/opt/bl/venv/bin/pip install -q --disable-pip-version-check bpy==5.3.1 pillow scipy numpy numba scikit-image xatlas fast-simplification meshoptimizer networkx
python3 -c "import PIL, numpy" 2>/dev/null || python3 -m pip install -q pillow numpy --break-system-packages 2>/dev/null || true
command -v meshy >/dev/null || npm install -g meshy-cli@1 >/dev/null
# the first game and its three sisters: read only, never pushed to. In a cloud session attach them first (add_repo), then:
A=${SISTERS:-/home/user/agilancer}; mkdir -p "$A"; for r in velscour bm velscourtactics vesperwrithe; do [ -d "$A/$r" ] || timeout 600 git clone -q --depth 1 "https://github.com/Agilancer/$r" "$A/$r" || echo "no access to $r yet"; done
. tools/meshy/env.sh
# what the painter's hand starts from: the raw sheets of the twenty first suits. Free, from the ledger, after 'meshy auth login' with the owner's account
if [ "$1" = models ]; then "$PY" tools/meshy/meshy.py fetch $(node --input-type=module -e "import('$PWD/src/data/items.js').then(m => console.log(Object.entries(m.SUITS).map(([c, l]) => c + '_' + l[0]).join(' ')))"); fi
node tools/tests/syntax.mjs | tail -1; /opt/bl/venv/bin/python -c "import bpy, scipy, numba; print('python ok, Blender', bpy.app.version_string)"; echo "raw models: $MESHY_RAW"
