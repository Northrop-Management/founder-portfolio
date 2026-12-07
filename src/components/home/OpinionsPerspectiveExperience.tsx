"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import OpinionsIllustration from "@/components/home/OpinionsIllustration";
import { opinions, type Opinion } from "@/data/opinions";

const stackedLayoutQuery =
  "(max-width: 767px), (max-width: 1023px) and (max-height: 620px)";

function subscribeToLayoutChange(onChange: () => void) {
  const mediaQuery = window.matchMedia(stackedLayoutQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getStackedLayoutSnapshot() {
  return window.matchMedia(stackedLayoutQuery).matches;
}

type PerspectiveNavigationProps = {
  activeIndex: number;
  compact: boolean;
  onSelect: (index: number) => void;
  reduceMotion: boolean;
};

function PerspectiveNavigation({
  activeIndex,
  compact,
  onSelect,
  reduceMotion,
}: PerspectiveNavigationProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!compact) return;

    const container = containerRef.current;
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
  }, [activeIndex, compact, reduceMotion]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = Math.min(opinions.length - 1, index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = Math.max(0, index - 1);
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
    <nav
      aria-label="Explore perspectives"
      className={compact ? "min-w-0" : "flex min-h-0 min-w-0 flex-col justify-center"}
    >
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#667085]">
        Explore Perspectives
      </p>
      <div
        ref={containerRef}
        className={
          compact
            ? "flex overflow-x-auto border-y border-[#E2E5EA] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "min-w-0"
        }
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
              aria-controls={`selected-perspective-panel-${opinion.id}`}
              onClick={() => onSelect(index)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" || event.pointerType === "pen") {
                  onSelect(index);
                }
              }}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`group relative flex shrink-0 cursor-pointer items-center gap-3 border-b border-[#E2E5EA] px-3 text-left transition-colors duration-300 motion-reduce:transition-none ${
                compact
                  ? "min-h-[58px] min-w-[190px]"
                  : "min-h-[61px] w-full px-4"
              }`}
            >
              <span
                className={`font-mono text-xs tracking-[0.08em] ${
                  isActive ? "text-[#607BB6]" : "text-[#98A2B3]"
                }`}
              >
                {opinion.number}
              </span>
              <span
                className={`min-w-0 flex-1 text-[13px] leading-5 transition-colors duration-300 motion-reduce:transition-none md:text-sm ${
                  isActive
                    ? "font-semibold text-[#171E2F]"
                    : "font-medium text-[#98A2B3] group-hover:text-[#526071]"
                }`}
              >
                {opinion.navigationTitle}
              </span>
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  layoutId="active-opinion-underline"
                  transition={{ duration: reduceMotion ? 0 : 0.28 }}
                  className="absolute inset-x-3 bottom-0 h-px bg-[#607BB6]"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function HighlightedHeading({
  opinion,
  compact,
}: {
  opinion: Opinion;
  compact: boolean;
}) {
  const highlightIndex = opinion.heading.indexOf(opinion.highlight);

  if (highlightIndex < 0) {
    return (
      <h2
        id={`selected-perspective-heading-${opinion.id}`}
        className={`max-w-[620px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#171E2F] ${
          compact
            ? "text-[clamp(1.9rem,8vw,2.7rem)]"
            : "text-[clamp(2rem,3vw,3.2rem)]"
        }`}
      >
        {opinion.heading}
      </h2>
    );
  }

  return (
    <h2
      id={`selected-perspective-heading-${opinion.id}`}
      className={`max-w-[620px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#171E2F] ${
        compact
          ? "text-[clamp(1.9rem,8vw,2.7rem)]"
          : "text-[clamp(2rem,3vw,3.2rem)]"
      }`}
    >
      {opinion.heading.slice(0, highlightIndex)}
      <span className="text-[#607BB6]">{opinion.highlight}</span>
      {opinion.heading.slice(highlightIndex + opinion.highlight.length)}
    </h2>
  );
}

type PerspectivePanelProps = {
  active: Opinion;
  activeIndex: number;
  compact: boolean;
  direction: number;
  onSelect: (index: number) => void;
  progress: MotionValue<number>;
  reduceMotion: boolean;
};

