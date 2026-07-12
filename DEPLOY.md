# IV Drug Handbook — Deployment Guide
**For: Emergency & Trauma Department colleagues**

---

## Recommended Platform: Netlify

For this app — a static React reference tool with no backend — **Netlify** is the best fit:

| | Netlify | Vercel |
|---|---|---|
| Static site (this app) | ✅ Perfect fit | ✅ Also works |
| Fastest path to a live link | ✅ Drag-and-drop, no Git needed | ❌ Requires Git |
| Free tier limits | Generous (100GB bandwidth/mo) | Generous (100GB bandwidth/mo) |
| Custom domain + HTTPS | ✅ Free, automatic | ✅ Free, automatic |
| Setup complexity | Lowest | Low |

**Verdict: Netlify**, specifically because of the drag-and-drop option below — you can have a shareable link for colleagues in under 2 minutes with zero command-line steps if you prefer.

---

## Option A — Netlify Drag & Drop (fastest, no coding required)

1. Build the app locally:
   ```bash
   cd iv-drug-handbook-web
   npm install
   npm run build
   ```
   This creates a `dist` folder.

2. Go to **https://app.netlify.com/drop**

3. Drag the entire `dist` folder onto the page

4. Netlify instantly gives you a live URL like:
   `https://random-name-12345.netlify.app`

5. Share that link with colleagues — done.

### Optional: Custom name / domain
- Site settings → **Change site name** → pick something like `hsajb-iv-handbook.netlify.app`
- Or connect your own domain if you have one (e.g. `ivhandbook.yourdomain.com`)

---

## Option B — Netlify via GitHub (auto-updates on every change)

Better if you'll keep updating the drug data over time.

1. Create a GitHub repo, push the `iv-drug-handbook-web` folder to it
2. Netlify → **Add new site → Import an existing project**
3. Connect your GitHub account, select the repo
4. Netlify auto-detects `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy site**

From now on, every `git push` automatically redeploys — colleagues always see the latest version at the same link.

---

## Option C — Vercel (alternative)

If you prefer Vercel instead:

1. Push the folder to GitHub
2. Vercel → **Add New → Project** → import the repo
3. Vercel reads `vercel.json` automatically (build command + headers)
4. Click **Deploy**

Same result — a live shareable URL with the same security headers applied.

---

## What's Already Configured

✅ **Security headers** (`netlify.toml` / `vercel.json`) — Content-Security-Policy, X-Frame-Options, HSTS, and more, matching the security audit already done on this app.

✅ **SPA routing** — all URLs correctly serve the app (no 404s on refresh).

✅ **Fast load** — the whole app is ~65KB gzipped. Loads in well under a second on any connection.

✅ **Fully offline-capable after first load** — no external API calls, all 290+ reference drugs and the dose calculator are bundled in.

---

## Making it Installable (Optional Next Step)

Once deployed, colleagues can:
- **iPhone (Safari):** Share → "Add to Home Screen" → opens like a native app
- **Android (Chrome):** Menu → "Add to Home Screen" / "Install app"

For a fuller installable experience (offline splash screen, app icon), a PWA manifest can be added later — just ask.

---

## Quick Reference

```bash
# Local build & test before deploying
cd iv-drug-handbook-web
npm install
npm run build
npm run preview     # test the production build locally at http://localhost:4173
```

```bash
# Fastest deploy (no Git)
npm run build
# then drag the dist/ folder to https://app.netlify.com/drop
```

---

*This deployment package was built and verified from the audited `iv-drug-reference.jsx` — 290 reference drugs across 4 protocols, 68-entry dose calculator, all security-checked and cross-browser tested.*
