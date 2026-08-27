# 06 — site.config.ts

Single source of truth. Copy `template/site.config.ts` into the Next app root or `src/site.config.ts` and import it from sections.

## Required fields

- `brand.name`, `brand.tagline`, `brand.locale`
- `theme` colors
- `sequences[]` with `id`, `frameDir`, `frameCount`, `eyebrow`, `title`, `subtitle`
- `visit` (address, hours, mapsUrl)
- `booking`

## After ffmpeg

`frameCount` **must** match `manifest.json` `count`. A mismatch blanks the last frames or stalls the loader.

## Beats

`show` / `hide` are 0–1 along that section’s scroll, not global page scroll.

Leave `beats` empty until the film is in the browser, then place 2–3 lines on the strongest stills.

## Example (abridged)

See the full file: `template/site.config.ts`.

```ts
sequences: [
  {
    id: "hero",
    frameDir: "/frames/hero",
    frameCount: 120,
    eyebrow: "București · Dinner",
    title: "Casa Lumen",
    accentTitle: "after dark",
    subtitle: "Wood fire, natural wine, forty seats.",
    introFadeEnd: 0.08,
  },
]
```

`frameDir` is the URL path (Next `public/`), not the filesystem path. Files live in `public/frames/hero/frame_0001.jpg`.
