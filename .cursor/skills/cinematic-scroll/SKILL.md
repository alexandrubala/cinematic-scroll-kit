---
name: cinematic-scroll
description: Build premium scroll-cinematic websites from 2+ videos — sticky canvas frame-sequence playback, hospitality/restaurant landings, Lenis smooth scroll, and a config-driven pipeline. Use when the user drops videos into inbox/, mentions scroll-driven hero animation, Apple-style frame sequence, cinematic landing page, restaurant/hotel/bar website with film-like scroll, or asks to generate a site from site.config.ts. Use even if they only say "scroll animation", "sticky canvas", or "extract frames from video".
---

# Cinematic scroll websites

You ship the whole site. The user brings videos + `site.config.ts`. Do not invent a Three.js scene unless they explicitly want interactive 3D.

## Mental model

The 3D feel is a **pre-rendered image sequence** scrubbed on a sticky `<canvas>` from scroll progress. Two or more videos become two or more sequences. Supporting sections (menu, hours, booking) are normal React + Framer Motion.

Do not use runtime WebGL for this look.

## Hard rules

1. Read `site.config.ts` before writing any section. It is the source of truth.
2. Never copy Marvel / Iron Man / Stark copy, HUD telemetry gimmicks, or any branded demo content into a client site.
3. Extract frames with `scripts/extract-frames.sh` — do not hand-slice JPGs.
4. Cap **3** canvas sequences per page (bandwidth). Extra videos become muted looping `<video>` or stills.
5. Pin stack versions in [references/01-tech-stack.md](references/01-tech-stack.md).
6. Build top-to-bottom. Verify each section in the browser before the next.
7. Next.js 16 APIs: read `node_modules/next/dist/docs/` before writing routes.

## Input the user must provide

| Input | Where |
|-------|--------|
| Source videos | `inbox/*.mp4` (or paths in config) |
| Brand + copy + menu + booking | `template/site.config.ts` copied to the project as `site.config.ts` |
| Optional map | `inbox/map.txt` (`hero.mp4 hero`) |

If videos exist but frames do not, run extraction first. If config is missing, create it from the template and stop to fill brand fields — do not invent a restaurant name.

## Build order

1. Scaffold Next.js 16 (`--typescript --tailwind --app --src-dir`). Install pinned deps.
2. Copy engine files from `template/engine/` into `src/`.
3. Tokens in `globals.css` from `config.theme`.
4. `SmoothScrollProvider` in `layout.tsx` (Safari-safe Lenis).
5. Extract frames → `public/frames/<id>/`. Set `frameCount` from each `manifest.json`.
6. Hero `FrameSequence` — first canvas, with loading bar.
7. Remaining sequences (kitchen, room, etc.).
8. Hospitality sections: menu, visit, reserve. See [references/04-hospitality.md](references/04-hospitality.md).
9. Footer, SEO metadata, mobile pass, `next build`.

## Frame engine (do not improvise)

Copy `template/engine/FrameSequence.tsx`. It already implements:

- Outer section `400vh` (CSS shortens on tablet/mobile)
- Sticky `100dvh` canvas
- Progress `clamp(0, -rect.top / (offsetHeight - innerHeight), 1)`
- Frame `floor(progress * frameCount)` clamped
- Cover-fit draw + 1.3× zoom below 768px
- DPR canvas sizing
- RAF + `tickingRef`
- Direct DOM for opacity / progress bar
- `setState` for beats **only when the visible id set changes**
- Preload all frames + real progress overlay

Full math: [references/02-frame-engine.md](references/02-frame-engine.md).

## Asset pipeline

```bash
./scripts/extract-frames.sh inbox/hero.mp4 ./public/frames/hero
./scripts/extract-inbox.sh
```

Defaults: ~120 frames, 1920×1080 cover-crop, JPG q=3. Write `frameCount` from `manifest.json`.

Details: [references/03-asset-pipeline.md](references/03-asset-pipeline.md).

## Design

Default vertical is **hospitality dark**: near-black ground, warm accent, glass cards, Geist, tight tracking on headings. Tokens live in config, not hardcoded gold-from-demo.

- Headings: `tracking-tighter`, `leading-[0.95]`, max `14–18ch`
- Body: `max-w-[48ch]`, `text-zinc-400`
- Cards: blur + 1px white/8% border — not light neumorphism unless the client is light-themed
- Sections: `px-6 py-24 md:px-10 md:py-32`, container `max-w-[1400px]`

## Performance (non-negotiable)

Checklist in [references/05-performance.md](references/05-performance.md). Minimum:

- Preload + loading bar
- RAF ticking ref, passive listeners
- No React state for scroll progress
- DPR canvas
- Lenis `lerp: 0.1`, `syncTouch: false`
- Production `next build` smoke test
- Prefer CDN (Cloudflare R2) when frame payload is large

## Config

Schema and example: [references/06-site-config.md](references/06-site-config.md) and `template/site.config.ts`.

## Pitfalls

1. Missing `"use client"` on anything with hooks / Framer / canvas
2. Phosphor in server components: `@phosphor-icons/react/dist/ssr`
3. Frames not preloaded → blank canvas
4. `useState` on every scroll tick → jank
5. Blurry retina → forgot DPR
6. iOS stutter → Lenis defaults
7. Next 16 vs 13/14 training data
8. Too many sequences on cellular

## References

- [01-tech-stack.md](references/01-tech-stack.md)
- [02-frame-engine.md](references/02-frame-engine.md)
- [03-asset-pipeline.md](references/03-asset-pipeline.md)
- [04-hospitality.md](references/04-hospitality.md)
- [05-performance.md](references/05-performance.md)
- [06-site-config.md](references/06-site-config.md)
