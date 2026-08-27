# Agent notes

This repository is a **production kit**, not a Next.js app.

1. Read `skill/cinematic-scroll/SKILL.md` before scaffolding or generating a client site.
2. Pull details from `skill/cinematic-scroll/references/` on demand — do not ingest all of them up front.
3. Copy `template/engine/` into the client Next.js project. Do not run `next dev` from this kit root.
4. Never import Marvel / Iron Man / Stark demo copy into a generated site.
5. `site.config.ts` is the source of truth. If it is still the Casa Lumen example, replace it before shipping.

When the user drops videos into `inbox/`, run `scripts/extract-inbox.sh` (or `extract-frames.sh` per file) and set `frameCount` from each `manifest.json`.
