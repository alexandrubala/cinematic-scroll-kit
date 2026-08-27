"use client";

import { FrameSequence } from "./engine/FrameSequence";
import { siteConfig } from "./site.config";

/**
 * Drop this composition into src/app/page.tsx after scaffolding Next.js.
 * Build hospitality sections (menu, visit, reserve) from siteConfig — do not
 * leave this as the only page for a client.
 */
export function SitePreview() {
  return (
    <main>
      {siteConfig.sequences.map((sequence) => (
        <FrameSequence key={sequence.id} {...sequence} />
      ))}
    </main>
  );
}
