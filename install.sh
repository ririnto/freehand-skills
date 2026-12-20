#!/bin/sh
set -eu
root=$(CDPATH='' cd "$(dirname "$0")" && pwd -P)
dest=${1:-"${FREEHAND_HOME:-$HOME/.freehand}/skills"}
mkdir -p "$dest"
for src in "$root"/skills/*; do
  if [ "${src##*/}" = formal-verification ]; then
    continue
  fi
  link="$dest/${src##*/}"
  if [ -L "$link" ] && [ "$(readlink "$link")" = "$src" ]; then
    continue
  fi
  if [ -e "$link" ] || [ -L "$link" ]; then
    echo "Existing skill: $link" >&2
    exit 1
  fi
done
for src in "$root"/skills/*; do
  if [ "${src##*/}" = formal-verification ]; then
    continue
  fi
  link="$dest/${src##*/}"
  [ -L "$link" ] || ln -s "$src" "$link"
done
legacy="$dest/formal-verification"
if [ -L "$legacy" ] && [ "$(readlink "$legacy")" = "$root/skills/formal-verification" ]; then
  unlink "$legacy"
fi
