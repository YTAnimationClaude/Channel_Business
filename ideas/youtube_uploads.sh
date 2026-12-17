#!/usr/bin/env bash
# Lists every video on this channel's YouTube, one line each, then "<n> videos":
#   UPLOAD <tab> id <tab> date (UTC; release time for a scheduled video) <tab> privacy <tab> length <tab> title
# It starts the publishing workflow in its read-only "uploads" mode and reads that run's log.
# With MODE=stats it lists the numbers instead (the autopilot's review reads them):
#   STAT <tab> id <tab> date <tab> privacy <tab> length <tab> views <tab> likes <tab> comments <tab> title
# Prints "youtube: not set up (...)" when the channel is not connected yet.
set -euo pipefail
mode="${MODE:-uploads}"
repo="${1:-$(git remote get-url origin | sed -E 's#.*github.com[:/]##; s#\.git$##; s#.*/git/##')}"
runs="repos/$repo/actions/workflows/publish.yml/runs?event=workflow_dispatch&per_page=1"
try() {  # $1 = seconds to wait for the run to finish
  local before run st="" job out
  before=$(gh api "$runs" --jq '.workflow_runs[0].id // 0') || return 1
  gh api -X POST "repos/$repo/actions/workflows/publish.yml/dispatches" -f ref=main -f "inputs[mode]=$mode" >/dev/null || return 1
  run=$before
  for _ in $(seq 1 30); do sleep 4; run=$(gh api "$runs" --jq '.workflow_runs[0].id // 0') || run=$before; [ "$run" != "$before" ] && break; done
  [ "$run" != "$before" ] || { echo "The uploads run did not start." >&2; return 1; }
  for _ in $(seq 1 $(( $1 / 5 ))); do st=$(gh api "repos/$repo/actions/runs/$run" --jq .status) || st=""; [ "$st" = completed ] && break; sleep 5; done
  [ "$st" = completed ] || { echo "The uploads run did not finish in time." >&2; return 1; }
  job=$(gh api "repos/$repo/actions/runs/$run/jobs" --jq '.jobs[0].id') || return 1
  out=$(gh api "repos/$repo/actions/jobs/$job/logs" | grep -E "UPLOAD|STAT|videos$|not set up|ERROR" | sed -E 's/^[0-9TZ:.-]+ //') || true
  [ -n "$out" ] || { echo "The uploads run printed no list." >&2; return 1; }
  printf '%s\n' "$out"
}
try 300 || { echo "Trying once more ..." >&2; sleep 30; try 900; } || { echo "Could not read the upload list." >&2; exit 1; }
