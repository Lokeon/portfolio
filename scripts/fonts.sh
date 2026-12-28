#!/bin/sh
set -eu

font=public/fonts/Satoshi-Variable.woff2
[ ! -s "$font" ] || exit 0

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
curl -fsSL https://api.fontshare.com/v2/fonts/download/satoshi -o "$work/font.zip"
unzip -p "$work/font.zip" '*Satoshi-Variable.woff2' > "$work/font.woff2"
echo "e739aff9b4d02c264341d6d4872edcda28e79373aeda936f659566a1cd3eb47f  $work/font.woff2" | shasum -a 256 -c -
mkdir -p public/fonts
unzip -p "$work/font.zip" '*FFL.txt' > public/fonts/Satoshi-FFL.txt
mv "$work/font.woff2" "$font"
