#!/usr/bin/env bash
#
# Deploy the portfolio to the shared AWS Lightsail instance.
#
#   LIGHTSAIL_HOST=13.233.40.152 SSH_KEY_PATH=~/.ssh/key.pem ./deploy/deploy.sh
#
# If LIGHTSAIL_HOST is unset, the instance is looked up with the AWS CLI using
# INSTANCE_NAME. The image is built for linux/amd64 (the Lightsail instance's
# architecture), loaded on the host, and started behind the existing Caddy.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

INSTANCE_NAME="${INSTANCE_NAME:-osfree-demo}"
SSH_USER="${SSH_USER:-ubuntu}"
SSH_KEY_PATH="${SSH_KEY_PATH:-}"
DOMAIN="${DOMAIN:-me.oscore-app.com}"
IMAGE="${IMAGE:-osantos-portfolio:latest}"
PLATFORM="${PLATFORM:-linux/amd64}"
SKIP_BUILD="${SKIP_BUILD:-false}"
GA_ID="${NEXT_PUBLIC_GA_ID:-}"

log() { printf '\033[1;34m==>\033[0m %s\n' "$*"; }
warn() { printf 'warn: %s\n' "$*" >&2; }
die() { printf 'error: %s\n' "$*" >&2; exit 1; }

need() { command -v "$1" >/dev/null 2>&1 || die "missing required command: $1"; }

need docker
need ssh
need scp

if [[ -z "$SSH_KEY_PATH" ]]; then
    die "SSH_KEY_PATH is not set (for example ~/.ssh/LightsailDefaultKey-ap-south-1.pem)"
fi
[[ -f "$SSH_KEY_PATH" ]] || die "SSH key not found: $SSH_KEY_PATH"

if [[ -z "$LIGHTSAIL_HOST" ]]; then
    need aws
    LIGHTSAIL_HOST="$(aws lightsail get-instance \
        --instance-name "$INSTANCE_NAME" \
        --query 'instance.publicIpAddress' --output text)"
    [[ -n "$LIGHTSAIL_HOST" && "$LIGHTSAIL_HOST" != "None" ]] \
        || die "could not resolve the public IP for $INSTANCE_NAME"
fi
log "instance: $LIGHTSAIL_HOST"

if [[ -z "$GA_ID" ]]; then
    if [[ -f "$REPO_ROOT/.env.local" ]]; then
        GA_ID="$(
          grep -E '^\s*NEXT_PUBLIC_GA_ID=' "$REPO_ROOT/.env.local" \
            | head -n1 \
            | cut -d= -f2- \
            | tr -d '"' \
            | tr -d "'" || true
        )"
    fi
fi
if [[ -z "$GA_ID" ]]; then
    warn "NEXT_PUBLIC_GA_ID is not set; Google Analytics will be disabled."
elif [[ "$GA_ID" == "G-XXXXXXXXXX" ]]; then
    warn "NEXT_PUBLIC_GA_ID is still the placeholder G-XXXXXXXXXX; analytics will not report real data."
fi

if [[ "$SKIP_BUILD" != "true" ]]; then
    log "building $IMAGE for $PLATFORM"
    docker build --platform "$PLATFORM" --build-arg "NEXT_PUBLIC_GA_ID=$GA_ID" \
        -t "$IMAGE" "$REPO_ROOT"
else
    warn "skipping build; relying on the local $IMAGE image"
    docker image inspect "$IMAGE" >/dev/null 2>&1 || die "image $IMAGE not found; run without -SKIP_BUILD"
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

printf 'NEXT_PUBLIC_GA_ID=%s\n' "$GA_ID" > "$TMP_DIR/app.env"
cp "$REPO_ROOT/docker-compose.yml" "$TMP_DIR/portfolio-docker-compose.yml"
cp "$SCRIPT_DIR/remote-setup.sh" "$TMP_DIR/remote-setup.sh"
docker save "$IMAGE" -o "$TMP_DIR/image.tar"

SSH_OPTS=(-o StrictHostKeyChecking=accept-new -o ConnectTimeout=10 -i "$SSH_KEY_PATH")
TARGET="$SSH_USER@$LIGHTSAIL_HOST"

log "uploading files and image to $TARGET"
scp "${SSH_OPTS[@]}" \
    "$TMP_DIR/portfolio-docker-compose.yml" "$TARGET:/tmp/portfolio-docker-compose.yml"
scp "${SSH_OPTS[@]}" \
    "$TMP_DIR/app.env" "$TARGET:/tmp/portfolio-app.env"
scp "${SSH_OPTS[@]}" \
    "$TMP_DIR/remote-setup.sh" "$TARGET:/tmp/remote-setup.sh"
scp "${SSH_OPTS[@]}" \
    "$TMP_DIR/image.tar" "$TARGET:/tmp/portfolio-image.tar"

log "loading image and starting the stack"
ssh "${SSH_OPTS[@]}" "$TARGET" \
  "sudo docker load < /tmp/portfolio-image.tar && sudo bash /tmp/remote-setup.sh '$DOMAIN' && rm -f /tmp/portfolio-docker-compose.yml /tmp/portfolio-app.env /tmp/remote-setup.sh /tmp/portfolio-image.tar"

log "verifying https://$DOMAIN"
curl -fsS -o /dev/null --max-time 30 "https://$DOMAIN/"
log "deployed: https://$DOMAIN"