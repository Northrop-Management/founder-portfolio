"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { ArrowDownRight, ArrowLeft, ArrowRight } from "lucide-react";
import {
  philosophyData,
  philosophyPageContent,
} from "@/data/philosophy";

const Philosophy3D = dynamic(() => import("./Philosophy3D"), {
  ssr: false,
  loading: () => <div className="h-full min-h-[240px] w-full" />,
});

export default function LeadershipPhilosophy() {
  const [activeIndex, setActiveIndex] = useState(0);
  const visualRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const visualInView = useInView(visualRef, { amount: 0.15 });
  const active = philosophyData[activeIndex];
  const move = (direction: number) =>
    setActiveIndex(
      (activeIndex + direction + philosophyData.length) %
        philosophyData.length,
    );

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative isolate overflow-hidden bg-white px-5 py-20 text-[#142238] md:px-12 md:py-24 lg:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 70% 20%,rgba(82,127,223,.12),transparent 52%),linear-gradient(rgba(82,127,223,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(82,127,223,.045) 1px,transparent 1px)",
          backgroundSize: "100% 100%,72px 72px,72px 72px",
          maskImage:
            "linear-gradient(to bottom,black 0%,black 72%,transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[30%] h-[460px] w-[460px] rounded-full bg-[#E7EEF8] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between gap-5"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#527FDF] md:text-xs">
            {philosophyPageContent.label}
          </p>
          <p className="text-right text-[9px] font-medium uppercase tracking-[0.2em] text-[#738195] md:text-[10px]">
            {philosophyPageContent.eyebrow}
          </p>
        </motion.div>

        <motion.h2
          id="philosophy-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-5 text-[clamp(2.2rem,4.1vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.05em] text-[#142238]"
        >
          {philosophyPageContent.heading}
        </motion.h2>

        <nav
          aria-label="Philosophy topics"
          className="mt-6 grid grid-cols-2 border-y border-[#D7E0EC] sm:grid-cols-5"
        >
          {philosophyData.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "step" : undefined}
                aria-controls="philosophy-showcase"
                onClick={() => setActiveIndex(index)}
                className="group relative min-h-[62px] border-b border-[#D7E0EC] px-3 py-3 text-left transition-colors hover:bg-[#F7F9FC] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#527FDF] sm:px-4"
              >
                {isActive && (
                  <motion.span
                    layoutId="philosophy-topic-active"
                    className="absolute left-0 top-0 h-[2px] w-full bg-[#527FDF]"
                    transition={{ duration: 0.3 }}
                  />
                )}
                <span className="block font-mono text-[9px] tracking-[0.12em] text-[#8A98AA]">
                  {item.number}
                </span>
                <span
                  className={`mt-1 block text-xs font-medium transition-colors md:text-[13px] ${
                    isActive
                      ? "text-[#527FDF]"
                      : "text-[#526071] group-hover:text-[#142238]"
                  }`}
                >
                  {item.category.charAt(0) +
                    item.category.slice(1).toLowerCase()}
                </span>
              </button>
            );
          })}
        </nav>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 overflow-hidden rounded-[8px] border border-[#D7E0EC] bg-white shadow-[0_24px_70px_rgba(20,34,56,.08)]"
          id="philosophy-showcase"
        >
          <div className="grid lg:grid-cols-[43%_57%]">
            <div className="relative flex min-h-[320px] flex-col overflow-hidden bg-[#E7EEF8] px-6 py-6 md:min-h-[380px] md:px-10 md:py-8 lg:min-h-[480px] lg:px-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(82,127,223,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(82,127,223,.09) 1px,transparent 1px)",
                  backgroundSize: "36px 36px",
                  maskImage:
                    "radial-gradient(ellipse at center,black 20%,transparent 85%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[46%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.82),rgba(213,225,241,.3)_62%,transparent_76%)] md:h-[370px] md:w-[370px]"
              />

              <div className="relative z-10 flex items-center justify-between">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#527FDF]">
                  PERSPECTIVE {active.number}
                </p>
                <span className="h-px w-10 bg-[#527FDF]/50" />
              </div>

              <div
                ref={visualRef}
                aria-hidden="true"
                className="relative z-10 flex min-h-[240px] flex-1 items-center justify-center py-4 md:min-h-[280px] lg:min-h-[300px]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full max-w-[440px]"
                  >
                    {visualInView && (
                      <Philosophy3D type={active.object} active />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative z-10 flex items-end justify-between border-t border-[#C7D4E5] pt-4">
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#738195]">
                    CURRENT PERSPECTIVE
                  </p>
                  <p className="mt-1 text-xl font-semibold tracking-[-0.035em] text-[#142238] md:text-2xl">
                    {active.category.charAt(0) +
                      active.category.slice(1).toLowerCase()}
                    .
                  </p>
                </div>
                <ArrowDownRight
                  aria-hidden="true"
                  size={20}
                  className="mb-1 text-[#527FDF]"
                />
              </div>
            </div>

            <div className="flex min-h-[400px] flex-col px-6 py-7 md:px-10 md:py-10 lg:min-h-[480px] lg:px-12 lg:py-10">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#738195]">
                  A NOTE ON {active.category}
                </p>
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#527FDF]">
                  {active.number} / {String(philosophyData.length).padStart(2, "0")}
                </p>
              </div>

              <div className="mt-3 h-px w-full bg-[#D7E0EC]">
                <motion.div
                  className="h-full bg-[#527FDF]"
                  animate={{
                    width: `${((activeIndex + 1) / philosophyData.length) * 100}%`,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1"
                >
                  <span
                    aria-hidden="true"
                    className="mt-7 block h-8 font-serif text-5xl leading-none text-[#527FDF]/35"
                  >
                    “
                  </span>
                  <h3 className="mt-2 text-[clamp(1.65rem,2.7vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-[#142238]">
                    {active.title}
                  </h3>
                  <p className="mt-4 max-w-[560px] text-[15px] leading-[1.75] text-[#526071]">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#D7E0EC] pt-5">
                <p className="text-xs font-semibold text-[#142238]">
                  {philosophyPageContent.author}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Previous philosophy topic"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E0EC] text-[#526071] transition-colors hover:border-[#527FDF] hover:bg-[#527FDF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527FDF]"
                  >
                    <ArrowLeft
                      size={16}
                      className="transition-transform group-hover:-translate-x-0.5"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Next philosophy topic"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E0EC] text-[#526071] transition-colors hover:border-[#527FDF] hover:bg-[#527FDF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527FDF]"
                  >
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
