"use client";

import { useRef } from "react";
import Link from "next/link";
import { packages } from "@/content/site";
import { animateChapter } from "@/hooks/useScrollStory";

export function ChapterBook() {
  const ref = useRef<HTMLElement>(null);
  animateChapter(ref, true);

  return (
    <section
      id="book"
      data-chapter
      ref={ref}
      className="relative min-h-screen px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <p data-animate className="text-xs tracking-[0.3em] text-amber-300/80 uppercase">
          Chapter 05
        </p>
        <h2
          data-animate
          className="font-display mt-4 text-4xl font-bold md:text-6xl"
        >
          Book your chapter
        </h2>
        <p data-animate className="mt-6 max-w-2xl text-lg text-white/60">
          Pick a package and lock in your dates. Your Himalayan workation starts
          here.
        </p>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              data-animate
              className={`relative rounded-2xl border p-8 ${
                "featured" in pkg && pkg.featured
                  ? "border-amber-400/50 bg-amber-400/5"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {"featured" in pkg && pkg.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-amber-400 px-3 py-0.5 text-xs font-semibold text-stone-900">
                  Popular
                </span>
              )}
              <h3 className="text-xl font-semibold">{pkg.name}</h3>
              <p className="mt-4 text-3xl font-bold text-amber-300">
                ${pkg.priceUsd}
              </p>
              <p className="mt-2 text-sm text-white/50">{pkg.duration} nights</p>
              <p className="mt-4 text-sm text-white/60">{pkg.description}</p>
              <ul className="mt-4 space-y-1 text-sm text-white/50">
                {pkg.highlights.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <Link
          data-animate
          href="/book"
          className="mt-12 inline-block rounded-full bg-amber-400 px-10 py-4 text-lg font-semibold text-stone-900 transition-transform hover:scale-105"
        >
          Start booking
        </Link>
      </div>
    </section>
  );
}
