# Ølverden on Hetzner

The shared Caddy container owns ports 80 and 443 and manages Let's Encrypt. The Go container listens on port 8087 inside the external Docker network `micro-sites`. Use the script here for this host. The root Compose file starts a separate proxy for standalone deployments.

From the project root, with Go, Docker and the SSH alias `hetzdock` available, run `./deploy/hetzdock/deploy.sh stage` to refresh the private build while the holding page is active. The script uses the current working tree, including uncommitted web assets.

Run `./deploy/hetzdock/deploy.sh publish` to build the finished checkout, check the internal health endpoint and switch the shared proxy to the site. This command also updates an already live site. The proxy configuration comes from the root Caddyfile with its global email block removed.

To restore the temporary page, run the following command. This leaves the app running privately.

```sh
ssh hetzdock 'cp ~/olverden/holding.caddy ~/importtal/sites/olverden.caddy && docker exec importtal_caddy_1 caddy reload --config /etc/caddy/Caddyfile'
```
