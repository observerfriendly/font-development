#!/bin/zsh
# One-time setup on another Mac: install the Font Development app, clone the three course repos and keep them in sync.
# Safe to run again: existing repos are kept, the app is replaced with the latest.
#   - every 30 minutes (and at login) each repo pulls from GitHub (fast-forward only, never overwrites local work)
#   - every commit made on this Mac is pushed automatically
# Run:  zsh install.sh        Undo:  zsh install.sh --uninstall
set -e
BASE=~/Claude/Projects
REPOS=(font-development font-engineering-lab font-development-app)
LABEL=com.observerfriendly.course-sync
PLIST=~/Library/LaunchAgents/$LABEL.plist
SYNC=~/.local/bin/course-sync

if [[ "$1" == "--uninstall" ]]; then
  launchctl bootout gui/$(id -u)/$LABEL 2>/dev/null || true
  rm -f $PLIST $SYNC; echo "Removed auto-sync (repos left in place)."; exit 0
fi

command -v gh >/dev/null && gh auth status >/dev/null 2>&1 || { echo "First run: gh auth login   (the video and app repos are private)"; exit 1; }
mkdir -p $BASE ~/.local/bin ~/Library/LaunchAgents
for r in $REPOS; do
  [[ -d $BASE/$r/.git ]] || gh repo clone observerfriendly/$r $BASE/$r
  cat > $BASE/$r/.git/hooks/post-commit <<'HOOK'
#!/bin/sh
[ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] || exit 0
( git push origin main >> "$(git rev-parse --git-dir)/auto-push.log" 2>&1 || echo "$(date) push failed" >> "$(git rev-parse --git-dir)/auto-push.log" ) &
HOOK
  chmod +x $BASE/$r/.git/hooks/post-commit
done

cat > $SYNC <<SCRIPT
#!/bin/zsh
# Pull each course repo; skip any with uncommitted changes so nothing is ever overwritten.
for r in ${REPOS[*]}; do
  d=$BASE/\$r; [[ -d \$d/.git ]] || continue
  cd \$d
  if [[ -n "\$(git status --porcelain --untracked-files=no)" ]]; then echo "\$(date) \$r: local changes, skipped"; continue; fi
  git pull --ff-only --quiet origin main && echo "\$(date) \$r: \$(git rev-parse --short HEAD)" || echo "\$(date) \$r: pull failed"
done >> ~/Library/Logs/course-sync.log 2>&1
SCRIPT
chmod +x $SYNC

cat > $PLIST <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key><array><string>/bin/zsh</string><string>$SYNC</string></array>
  <key>StartInterval</key><integer>1800</integer>
  <key>RunAtLoad</key><true/>
</dict></plist>
PL
launchctl bootout gui/$(id -u)/$LABEL 2>/dev/null || true
launchctl bootstrap gui/$(id -u) $PLIST
# Install the Font Development app (its lessons update themselves on launch).
TMP=$(mktemp -d)
gh release download app-latest -R observerfriendly/font-development-app -p '*.zip' -D $TMP --clobber
mkdir -p ~/Applications && rm -rf ~/Applications/"Font Development.app"
ditto -x -k $TMP/*.zip ~/Applications/ && rm -rf $TMP
echo "Installed: ~/Applications/Font Development.app"
open ~/Applications/"Font Development.app"

echo "Done. Repos in $BASE pull every 30 min; log: ~/Library/Logs/course-sync.log"
echo "Open the app any time with Spotlight (Cmd+Space, type: Font Development)."
