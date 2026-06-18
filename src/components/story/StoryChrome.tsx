"use client";

import Link from "next/link";
import { chapters, siteConfig } from "@/content/site";

type StoryChromeProps = {
  progress: number;
  soundOn: boolean;
  onToggleSound: () => void;
  activeChapter: number;
};

export function StoryChrome({
  progress,
  soundOn,
  onToggleSound,
  activeChapter,
}: StoryChromeProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4">
      <Link
        href="/"
        className="font-display text-sm font-semibold tracking-widest text-white/90 uppercase"
      >
        {siteConfig.name}
      </Link>

      <nav className="hidden items-center gap-4 md:flex">
        {chapters.map((ch, i) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className={`text-xs tracking-wider uppercase transition-colors ${
              i === activeChapter ? "text-amber-300" : "text-white/50 hover:text-white/80"
            }`}
          >
            {ch.label}
          </a>
        ))}
        <Link
          href="/plan"
          className="text-xs tracking-wider text-white/50 uppercase hover:text-white/80"
        >
          Planner
        </Link>
        <Link
          href="/book"
          className="rounded-full bg-amber-400 px-4 py-1.5 text-xs font-semibold text-stone-900 uppercase"
        >
          Book
        </Link>
      </nav>

      <button
        type="button"
        onClick={onToggleSound}
        className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/70 backdrop-blur-sm hover:border-white/40"
        aria-label={soundOn ? "Mute ambient sound" : "Enable ambient sound"}
      >
        {soundOn ? "Sound on" : "Sound off"}
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10">
        <div
          className="h-full bg-amber-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
