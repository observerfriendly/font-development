#!/bin/bash
# Commit, push (deploys font-development.vercel.app), wait until a marker is live, then rebuild the Mac app and laptop zip.
# Usage: tools/publish.sh "commit message" 'data-lesson="10"'
set -euo pipefail
MSG="$1"; MARKER="$2"
cd "$(dirname "$0")/.."
# Stamp app.js/styles.css links so browsers and the Mac app never mix a new page with old cached code.
V=$(date +%s); sed -i '' -E "s/(app\.js|styles\.css)\?v=[0-9]+/\1?v=$V/g" index.html
git add -A
git commit -qm "$MSG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin main 2>/dev/null || true   # the post-commit hook may have pushed already
git fetch -q origin && [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { echo "push failed"; exit 1; }
for _ in $(seq 1 18); do
  if curl -s https://font-development.vercel.app/index.html | grep -q "$MARKER"; then echo "site: live"; break; fi
  /bin/sleep 10
done
APPDIR="$HOME/Sites/font-development-app"
(cd "$APPDIR" && ./build.sh refresh install | grep -E "Refreshing|Installed")
grep -q "$MARKER" "$HOME/Applications/Font Development.app/Contents/Resources/Site/index.html" && echo "mac app: updated"
(cd "$APPDIR/build" && rm -f "../Font Development (laptop copy).zip" && ditto -c -k --sequesterRsrc --keepParent "Font Development.app" "../Font Development (laptop copy).zip" && echo "laptop zip: refreshed")
