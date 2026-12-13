#!/usr/bin/env bash
# Run from the checkout. The default stages the first release behind the holding page.
set -euo pipefail
cd "$(dirname "$0")/../.."
mode=${1:-stage}
case "$mode" in
  stage|publish) ;;
  *) echo "Usage: $0 [stage|publish]" >&2; exit 2 ;;
esac
if [[ "$mode" == stage ]]; then
  ssh hetzdock 'cmp ~/olverden/holding.caddy ~/importtal/sites/olverden.caddy'
fi
go test ./...
docker build -t olverden:latest .
# Use the app's headers and routing with the existing global ACME settings.
sed '1,/^}$/d' Caddyfile | ssh hetzdock 'cat > ~/olverden/live.caddy'
scp -q deploy/hetzdock/compose.yml hetzdock:olverden/
docker save olverden:latest | gzip -1 | ssh hetzdock 'docker load'
ssh hetzdock "bash -s -- $mode" <<'REMOTE'
set -eu
cd ~/olverden
caddy() { docker exec importtal_caddy_1 caddy "$@"; }
docker cp live.caddy importtal_caddy_1:/tmp/olverden.caddy
caddy validate --config /tmp/olverden.caddy --adapter caddyfile
docker-compose -f compose.yml up -d olverden
# Compose returns before the Go server finishes preparing embedded assets.
for attempt in {1..20}; do
  if docker exec importtal_caddy_1 wget -qO- -T 2 http://olverden:8087/health | grep -qx ok; then
    break
  fi
  if [ "$attempt" -eq 20 ]; then
    echo "Ølverden did not become ready" >&2
    exit 1
  fi
  sleep 1
done
if [ "$1" = publish ]; then
  route=../importtal/sites/olverden.caddy
  cp "$route" previous.caddy
  cp live.caddy "$route"
  if ! caddy validate --config /etc/caddy/Caddyfile || ! caddy reload --config /etc/caddy/Caddyfile; then
    cp previous.caddy "$route"
    exit 1
  fi
fi
REMOTE
if [[ "$mode" == publish ]]; then
  curl -fsS https://xn--lverden-p1a.dk/health
fi
