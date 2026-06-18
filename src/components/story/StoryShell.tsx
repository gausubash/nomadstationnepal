"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollStory } from "@/hooks/useScrollStory";
import { StoryChrome } from "./StoryChrome";
import { StaticStoryFallback } from "./StaticStoryFallback";
import { ChapterArrival } from "./ChapterArrival";
import { ChapterWork } from "./ChapterWork";
import { ChapterWeekends } from "./ChapterWeekends";
import { ChapterPlanner } from "./ChapterPlanner";
import { ChapterBook } from "./ChapterBook";
import { useEffect, useRef, useState } from "react";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false },
);

export function StoryShell() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useScrollStory(!reducedMotion);

  useEffect(() => {
    if (!soundOn) {
      audioRef.current?.pause();
      return;
    }
    if (!audioRef.current) {
      audioRef.current = new Audio("/media/ambient.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.25;
    }
    audioRef.current.play().catch(() => {});
    return () => audioRef.current?.pause();
  }, [soundOn]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      setProgress(max > 0 ? (scrollTop / max) * 100 : 0);

      const chapterEls = container.querySelectorAll("[data-chapter]");
      let active = 0;
      chapterEls.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5) active = i;
      });
      setActiveChapter(active);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (reducedMotion) {
    return <StaticStoryFallback />;
  }

  return (
    <div ref={containerRef} className="bg-stone-950 text-white">
      <StoryChrome
        progress={progress}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((s) => !s)}
        activeChapter={activeChapter}
      />

      <ChapterArrival heroOverlay={<Suspense fallback={null}><HeroScene /></Suspense>} />
      <ChapterWork />
      <ChapterWeekends />
      <ChapterPlanner />
      <ChapterBook />

      <footer className="border-t border-white/10 px-6 py-12 text-center text-sm text-white/40">
        <p>© {new Date().getFullYear()} Nomad Station Nepal</p>
        <div className="mt-2 flex justify-center gap-4">
          <a href="/legal/privacy" className="hover:text-white/70">
            Privacy
          </a>
          <a href="/legal/terms" className="hover:text-white/70">
            Terms
          </a>
        </div>
      </footer>
    </div>
  );
}
