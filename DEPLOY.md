# Deploying Ølverden

Ølverden ships as a single self-contained Go binary (all assets embedded via
`go:embed`). This directory packages it as a Docker image behind **Caddy**, which
terminates TLS (Let's Encrypt) and reverse-proxies to the app — served at
**ølverden.dk** (`xn--lverden-p1a.dk`).

```
Internet ──443──▶ Caddy ──8087──▶ olverden (Go binary, assets embedded)
                  (TLS, HSTS,        (internal-only, non-root,
                   CSP, HTTP/3)        read-only rootfs)
```

## Files

| File | Purpose |
|---|---|
| `Dockerfile` | Multi-stage build → static (~18 MB) Alpine image, non-root, `/health` healthcheck |
| `docker-compose.yml` | `olverden` + `caddy` services, hardened (cap_drop, no-new-privileges, read-only, pinned Caddy digest) |
| `Caddyfile` | TLS + reverse proxy + security headers + a CSP tuned to the app's CDNs |
| `.env.example` | Template — copy to `.env`, set `ACME_EMAIL` |

## Prerequisites on the host

1. **Docker + Compose v2** installed.
2. **DNS**: an `A` (and/or `AAAA`) record for `ølverden.dk` → the host's public IP,
   plus `www.ølverden.dk` if you want the www redirect. Let's Encrypt validates
   over HTTP/TLS, so the record must resolve publicly before first start.
3. **Firewall / port-forward**: inbound TCP **80** and **443** (and UDP **443** for
   HTTP/3) reaching the host. Port 80 is required for the ACME HTTP challenge.
   *(This box is self-hosted behind a residential/static line — make sure the
   router forwards 80/443 to it.)*

## Deploy

From this directory **on the host** (rsync/scp/git the repo over first):

```bash
cp .env.example .env
#   edit .env → set ACME_EMAIL to a real address

docker compose up -d --build
```

That builds the app image, starts both containers, and Caddy fetches a
certificate for `ølverden.dk` automatically on first request.

Verify:

```bash
docker compose ps                       # both services 'healthy'
curl -I https://ølverden.dk             # 200, HSTS + CSP headers present
docker compose logs -f caddy            # watch cert issuance / any ACME errors
```

## Updating

```bash
git pull                # or rsync the new tree
docker compose up -d --build            # rebuilds app, recreates changed containers
```

Caddy's certs live in the `caddy_data` volume and survive rebuilds/restarts —
don't delete that volume or you'll re-request certs (and can hit Let's Encrypt
rate limits).

## Notes & tradeoffs

- **Strict CSP**: `script-src` allows only `self` + D3 (`d3js.org`) + Leaflet
  (`unpkg.com`) — no `'unsafe-eval'`, no `'unsafe-inline'`, because the app has no
  inline scripts or event handlers. (The app carries no CSS framework; all layout
  lives in `web/css/`, so there's no Tailwind CDN.)
- **Third-party CDNs**: D3, Leaflet, Google Fonts, and CartoDB map tiles load
  from their origins (allow-listed in the CSP). The app degrades gracefully if a
  CDN is unreachable (tree/map show fallback messages), but for a fully
  self-hosted, offline-capable deployment you'd vendor those assets into `web/`.
- **Ratings/data**: fully static (BJCP 2021 specs + curated Untappd snapshots) —
  there is no backend, database, or outbound API call at runtime. Nothing to
  provision beyond these two containers.
- **Port 8087** is internal only (`expose`, not `ports`) — the app is never
  directly reachable; all traffic goes through Caddy.

## Running without Caddy (bare container)

If the host already has its own reverse proxy, skip Caddy and run just the app:

```bash
docker build -t olverden .
docker run -d --name olverden -p 8087:8087 --restart unless-stopped olverden
# then point your existing proxy at http://localhost:8087
```
