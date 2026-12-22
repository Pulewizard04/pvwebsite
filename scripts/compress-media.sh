#!/usr/bin/env bash
# Compress heavy media in /public for deployment.
#
#   bash scripts/compress-media.sh
#
# - Videos over 1 MB: H.264 (plays everywhere), long side capped at 1280px,
#   max 30fps, CRF 26, AAC 96k audio (kept only if present), faststart for streaming.
#   A new file replaces the original only when it is smaller.
# - PNG images: converted to WebP (quality 82); the code points at .webp files.
# - Every original is moved to /media-originals (git- and vercel-ignored), never deleted.
#
# Safe to re-run: files already processed (backup exists) are skipped.
set -euo pipefail
cd "$(dirname "$0")/.."

BACKUP=media-originals
VIDEO_MIN_BYTES=$((1024 * 1024))

backup() { mkdir -p "$BACKUP/$(dirname "$1")"; mv "$1" "$BACKUP/$1"; }
size() { stat -c %s "$1"; }
mb() { awk "BEGIN { printf \"%.1f\", $1 / 1048576 }"; }

echo "== Videos"
mapfile -t videos < <(find public -type f -iname '*.mp4' ! -name '*.tmp.mp4' | sort)
for f in "${videos[@]}"; do
  [ -e "$BACKUP/$f" ] && { echo "skip (done)  $f"; continue; }
  before=$(size "$f")
  [ "$before" -lt "$VIDEO_MIN_BYTES" ] && continue
  tmp="${f%.mp4}.tmp.mp4"
  ffmpeg -nostdin -loglevel error -y -i "$f" \
    -map 0:v:0 -map '0:a:0?' \
    -vf "scale='if(gte(iw,ih),min(1280,iw),-2)':'if(gte(iw,ih),-2,min(1280,ih))'" -fpsmax 30 \
    -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p \
    -c:a aac -b:a 96k -ac 2 \
    -movflags +faststart "$tmp"
  after=$(size "$tmp")
  if [ "$after" -lt "$before" ]; then
    backup "$f"; mv "$tmp" "$f"
    echo "$(mb "$before") MB -> $(mb "$after") MB  $f"
  else
    rm -f "$tmp"; echo "kept original (already efficient)  $f"
  fi
done

echo "== Images"
mapfile -t images < <(find public -type f -iname '*.png' | sort)
for f in "${images[@]}"; do
  out="${f%.*}.webp"
  [ -e "$out" ] && { echo "skip (done)  $f"; continue; }
  before=$(size "$f")
  ffmpeg -nostdin -loglevel error -y -i "$f" -vf "scale='min(1920,iw)':-2" -c:v libwebp -quality 82 -compression_level 6 "$out"
  backup "$f"
  echo "$(mb "$before") MB -> $(mb "$(size "$out")") MB  $out"
done

echo "== Done. public is now $(du -sh public | cut -f1)"
