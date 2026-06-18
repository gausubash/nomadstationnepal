"use client";

import { useRef } from "react";
import { workAmenities } from "@/content/site";
import { animateChapter } from "@/hooks/useScrollStory";

export function ChapterWork() {
  const ref = useRef<HTMLElement>(null);
  animateChapter(ref, true);

  return (
    <section
      id="work"
      data-chapter
      ref={ref}
      className="relative min-h-screen px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <p data-animate className="text-xs tracking-[0.3em] text-amber-300/80 uppercase">
          Chapter 02
        </p>
        <h2
          data-animate
          className="font-display mt-4 text-4xl font-bold md:text-6xl"
        >
          Your weekday base
        </h2>
        <p data-animate className="mt-6 max-w-2xl text-lg text-white/60">
          Mon–Fri is for deep work. Fast internet, ergonomic setups, and a tribe
          that gets the remote life.
        </p>

        <ul className="mt-16 grid gap-6 md:grid-cols-2">
          {workAmenities.map((item) => (
            <li
              key={item.title}
              data-animate
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-colors hover:border-amber-400/30"
            >
              <span className="text-2xl text-amber-300">◆</span>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-white/60">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