function PerspectivePanel({
  active,
  activeIndex,
  compact,
  direction,
  onSelect,
  progress,
  reduceMotion,
}: PerspectivePanelProps) {
  return (
    <div
      className={
        compact
          ? "relative mt-5"
          : "relative h-full min-h-0"
      }
    >
      <AnimatePresence initial={false} mode={compact ? "wait" : "sync"} custom={direction}>
        <motion.article
          key={active.id}
          id={`selected-perspective-panel-${active.id}`}
          aria-labelledby={`selected-perspective-heading-${active.id}`}
          custom={direction}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: compact ? 12 : 34, filter: "blur(4px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: direction > 0 ? -18 : 18,
                  filter: "blur(5px)",
                }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.38,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`isolate flex flex-col overflow-hidden border border-[#E2E5EA] bg-[#F7F8FA] ${
            compact
              ? "relative min-h-[580px] rounded-[2px] p-5 sm:p-7"
              : "absolute inset-0 rounded-[2px] p-6 md:p-8 lg:p-10"
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-8 z-0 select-none text-[clamp(9rem,16vw,14rem)] font-semibold leading-none tracking-[-0.09em] text-[rgba(23,30,47,0.035)]"
          >
            {active.number}
          </span>

          <div className="relative z-10 flex items-center text-[10px] font-medium uppercase tracking-[0.16em] text-[#667085] md:text-[11px]">
            <p className="min-w-0 truncate">
              <span className="font-mono text-[#607BB6]">
                {active.number}
              </span>
              <span aria-hidden="true" className="px-2 text-[#98A2B3]">
                /
              </span>
              {active.category}
            </p>
          </div>

          <div
            className={`relative z-10 mt-4 items-center ${
              compact
                ? "flex flex-col items-stretch gap-3"
                : "grid min-h-[220px] grid-cols-[minmax(0,1fr)_minmax(170px,260px)] gap-3 md:min-h-[235px] md:gap-5 lg:grid-cols-[minmax(0,1fr)_280px]"
            }`}
          >
            <HighlightedHeading opinion={active} compact={compact} />
            <div
              aria-hidden="true"
              className={`relative mx-auto w-full ${
                compact
                  ? "h-[185px] max-w-[210px]"
                  : "h-[205px] max-w-[240px] md:h-[225px] md:max-w-[250px] lg:h-[260px] lg:max-w-[280px]"
              }`}
            >
              <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-7 w-[72%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(25,34,51,.18)_0%,rgba(99,129,206,.08)_42%,transparent_74%)] blur-md" />
              <OpinionsIllustration artwork={active.artwork} />
            </div>
          </div>

          <div className="relative z-10 mt-2">
            <p className="max-w-[760px] text-[14px] leading-[1.75] text-[#667085] md:text-[15px]">
              {active.description}
            </p>

            {active.articleTitle && active.articleUrl && (
              <div className="mt-5 border-t border-[#E2E5EA] pt-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#667085]">
                  Related Reading
                </p>
                <a
                  href={active.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex max-w-full items-start gap-2 text-sm font-medium leading-6 text-[#171E2F] transition-colors motion-reduce:transition-none hover:text-[#607BB6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#607BB6] md:text-[15px]"
                >
                  <span>{active.articleTitle}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="mt-1 shrink-0 transition-transform duration-250 motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            )}
          </div>

          <div className="relative z-10 mt-auto border-t border-[#E2E5EA] pt-4">
            <div className="flex items-center gap-4">
              <p className="shrink-0 font-mono text-[11px] tracking-[0.1em] text-[#667085]">
                {active.number} / {String(opinions.length).padStart(2, "0")}
              </p>
              <div
                role="progressbar"
                aria-label="Perspective progress"
                aria-valuemin={1}
                aria-valuemax={opinions.length}
                aria-valuenow={activeIndex + 1}
                aria-valuetext={`Perspective ${active.number} of ${opinions.length}`}
                className="h-px min-w-0 flex-1 bg-[#DCE1E9]"
              >
                <motion.div
                  aria-hidden="true"
                  className="h-full origin-left bg-[#607BB6]"
                  style={{ scaleX: progress, width: "100%" }}
                />
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous perspective"
                  disabled={activeIndex === 0}
                  onClick={() => onSelect(activeIndex - 1)}
                  className="group inline-flex size-9 items-center justify-center rounded-full border border-[#C9CFD9] text-[#344054] transition-colors duration-250 motion-reduce:transition-none hover:border-[#607BB6] hover:bg-[#EEF2F8] hover:text-[#607BB6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#607BB6] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#C9CFD9] disabled:hover:bg-transparent disabled:hover:text-[#344054]"
                >
                  <ArrowLeft
                    aria-hidden="true"
                    size={16}
                    className="transition-transform group-hover:-translate-x-0.5"
                  />
                </button>
                <button
                  type="button"
                  aria-label="Next perspective"
                  disabled={activeIndex === opinions.length - 1}
                  onClick={() => onSelect(activeIndex + 1)}
                  className="group inline-flex size-9 items-center justify-center rounded-full border border-[#C9CFD9] text-[#344054] transition-colors duration-250 motion-reduce:transition-none hover:border-[#607BB6] hover:bg-[#EEF2F8] hover:text-[#607BB6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#607BB6] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#C9CFD9] disabled:hover:bg-transparent disabled:hover:text-[#344054]"
                >
                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

export default function OpinionsPerspectiveExperience() {
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = Boolean(useReducedMotion());
  const progress = useMotionValue(0);
  const compact = useSyncExternalStore(
    subscribeToLayoutChange,
    getStackedLayoutSnapshot,
    () => false,
  );
  const active = opinions[activeIndex];

  useEffect(() => {
    if (compact) {
      progress.set((activeIndex + 1) / opinions.length);
      return;
    }

    const updateScrollProgress = () => {
      const wrapper = scrollWrapperRef.current;
      if (!wrapper) return;

      const wrapperStart = window.scrollY + wrapper.getBoundingClientRect().top;
      const scrollDistance = Math.max(
        1,
        wrapper.offsetHeight - window.innerHeight,
      );
      const nextProgress = Math.max(
        0,
        Math.min(1, (window.scrollY - wrapperStart) / scrollDistance),
      );
      const nextIndex = Math.min(
        opinions.length - 1,
        Math.floor(nextProgress * opinions.length),
      );

      progress.set(nextProgress);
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
  }, [activeIndex, compact, progress]);

  const selectPerspective = (index: number) => {
    const nextIndex = Math.max(0, Math.min(opinions.length - 1, index));
    if (compact) {
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
      progress.set((nextIndex + 1) / opinions.length);
      return;
    }

    const wrapper = scrollWrapperRef.current;
    if (!wrapper) return;

    const wrapperStart = window.scrollY + wrapper.getBoundingClientRect().top;
    const scrollDistance = Math.max(
      1,
      wrapper.offsetHeight - window.innerHeight,
    );
    const targetProgress = (nextIndex + 0.5) / opinions.length;

    window.scrollTo({
      top: wrapperStart + scrollDistance * targetProgress,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  const content = (
    <section
      aria-label="Opinions and perspectives"
      className={`bg-white text-[#171E2F] ${
        compact
          ? "px-5 py-8 sm:px-8"
          : "relative sticky top-0 h-svh overflow-hidden"
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1440px] flex-col ${
          compact
            ? ""
            : "h-full px-0 pb-5 pt-4 sm:px-2 md:px-8 md:pb-6 md:pt-5 lg:px-14"
        }`}
      >
        <header className="flex h-11 shrink-0 items-center justify-between gap-4 border-b border-[#DCE1E9] pr-12 text-[9px] font-medium uppercase tracking-[0.2em] text-[#667085] md:pr-0 md:text-[10px]">
          <p className="flex min-w-0 items-center gap-2.5 truncate">
            <span aria-hidden="true" className="size-1.5 shrink-0 bg-[#607BB6]" />
            <span className="truncate">Opinions / Perspectives</span>
          </p>
        </header>

        <div
          className={
            compact
              ? "mt-6"
              : "grid min-h-0 flex-1 items-stretch gap-6 py-5 md:grid-cols-[minmax(0,28fr)_minmax(0,72fr)] md:gap-8 lg:gap-12"
          }
        >
          {compact && (
            <PerspectiveNavigation
              activeIndex={activeIndex}
              compact
              onSelect={selectPerspective}
              reduceMotion={reduceMotion}
            />
          )}
          {!compact && (
            <PerspectiveNavigation
              activeIndex={activeIndex}
              compact={false}
              onSelect={selectPerspective}
              reduceMotion={reduceMotion}
            />
          )}
          <PerspectivePanel
            active={active}
            activeIndex={activeIndex}
            compact={compact}
            direction={direction}
            onSelect={selectPerspective}
            progress={progress}
            reduceMotion={reduceMotion}
          />
        </div>
      </div>
      {!compact && (
        <p className="pointer-events-none absolute bottom-2 right-16 z-20 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.18em] text-[#667085]">
          Scroll to explore
          <ArrowDown aria-hidden="true" size={12} />
        </p>
      )}
    </section>
  );

  if (compact) return content;

  return (
    <div ref={scrollWrapperRef} className="relative h-[700svh]">
      {content}
    </div>
  );
}
