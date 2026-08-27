"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EyebrowBadge } from "./EyebrowBadge";
import type { SequenceConfig } from "./types";

function framePath(dir: string, n: number, prefix: string) {
  return `${dir}/${prefix}_${String(n).padStart(4, "0")}.jpg`;
}

export function FrameSequence({
  frameDir,
  frameCount,
  framePrefix = "frame",
  eyebrow,
  title,
  accentTitle,
  subtitle,
  loadingLabel = "Loading",
  seqLabel = "Seq",
  introFadeEnd = 0.08,
  beats = [],
}: SequenceConfig) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const seqReadoutRef = useRef<HTMLSpanElement | null>(null);

  const framesRef = useRef<HTMLImageElement[]>([]);
  const tickingRef = useRef(false);
  const loadedRef = useRef(false);
  const lastFrameRef = useRef(-1);
  const prevVisibleIdsRef = useRef("");

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    const bump = () => {
      if (cancelled) return;
      loadedCount += 1;
      setLoadProgress(loadedCount / frameCount);
      if (loadedCount === frameCount) {
        loadedRef.current = true;
        setLoaded(true);
      }
    };

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = framePath(frameDir, i, framePrefix);
      img.onload = bump;
      img.onerror = bump;
      imgs.push(img);
    }
    framesRef.current = imgs;

    return () => {
      cancelled = true;
    };
  }, [frameDir, frameCount, framePrefix]);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = framesRef.current[index];
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW: number;
    let drawH: number;
    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
    }

    if (window.innerWidth <= 768) {
      drawW *= 1.3;
      drawH *= 1.3;
    }

    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    drawFrame(lastFrameRef.current >= 0 ? lastFrameRef.current : 0);
  }, [drawFrame]);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  useEffect(() => {
    if (!loaded) return;
    drawFrame(0);
    lastFrameRef.current = 0;
  }, [loaded, drawFrame]);

  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      requestAnimationFrame(() => {
        tickingRef.current = false;
        const section = sectionRef.current;
        if (!section || !loadedRef.current) return;

        const rect = section.getBoundingClientRect();
        const scrollable = section.offsetHeight - window.innerHeight;
        const progress =
          scrollable <= 0
            ? 0
            : Math.min(1, Math.max(0, -rect.top / scrollable));

        const frameIndex = Math.min(
          frameCount - 1,
          Math.floor(progress * frameCount),
        );
        if (frameIndex !== lastFrameRef.current) {
          lastFrameRef.current = frameIndex;
          drawFrame(frameIndex);
        }

        if (introRef.current) {
          const opacity = Math.max(0, 1 - progress / introFadeEnd);
          introRef.current.style.opacity = String(opacity);
          introRef.current.style.transform = `translateY(${(1 - opacity) * 12}px)`;
        }

        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${progress})`;
        }

        if (seqReadoutRef.current) {
          const n = Math.min(frameCount, frameIndex + 1);
          seqReadoutRef.current.textContent = `${seqLabel} ${String(n).padStart(3, "0")} / ${frameCount}`;
        }

        const newVisible = new Set<string>();
        for (const beat of beats) {
          if (progress >= beat.show && progress <= beat.hide) {
            newVisible.add(beat.id);
          }
        }
        const newIds = [...newVisible].sort().join(",");
        if (newIds !== prevVisibleIdsRef.current) {
          prevVisibleIdsRef.current = newIds;
          setVisibleCards(newVisible);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [drawFrame, frameCount, introFadeEnd, beats, seqLabel]);

  return (
    <section ref={sectionRef} className="scroll-animation relative">
      <div
        className="sticky top-0 min-h-[100dvh] w-full overflow-hidden bg-background"
        style={{
          height: "100dvh",
          willChange: "transform",
          transform: "translateZ(0)",
        }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ willChange: "contents", transform: "translateZ(0)" }}
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 10%, transparent 30%, rgba(12,10,9,0.45) 70%, rgba(12,10,9,0.88) 100%)",
          }}
        />

        <div
          ref={introRef}
          className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start gap-5 px-6 pb-24 md:px-12 md:pb-28"
          style={{ transition: "opacity 80ms linear" }}
        >
          <EyebrowBadge>{eyebrow}</EyebrowBadge>
          <h2 className="max-w-[14ch] font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl lg:text-8xl">
            {title}
            {accentTitle ? (
              <>
                <br />
                <span className="text-accent">{accentTitle}</span>
              </>
            ) : null}
          </h2>
          {subtitle ? (
            <p className="max-w-[42ch] font-sans text-sm leading-relaxed text-zinc-400 md:text-base">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
          <div className="mx-6 mb-3 h-px bg-white/10 md:mx-10">
            <div
              ref={progressFillRef}
              className="h-full origin-left bg-accent"
              style={{ transform: "scaleX(0)", transition: "transform 80ms linear" }}
            />
          </div>
          <div className="mx-6 flex items-center justify-between pb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 md:mx-10">
            <span ref={seqReadoutRef}>
              {seqLabel} 001 / {frameCount}
            </span>
            <span>Scroll ↓</span>
          </div>
        </div>

        {beats.map((beat, index) => {
          const visible = visibleCards.has(beat.id);
          const position =
            index % 3 === 0
              ? "top-[22%] right-6 md:right-12"
              : index % 3 === 1
                ? "top-1/2 -translate-y-1/2 right-6 md:right-12"
                : "bottom-24 right-6 md:bottom-28 md:right-12";
          return (
            <div
              key={beat.id}
              className={`pointer-events-none absolute ${position} z-20 hidden w-[min(420px,90vw)] md:block`}
            >
              <figure
                className={`card-surface p-6 transition-all duration-400 ease-out ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                {beat.kicker ? (
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                    {beat.kicker}
                  </p>
                ) : null}
                <blockquote className="font-sans text-xl font-medium leading-snug tracking-tight text-foreground">
                  {beat.quote}
                </blockquote>
                <figcaption className="mt-4 font-sans text-sm text-zinc-400">
                  {beat.attribution}
                </figcaption>
              </figure>
            </div>
          );
        })}

        <div className="pointer-events-none absolute inset-x-0 top-[38%] z-20 flex flex-col gap-3 px-6 md:hidden">
          {beats.map((beat) => {
            const visible = visibleCards.has(beat.id);
            return (
              <figure
                key={beat.id}
                className={`card-surface p-5 transition-all duration-400 ease-out ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <blockquote className="font-sans text-base font-medium leading-snug text-foreground">
                  {beat.quote}
                </blockquote>
                <figcaption className="mt-3 font-sans text-xs text-zinc-400">
                  {beat.attribution}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {!loaded && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-background px-6">
            <EyebrowBadge>{loadingLabel}</EyebrowBadge>
            <div className="h-px w-60 bg-white/10 md:w-80">
              <div
                className="h-full bg-accent transition-[width] duration-150 ease-out"
                style={{ width: `${Math.round(loadProgress * 100)}%` }}
              />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
              {Math.round(loadProgress * 100)}%
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
