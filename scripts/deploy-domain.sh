#!/bin/sh
# Publishes the copy of the site at jangarstecki.com (repository jgarstecki/jangarstecki.com, served by GitHub Pages).
# The GitHub address deploys by itself on a push to main; run this right after, so both show the same version.
set -e
cd "$(dirname "$0")/.."
SITE_BASE=/ npm run build
out=$(mktemp -d)
cp -R dist/. "$out"
echo jangarstecki.com > "$out/CNAME"
touch "$out/.nojekyll"
version=$(git rev-parse --short HEAD)
cd "$out"
git init -q -b main
git add -A
git commit -qm "Site at portfolio@$version"
git push -qf https://github.com/jgarstecki/jangarstecki.com.git main
