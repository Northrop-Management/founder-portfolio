
"use client";

import { useEffect, useRef, useState } from "react";

import JourneyCard from "./JourneyCard";
import { journeyData } from "@/data/journey";

export default function JourneyStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stackRef = useRef<HTMLDivElement>(null);
  const activeChapter = journeyData.chapters[activeIndex];

  useEffect(() => {
    let frame = 0;

    const updateActiveChapter = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const panels =
          stackRef.current?.querySelectorAll<HTMLElement>(
            ".journey-stack-panel"
          );

        if (!panels) return;

        const activationPoint = window.innerHeight * 0.42;
        let nextActiveIndex = 0;

        panels.forEach((panel, index) => {
          if (panel.getBoundingClientRect().top <= activationPoint) {
            nextActiveIndex = index;
          }
        });

        setActiveIndex((currentIndex) =>
          currentIndex === nextActiveIndex
            ? currentIndex
            : nextActiveIndex
        );
      });
    };

    updateActiveChapter();
    window.addEventListener("scroll", updateActiveChapter, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveChapter);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveChapter);
      window.removeEventListener("resize", updateActiveChapter);
    };
  }, []);

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 767px)");

    const syncNorthropCardHeight = () => {
      const viewportWidth = document.documentElement.clientWidth;
      stackRef.current?.style.setProperty(
        "--journey-viewport-width",
        `${viewportWidth}px`
      );
      const cardColumn = stackRef.current?.querySelector(
        ".journey-stack-panel"
      )?.parentElement;
      const cardColumnLeft = cardColumn?.getBoundingClientRect().left ?? 0;
      stackRef.current?.style.setProperty(
        "--journey-panel-negative-left",
        `${-cardColumnLeft}px`
      );

      const cards =
        stackRef.current?.querySelectorAll<HTMLElement>(
          ".journey-stack-panel-content > article"
        );
      const thirdCard = cards?.[2];
      const fourthCard = cards?.[3];

      if (!thirdCard || !fourthCard) return;

      fourthCard.style.minHeight = mobileViewport.matches
        ? `${thirdCard.getBoundingClientRect().height}px`
        : "";
    };

    syncNorthropCardHeight();

    const cards =
      stackRef.current?.querySelectorAll<HTMLElement>(
        ".journey-stack-panel-content > article"
      );
    const observer = new ResizeObserver(syncNorthropCardHeight);

    if (cards?.[2]) observer.observe(cards[2]);
    window.addEventListener("resize", syncNorthropCardHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncNorthropCardHeight);
    };
  }, []);

  return (
    <div
      ref={stackRef}
      className="journey-stack relative z-10 mx-auto w-full max-w-[1460px] px-4 pb-32 md:px-8 xl:px-0"
    >
      <div className="grid items-start gap-4 xl:grid-cols-[140px_minmax(0,1fr)_140px] xl:gap-8">
        <aside
          aria-label="Current journey chapter"
          className="relative z-30 flex items-center justify-between gap-6 rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-white/45 backdrop-blur-md xl:sticky xl:top-[42vh] xl:block xl:rounded-none xl:border-0 xl:bg-transparent xl:px-0 xl:py-0 xl:backdrop-blur-none"
        >
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
              Chapter
            </span>
            <p className="mt-1 font-mono text-xl text-white/75">
              {activeChapter.number}
            </p>
          </div>

          <div className="text-right xl:hidden">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
              Stage
            </span>
            <p className="mt-1 text-xs font-medium text-white/75">
              {activeChapter.label}
            </p>
          </div>
        </aside>

        <div className="min-w-0">
          {journeyData.chapters.map((chapter, index) => (
            <div
              key={chapter.id}
              className="journey-stack-panel"
              style={{
                zIndex: index + 1,
                ["--stack-index" as string]: index,
              }}
            >
              <div className="journey-stack-panel-content">
                <JourneyCard chapter={chapter} index={index} />
              </div>
            </div>
          ))}
        </div>

        <aside
          aria-label="Current journey stage"
          className="sticky top-[42vh] z-30 hidden self-start text-white/45 xl:block"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
            Stage
          </span>
          <p className="mt-3 text-xs font-medium leading-5 text-white/75">
            {activeChapter.label}
          </p>
        </aside>
      </div>
    </div>
  );
}
