"use client";

import { useRef } from "react";
import { heroMedia, siteConfig } from "@/content/site";
import { animateChapter } from "@/hooks/useScrollStory";

type ChapterArrivalProps = {
  heroOverlay?: React.ReactNode;
};

export function ChapterArrival({ heroOverlay }: ChapterArrivalProps) {
  const ref = useRef<HTMLElement>(null);
  animateChapter(ref, true);

  return (
    <section
      id="arrival"
      data-chapter
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-end overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroMedia.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-stone-900/30" />
      {heroOverlay && (
        <div className="pointer-events-none absolute inset-0 opacity-40">{heroOverlay}</div>
      )}

      <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 text-center">
        <p
          data-animate
          className="mb-4 text-xs tracking-[0.35em] text-amber-300/80 uppercase"
        >
          Begin experience
        </p>
        <h1
          data-animate
          className="font-display max-w-4xl text-5xl leading-tight font-bold md:text-7xl"
        >
          {siteConfig.tagline}
        </h1>
        <p
          data-animate
          className="mt-6 max-w-xl text-lg text-white/70"
        >
          {siteConfig.description}
        </p>
        <p
          data-animate
          className="mt-12 animate-pulse text-xs tracking-widest text-white/40 uppercase"
        >
          Scroll to continue
        </p>
      </div>
    </section>
  );
}
