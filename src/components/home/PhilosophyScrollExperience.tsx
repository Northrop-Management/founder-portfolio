"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PhilosophyObject from "@/components/home/PhilosophyObject";
import PhilosophyPerspectiveSection from "@/components/home/PhilosophyPerspectiveSection";
import {
  philosophyPageContent,
  philosophyPerspectives,
} from "@/data/philosophy.data";

const stackedLayoutQuery =
  "(max-width: 767px), (max-width: 1023px) and (max-height: 620px)";

const themeStyles = {
  "off-white": {
    background: "#F7F8FA",
    text: "text-[#192233]",
    body: "text-[#536075]",
    label: "text-[#6381CE]",
    grid: "rgba(99,129,206,.055)",
    accent: "rgba(99,129,206,.12)",
    progress: "bg-[#6381CE]",
    progressTrack: "bg-[#C7D0DF]",
  },
  "pale-blue": {
    background: "#E9EEF6",
    text: "text-[#192233]",
    body: "text-[#536075]",
    label: "text-[#6381CE]",
    grid: "rgba(99,129,206,.065)",
    accent: "rgba(99,129,206,.16)",
    progress: "bg-[#6381CE]",
    progressTrack: "bg-[#C7D0DF]",
  },
  navy: {
    background: "#142238",
    text: "text-white",
    body: "text-[#C3CEE0]",
    label: "text-[#A9C9FF]",
    grid: "rgba(195,206,224,.055)",
    accent: "rgba(99,129,206,.22)",
    progress: "bg-[#A9C9FF]",
    progressTrack: "bg-white/25",
  },
} as const;

const backgroundStops = [
  0,
  0.05,
  ...Array.from({ length: 9 }, (_, index) => (index + 1.5) / 10),
  1,
];

const backgroundColors = [
  themeStyles[philosophyPerspectives[0].background].background,
  themeStyles[philosophyPerspectives[0].background].background,
  ...philosophyPerspectives.slice(1).map(
    (perspective) => themeStyles[perspective.background].background,
  ),
  themeStyles[philosophyPerspectives.at(-1)!.background].background,
];

function getSceneVariants(reduceMotion: boolean) {
  return {
    enter: (direction: number) => ({
      opacity: 0,
      y: direction > 0 ? 12 : -12,
    }),
    center: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.3,
        ease: [0.22, 1, 0.36, 1] as const,
        delayChildren: reduceMotion ? 0 : 0.04,
        staggerChildren: reduceMotion ? 0 : 0.09,
      },
    },
    exit: (direction: number) => ({
      opacity: 0,
      y: direction > 0 ? -12 : 12,
      transition: {
        duration: reduceMotion ? 0 : 0.22,
        ease: [0.4, 0, 1, 1] as const,
        staggerChildren: reduceMotion ? 0 : 0.035,
        staggerDirection: -1,
      },
    }),
  };
}

