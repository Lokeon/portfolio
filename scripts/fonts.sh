#!/bin/sh
set -eu

font=public/fonts/Satoshi-Variable.woff2
license=public/fonts/Satoshi-FFL.txt
digest=e739aff9b4d02c264341d6d4872edcda28e79373aeda936f659566a1cd3eb47f

verify_font() {
    if [ ! -f "$1" ] || ! printf '%s  %s\n' "$digest" "$1" | shasum -a 256 -c -; then
        echo "Satoshi SHA-256 verification failed for $1. Refusing to use this font." >&2
        exit 1
    fi
}

verify_license() {
    if [ ! -f "$1" ] || [ ! -s "$1" ]; then
        echo "Satoshi license missing or empty at $1." >&2
        exit 1
    fi
}

if [ -e "$font" ] || [ -L "$font" ]; then
    verify_font "$font"
    verify_license "$license"
    exit 0
fi

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
curl -fsSL https://api.fontshare.com/v2/fonts/download/satoshi -o "$work/font.zip"
unzip -p "$work/font.zip" '*Satoshi-Variable.woff2' > "$work/font.woff2"
verify_font "$work/font.woff2"
unzip -p "$work/font.zip" '*FFL.txt' > "$work/license.txt"
verify_license "$work/license.txt"
mkdir -p public/fonts
mv "$work/license.txt" "$license"
mv "$work/font.woff2" "$font"
