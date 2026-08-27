# 03 — Asset pipeline

Videos in. Numbered JPGs out. The site never scrubs `<video>.currentTime` — keyframes make that jumpy.

## Why frames

Scroll must map 1:1 to a still. Image sequences do. Video seeking does not.

## Extract one clip

```bash
./scripts/extract-frames.sh inbox/hero.mp4 ./public/frames/hero
```

Writes `frame_0001.jpg` … `frame_N.jpg` plus `manifest.json` with `count`.

## Extract everything in inbox/

```bash
./scripts/extract-inbox.sh
```

Optional `inbox/map.txt`:

```
hero.mp4        hero
kitchen.mp4     kitchen
room.mp4        room
```

## Defaults

| Setting | Value |
|---------|--------|
| Target frames | 120 (FPS = clamp(max/duration, 8–30)) |
| Size | 1920×1080, cover crop |
| Format | JPG `-q:v 3` |
| Names | `frame_0001.jpg` (4-digit pad) |

Shorter clips still work; the script floors FPS at 8. Longer clips drop FPS so you stay near 120 frames.

## How many videos

| Count | Use |
|-------|-----|
| 1 | Hero only. Rest of page is static/motion UI. |
| 2 | Hero + second act (kitchen, atelier, product). Sweet spot. |
| 3 | Maximum canvas sequences. |
| 4+ | Extra clips as small looping videos or poster stills — not more sticky canvases. |

## Sources that work

- Phone/cinema footage of food, space, hands, fire, pour
- AI video (Kling, Runway, Luma) — treat as a normal MP4
- 3D renders from Blender / C4D exported to movie, then this script

Aim for **~4–8 seconds** of continuous motion. Jump-cut montages feel broken when scrubbed slowly.

## Payload

120 frames × 2 sequences × ~180KB ≈ **40MB+**. Fine on desktop Wi‑Fi. On mobile:

- Keep JPG quality 3–5, not 1
- Host `public/frames` on Cloudflare R2 + CDN for production
- Always show the preload bar so the first scroll is never empty

## After extract

Open each `manifest.json`, copy `count` into `site.config.ts` → `sequences[].frameCount`.
