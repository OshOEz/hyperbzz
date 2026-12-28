#!/bin/sh
# Builds a route, and starts again when the service of the IGN fails for a moment. Run it from the tree of the route, in the background:
#   sh <kit>/docs/carto/outils/fabriquer.sh dieppe-rouen ligne --controle      then: … dieppe-rouen carreaux
# Everything is told in fabrique/bruts/tmp/<what>.log. What is already built is kept: the same command goes on after a cut.
# Any other failure stops at once: a refused drawing, a hole in the relief, a 429.
id=$1 what=$2; shift 2
export TMPDIR="$PWD/fabrique/bruts/tmp"; mkdir -p "$TMPDIR"; log=$TMPDIR/$what.log
for try in 1 2 3 4 5; do
  echo "START $(date '+%F %T') $id $what, try $try" > "$log"
  python3 -u fabrique/make.py "$what" "$id" "$@" >> "$log" 2>&1; code=$?
  echo "END $(date '+%F %T') code $code" >> "$log"
  [ $code = 0 ] && break
  tail -4 "$log" | grep -qE 'HTTP Error 5|timed out|URLError|IncompleteRead|RemoteDisconnected|Connection reset' || break
  sleep 60
done
tail -8 "$log"
exit $code
