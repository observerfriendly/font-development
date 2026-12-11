# Laptop sync

Keeps the course repos (font-development, font-engineering-lab, font-development-app) in sync on another Mac.

1. `gh auth login` (once; two of the repos are private)
2. Download and run: `curl -fsSL https://raw.githubusercontent.com/observerfriendly/font-development/main/tools/laptop-sync/install.sh -o install.sh && zsh install.sh`

Pulls every 30 minutes and at login (fast-forward only; repos with uncommitted changes are skipped). Commits on that Mac auto-push.
Log: `~/Library/Logs/course-sync.log`. Undo: `zsh install.sh --uninstall`.
