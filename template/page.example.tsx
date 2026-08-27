import { FrameSequence } from "@/components/cinematic/FrameSequence";
import { siteConfig } from "@/site.config";

/**
 * Example home composition for a hospitality site.
 * Copy into src/app/page.tsx and replace the placeholder sections
 * with real Menu / Visit / Reserve components driven by siteConfig.
 */
export default function Home() {
  const [hero, ...rest] = siteConfig.sequences;

  return (
    <>
      {hero ? <FrameSequence {...hero} /> : null}

      <section className="border-t border-white/5 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
            {siteConfig.story.eyebrow}
          </p>
          <h2 className="mt-4 max-w-[16ch] text-4xl font-semibold tracking-tighter md:text-6xl">
            {siteConfig.story.heading}
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-zinc-400">
            {siteConfig.story.body}
          </p>
        </div>
      </section>

      {rest.map((sequence) => (
        <FrameSequence key={sequence.id} {...sequence} />
      ))}

      {/* Menu, Visit, Reserve: implement from siteConfig.menu / .visit / .booking */}
    </>
  );
}
