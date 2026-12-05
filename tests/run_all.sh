#!/bin/sh
# Usage: sh tests/run_all.sh NEW.html [OLD.html]
# Full check before any release: smoke (2 game years, invariants, save/load, fixtures, speed),
# browser screens on phone + desktop, and (if OLD given) a same-seed comparison against the previous version.
set -e;D=$(dirname "$0");NEW=$1;OLD=$2
node "$D/smoke.js" "$NEW"
python3 "$D/browser.py" "$NEW"
node "$D/feature22.js" "$NEW" 28
node "$D/feature23.js" "$NEW" 28
if [ -n "$OLD" ]; then node "$D/compare.js" "$OLD" "$NEW"; fi
