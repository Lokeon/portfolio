#!/bin/sh
set -eu

version=8.30.1
archive="gitleaks_${version}_linux_x64.tar.gz"
digest=551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb

if [ "$(git rev-parse --is-shallow-repository)" != false ]; then
    echo "Secret scanning requires a full Git checkout." >&2
    exit 1
fi

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
curl -fsSL "https://github.com/gitleaks/gitleaks/releases/download/v$version/$archive" -o "$work/$archive"
printf '%s  %s\n' "$digest" "$work/$archive" | sha256sum --check -
tar -xzf "$work/$archive" -C "$work" gitleaks

# Compare each merge with every parent, including changes made during resolution.
"$work/gitleaks" git --redact=100 --exit-code=2 \
    --log-opts="--full-history --diff-merges=separate HEAD" .
