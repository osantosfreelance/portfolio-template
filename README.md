# Olie Santos — Portfolio Website

One-page resume website built with Next.js 16, React 19, Tailwind CSS, and Google Analytics 4.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Analytics Setup

1. Go to [https://analytics.google.com](https://analytics.google.com) → Create Property
2. Choose **Web**, enter your domain
3. Copy the **Measurement ID** (format: `G-XXXXXXXXXX`)
4. In `.env.local` set:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
5. Rebuild/redeploy, then verify in **GA4 → Admin → DebugView**

> The GA ID is inlined into the Docker image at build time. Changing it requires
> a rebuild/deploy, not just a runtime env change.

## Tracked Events

| Event | Trigger |
|-------|---------|
| `page_view` | Every page load (automatic) |
| `section_view` | When a resume section becomes 50%+ visible |
| `resume_download` | Click on "Download CV" floating button |
| `scroll` | 90% scroll depth (automatic GA4) |

Custom events include a `section_name` parameter for `section_view`.

---

## Deployment to AWS Lightsail (shared Docker instance)

The portfolio runs as a Docker container on the same Lightsail instance as Chord
Assistant and Create Me:

- Instance: `osfree-demo` (Ubuntu 24.04, ap-south-1, static IP `13.233.40.152`)
- Portfolio URL: <https://me.oscore-app.com>
- Existing apps: <https://ca.oscore-app.com> (Chord Assistant) and
  <https://cm.oscore-app.com> (Create Me)

All three apps live on the same instance behind one Caddy reverse proxy. Caddy
is the only process listening on ports 80/443. The portfolio container is
attached to the shared `osantosfreelance-shared` Docker network with the alias
`portfolio-app`, and Caddy routes `me.oscore-app.com` to
`portfolio-app:3000`. Caddy also terminates TLS and obtains/renews the
certificate automatically.

### Repository contents

- `Dockerfile` — multi-stage Next.js standalone build (Node 22 Alpine, linux/amd64).
- `docker-compose.yml` — the portfolio container on the shared `osantosfreelance-shared` network.
- `deploy/deploy.ps1` — Windows/PowerShell deployment script (uses the AWS CLI for instance/port checks).
- `deploy/deploy.sh` — Linux/CI deployment script used by GitHub Actions.
- `deploy/remote-setup.sh` — remote-side setup: load the image, start the stack, add/reload the Caddy route.

### Deploy from Windows (PowerShell)

Prerequisites: Docker Desktop, AWS CLI, OpenSSH (`ssh`/`scp`), and the Lightsail private key.

```powershell
pwsh .\deploy\deploy.ps1 -InstanceName osfree-demo -SSHUser ubuntu `
  -KeyPath "$env:USERPROFILE\.ssh\LightsailDefaultKey-ap-south-1.pem" `
  -Domain me.oscore-app.com
```

The script:

1. Uses the AWS CLI to resolve the instance and ensure ports 80/443 are open.
2. Builds the `linux/amd64` image with `NEXT_PUBLIC_GA_ID` from `.env.local` or `-GaId`.
3. Streams the image to the instance, loads it, and starts the stack with Docker Compose.
4. Adds the Caddy route if it is missing and reloads Caddy in place (no downtime).
5. Verifies the public HTTPS URL.

The first run creates `/opt/portfolio` and `/opt/portfolio/app.env`. The image
tag is `osantos-portfolio:latest`, and the Compose project is
`oscore-portfolio`.

The checked-in `.env.local` currently contains the placeholder
`G-XXXXXXXXXX`. Set a real measurement ID there or pass `-GaId G-XXXXXXXXXX`
before deploying, otherwise analytics will not report real data.

### Deploy from Linux/CI

`./deploy/deploy.sh` performs the same steps. GitHub Actions uses it in
`.github/workflows/deploy.yml` on pushes to `main` or `master`.

Required GitHub secrets:

| Secret | Value |
|---|---|
| `LIGHTSAIL_HOST` | Lightsail static IP (e.g. `13.233.40.152`) |
| `LIGHTSAIL_USER` | `ubuntu` (this instance's default user) |
| `LIGHTSAIL_SSH_KEY` | Full contents of the Lightsail private key (`.pem`) |
| `NEXT_PUBLIC_GA_ID` | Real GA4 measurement ID (e.g. `G-XXXXXXXXXX`) |

The workflow builds the image, loads it on the instance, updates the Compose
stack, and reloads Caddy. The old PM2/Bitnami deployment path was replaced.

### Manual/rollback notes

- Roll back the app by redeploying the previous image/tag; the stack is stateless.
- The Caddy route is appended to `/opt/chord-assistant/Caddyfile` and Caddy is
  reloaded in place. To remove it, delete the `me.oscore-app.com` block and reload Caddy.
- If Chord Assistant is redeployed from its repository and replaces
  `/opt/chord-assistant/Caddyfile`, re-run the portfolio deploy to re-add the
  `me.oscore-app.com` route. The route is idempotent.
- The portfolio has no persistent data disk; instance disk usage is minimal.
- Do not delete the shared `osantosfreelance-shared` network while Chord Assistant,
  Create Me, or the portfolio uses it.

## Updating the Site

From your machine:

```powershell
pwsh .\deploy\deploy.ps1 -InstanceName osfree-demo -SSHUser ubuntu `
  -KeyPath "$env:USERPROFILE\.ssh\LightsailDefaultKey-ap-south-1.pem" `
  -Domain me.oscore-app.com
```

Or, from Linux/WSL/CI:

```bash
LIGHTSAIL_HOST=13.233.40.152 SSH_KEY_PATH=~/.ssh/LightsailDefaultKey-ap-south-1.pem \
  ./deploy/deploy.sh
```

On the server, the stack is managed with:

```bash
sudo docker compose --env-file /opt/portfolio/app.env \
  -f /opt/portfolio/docker-compose.yml up -d
```

## Project Structure

```
Dockerfile                 Multi-stage standalone Next.js image
docker-compose.yml         Portfolio container on the shared Docker network
.dockerignore              Build context exclusions
deploy/
  deploy.ps1              Windows deployment entry point (AWS CLI + SSH)
  deploy.sh               Linux/CI deployment entry point
  remote-setup.sh         Remote image load, Compose up, Caddy route/reload
src/
├── app/
│   ├── layout.tsx          Root layout with GA4
│   ├── page.tsx            Main page, renders all sections
│   ├── globals.css         Global styles + CSS variables
│   └── print/page.tsx      Print/PDF resume page
├── components/             Resume sections and print page pieces
└── lib/
    └── analytics.ts        GA4 trackEvent helper
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_GA_ID` | GA4 Measurement ID (`G-XXXXXXXXXX`), baked into the image at build time |
| `PORT` | HTTP port inside the container (default: `3000`, set by Compose) |