#!/usr/bin/env bash
# Extract a scroll-ready JPG sequence from a video.
#
# Usage:
#   ./scripts/extract-frames.sh <video> <output-dir> [options]
#
# Options:
#   --max-frames N   Target frame count (default: 120). FPS is derived from duration.
#   --fps N          Force a fixed FPS instead of auto (ignores --max-frames).
#   --width N        Output width (default: 1920).
#   --height N       Output height (default: 1080).
#   --quality N      JPG quality 2–31, lower is better (default: 3).
#   --prefix NAME    Filename prefix (default: frame).
#
# Examples:
#   ./scripts/extract-frames.sh inbox/hero.mp4 ./public/frames/hero
#   ./scripts/extract-frames.sh inbox/kitchen.mp4 ./public/frames/kitchen --max-frames 100
set -euo pipefail

usage() {
  sed -n '2,20p' "$0"
  exit 1
}

if [[ $# -lt 2 ]]; then
  usage
fi

VIDEO="$1"
OUT_DIR="$2"
shift 2

MAX_FRAMES=120
FPS=""
WIDTH=1920
HEIGHT=1080
QUALITY=3
PREFIX="frame"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --max-frames) MAX_FRAMES="$2"; shift 2 ;;
    --fps) FPS="$2"; shift 2 ;;
    --width) WIDTH="$2"; shift 2 ;;
    --height) HEIGHT="$2"; shift 2 ;;
    --quality) QUALITY="$2"; shift 2 ;;
    --prefix) PREFIX="$2"; shift 2 ;;
    -h|--help) usage ;;
    *) echo "Unknown option: $1" >&2; usage ;;
  esac
done

if [[ ! -f "$VIDEO" ]]; then
  echo "Video not found: $VIDEO" >&2
  exit 1
fi

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg is required. Install: brew install ffmpeg" >&2
  exit 1
fi

if ! command -v ffprobe >/dev/null 2>&1; then
  echo "ffprobe is required (comes with ffmpeg)." >&2
  exit 1
fi

DURATION="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VIDEO" | awk '{printf "%.4f", $1}')"
if [[ -z "$DURATION" || "$DURATION" == "N/A" ]]; then
  echo "Could not read duration from $VIDEO" >&2
  exit 1
fi

if [[ -z "$FPS" ]]; then
  FPS="$(awk -v d="$DURATION" -v m="$MAX_FRAMES" 'BEGIN {
    if (d <= 0) { print 24; exit }
    fps = m / d
    if (fps < 8) fps = 8
    if (fps > 30) fps = 30
    printf "%.4f", fps
  }')"
fi

mkdir -p "$OUT_DIR"
rm -f "$OUT_DIR"/${PREFIX}_*.jpg "$OUT_DIR"/manifest.json

# Cover-crop to target resolution so every frame fills the canvas.
FILTER="fps=${FPS},scale=${WIDTH}:${HEIGHT}:force_original_aspect_ratio=increase,crop=${WIDTH}:${HEIGHT}"

echo "Source:     $VIDEO"
echo "Duration:   ${DURATION}s"
echo "FPS:        $FPS"
echo "Size:       ${WIDTH}x${HEIGHT}"
echo "Output:     $OUT_DIR/${PREFIX}_0001.jpg …"

ffmpeg -hide_banner -loglevel error -y -i "$VIDEO" \
  -vf "$FILTER" \
  -q:v "$QUALITY" \
  "$OUT_DIR/${PREFIX}_%04d.jpg"

COUNT="$(find "$OUT_DIR" -maxdepth 1 -name "${PREFIX}_*.jpg" | wc -l | tr -d ' ')"

if [[ "$COUNT" -lt 8 ]]; then
  echo "Only extracted $COUNT frames — clip may be too short." >&2
  exit 1
fi

cat > "$OUT_DIR/manifest.json" <<EOF
{
  "source": "$(basename "$VIDEO")",
  "count": $COUNT,
  "fps": $FPS,
  "duration": $DURATION,
  "width": $WIDTH,
  "height": $HEIGHT,
  "prefix": "$PREFIX",
  "pattern": "${PREFIX}_%04d.jpg"
}
EOF

echo
echo "Done. $COUNT frames → $OUT_DIR"
echo "Set frameCount to $COUNT in site.config.ts for this sequence."
