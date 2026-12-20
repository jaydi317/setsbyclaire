#!/bin/bash
# Re-upload Claire's site to setsbyclaire.com.
# Copies everything in ../site/ into this repo (keeping CNAME, robots.txt, .nojekyll),
# then commits and pushes. GitHub Pages updates the live site in about a minute.
set -e
cd "$(dirname "$0")"
git pull -q --ff-only origin main
rsync -a --delete \
  --exclude '.git' --exclude 'CNAME' --exclude 'robots.txt' --exclude '.nojekyll' \
  --exclude 'publish.sh' --exclude 'README.md' --exclude '.DS_Store' \
  --exclude '/a/' --exclude '/b/' --exclude '/c/' \
  ../site/ ./
# Home page = Claire's chosen website (mock-up 1, Bubblegum). Pick page stays at /pick/, scripts at /record/.
sed -E -e 's#\.\./(img|cartoon|brand|favicon|shots|pick|dad|record|movie)#/\1#g' \
       -e 's#href="polish\.css"#href="/d/polish.css"#' -e 's#src="studio\.js"#src="/d/studio.js"#' -e 's#src="magic\.js"#src="/d/magic.js"#' \
       d/index.html > index.html
git add -A
if git diff --cached --quiet; then echo "Nothing changed."; exit 0; fi
git commit -q -m "${1:-Update site}"
git push -q origin main
echo "Pushed. Live at https://setsbyclaire.com/ in about a minute."
