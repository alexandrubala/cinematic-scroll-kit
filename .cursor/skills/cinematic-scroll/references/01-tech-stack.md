# 01 — Tech stack

Pin these. Do not float to "latest".

| Layer | Package | Version |
|-------|---------|---------|
| Framework | `next` | 16.2.2 |
| UI | `react` / `react-dom` | 19.2.4 |
| Styling | `tailwindcss` | v4 (`@import "tailwindcss"`, `@theme inline`) |
| Motion | `framer-motion` | 12.38.0 |
| Smooth scroll | `lenis` | 1.3.21 |
| Icons | `@phosphor-icons/react` | 2.1.10 |
| Fonts | `geist` | 1.7.0 |

Dev: `typescript` ^5, `eslint` ^9, `eslint-config-next` 16.2.2, `@tailwindcss/postcss` ^4, `@types/react` ^19, `@types/node` ^20.

## Scaffold

```bash
npx create-next-app@16.2.2 . --typescript --tailwind --app --src-dir --yes
npm install framer-motion@12.38.0 lenis@1.3.21 @phosphor-icons/react@2.1.10 geist@1.7.0
```

Next 16 has breaking changes. Before new routes, metadata, or image config, read `node_modules/next/dist/docs/`.

## Fonts

```tsx
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
```

## Lenis (Safari-safe)

Use `template/engine/SmoothScrollProvider.tsx`:

- `lerp: 0.1`
- `duration: 1.2`
- `smoothWheel: true`
- `syncTouch: false`
- `touchMultiplier: 1.1`
- RAF loop calling `lenis.raf(time)`

## Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint",
  "frames": "bash ../cinematic-scroll-kit/scripts/extract-inbox.sh"
}
```

Adjust the frames script path to wherever the kit lives, or copy `scripts/` into the project.
