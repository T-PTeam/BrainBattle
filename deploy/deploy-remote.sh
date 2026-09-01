#!/usr/bin/env bash
set -euo pipefail

REMOTE="${1:-}"
if [[ -z "$REMOTE" ]]; then
  echo "Usage: bash deploy/deploy-remote.sh root@68.183.77.29"
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

if [[ ! -f .env.production ]]; then
  echo "Create .env.production with:"
  echo "  VITE_API_URL=https://api.brainbattle.cashnova.website"
  exit 1
fi

set -a
source .env.production
set +a

npm run build

rsync -avz --delete dist/ "${REMOTE}:/var/www/brainbattle/"
rsync -avz --exclude node_modules --exclude dist --exclude .env backend/ "${REMOTE}:/opt/brainbattle/backend/"
rsync -avz deploy/ecosystem.config.cjs "${REMOTE}:/opt/brainbattle/ecosystem.config.cjs"

ssh "$REMOTE" bash -s <<'EOF'
set -euo pipefail
cd /opt/brainbattle/backend
npm ci
npm run build
npm prune --omit=dev
npm run migrate:prod
pm2 start /opt/brainbattle/ecosystem.config.cjs --update-env || pm2 restart brainbattle-api
pm2 save
pm2 startup systemd -u root --hp /root 2>/dev/null || true
EOF

echo ""
echo "Deployed to ${REMOTE}"
echo "Frontend: https://brainbattle.cashnova.website"
echo "API:      https://api.brainbattle.cashnova.website/health"
