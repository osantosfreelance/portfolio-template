#!/usr/bin/env bash
#
# Runs on the Lightsail host. Deploys the portfolio container onto the shared
# osantosfreelance-shared Docker network. Caddy routing is managed by the shared
# caddy setup (see osfree/setup), not by this script.
#
# Usage: remote-setup.sh <domain>
set -euo pipefail

DOMAIN="${1:?domain required}"
REMOTE_DIR="/opt/portfolio"
APP_ENV="/tmp/portfolio-app.env"
COMPOSE_FILE="/tmp/portfolio-docker-compose.yml"

mkdir -p "$REMOTE_DIR"
mv "$COMPOSE_FILE" "$REMOTE_DIR/docker-compose.yml"
mv "$APP_ENV" "$REMOTE_DIR/app.env"
chmod 600 "$REMOTE_DIR/app.env"

sudo docker network inspect osantosfreelance-shared >/dev/null 2>&1 \
  || sudo docker network create osantosfreelance-shared >/dev/null

cd "$REMOTE_DIR"
sudo docker compose --env-file "$REMOTE_DIR/app.env" \
  -f "$REMOTE_DIR/docker-compose.yml" up -d --remove-orphans

echo "Deployed portfolio -> portfolio-app:3000 (Caddy route managed separately)"