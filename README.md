# worldcup26-calendar

A simple Next.js site that lists every fixture for the **FIFA World Cup 2026** (USA · Canada · Mexico, June 11 – July 19, 2026), with a quick filter that highlights **Colombia 🇨🇴** by default.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Push this repo to GitHub (already done if you cloned it from there).
2. Go to https://vercel.com/new
3. Import the `worldcup26-calendar` repo. No env vars needed.
4. Click **Deploy**. Vercel auto-detects Next.js.

## Editing fixtures

All matches live in [`app/data/fixtures.js`](app/data/fixtures.js):

- `GROUPS` — 12 groups (A–L) with their four teams
- `GROUP_MATCHES` — 72 group-stage matches
- `KNOCKOUT_MATCHES` — Round of 32 → Final (placeholders until group stage ends)
- `VENUES` — 16 host cities

> ⚠️ The fixture data here is structured but not yet verified against FIFA's official released schedule. Open `app/data/fixtures.js` and correct anything you spot — the UI reads from it directly.

## Stack

Next.js 14 (App Router) · React 18 · vanilla CSS. No database, no auth, no build config — just a static SPA-feeling page.
