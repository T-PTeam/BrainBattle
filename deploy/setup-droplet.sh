#!/usr/bin/env bash
set -euo pipefail

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
  echo "Run as root: sudo bash deploy/setup-droplet.sh"
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive

apt-get update
apt-get install -y nginx postgresql postgresql-contrib certbot python3-certbot-nginx curl git

if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

npm install -g pm2

sudo -u postgres psql -tc "SELECT 1 FROM pg_database WHERE datname = 'brainbattle'" | grep -q 1 \
  || sudo -u postgres createdb brainbattle

mkdir -p /var/www/brainbattle
mkdir -p /opt/brainbattle/backend
chown -R www-data:www-data /var/www/brainbattle

cp deploy/nginx/brainbattle.conf /etc/nginx/sites-available/brainbattle
ln -sf /etc/nginx/sites-available/brainbattle /etc/nginx/sites-enabled/brainbattle
rm -f /etc/nginx/sites-enabled/default

nginx -t
systemctl enable nginx
systemctl restart nginx

ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo ""
echo "Droplet base setup done."
echo "Next:"
echo "  1. Set DNS A records for brainbattle.cashnova.website and api.brainbattle.cashnova.website -> $(curl -s ifconfig.me 2>/dev/null || echo 'YOUR_DROPLET_IP')"
echo "  2. Copy backend/.env to /opt/brainbattle/backend/.env and set JWT_SECRET + DATABASE_URL"
echo "  3. Run: bash deploy/deploy-remote.sh root@YOUR_DROPLET_IP"
echo "  4. Run: certbot --nginx -d brainbattle.cashnova.website -d api.brainbattle.cashnova.website"
