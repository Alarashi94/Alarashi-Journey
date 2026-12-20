#!/bin/sh
# Build the app from source/ and replace the published site files in the repository root.
# Keeps: .git, source/, README.md, .nojekyll and any other path listed in KEEP.
set -eu
cd "$(dirname "$0")/.."            # source/
node scripts/notices.mjs
node scripts/legal-docs.mjs
npm test
npm run build
ROOT=..
KEEP=".git source README.md LICENSE.md PRIVACY.md DISCLAIMER.md .nojekyll .gitignore"
for f in "$ROOT"/* "$ROOT"/.[!.]*; do
  [ -e "$f" ] || continue
  name=$(basename "$f")
  case " $KEEP " in *" $name "*) continue ;; esac
  rm -rf "$f"
done
cp -r dist/. "$ROOT"/
echo "Site files updated in the repository root. Review with: git -C .. status"
