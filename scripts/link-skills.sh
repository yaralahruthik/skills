#!/usr/bin/env bash
set -euo pipefail

# Dev-only: symlinks every shipped skill into the local harness skill
# directories, so a `git pull` keeps them current. Skips `in-progress/` unless
# you pass `--in-progress`, which links those too, for testing them.

REPO="$(cd "$(dirname "$0")/.." && pwd)"
SKIP=(-not -path '*/in-progress/*')
[ "${1:-}" = "--in-progress" ] && SKIP=(-type f)
DESTS=("$HOME/.claude/skills" "$HOME/.agents/skills")

# Clear links to skills this repo has since renamed or removed.
for DEST in "${DESTS[@]}"; do
  for link in "$DEST"/*; do
    if [ -L "$link" ] && [ ! -e "$link" ]; then
      case "$(readlink "$link")" in
        "$REPO"/skills/*) rm "$link" && echo "removed stale link $link" ;;
      esac
    fi
  done
done

while IFS= read -r -d '' skill_md; do
  src="$(dirname "$skill_md")"
  name="$(basename "$src")"
  for DEST in "${DESTS[@]}"; do
    mkdir -p "$DEST"
    target="$DEST/$name"
    if [ -e "$target" ] && [ ! -L "$target" ]; then
      echo "skip $target: exists and is not a symlink" >&2
      continue
    fi
    ln -sfn "$src" "$target"
    echo "linked $name -> $target"
  done
done < <(find "$REPO/skills" -name SKILL.md "${SKIP[@]}" -print0)
