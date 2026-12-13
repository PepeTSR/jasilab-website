# AGENTS.md — jasilab-website (monorepo)

**Customer-facing CVT marketing is [https://cvt.co.ug](https://cvt.co.ug)** — not jasilab.net. This git repo also builds jasilab.net (separate Worker).

## cvt.co.ug (marketing)

- **Themes:** `docs/CVT_THEMES.md` — `PUBLIC_CVT_THEME` = `superhuman` (production default), `tesla`, or default.
- **Seasonal concepts:** `docs/CVT_SEASON_CONCEPTS.md` — `PUBLIC_CVT_SEASON=starlit|christmas|off`.
- **WhatsApp CTA:** `src/lib/nav.ts` — `cvtWhatsAppPhone`, `cvtWhatsAppUrl`.
- **Shared homepage copy:** `src/lib/cvt-home-content.ts`.

## Dev (cvt.co.ug simulation)

```bash
npm run dev:cvt:superhuman          # http://localhost:4324/cvt/
npm run dev:cvt:superhuman:christmas  # http://localhost:4326/cvt/
```

## Deploy

Push `main` → GitHub Action builds **superhuman** and deploys Cloudflare Worker `cvt-website`. Dave approves merges.

## OpenClaw

Baba delegates theme work via `workspace/projects/cvt-marketing.md` → Studio Coder worktree `jasilab-website-studio-wt`.