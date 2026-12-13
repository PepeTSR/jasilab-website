# CVT seasonal graphics — implementation notes

How to add Christmas (or other) visuals to **cvt.co.ug** without hurting performance, brand, or accessibility.

## Recommended approach for CVT

| Option | Best for | Bundle cost | Brand fit |
|--------|----------|-------------|-----------|
| **Inline SVG + CSS** (current concept) | Bells, sleigh silhouettes, light motion | ~2–8 KB markup, no runtime | Gold maps to CSS variables; works with dark mode |
| **Static WebP/PNG** in `public/cvt/season/` | Rich illustrated scenes from a designer | Image weight + 1 request each | Fixed palette; need `@2x` assets |
| **Lottie / dotLottie** | Complex After Effects motion | **~46–76 KB+** player + JSON per animation | Harder to match indigo/teal system |
| **Rive** | Interactive mascots | WASM + runtime | Overkill for a 3-week overlay |
| **Canvas / WebGL snow** | Heavy particle effects | CPU/GPU on low-end Android | Off-brand for trust infrastructure |

**Default choice:** inline SVG components under `src/components/cvt-season/`, scoped by `.theme-superhuman--season-christmas`, toggled by `src/lib/cvt-season.ts`.

### Why not Lottie for this site?

- Marketing is static Astro → every KB and main-thread animation matters on mobile Uganda.
- Decorative motion is simple (sway, drift) → CSS `transform` / `opacity` on SVG groups is enough.
- Lottie shines when design exports multi-layer AE work; engineering cost is the **player** and `prefers-reduced-motion` handling per file.

References: [illos.dev — Lottie vs SVG](https://illos.dev/guides/lottie-animation), [Charmotion — reduced motion](https://charmotion.app/guides/lottie-vs-svg-css-animation).

## Layering model

1. **Env / dates** — `PUBLIC_CVT_SEASON=christmas` or Dec 13–Jan 6 (`cvt-season.ts`).
2. **Layout class** — `theme-superhuman--season-christmas` on the CVT shell (`CvtLayout.astro`).
3. **CSS overlay** — `src/styles/cvt-season-christmas.css` (tokens + notice bar).
4. **Graphics** — `SeasonalHeroArt.astro` (hero bells + sleigh), optional notice icons.
5. **Copy** — `src/lib/cvt-season-copy.ts` (single place for strings).

Production deploy: same superhuman build; season is compile-time unless you use date-only gating (no extra Worker).

## Performance rules

- **Decorate, don’t dominate** — max ~3 illustrated layers above the fold; no full-page particles.
- Animate only **`transform` and `opacity`** (compositor-friendly).
- Cap concurrent animations (~10–20 elements); pause off-screen with `IntersectionObserver` if you add JS later.
- **`prefers-reduced-motion: reduce`** — disable sway/float; keep static SVG (required for WCAG-minded UX).
- **Mobile** — hide or shrink hero art under `640px` if it competes with copy (see CSS in `cvt-season-christmas.css`).
- Run Lighthouse / Performance tab on a mid-range phone profile after changes.

## Asset pipeline (if you upgrade art later)

1. Designer exports **SVG** (Figma) → run through [SVGO](https://github.com/svg/svgo) → paste into Astro component or save to `public/cvt/season/`.
2. For photographic scenes, export **WebP** `@1x/@2x`, `loading="lazy"`, `aria-hidden` on pure decoration.
3. Licensed stock: prefer **SVG** (Storyset, unDraw-style) with license recorded in `docs/`; avoid watermarked PNGs.
4. Optional: one **Lottie** only for a hero moment on desktop — lazy-load player with `client:visible` (adds complexity; not in v1 concept).

## Licensing

- Inline art in this repo should be **original or explicitly licensed** for commercial use.
- Do not ship Disney/sstock sleigh clipart without attribution or purchase.

## Related

- Theme switcher: `docs/CVT_THEMES.md`
- WhatsApp CTA source of truth: `cvtWhatsAppPhone` / `cvtWhatsAppUrl` in `src/lib/nav.ts`