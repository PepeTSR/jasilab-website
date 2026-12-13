# Seasonal layer for cvt.co.ug

**Production:** [https://cvt.co.ug](https://cvt.co.ug) only (Cloudflare Worker `cvt-website`). jasilab.net is a separate lab site.

Local dev uses **`/cvt/`** paths; production uses **`/`**.

Seasonal styling is **opt-in** via `PUBLIC_CVT_SEASON`. Default production builds have **no** season unless you set a repo variable (see below).

## Recommended: **starlit** (v2)

Atmosphere-first — matches trust/fintech holiday guidance (no clipart, no red/green rebrand):

- Dark glass **holiday notice** (operational copy + WhatsApp CTA)
- Softer hero gradient + **few stars** (low motion; off when `prefers-reduced-motion`)
- **Standard hero eyebrow** — season does not change the main headline story
- One **travel / verify** callout band
- Footer **pine hairline** motif + optional line of copy
- **“Plain site styling”** toggles decor off for that browser (`localStorage`)

```bash
npm run dev:cvt:superhuman:starlit   # http://localhost:4327/cvt/
```

Env: `PUBLIC_CVT_SEASON=starlit` (alias: `luminous`).

## Archived: **christmas** (classic)

Bells, sleigh, cream bar — kept for comparison only; **not recommended** for cvt.co.ug positioning.

```bash
npm run dev:cvt:superhuman:christmas   # http://localhost:4326/cvt/
```

Env: `PUBLIC_CVT_SEASON=christmas` (alias: `christmas-classic`).

## Plain superhuman

```bash
npm run dev:cvt:superhuman   # http://localhost:4324/cvt/
```

`PUBLIC_CVT_SEASON=off` or unset.

## Ship to production

1. GitHub repo **Variables** (not secret): `PUBLIC_CVT_SEASON` = `starlit` or leave empty for none.
2. Push `main` → workflow builds superhuman + season variable and deploys to **cvt.co.ug**.
3. After the holidays, clear the variable or set `off` and redeploy.

Build locally:

```bash
PUBLIC_CVT_SEASON=starlit npm run build:cvt:superhuman
```

## Files

| Piece | Path |
|--------|------|
| Toggle | `src/lib/cvt-season.ts` |
| Copy | `src/lib/cvt-season-copy.ts` |
| Decor off (shared) | `src/styles/cvt-season-shared.css` |
| Starlit | `src/styles/cvt-season-starlit.css`, `SeasonalStarlitArt.astro` |
| Footer motif | `SeasonalFooterMotif.astro` |
| User toggle | `SeasonalDecorToggle.astro` |
| Classic (archive) | `cvt-season-christmas.css`, `SeasonalHeroArt.astro` |

Research + graphics notes: `docs/CVT_SEASON_GRAPHICS.md`.