# 02 — Frame engine

Signature mechanic: sticky canvas + image sequence.

## DOM structure

```tsx
<section className="scroll-animation" style={{ height: "400vh" }}>
  <div className="sticky top-0 h-screen" style={{ willChange: "transform", transform: "translateZ(0)" }}>
    <canvas />
    {/* overlay copy + beats */}
  </div>
</section>
```

CSS (also in `template/engine/tokens.css`):

```css
.scroll-animation { height: 400vh; }
@media (max-width: 1024px) { .scroll-animation { height: 350vh; } }
@media (max-width: 768px) { .scroll-animation { height: 300vh; } }
```

## Progress

```ts
const rect = section.getBoundingClientRect();
const scrollable = section.offsetHeight - window.innerHeight;
const progress = scrollable <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / scrollable));
const frameIndex = Math.min(frameCount - 1, Math.floor(progress * frameCount));
```

| progress | frame (count=120) |
|----------|-------------------|
| 0 | 0 |
| 0.5 | 60 |
| 1 | 119 |

## Cover-fit draw

Same as CSS `object-fit: cover`, centered. Below 768px multiply draw size by **1.3** so the subject reads larger.

## DPR

```ts
const dpr = window.devicePixelRatio || 1;
canvas.width = innerWidth * dpr;
canvas.height = innerHeight * dpr;
canvas.style.width = innerWidth + "px";
canvas.style.height = innerHeight + "px";
```

## Scroll handler

```
scroll (passive)
  → if tickingRef: return
  → tickingRef = true
  → rAF:
       progress, frame, drawImage via ref
       overlay opacity via ref.style
       beats: setState only if visible-id string changed
       tickingRef = false
```

Never `setProgress(progress)` in React.

## Beats

Each card: `{ id, show, hide, quote, attribution }`. `show`/`hide` are 0–1. CSS `transition` for fade, not Framer Motion (too heavy on the hot path).

Typical three beats: `0.10–0.30`, `0.35–0.55`, `0.60–0.80`. Tune after watching the film — do not auto-place blindly on a talking-head clip.

## Intro fade

Hero copy opacity `max(0, 1 - progress / introFadeEnd)` with `introFadeEnd ≈ 0.08`.

## Preload

`new Image()` for every frame. Count `onload` **and** `onerror` so a missing file cannot deadlock the loader. Overlay until `loadedCount === frameCount`.

## Reuse

Do not fork a new Hero for the second video. Instantiate `<FrameSequence {...config.sequences[n]} />`.
