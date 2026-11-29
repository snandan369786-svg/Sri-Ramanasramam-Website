#!/bin/zsh
# Shrink photographs to at most 2000px on the long side and recompress large JPEGs (macOS sips).
dir=${1:-public/media/site}
find "$dir" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) | while read f; do
  w=$(sips -g pixelWidth "$f" 2>/dev/null | awk '/pixelWidth/{print $2}')
  h=$(sips -g pixelHeight "$f" 2>/dev/null | awk '/pixelHeight/{print $2}')
  [ -z "$w" ] && continue
  if [ "$w" -gt 2000 ] || [ "$h" -gt 2000 ]; then sips -Z 2000 "$f" >/dev/null 2>&1; fi
  case "$f" in
    *.jpg|*.JPG|*.jpeg|*.JPEG)
      if [ $(stat -f%z "$f") -gt 450000 ]; then sips -s formatOptions 80 "$f" >/dev/null 2>&1; fi ;;
  esac
done
