"use client";

import { useRef, useState } from "react";
import { weekendOptions, type WeekendOptionId } from "@/content/site";
import { animateChapter } from "@/hooks/useScrollStory";

export function ChapterWeekends() {
  const ref = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<WeekendOptionId>("trek");
  animateChapter(ref, true);

  const active = weekendOptions.find((w) => w.id === selected) ?? weekendOptions[0];

  return (
    <section
      id="weekends"
      data-chapter
      ref={ref}
      className="relative min-h-screen px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <p data-animate className="text-xs tracking-[0.3em] text-amber-300/80 uppercase">
          Chapter 03 · Tap to interact
        </p>
        <h2
          data-animate
          className="font-display mt-4 text-4xl font-bold md:text-6xl"
        >
          Choose your weekend
        </h2>
        <p data-animate className="mt-6 max-w-2xl text-lg text-white/60">
          Hold the story in your hands. Pick a path — the mountains, the lake,
          the culture, or the food.
        </p>

        <div data-animate className="mt-10 flex flex-wrap gap-3">
          {weekendOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelected(opt.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                selected === opt.id
                  ? "bg-amber-400 text-stone-900"
                  : "border border-white/20 text-white/70 hover:border-white/40"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div
          data-animate
          className="mt-12 overflow-hidden rounded-3xl border border-white/10"
        >
          <div className="relative h-64 md:h-96">
            <img
              src={active.image}
              alt={active.headline}
              className="h-full w-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-transparent" />
            <div className="absolute right-0 bottom-0 left-0 p-8">
              <h3 className="font-display text-3xl font-bold">{active.headline}</h3>
              <p className="mt-2 max-w-lg text-white/70">{active.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
