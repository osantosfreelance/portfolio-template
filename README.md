# Olie Santos — Portfolio Website

One-page resume website built with Next.js 14, Tailwind CSS, and Google Analytics 4.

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
5. Redeploy and verify in **GA4 → Admin → DebugView**

## Tracked Events

| Event | Trigger |
|-------|---------|
| `page_view` | Every page load (automatic) |
| `section_view` | When a resume section becomes 50%+ visible |
| `resume_download` | Click on "Download CV" floating button |
| `scroll` | 90% scroll depth (automatic GA4) |

Custom events include a `section_name` parameter for `section_view`.

---

## Deployment to AWS Lightsail (Bitnami Node.js)

### Prerequisites

- AWS Lightsail instance with Bitnami Node.js stack
- Custom domain with DNS A record pointing to Lightsail static IP
- PM2 installed globally: `npm install -g pm2`

### Step 1: Attach a Static IP

In Lightsail console → **Networking** → **Create Static IP** → attach to instance.

### Step 2: SSH into Lightsail

```bash
ssh -i ~/.ssh/LightsailDefaultKey.pem bitnami@<YOUR_STATIC_IP>
```

### Step 3: Install Node.js (if needed)

Bitnami Node.js instances come with Node pre-installed. Verify:

```bash
node --version
npm --version
```

### Step 4: Upload Project Files

From your local machine:

```bash
# Option A: Git (recommended)
git clone https://github.com/yourusername/osantos-portfolio.git /home/bitnami/osantos-portfolio

# Option B: SCP
scp -r -i ~/.ssh/LightsailDefaultKey.pem ./osantos-portfolio bitnami@<IP>:/home/bitnami/
```

### Step 5: Build on Server

```bash
cd /home/bitnami/osantos-portfolio
npm ci
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX npm run build
```

Or create `.env.local` with the real GA ID before building.

### Step 6: Start with PM2

```bash
npm install -g pm2
pm2 start ecosystem.config.js
pm2 save
pm2 startup   # follow printed command to auto-start on reboot
```

### Step 7: Configure Nginx Reverse Proxy (Bitnami)

```bash
sudo nano /opt/bitnami/nginx/conf/server_blocks/portfolio.conf
```

Paste:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Reload nginx:

```bash
sudo /opt/bitnami/ctlscript.sh restart nginx
```

### Step 8: Set Up Custom Domain

1. In your DNS registrar, add an A record: `@` → `<LIGHTSAIL_STATIC_IP>`
2. Also add: `www` → `<LIGHTSAIL_STATIC_IP>`
3. Wait for DNS propagation (up to 24h, usually <1h)

### Step 9: Enable HTTPS with Let's Encrypt

Bitnami provides a helper:

```bash
sudo /opt/bitnami/bncert-tool
```

Follow prompts — enter your domain, it will:
- Get Let's Encrypt certificate
- Configure nginx for HTTPS
- Set up auto-renewal

### Step 10: Verify Analytics

1. Visit your live site
2. In **GA4 → Reports → Realtime** — you should see yourself
3. Navigate sections — custom `section_view` events appear in DebugView
4. **GA4 → Reports → Engagement → Events** to see all tracked events over time

---

## CI/CD — Auto-Deploy with GitHub Actions

Every push to `master` triggers the workflow in `.github/workflows/deploy.yml`:

1. ✅ Installs dependencies and builds on GitHub's runners
2. 🚀 SSHes into Lightsail and runs `git pull → npm build → pm2 restart`

### Required: Add 4 Secrets to GitHub

Go to **GitHub → osantos-portfolio → Settings → Secrets and variables → Actions → New repository secret** and add:

| Secret name | Value |
|---|---|
| `LIGHTSAIL_HOST` | Your Lightsail static IP (e.g. `54.123.45.67`) |
| `LIGHTSAIL_USER` | `bitnami` |
| `LIGHTSAIL_SSH_KEY` | Full contents of your `.pem` key file (open in notepad, copy everything including `-----BEGIN RSA PRIVATE KEY-----`) |
| `NEXT_PUBLIC_GA_ID` | Your GA4 Measurement ID (e.g. `G-XXXXXXXXXX`) |

Once set, every `git push origin master` will automatically deploy to your live site.

> **Note:** The SSH deploy step will fail until these secrets are added. The build step runs fine without them.

---

## Updating the Site

```bash
# On server
cd /home/bitnami/osantos-portfolio
git pull
npm ci
npm run build
pm2 restart osantos-portfolio
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with GA4
│   ├── page.tsx            # Main page, renders all sections
│   └── globals.css         # Global styles + CSS variables
├── components/
│   ├── NavBar.tsx          # Sticky responsive nav
│   ├── HeroSection.tsx     # Name, title, contact links
│   ├── SummarySection.tsx  # Professional summary
│   ├── ExperienceSection.tsx # Timeline of jobs
│   ├── SkillsSection.tsx   # Skills grouped by category
│   ├── EducationSection.tsx # Education + certifications
│   ├── ProjectsSection.tsx # Accomplishments & highlights
│   └── SectionTracker.tsx  # IntersectionObserver for GA4 events
└── lib/
    └── analytics.ts        # GA4 trackEvent helper
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_GA_ID` | GA4 Measurement ID (`G-XXXXXXXXXX`) |
| `PORT` | Server port (default: `3000`) |
