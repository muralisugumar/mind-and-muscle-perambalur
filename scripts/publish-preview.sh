#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
test "$(git branch --show-current)" = main
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
remote=$(git remote get-url origin)
git init -q -b gh-pages "$tmp"
git -C "$tmp" remote add origin "$remote"
if git show-ref --quiet --verify refs/remotes/origin/gh-pages; then
  git -C "$tmp" fetch -q origin gh-pages
  git -C "$tmp" update-ref refs/heads/gh-pages FETCH_HEAD
fi
git archive HEAD -- '*.html' assets licenses CREDITS.md | tar -xf - -C "$tmp"
touch "$tmp/.nojekyll"
python3 - "$tmp" <<'PY'
from pathlib import Path
import sys,re
for p in Path(sys.argv[1]).glob('*.html'):
    s=p.read_text().replace('content="index,follow,max-image-preview:large"', 'content="noindex,nofollow"')
    if 'name="robots" content="noindex,nofollow"' not in s:
        raise SystemExit('Missing preview robots directive in '+p.name)
    s=re.sub(r'(<meta (?:property="og:(?:url|image)"|name="twitter:image") content=")https://mindandmuscle.in/',r'\1https://muralisugumar.github.io/mind-and-muscle-perambalur/',s)
    p.write_text(s)
PY
git -C "$tmp" add -A
git -C "$tmp" diff --cached --quiet && exit 0
git -C "$tmp" -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" commit -qm "Publish preview of $(git rev-parse --short HEAD)"
git -C "$tmp" push origin gh-pages
git fetch origin gh-pages:refs/remotes/origin/gh-pages
