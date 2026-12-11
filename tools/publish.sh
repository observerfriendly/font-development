#!/bin/bash
# Commit, push (deploys font-development.vercel.app), wait until a marker is live, then rebuild the Mac app and laptop zip.
# Usage: tools/publish.sh "commit message" 'data-lesson="10"'
set -euo pipefail
MSG="$1"; MARKER="$2"
cd "$(dirname "$0")/.."
git add -A
git commit -qm "$MSG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin main
for _ in $(seq 1 18); do
  if curl -s https://font-development.vercel.app/index.html | grep -q "$MARKER"; then echo "site: live"; break; fi
  /bin/sleep 10
done
APPDIR="$HOME/Sites/font-development-app"
(cd "$APPDIR" && ./build.sh refresh install | grep -E "Refreshing|Installed")
grep -q "$MARKER" "$HOME/Applications/Font Development.app/Contents/Resources/Site/index.html" && echo "mac app: updated"
(cd "$APPDIR/build" && rm -f "../Font Development (laptop copy).zip" && ditto -c -k --sequesterRsrc --keepParent "Font Development.app" "../Font Development (laptop copy).zip" && echo "laptop zip: refreshed")
