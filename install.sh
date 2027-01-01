#!/bin/sh
set -eu
root=$(CDPATH='' cd "$(dirname "$0")" && pwd -P)
action=install
if [ "${1-}" = --uninstall ]; then
  action=uninstall
  shift
fi
if [ "$#" -gt 1 ] || [ -z "${1-default}" ]; then
  echo "Usage: $0 [--uninstall] [destination]" >&2
  exit 2
fi
dest=${1:-"${FREEHAND_HOME:-$HOME/.freehand}/skills"}
if [ "$action" = install ]; then
  mkdir -p "$dest"
elif [ ! -e "$dest" ]; then
  exit 0
fi
CDPATH='' cd "$dest"
if [ "$action" = install ]; then
  for src in "$root"/skills/*; do
    link=${src##*/}
    if [ -e "$link" ] && [ ! -L "$link" ]; then
      echo "Existing skill: $PWD/$link" >&2
      exit 1
    fi
  done
  ln -snf "$root"/skills/* .
fi
for link in ./*; do
  if [ -L "$link" ] && { [ "$action" = uninstall ] || [ ! -e "$link" ]; } &&
     [ "$(readlink "$link")" = "$root/skills/${link#./}" ]; then
    unlink "$link"
  fi
done
