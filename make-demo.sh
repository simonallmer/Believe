#!/bin/bash
# Builds Free Play (the DEMO edition) into "Believe Demo/" (its own git checkout of Believe-Demo, ignored here).
# Players see it as "Free Play"; the folder, repo and DEMO flag keep their old names so links and deploys don't break.
# Run it after every change to the game, then commit and push both folders.
#   demo = the app in this folder as it stands (index.html, css, src, assets), with src/edition.js set to DEMO = true:
#          up to four players, and a sign pointing to Arcade (eight players, Believe Objects).
set -e
cd "$(dirname "$0")"
OUT="Believe Demo"
mkdir -p "$OUT"
# Only the app goes in; everything else in the demo folder is removed, except its git files and the blueprint.
rsync -a --delete \
  --filter='- .DS_Store' \
  --filter='P /.git' --filter='P /.gitignore' --filter='P /.nojekyll' --filter='P /demo_version_blueprint.md' \
  --filter='+ /index.html' --filter='+ /css/***' --filter='+ /src/***' --filter='+ /assets/***' \
  --filter='H *' \
  ./ "$OUT/"

sed -i '' 's/^const DEMO = false;/const DEMO = true;/' "$OUT/src/edition.js"
grep -q '^const DEMO = true;' "$OUT/src/edition.js"

printf '.DS_Store\n' > "$OUT/.gitignore"
touch "$OUT/.nojekyll"
cat > "$OUT/README.md" <<'TXT'
# Believe · Free Play

Free Play of Believe, the storytelling card game by Simon Allmer: the full deck in five languages, for up to four players, no time limit.
Tables of up to eight players and Believe Objects, a different game with new cards, are only on Arcade:
[About Arcade](https://simonallmer.com/aboutarcade) · [Subscribe](https://simonallmer.com/subscribe)

This folder is generated from the full game by `make-demo.sh`. Do not edit it by hand.
TXT
echo "Free Play built in: $OUT"
