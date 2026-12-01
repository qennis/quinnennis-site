#!/bin/bash
# Daily refresh, run on Quinn's Mac by launchd (~/Library/LaunchAgents/com.quinnennis.site-refresh.plist).
# Substack blocks GitHub's servers, so the Mac fetches the posts and pushes the snapshot;
# the push triggers the GitHub Actions build and deploy.
set -euo pipefail
cd "$(dirname "$0")"
git pull --rebase --quiet
python3 build.py
git add data/substack
if ! git diff --cached --quiet; then
  git commit --quiet -m "Refresh Substack snapshot $(date +%F)"
  git push --quiet
  echo "pushed new snapshot"
else
  echo "no changes"
fi
