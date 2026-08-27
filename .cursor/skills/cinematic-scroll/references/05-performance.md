# 05 — Performance

200+ JPGs plus Lenis must still hold ~60fps.

## Required

- [ ] RAF + `tickingRef` on every scroll-driven canvas
- [ ] Scroll listeners `{ passive: true }`
- [ ] Canvas / opacity / progress via refs, not `useState`
- [ ] Beat visibility: `setState` only when the sorted-id string changes
- [ ] All frames preloaded; overlay shows real `%`
- [ ] `onload` and `onerror` both advance the loader
- [ ] Canvas sized with `devicePixelRatio`
- [ ] Sticky layer `will-change: transform` + `translateZ(0)`
- [ ] Canvas `will-change: contents`
- [ ] Lenis Safari config (`lerp: 0.1`, `syncTouch: false`)
- [ ] Beat show/hide uses CSS transitions, not Framer on the hot path
- [ ] ≤3 canvas sequences
- [ ] `next build && next start` smoke test (dev-only bugs exist)

## Hardware promotion

Use `will-change` only on the sticky viewport and canvas. Do not spray it on every card.

## Budgets

| Surface | Aim |
|---------|-----|
| Desktop Lighthouse perf | 85+ |
| Mobile Lighthouse perf | 70+ (frames dominate) |
| Sequences | 90–120 frames each |

## Production hosting

For real clients, put `frames/` on a CDN (Cloudflare R2). Next `public/` is fine for local and small demos.

## If it janks

1. React state in the scroll handler
2. Frames still loading
3. Missing DPR (looks blurry, not janky)
4. Lenis + iOS `syncTouch: true`
5. Fourth canvas sequence
