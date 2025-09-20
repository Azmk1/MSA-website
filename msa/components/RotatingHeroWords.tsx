"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  words?: string[];
  visibleMs?: number; // time fully visible
  fadeMs?: number;    // cross-fade duration
};

export default function RotatingHeroWords({
  words = ["Brotherhood", "Sisterhood", "Study Together", "Pray Together"],
  visibleMs = 3800,
  fadeMs = 800,
}: Props) {
  // Keep a stable reference to the initial words to avoid prop churn flicker
  const wordsRef = useRef(words.slice());
  const total = wordsRef.current.length;

  const [current, setCurrent] = useState(0);
  const [nextLocked, setNextLocked] = useState((current + 1) % total);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let holdTimer: number | undefined;
    let fadeTimer: number | undefined;

    const startCycle = () => {
      // hold current word
      holdTimer = window.setTimeout(() => {
        // lock next index BEFORE we start fading
        const lockedNext = (current + 1) % total;
        setNextLocked(lockedNext);

        setFading(true); // cross-fade
        fadeTimer = window.setTimeout(() => {
          // commit the swap AFTER the fade completes
          setCurrent(lockedNext);
          setFading(false);
        }, fadeMs);
      }, visibleMs);
    };

    // pause/resume when tab visibility changes
    const onVis = () => {
      clearTimeout(holdTimer);
      clearTimeout(fadeTimer);
      if (!document.hidden) startCycle();
    };

    startCycle();
    document.addEventListener("visibilitychange", onVis);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(fadeTimer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [current, fadeMs, visibleMs, total]);

  const currentText = wordsRef.current[current];
  const nextText = wordsRef.current[nextLocked];

  return (
    <span className="relative inline-block">
      {/* current word */}
      <span
        className="transition-opacity"
        style={{ transitionDuration: `${fadeMs}ms`, opacity: fading ? 0 : 1 }}
      >
        <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(16,185,129,0.35)]">
          {currentText}
        </span>
      </span>

      {/* next word (locked during fade) */}
      <span
        className="pointer-events-none absolute inset-0 transition-opacity"
        style={{ transitionDuration: `${fadeMs}ms`, opacity: fading ? 1 : 0 }}
        aria-hidden
      >
        <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(99,102,241,0.35)]">
          {nextText}
        </span>
      </span>
    </span>
  );
}
