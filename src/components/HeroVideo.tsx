"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import type { SiteContent } from "@/lib/content";

interface HeroVideoProps {
  hero: SiteContent["hero"];
  onOpenBag: () => void;
}

export default function HeroVideo({ hero, onOpenBag }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React 18 SSR does not reliably emit the HTML `muted` attribute,
    // which causes Chrome/Safari to block autoplay and stay on the poster frame.
    video.defaultMuted = true;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, [hero.videoUrl]);

  return (
    <section
      id="top"
      className="relative flex min-h-[680px] h-[100svh] w-full items-end overflow-hidden bg-[#1D1611] text-linen"
    >
      {/* Full-bleed Brand Film */}
      <video
        ref={videoRef}
        src={hero.videoUrl}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={hero.posterUrl}
        onCanPlay={(e) => {
          const v = e.currentTarget;
          v.muted = true;
          v.play().catch(() => {});
        }}
        aria-label="Maison Farine artisan baking and fresh croissants brand film"
      />

      {/* Warm Espresso Editorial Scrim for crisp contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A130E]/85 via-[#1A130E]/35 to-[#1A130E]/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A130E]/55 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Hero Foreground */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 px-5 pb-14 pt-32 sm:px-8 sm:pb-16 lg:flex-row lg:items-end lg:px-10 lg:pb-20">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-crust-light uppercase">
            <span className="h-px w-8 bg-crust-light/80" />
            {hero.eyebrow}
          </p>

          <h1 className="font-serif text-5xl font-medium leading-[1.03] tracking-tight text-linen sm:text-6xl lg:text-7xl">
            {hero.headlineLine1}
            <br />
            <span className="italic font-normal text-[#F3E6D3]">
              {hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-linen/85 sm:text-lg">
            {hero.subline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2.5 rounded-full bg-sage px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-linen uppercase transition-colors hover:bg-sage-dark"
            >
              {hero.primaryCta}
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <a
              href="#bakery"
              className="inline-flex items-center gap-2 rounded-full border border-linen/45 bg-linen/10 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-linen uppercase backdrop-blur-sm transition-colors hover:bg-linen hover:text-ink"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Morning Bake Status Pill */}
        <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
          <div className="rounded-full border border-linen/20 bg-[#1A130E]/55 px-4 py-2 text-xs text-linen/85 backdrop-blur-md">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-crust-light align-middle" />
            {hero.bakeStatus}
          </div>
        </div>
      </div>
    </section>
  );
}
