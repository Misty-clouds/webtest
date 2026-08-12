# web-test

A minimal Next.js app used to smoke-test CHQ deployment: build → agent → Caddy → TLS.

Public URL: **https://web-test.chq.cloudstech.org**

## Why it is shaped this way

Three constraints come from the `clouds` CLI, not from Next.js, and a deploy fails without them:

- **No published ports.** Docker's iptables rules are evaluated before ufw's, so a published
  port is reachable from the internet and bypasses Caddy and TLS. `clouds deploy` refuses any
  service with a `ports:` mapping that is not bound to loopback. Caddy reaches the container over
  the shared `chq-apps` network instead.
- **Exactly one exposed port.** The CLI reads `ExposedPorts` to find the upstream and errors on
  zero or several. This image exposes `3000` only.
- **A Docker `HEALTHCHECK` is required.** The CLI waits for `healthy` before pointing Caddy at the
  new container; a container without one is rejected outright. Ours calls `/api/health` using
  Node's built-in `fetch`, so the image needs no `curl` or `wget`.

The service key in `clouds.yaml` (`web`) must match the service name in `docker-compose.yml`, and
`project` must equal the directory name this repo is cloned into.

## Deploying

Before the first deploy, point DNS at the server:

| Name | Type | Value | Proxy |
| --- | --- | --- | --- |
| `web-test.chq` | A | `65.108.251.164` | **DNS only** |

Cloudflare proxying must stay off — Caddy needs to answer the ACME challenge on port 80 and
terminate TLS itself.

Then, on the server:

```bash
ssh deploy@65.108.251.164
git clone <this-repo-url> /home/deploy/web-test   # directory name must be web-test
cd /home/deploy/web-test
clouds deploy
```

`clouds deploy` builds the image, starts the service, waits for the health check, registers the
Caddy route `clouds_web-test_web`, and reports the deployment to CHQ. The certificate is issued on
the first request.

Check it:

```bash
curl -s https://web-test.chq.cloudstech.org/api/health
clouds status
```

## Redeploying on push

Add a watch block to `clouds.yaml` to have CHQ redeploy when the branch moves:

```yaml
watch:
  branch: main
```

Webhook-triggered redeploys arrive in the CHQ Approvals inbox as `pending_approval` — they are
not applied unattended.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```
