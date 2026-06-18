"use client";

import { useRef } from "react";
import Link from "next/link";
import { TripPlanner } from "@/components/planner/TripPlanner";
import { animateChapter } from "@/hooks/useScrollStory";

export function ChapterPlanner() {
  const ref = useRef<HTMLElement>(null);
  animateChapter(ref, true);

  return (
    <section
      id="planner"
      data-chapter
      ref={ref}
      className="relative min-h-screen px-6 py-32"
    >
      <div className="mx-auto max-w-3xl">
        <p data-animate className="text-xs tracking-[0.3em] text-amber-300/80 uppercase">
          Chapter 04
        </p>
        <h2
          data-animate
          className="font-display mt-4 text-4xl font-bold md:text-6xl"
        >
          AI workation planner
        </h2>
        <p data-animate className="mt-6 text-lg text-white/60">
          Tell us your dates and work rhythm. We&apos;ll balance focus blocks with
          weekend adventures across Nepal.
        </p>

        <div data-animate className="mt-12">
          <TripPlanner compact />
        </div>

        <Link
          data-animate
          href="/plan"
          className="mt-6 inline-block text-sm text-amber-300 hover:text-amber-200"
        >
          Open full planner →
        </Link>
      </div>
    </section>
  );
}
