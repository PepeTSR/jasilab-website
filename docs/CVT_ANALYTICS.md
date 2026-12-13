# CVT marketing analytics (cvt.co.ug)

Visitor analytics for the marketing site only (`cvt.co.ug` → Cloudflare Worker `cvt-website`).

## What you get

| Question | Tool |
|----------|------|
| Device type, browser, OS | PostHog |
| Session length / time on site | PostHog (`capture_pageleave`) |
| Top pages / paths | PostHog |
| Country / region | PostHog (from IP at ingest; configure IP handling in project) |
| Visit time patterns | PostHog insights (hourly/daily) |
| Referrers / UTMs | PostHog |
| **Raw IP addresses** | Cloudflare Logpush / Security Events (ops) — not the PostHog people UI |

Analytics load **only after** the visitor accepts the cookie banner on cvt.co.ug.

## 1. Create a PostHog project

1. Sign up at [PostHog](https://posthog.com) (EU cloud recommended for CVT).
2. Create a project (e.g. `CVT Marketing`).
3. Copy the **Project API key** (`phc_…`).
4. In project settings:
   - Confirm **EU** vs **US** host (`https://eu.i.posthog.com` or `https://us.i.posthog.com`).
   - Review **IP address** settings (geo vs discard) to match your privacy preference.
   - Enable autocapture / pageleave as needed (pageview + pageleave are on in our snippet).

## 2. Set the build secret

The marketing site is static — the key is baked in at **build** time.

### Local

Create `.env` in the website repo (not committed):

```bash
PUBLIC_POSTHOG_KEY=phc_your_key_here
PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
```

Then:

```bash
npm run deploy:cvt:superhuman
```

### GitHub Actions

Add repository secrets:

- `PUBLIC_POSTHOG_KEY`
- `PUBLIC_POSTHOG_HOST` (optional; defaults to EU)

The deploy workflow passes them into `build-cvt.mjs`.

Until `PUBLIC_POSTHOG_KEY` is set, the banner and PostHog script are **not** rendered (no false “we use analytics” claim).

## 3. Cookie consent

- Preference key: `ctv-cookie-preference` (same as the Next.js public app).
- Values: `accepted` | `rejected`.
- On `*.cvt.co.ug`, the cookie is set with `Domain=.cvt.co.ug` so preference can follow between apex and `www`.

## 4. Raw IPs (ops layer)

In Cloudflare Dashboard → zone **cvt.co.ug**:

1. **Analytics & Logs** — volume, countries, paths (plan-dependent).
2. **Logpush** (recommended for IPs) → R2 or a warehouse — include client IP, path, user-agent, timestamp.
3. **Security → Events** — IPs on challenged/blocked traffic.

Keep Logpush for ops/security; use PostHog for product/marketing behaviour.

## 5. Verify

1. Deploy with a real `PUBLIC_POSTHOG_KEY`.
2. Open https://cvt.co.ug/ in a private window.
3. Accept analytics → confirm events in PostHog **Live** / Activity.
4. Reject in another window → no PostHog network calls to `i.posthog.com`.
