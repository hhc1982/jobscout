# JobScout – AI Job Tracker (Option C: Test Deployment)

AI-powered job search and application tracker for senior professionals.
Built as a PWA (Progressive Web App) — installable on iOS and Android from a browser.

---

## What's included

- **Dashboard** — stats, mini pipeline, upcoming interviews
- **Job Search** — multi-source listings with AI match scoring
- **CV Profile** — upload and extract profile for personalised matching
- **Application Board** — Kanban tracker across 6 stages
- **Interviews** — scheduling with Google Calendar deep link
- **Interview Research** — AI prep materials via Claude API (live with API key, demo without)
- **PWA** — installable on iPhone/Android home screen, works offline

---

## Deploy to Vercel (10 minutes)

### Step 1 — Push to GitHub

```bash
# Create a new repo at github.com, then:
git init
git add .
git commit -m "Initial JobScout deployment"
git remote add origin https://github.com/YOUR_USERNAME/jobscout.git
git push -u origin main
```

### Step 2 — Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `jobscout` repository
4. Framework: **Other** (no framework needed — it's a static site)
5. Root directory: leave as `/`
6. Click **Deploy**

Vercel gives you a live URL like `https://jobscout-xyz.vercel.app` in ~60 seconds.

### Step 3 — Custom domain (optional)

In Vercel → Settings → Domains → add your domain (e.g. `jobscout.app`)

---

## Add app icons (required for PWA install)

Create an `icons/` folder and add two PNG files:
- `icons/icon-192.png` — 192×192px
- `icons/icon-512.png` — 512×512px

Use [favicon.io](https://favicon.io) or [realfavicongenerator.net](https://realfavicongenerator.net) to generate them from a logo or text.

**Quick option** — run this to create placeholder icons:
```bash
# Requires ImageMagick
mkdir -p icons
convert -size 192x192 xc:#7c6af5 -fill white -font Helvetica -pointsize 60 -gravity center -annotate 0 "JS" icons/icon-192.png
convert -size 512x512 xc:#7c6af5 -fill white -font Helvetica -pointsize 160 -gravity center -annotate 0 "JS" icons/icon-512.png
```

---

## Enable live AI research (Claude API)

The Interview Research panel works in demo mode by default.
To enable real Claude-powered research:

1. Get an API key from [console.anthropic.com](https://console.anthropic.com)
2. In the app, go to **Interview Research**
3. Paste your key (`sk-ant-…`) into the API key field
4. The key is stored only in your browser — never sent anywhere except Anthropic's API

> **Note for production (Option A):** Move the API key to a Supabase Edge Function so it's never exposed in the browser.

---

## Install as an app (PWA)

### iPhone (iOS 16.4+)
1. Open the URL in Safari
2. Tap the **Share** button (square with arrow)
3. Tap **"Add to Home Screen"**
4. Tap **Add**

### Android (Chrome)
1. Open the URL in Chrome
2. Tap the **three-dot menu**
3. Tap **"Add to Home screen"** or **"Install app"**

The app will appear on your home screen and run fullscreen, just like a native app.

---

## Share with testers

Once deployed, share your Vercel URL with 5–10 senior job seekers in Singapore.

**What to measure:**
- Which panels do they use most?
- Does the CV upload flow make sense?
- Is the Kanban board useful or redundant?
- Does the Interview Research output feel valuable?
- Would they use this weekly / daily?

This feedback shapes what to prioritise in **Option A (production build)**.

---

## File structure

```
jobscout/
├── index.html        ← Full app (single file)
├── manifest.json     ← PWA manifest
├── sw.js             ← Service worker (offline support)
├── vercel.json       ← Vercel routing config
├── icons/
│   ├── icon-192.png  ← App icon (create this)
│   └── icon-512.png  ← App icon (create this)
└── README.md
```

---

## Option A — Production upgrade path

When ready to go production:

| Feature | Option C (now) | Option A |
|---|---|---|
| Auth | None | Supabase Auth (Google login) |
| Data | localStorage | Supabase Postgres |
| CV parsing | Demo | Claude API via Edge Function |
| Job boards | Sample data | Adzuna API + scraper |
| Calendar | Google Calendar URL | Google Calendar OAuth |
| API key | User-entered | Server-side (Edge Function) |
| Multi-device | No | Yes (synced) |

Estimated build time for Option A: 3–5 days.

---

Built with ♥ for How Hong Chia · JobScout Beta
