#!/bin/sh
# Gera as artes dos banners em assets/img (computador 1920x720, celular 800x1000).
# Uso: sh _src/banners/render.sh   (na pasta fofurice-lacos; precisa do Edge e do ffmpeg)
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
DIR="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null || pwd)"
OUT="$(cd "$(dirname "$0")/../../assets/img" && pwd)"
TMP="${TMPDIR:-/tmp}"
for b in ${1:-natal meninas}; do
  url="file:///$(echo "$DIR/$b.html" | sed 's/ /%20/g')"
  "$E" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1920,720 --virtual-time-budget=9000 --screenshot="$TMP/bn-$b.png" "$url" 2>/dev/null
  "$E" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=800,1000 --virtual-time-budget=9000 --screenshot="$TMP/bn-$b-m.png" "$url" 2>/dev/null
  ffmpeg -y -v error -i "$TMP/bn-$b.png" -q:v 2 "$OUT/banner-$b.jpg"
  ffmpeg -y -v error -i "$TMP/bn-$b-m.png" -q:v 2 "$OUT/banner-$b-m.jpg"
  echo "ok $b"
done
