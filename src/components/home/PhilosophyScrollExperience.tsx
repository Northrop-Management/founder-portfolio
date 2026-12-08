"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PhilosophyObject from "@/components/home/PhilosophyObject";
import {
  philosophyPageContent,
  philosophyPerspectives,
} from "@/data/philosophy.data";

const stackedLayoutQuery =
  "(max-width: 767px), (max-width: 1023px) and (max-height: 620px)";

const philosophyTheme = {
  background: "#F7F8FA",
  text: "text-[#192233]",
  body: "text-[#536075]",
  label: "text-[#6381CE]",
  grid: "rgba(99,129,206,.055)",
  accent: "rgba(99,129,206,.12)",
  progress: "bg-[#6381CE]",
  progressTrack: "bg-[#C7D0DF]",
} as const;

export function PhilosophyClosingSection() {
  const { closing } = philosophyPageContent;

  return (
    <section
      aria-labelledby="philosophy-closing-heading"
      className="relative isolate overflow-hidden bg-[#142238] px-6 py-20 text-white md:px-[5%] md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-1/2 size-[440px] -translate-y-1/2 rounded-full border border-[#A9C9FF]/10"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#A9C9FF] md:text-xs">
          {closing.eyebrow}
        </p>
        <h2
          id="philosophy-closing-heading"
          className="mt-4 text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.045em]"
        >
          {closing.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-sm leading-6 text-[#C0C9D9] md:text-base">
          {closing.description}
        </p>
        <nav aria-label="Explore more" className="mt-7 flex flex-wrap gap-3">
          {closing.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#A9C9FF] hover:text-[#A9C9FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9C9FF]"
            >
              {link.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

function subscribeToLayoutChange(onChange: () => void) {
  const mediaQuery = window.matchMedia(stackedLayoutQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getStackedLayoutSnapshot() {
  return window.matchMedia(stackedLayoutQuery).matches;
}

export default function PhilosophyScrollExperience() {
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress: scrollProgress } = useScroll({
    target: scrollWrapperRef,
    offset: ["start start", "end end"],
  });
  const useStackedLayout = useSyncExternalStore(
    subscribeToLayoutChange,
    getStackedLayoutSnapshot,
    () => false,
  );
  const perspective = philosophyPerspectives[activeIndex];

  useEffect(() => {
    const updateActivePerspective = (progress: number) => {
      const nextIndex = Math.min(
        philosophyPerspectives.length - 1,
        Math.floor(progress * philosophyPerspectives.length),
      );

      if (nextIndex === activeIndexRef.current) return;
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    };

    updateActivePerspective(scrollProgress.get());
    return scrollProgress.on("change", updateActivePerspective);
  }, [scrollProgress]);

  useEffect(() => {
    document.documentElement.dataset.philosophyTheme = "light";

    return () => {
      delete document.documentElement.dataset.philosophyTheme;
    };
  }, []);

  return (
    <div
      ref={scrollWrapperRef}
      className="relative h-[1000svh]"
      style={{ backgroundColor: philosophyTheme.background }}
    >
      <section
        aria-label="Founding perspectives"
        aria-labelledby="philosophy-current-heading"
        className="sticky top-0 h-svh w-full overflow-hidden bg-[#F7F8FA]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ backgroundColor: philosophyTheme.background }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            backgroundImage: `linear-gradient(${philosophyTheme.grid} 1px,transparent 1px),linear-gradient(90deg,${philosophyTheme.grid} 1px,transparent 1px)`,
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at 70% 50%,black,transparent 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-1/2 size-[440px] -translate-y-1/2 rounded-full border border-[#6381CE]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 size-[320px] -translate-y-1/2 rounded-full border border-[#6381CE]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[62%] top-1/2 size-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
          style={{ backgroundColor: philosophyTheme.accent }}
        />

        <div
          className={`relative z-10 mx-auto h-full w-full max-w-[1600px] ${
            useStackedLayout
              ? "px-5 pt-[5svh] md:px-[5%]"
              : "grid grid-cols-2 items-center gap-8 px-5 pb-32 pt-24 md:gap-10 md:px-[5%] lg:gap-14"
          }`}
        >
          <div
            className={`z-10 min-w-0 ${
              useStackedLayout
                ? "absolute inset-x-5 top-[5svh] md:inset-x-[5%]"
                : "relative h-full"
            }`}
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={perspective.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  ease: "easeInOut",
                }}
                className={`absolute inset-x-0 ${
                  useStackedLayout
                    ? "top-0"
                    : "top-1/2 flex h-[min(64svh,34rem)] -translate-y-1/2 flex-col justify-center"
                }`}
              >
                <div
                  className={`flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] md:text-xs ${philosophyTheme.label}`}
                >
                  <span className="h-px w-8 bg-current" aria-hidden="true" />
                  <span>PERSPECTIVE</span>
                </div>
                <h1
                  id="philosophy-current-heading"
                  className={`min-h-[2.04em] max-w-[680px] font-semibold leading-[1.02] tracking-[-0.055em] ${philosophyTheme.text} ${
                    useStackedLayout
                      ? "mt-4 text-[clamp(1.9rem,8vw,3rem)]"
                      : "mt-7 text-[clamp(2.4rem,5vw,4.5rem)]"
                  }`}
                >
                  <span>{perspective.title.slice(0, 3)}</span>
                  <span className="text-[#6381CE]">
                    {perspective.title.slice(3)}
                  </span>
                </h1>
                <p
                  className={`max-w-[620px] ${philosophyTheme.body} ${
                    useStackedLayout
                      ? "mt-4 text-[clamp(0.75rem,2.2svh,1rem)] leading-[1.55]"
                      : "mt-6 min-h-[18em] text-base leading-[1.8] md:text-lg"
                  }`}
                >
                  {perspective.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className={`z-10 ${
              useStackedLayout
                ? "absolute bottom-[10%] left-1/2 aspect-square w-[min(36vw,190px)] -translate-x-1/2"
                : "relative mx-auto aspect-square w-full max-w-[520px]"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[12%] left-1/2 h-12 w-[62%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(25,34,51,.18)_0%,rgba(99,129,206,.08)_42%,transparent_74%)] blur-lg"
            />
            <PhilosophyObject
              type="competence"
              active
              upright
            />
          </div>
        </div>

        <div className="absolute inset-x-5 bottom-5 z-20 mx-auto max-w-[1500px] md:inset-x-[5%]">
          <div className="mb-3 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] md:text-xs">
            <span className={philosophyTheme.label}>Scroll to explore ↓</span>
            <span className={philosophyTheme.label}>
              <AnimatePresence initial={false} mode="sync">
                <motion.span
                  key={activeIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.25,
                    ease: "easeInOut",
                  }}
                  className="inline-block w-[2ch] text-right tabular-nums"
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>{" "}
              /{" "}
              {String(philosophyPerspectives.length).padStart(2, "0")}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Philosophy perspective progress"
            aria-valuemin={1}
            aria-valuemax={philosophyPerspectives.length}
            aria-valuenow={activeIndex + 1}
            aria-valuetext={`Perspective ${activeIndex + 1} of ${philosophyPerspectives.length}`}
            className={`relative h-[3px] overflow-hidden ${philosophyTheme.progressTrack}`}
          >
            <motion.div
              aria-hidden="true"
              className={`absolute inset-0 origin-left ${philosophyTheme.progress}`}
              style={{ scaleX: scrollProgress }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
