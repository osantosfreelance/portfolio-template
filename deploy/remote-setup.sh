#!/usr/bin/env bash
#
# Runs on the Lightsail host. Deploys the portfolio container onto the shared
# create-me-shared Docker network and adds a Caddy route for the given domain.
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

sudo docker network inspect create-me-shared >/dev/null 2>&1 \
  || sudo docker network create create-me-shared >/dev/null

cd "$REMOTE_DIR"
sudo docker compose --env-file "$REMOTE_DIR/app.env" \
  -f "$REMOTE_DIR/docker-compose.yml" up -d --remove-orphans

CADDY_FILE="/opt/chord-assistant/Caddyfile"
if ! grep -qF "$DOMAIN" "$CADDY_FILE"; then
  cat >> "$CADDY_FILE" <<EOF

$DOMAIN {
    encode gzip
    reverse_proxy portfolio-app:3000
}
EOF
fi

CADDY_ID="$(sudo docker compose -f /opt/chord-assistant/docker-compose.prod.yml ps -q caddy | head -n1)"
if [ -z "$CADDY_ID" ]; then
  echo "Could not find the chord-assistant Caddy container" >&2
  exit 1
fi

sudo docker exec "$CADDY_ID" caddy validate --config /etc/caddy/Caddyfile
sudo docker exec "$CADDY_ID" caddy reload --config /etc/caddy/Caddyfile

echo "Deployed $DOMAIN -> portfolio-app:3000 and reloaded Caddy"