#!/usr/bin/env bash
# Publica el sitio estático de FjordPulse en la rama gh-pages,
# que es la fuente de GitHub Pages.
#
# Uso: ./scripts/deploy-gh-pages.sh [remote]
#   remote por defecto: origin (git@github.com:muracciolei/FjordPulse.git)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REMOTE="${1:-origin}"
STAMP="$(date '+%Y-%m-%d %H:%M')"
TMP="$(mktemp -d /tmp/fjordpulse-deploy.XXXXXX)"
trap 'rm -rf "$TMP"' EXIT

cd "$ROOT"

# Resuelve "origin" a su URL antes de entrar en el repo temporal.
if ! REMOTE_URL="$(git remote get-url "$REMOTE" 2>/dev/null)"; then
  REMOTE_URL="$REMOTE"
fi

# Copia solo lo que se publica (sin .git, .github, scripts ni README).
tar --exclude=.git --exclude=.github --exclude=scripts --exclude=README.md -cf - . | (cd "$TMP" && tar xf -)
touch "$TMP/.nojekyll"

cd "$TMP"
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="Ivan Muracciole" \
    -c user.email="105323024+muracciolei@users.noreply.github.com" \
    commit -qm "Deploy FjordPulse $STAMP"
git push -f "$REMOTE_URL" gh-pages

echo "Listo: https://muracciolei.github.io/FjordPulse/"
