"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  disagreementNote,
  opinionClosing,
  opinions,
  type Opinion,
} from "@/data/opinions";

type PerspectiveNavigationProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
  reduceMotion: boolean;
};

function PerspectiveNavigation({
  activeIndex,
  onSelect,
  reduceMotion,
}: PerspectiveNavigationProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const previousIndex = useRef(activeIndex);

  useEffect(() => {
    if (previousIndex.current === activeIndex) {
      return;
    }

    previousIndex.current = activeIndex;
    const container = tabsContainerRef.current;
    const activeTab = tabRefs.current[activeIndex];

    if (!container || !activeTab || container.scrollWidth <= container.clientWidth) {
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const left =
      container.scrollLeft +
      tabRect.left -
      containerRect.left -
      (container.clientWidth - tabRect.width) / 2;

    container.scrollTo({
      left,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeIndex, reduceMotion]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % opinions.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + opinions.length) % opinions.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = opinions.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    onSelect(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <nav aria-label="Explore perspectives" className="min-w-0">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#667085]">
        Explore Perspectives
      </p>
      <div
        ref={tabsContainerRef}
        className="flex overflow-x-auto border-y border-[#E2E5EA] md:block md:overflow-visible md:border-y-0"
      >
        {opinions.map((opinion, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={opinion.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              aria-current={isActive ? "step" : undefined}
              aria-controls="selected-perspective-panel"
              onClick={() => onSelect(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`group relative flex min-h-[62px] min-w-[190px] shrink-0 items-center gap-3 border-r border-[#E2E5EA] px-4 py-3 text-left transition-colors duration-250 motion-reduce:transition-none before:absolute before:inset-y-0 before:left-0 before:w-[3px] md:min-w-0 md:border-r-0 md:border-b md:px-4 ${
                isActive
                  ? "bg-[#EEF2F8] text-[#171E2F] before:bg-[#607BB6]"
                  : "text-[#344054] before:bg-transparent hover:bg-[#F7F8FA] hover:text-[#607BB6]"
              } focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#607BB6]`}
            >
              <span
                className={`shrink-0 font-mono text-xs tracking-[0.08em] ${
                  isActive ? "text-[#607BB6]" : "text-[#667085]"
                }`}
              >
                {opinion.number}
              </span>
              <span
                className={`min-w-0 flex-1 text-[13px] leading-5 transition-colors duration-250 motion-reduce:transition-none xl:text-sm ${
                  isActive ? "font-semibold" : "font-medium"
                }`}
              >
                {opinion.navigationTitle}
              </span>
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  layoutId="active-perspective-arrow"
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                  className="shrink-0 text-[#607BB6]"
                >
                  <ArrowRight size={16} />
                </motion.span>
              )}
              {!isActive && (
                <ArrowRight
                  aria-hidden="true"
                  size={15}
                  className="shrink-0 text-[#98A2B3] opacity-0 transition-all duration-250 motion-reduce:transition-none group-hover:translate-x-1 group-hover:text-[#607BB6] group-hover:opacity-100"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

type PerspectivePanelProps = {
  active: Opinion;
  activeIndex: number;
  onSelect: (index: number) => void;
  reduceMotion: boolean;
};

function PerspectivePanel({
  active,
  activeIndex,
  onSelect,
  reduceMotion,
}: PerspectivePanelProps) {
  const progress = ((activeIndex + 1) / opinions.length) * 100;

  return (
    <article
      id="selected-perspective-panel"
      aria-labelledby="selected-perspective-heading"
      className="relative isolate flex min-h-[480px] flex-col overflow-hidden rounded-[2px] border border-[#E2E5EA] bg-[#F7F8FA] p-5 sm:p-6 md:p-8 lg:p-11"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-8 z-0 select-none text-[clamp(8rem,18vw,15rem)] font-semibold leading-none tracking-[-0.09em] text-[rgba(23,30,47,0.04)] md:-right-4 md:-top-10"
      >
        {active.number}
      </span>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{
            duration: reduceMotion ? 0.01 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10 flex flex-1 flex-col"
        >
          <div className="flex items-start justify-between gap-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#607BB6]">
              Perspective / {active.number}
            </p>
            <p className="text-right text-[10px] font-medium uppercase tracking-[0.14em] text-[#667085]">
              {active.category}
            </p>
          </div>

          <h3
            id="selected-perspective-heading"
            className="mt-11 max-w-[700px] text-[clamp(2rem,3.2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-[#171E2F] md:mt-14"
          >
            {active.heading}
          </h3>
          <span
            aria-hidden="true"
            className="mt-6 h-[2px] w-12 bg-[#607BB6]"
          />
          <p className="mt-6 max-w-[690px] text-base leading-[1.75] text-[#667085] md:text-[17px]">
            {active.description}
          </p>

          {active.articleTitle && active.articleUrl && (
            <div className="mt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#667085]">
                Related Reading
              </p>
              <a
                href={active.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex max-w-full items-start gap-2 text-sm font-medium leading-6 text-[#171E2F] transition-colors motion-reduce:transition-none hover:text-[#607BB6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#607BB6] md:text-base"
              >
                <span>{active.articleTitle}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  className="mt-1 shrink-0 transition-transform duration-250 motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mt-8 border-t border-[#E2E5EA] pt-5">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs tracking-[0.12em] text-[#667085]">
            {active.number} / {String(opinions.length).padStart(2, "0")}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous perspective"
              disabled={activeIndex === 0}
              onClick={() => onSelect(activeIndex - 1)}
              className="group inline-flex size-10 items-center justify-center rounded-full border border-[#C9CFD9] text-[#344054] transition-colors duration-250 motion-reduce:transition-none hover:border-[#607BB6] hover:bg-[#EEF2F8] hover:text-[#607BB6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#607BB6] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#C9CFD9] disabled:hover:bg-transparent disabled:hover:text-[#344054]"
            >
              <ArrowLeft
                aria-hidden="true"
                size={17}
                className="transition-transform duration-250 motion-reduce:transition-none group-hover:-translate-x-0.5"
              />
            </button>
            <button
              type="button"
              aria-label="Next perspective"
              disabled={activeIndex === opinions.length - 1}
              onClick={() => onSelect(activeIndex + 1)}
              className="group inline-flex size-10 items-center justify-center rounded-full border border-[#C9CFD9] text-[#344054] transition-colors duration-250 motion-reduce:transition-none hover:border-[#607BB6] hover:bg-[#EEF2F8] hover:text-[#607BB6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#607BB6] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#C9CFD9] disabled:hover:bg-transparent disabled:hover:text-[#344054]"
            >
              <ArrowRight
                aria-hidden="true"
                size={17}
                className="transition-transform duration-250 motion-reduce:transition-none group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="Perspective progress"
          aria-valuemin={1}
          aria-valuemax={opinions.length}
          aria-valuenow={activeIndex + 1}
          aria-valuetext={`Perspective ${active.number} of ${opinions.length}`}
          className="mt-4 h-[2px] w-full bg-[#E2E5EA]"
        >
          <div
            className="h-full bg-[#607BB6] transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </article>
  );
}

function DisagreementNote() {
  return (
    <section
      aria-labelledby="disagreement-heading"
      className="bg-[#F7F8FA] px-5 py-20 md:px-12 md:py-24 lg:px-20"
    >
      <div className="mx-auto max-w-[1040px] border-l-[3px] border-[#607BB6] pl-6 sm:pl-8 md:pl-12">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1 -top-4 text-5xl font-medium leading-none text-[#DCE3EF] md:right-0 md:text-6xl"
          >
            “
          </span>
          <p
            id="disagreement-heading"
            className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#607BB6]"
          >
            A Note on Disagreement
          </p>
          <div className="mt-7 max-w-[800px] space-y-4 text-base leading-[1.8] text-[#667085] md:text-[17px]">
            {disagreementNote.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-8 max-w-[900px] text-[clamp(1.35rem,2.2vw,2rem)] font-medium leading-[1.35] tracking-[-0.025em] text-[#171E2F]">
            {disagreementNote.closing}
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function OpinionsClosingCTA() {
  return (
    <section
      aria-labelledby="opinions-closing-heading"
      className="relative isolate flex min-h-[350px] items-center justify-center overflow-hidden bg-[#F7F8FA] px-5 py-10 text-center text-[#171E2F] md:px-12"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute"
        style={{ width: 400, height: 400, right: -112, top: -176 }}
      >
        <circle cx="250" cy="175" r="145" stroke="#D5DEED" />
        <circle cx="250" cy="175" r="185" stroke="#D5DEED" />
      </svg>
      <div className="relative z-10 mx-auto max-w-[760px]">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#607BB6] md:text-xs">
          {opinionClosing.eyebrow}
        </p>
        <h2
          id="opinions-closing-heading"
          className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-0.045em] md:text-5xl"
        >
          <span className="block">{opinionClosing.heading[0]}</span>
          <span className="block text-[#607BB6]">
            {opinionClosing.heading[1]}
          </span>
        </h2>
        <p className="mt-4 text-sm leading-6 text-[#667085] md:text-base">
          {opinionClosing.description}
        </p>
        <Link
          href={opinionClosing.href}
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 bg-[#192233] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2B3B59] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#607BB6]"
        >
          {opinionClosing.buttonLabel}
          <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </section>
  );
}

export default function ArticlesAndOpinions() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const active = opinions[activeIndex];

  return (
    <>
      <section
        id="articles"
        aria-label="Opinions and perspectives"
        className="bg-white px-5 py-20 text-[#171E2F] md:px-12 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="grid gap-7 md:grid-cols-[minmax(0,0.58fr)_minmax(0,1fr)] md:gap-7 lg:grid-cols-[minmax(0,0.47fr)_minmax(0,1fr)] lg:gap-11">
            <PerspectiveNavigation
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              reduceMotion={reduceMotion}
            />
            <PerspectivePanel
              active={active}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              reduceMotion={reduceMotion}
            />
          </div>
        </div>
      </section>
      <DisagreementNote />
      <OpinionsClosingCTA />
    </>
  );
}