function getTextVariants(reduceMotion: boolean) {
  return {
    enter: (direction: number) => ({
      opacity: 0,
      y: direction > 0 ? 30 : -30,
      filter: "blur(2px)",
    }),
    center: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: reduceMotion ? 0 : 0.38,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: (direction: number) => ({
      opacity: 0,
      y: direction > 0 ? -30 : 30,
      filter: "blur(2px)",
      transition: {
        duration: reduceMotion ? 0 : 0.2,
        ease: [0.4, 0, 1, 1] as const,
      },
    }),
  };
}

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
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const scrollProgress = useMotionValue(0);
  const useStackedLayout = useSyncExternalStore(
    subscribeToLayoutChange,
    getStackedLayoutSnapshot,
    () => false,
  );
  const backgroundColor = useTransform(
    scrollProgress,
    backgroundStops,
    backgroundColors,
  );
  const perspective = philosophyPerspectives[activeIndex];
  const theme = themeStyles[perspective.background];
  const objectFirst = perspective.layout === "object-left";

  useEffect(() => {
    const updateScrollProgress = () => {
      const wrapper = scrollWrapperRef.current;
      if (!wrapper) return;

      const wrapperStart = window.scrollY + wrapper.getBoundingClientRect().top;
      const scrollDistance = Math.max(
        1,
        wrapper.offsetHeight - window.innerHeight,
      );
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - wrapperStart) / scrollDistance),
      );
      const nextIndex = Math.min(
        philosophyPerspectives.length - 1,
        Math.floor(progress * philosophyPerspectives.length),
      );

      scrollProgress.set(progress);
      if (nextIndex === activeIndexRef.current) return;

      setDirection(nextIndex > activeIndexRef.current ? 1 : -1);
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, [scrollProgress]);

  useEffect(() => {
    if (useStackedLayout) {
      delete document.documentElement.dataset.philosophyTheme;
      return;
    }

    document.documentElement.dataset.philosophyTheme =
      perspective.background === "navy" ? "navy" : "light";

    return () => {
      delete document.documentElement.dataset.philosophyTheme;
    };
  }, [perspective.background, reduceMotion, useStackedLayout]);

  if (useStackedLayout) {
    return (
      <>
        {philosophyPerspectives.map((item) => (
          <PhilosophyPerspectiveSection key={item.id} perspective={item} />
        ))}
      </>
    );
  }

  return (
    <div ref={scrollWrapperRef} className="relative h-[1000dvh]">
      <section
        aria-label="Founding perspectives"
        aria-labelledby="philosophy-current-heading"
        className="sticky top-0 h-dvh w-full overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ backgroundColor }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            backgroundImage: `linear-gradient(${theme.grid} 1px,transparent 1px),linear-gradient(90deg,${theme.grid} 1px,transparent 1px)`,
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
          style={{ backgroundColor: theme.accent }}
        />

        <motion.div
          layout
          className="relative z-10 mx-auto grid h-full w-full max-w-[1600px] grid-cols-2 items-center gap-8 px-5 pb-32 pt-24 md:gap-10 md:px-[5%] lg:gap-14"
          transition={{
            layout: {
              duration: reduceMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
        >
          <motion.div
            layout="position"
            style={{ order: objectFirst ? 1 : 2 }}
            className="relative z-10 mx-auto aspect-square w-full max-w-[520px]"
            transition={{
              layout: {
                duration: reduceMotion ? 0 : 0.55,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[12%] left-1/2 h-12 w-[62%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(25,34,51,.18)_0%,rgba(99,129,206,.08)_42%,transparent_74%)] blur-lg"
            />
            <PhilosophyObject type={perspective.objectType} active />
          </motion.div>

          <div
            className="relative z-10 flex min-w-0 flex-col justify-center"
            style={{ order: objectFirst ? 2 : 1 }}
          >
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={perspective.id}
                custom={direction}
                variants={getSceneVariants(Boolean(reduceMotion))}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <motion.div
                  custom={direction}
                  variants={getTextVariants(Boolean(reduceMotion))}
                  className={`flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] md:text-xs ${theme.label}`}
                >
                  <span
                    className="h-px w-8 bg-current"
                    aria-hidden="true"
                  />
                  <span>
                    {perspective.number} / PERSPECTIVE
                  </span>
                </motion.div>
                <motion.h1
                  id="philosophy-current-heading"
                  custom={direction}
                  variants={getTextVariants(Boolean(reduceMotion))}
                  className={`mt-7 max-w-[680px] text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.055em] ${theme.text}`}
                >
                  <span>{perspective.title.slice(0, 3)}</span>
                  <span
                    className={
                      perspective.background === "navy"
                        ? "text-[#A9C9FF]"
                        : "text-[#6381CE]"
                    }
                  >
                    {perspective.title.slice(3)}
                  </span>
                </motion.h1>
                <motion.p
                  custom={direction}
                  variants={getTextVariants(Boolean(reduceMotion))}
                  className={`mt-6 max-w-[620px] text-base leading-[1.8] md:text-lg ${theme.body}`}
                >
                  {perspective.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="absolute inset-x-5 bottom-5 z-20 mx-auto max-w-[1500px] md:inset-x-[5%]">
          <div className="mb-3 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] md:text-xs">
            <span className={theme.label}>Scroll to explore ↓</span>
            <span className={theme.label}>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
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
            className={`relative h-[3px] overflow-hidden ${theme.progressTrack}`}
          >
            <motion.div
              aria-hidden="true"
              className={`absolute inset-0 origin-left ${theme.progress}`}
              style={{ scaleX: scrollProgress }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
