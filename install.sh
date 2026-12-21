#!/bin/sh
set -eu
root=$(CDPATH='' cd "$(dirname "$0")" && pwd -P)
dest=${1:-"${FREEHAND_HOME:-$HOME/.freehand}/skills"}
mkdir -p "$dest"
CDPATH='' cd "$dest"
for src in "$root"/skills/*; do
  link=${src##*/}
  if [ -e "$link" ] && [ ! -L "$link" ]; then
    echo "Existing skill: $PWD/$link" >&2
    exit 1
  fi
done
ln -snf "$root"/skills/* .
if [ "$#" -eq 0 ]; then
  for link in ./* ./.[!.]* ./..?*; do
    if [ -L "$link" ] && [ ! -e "$link" ]; then
      unlink "$link"
    fi
  done
fi
