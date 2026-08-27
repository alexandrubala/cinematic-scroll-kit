#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/skill/cinematic-scroll"

if [[ ! -f "$SRC/SKILL.md" ]]; then
  echo "Missing skill at $SRC/SKILL.md" >&2
  exit 1
fi

install_into() {
  local dest="$1"
  mkdir -p "$(dirname "$dest")"
  rm -rf "$dest"
  cp -R "$SRC" "$dest"
  echo "Installed → $dest"
}

install_into "$HOME/.cursor/skills/cinematic-scroll"
install_into "$HOME/.claude/skills/cinematic-scroll"

echo
echo "Restart the agent session (or start a new chat) so it picks up the skill."
echo "Verify by asking: what skills do you have available?"
