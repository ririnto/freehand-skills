#!/bin/sh
set -eu
root=$(CDPATH='' cd "$(dirname "$0")" && pwd -P)
dest=${1:-"${FREEHAND_HOME:-$HOME/.freehand}/skills"}
mkdir -p "$dest"
CDPATH='' cd "$dest"
for src in "$root"/skills/*; do
  if [ "${src##*/}" = formal-verification ]; then
    continue
  fi
  link=${src##*/}
  if [ -e "$link" ] && [ ! -L "$link" ]; then
    echo "Existing skill: $PWD/$link" >&2
    exit 1
  fi
done
for src in "$root"/skills/*; do
  if [ "${src##*/}" = formal-verification ]; then
    continue
  fi
  ln -snf "$src" .
done
for legacy in formal-verification main-agent-contract subagent-context; do
  if [ -L "$legacy" ] && [ "$(readlink "$legacy")" = "$root/skills/$legacy" ]; then
    unlink "$legacy"
  fi
done
