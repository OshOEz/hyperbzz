#!/usr/bin/env bash
# Starts a Coolify deployment and waits for its end: green only on « finished », then once the application is « running:healthy ».
# What the API answers:
# - POST /applications/{uuid}/start: 200 with deployment_uuid, or 200 without it when nothing was created (one is already queued);
# - GET /deployments/{uuid}: status = queued | in_progress | finished | failed | cancelled-by-user; 404 when it does not exist, which
#   happens when the queue was full, although the start gave a deployment_uuid;
# - GET /applications/{uuid}: status = « state:health », where the health is the one of the Dockerfile's HEALTHCHECK.
# The log is public: it never shows the token, the address, the application's identifier or an answer, only the deployment's id and states.
set -euo pipefail

fail() { echo "::error::$1"; exit 1; }
for name in COOLIFY_API COOLIFY_APP_UUID COOLIFY_DEPLOY_TOKEN; do
  [ -n "${!name:-}" ] || fail "the secret $name is missing: docs/exploitation.md"
done
app="applications/$COOLIFY_APP_UUID"

# No -S: curl's own messages name the host.
api() {
  curl -fs --max-time 30 -w '%{onerror}%{stderr}curl %{exitcode}, HTTP %{http_code}\n' \
    -H "Authorization: Bearer $COOLIFY_DEPLOY_TOKEN" "${@:2}" "$COOLIFY_API/$1"
}
field() { jq -r ".$1 // empty" 2>/dev/null; }

# wait_for <path> <what> <state wanted> <states to wait through, a pattern> <seconds>
wait_for() {
  local status deadline=$((SECONDS + $5))
  while :; do
    status=$(api "$1" --retry 3 --retry-all-errors | field status) || fail "$2: its state cannot be read (look in Coolify)"
    [ "$status" != "$3" ] || return 0
    [[ $status == $4 ]] || fail "$2: « ${status:-unknown} » (look in Coolify)"
    [ "$SECONDS" -lt "$deadline" ] || fail "$2: still « ${status:-unknown} » after $5 s (look in Coolify)"
    sleep "${POLL_INTERVAL:-5}"
  done
}

# One attempt only: a second start would find the first one already queued.
id=$(api "$app/start" -X POST | field deployment_uuid) || fail 'the start got no usable answer: nothing says that a deployment runs'
[ -n "$id" ] || fail 'Coolify created no deployment: one may already be queued'
echo "deployment $id: queued"
wait_for "deployments/$id" "deployment $id" finished '@(queued|in_progress)' "${DEPLOY_TIMEOUT:-900}"
echo "deployment $id: finished"
wait_for "$app" 'the application' running:healthy '*' "${HEALTH_TIMEOUT:-120}"
echo 'the application: running:healthy'
