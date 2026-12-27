#!/usr/bin/env bash
# Starts a Coolify deployment and waits for its end: green only on « finished », then once the site serves the commit of this run.
# What the API answers:
# - POST /applications/{uuid}/start: 200 with deployment_uuid, or 200 without it when nothing was created (one is already queued);
# - GET /deployments/{uuid}: status = queued | in_progress | finished | failed | cancelled-by-user; 404 when it does not exist, which
#   happens when the queue was full, although the start gave a deployment_uuid;
# - GET /applications/{uuid}: its status comes late, and could still be the one of the version before. The game itself is asked instead.
# The log is public: it never shows the token, an address, the application's identifier or an answer, only the deployment's id and states.
set -euo pipefail

fail() { echo "::error::$1"; exit 1; }
for name in COOLIFY_API COOLIFY_APP_UUID COOLIFY_DEPLOY_TOKEN HYPERBZZ_URL; do
  [ -n "${!name:-}" ] || fail "the secret $name is missing: docs/exploitation.md"
done
interval=${POLL_INTERVAL:-5}

# No -S: curl's own messages name the host.
api() {
  curl -fs --max-time 30 -w '%{onerror}%{stderr}curl %{exitcode}, HTTP %{http_code}\n' \
    -H "Authorization: Bearer $COOLIFY_DEPLOY_TOKEN" "${@:2}" "$COOLIFY_API/$1"
}
field() { jq -r ".$1 // empty" 2>/dev/null; }

# One attempt only: a second start would find the first one already queued.
id=$(api "applications/$COOLIFY_APP_UUID/start" -X POST | field deployment_uuid) || fail 'the start got no usable answer: nothing says that a deployment runs'
[ -n "$id" ] || fail 'Coolify created no deployment: one may already be queued'
echo "deployment $id: queued"

timeout=${DEPLOY_TIMEOUT:-900} deadline=$((SECONDS + ${DEPLOY_TIMEOUT:-900}))
while :; do
  status=$(api "deployments/$id" --retry 3 --retry-all-errors | field status) || fail "deployment $id: its state cannot be read (look in Coolify)"
  case "$status" in
    finished) break ;;
    queued | in_progress) ;;
    *) fail "deployment $id: « ${status:-unknown} » (look in Coolify)" ;;
  esac
  [ "$SECONDS" -lt "$deadline" ] || fail "deployment $id: still « $status » after $timeout s (it goes on in Coolify)"
  sleep "$interval"
done
echo "deployment $id: finished"

# The token stays out of this request. No answer at all is normal while the container is replaced.
timeout=${VERSION_TIMEOUT:-180} deadline=$((SECONDS + ${VERSION_TIMEOUT:-180}))
while :; do
  served=$(curl -fs --max-time 10 "$HYPERBZZ_URL/api/version" | field commit) || served=''
  [ "$served" != "$GITHUB_SHA" ] || break
  [[ $served =~ ^[0-9a-f]{40}$ ]] || served='no commit'
  [ "$SECONDS" -lt "$deadline" ] || fail "the site still serves « $served » after $timeout s, not $GITHUB_SHA (look at the application's logs in Coolify)"
  sleep "$interval"
done
echo "the site serves $GITHUB_SHA"
