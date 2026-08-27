#!/usr/bin/env bash
# Extract every video in inbox/ into public/frames/<stem>/
#
# Optional mapping file inbox/map.txt:
#   hero.mp4        hero
#   kitchen.mp4     kitchen
#
# Without a map, the filename stem is used as the folder name.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
INBOX="$ROOT/inbox"
OUT_ROOT="${1:-$ROOT/public/frames}"
EXTRACT="$ROOT/scripts/extract-frames.sh"

shopt -s nullglob
videos=("$INBOX"/*.mp4 "$INBOX"/*.mov "$INBOX"/*.webm "$INBOX"/*.mkv)

if [[ ${#videos[@]} -eq 0 ]]; then
  echo "No videos in $INBOX" >&2
  echo "Drop .mp4 / .mov files there first." >&2
  exit 1
fi

lookup_dir() {
  local file="$1"
  local map="$INBOX/map.txt"
  if [[ -f "$map" ]]; then
    local mapped
    mapped="$(awk -v f="$file" '$1==f { print $2; exit }' "$map")"
    if [[ -n "${mapped:-}" ]]; then
      echo "$mapped"
      return
    fi
  fi
  echo "${file%.*}"
}

for path in "${videos[@]}"; do
  [[ -e "$path" ]] || continue
  base="$(basename "$path")"
  dir="$(lookup_dir "$base")"
  echo "=== $base → public/frames/$dir ==="
  "$EXTRACT" "$path" "$OUT_ROOT/$dir"
  echo
done
