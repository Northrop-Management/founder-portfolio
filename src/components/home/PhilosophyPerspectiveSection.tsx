"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { PhilosophyPerspective } from "@/data/philosophy.data";
import PhilosophyObject from "@/components/home/PhilosophyObject";

const themeStyles = {
  "off-white": {
    background: "bg-[#F7F8FA]",
    text: "text-[#192233]",
    body: "text-[#536075]",
    label: "text-[#6381CE]",
    divider: "border-[#D5DCE7]",
    grid: "rgba(99,129,206,.055)",
    accent: "rgba(99,129,206,.12)",
  },
  "pale-blue": {
    background: "bg-[#E9EEF6]",
    text: "text-[#192233]",
    body: "text-[#536075]",
    label: "text-[#6381CE]",
    divider: "border-[#D5DCE7]",
    grid: "rgba(99,129,206,.065)",
    accent: "rgba(99,129,206,.16)",
  },
  navy: {
    background: "bg-[#192233]",
    text: "text-white",
    body: "text-[#C3CEE0]",
    label: "text-[#A9C9FF]",
    divider: "border-white/15",
    grid: "rgba(195,206,224,.055)",
    accent: "rgba(99,129,206,.22)",
  },
} as const;

export default function PhilosophyPerspectiveSection({
  perspective,
}: {
  perspective: PhilosophyPerspective;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });
  const reduceMotion = useReducedMotion();
  const theme = themeStyles[perspective.background];
  const objectFirst = perspective.layout === "object-left";

  return (
    <motion.article
      ref={sectionRef}
      aria-labelledby={`perspective-${perspective.id}`}
      className={`relative isolate overflow-hidden border-b ${theme.background} ${theme.divider}`}
    >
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

      <div className="relative mx-auto grid min-h-0 w-full max-w-[1600px] grid-cols-1 items-center gap-8 px-5 py-10 md:min-h-[620px] md:grid-cols-2 md:gap-10 md:px-[5%] md:py-16 lg:gap-14 lg:py-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 order-1 flex flex-col justify-center ${
            objectFirst ? "md:order-2" : "md:order-1"
          }`}
        >
          <div
            className={`flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] md:text-xs ${theme.label}`}
          >
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            <span>{perspective.number} / PERSPECTIVE</span>
          </div>
          <h2
            id={`perspective-${perspective.id}`}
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
          </h2>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.65,
              delay: reduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`mt-6 max-w-[620px] text-base leading-[1.8] md:text-lg ${theme.body}`}
          >
            {perspective.description}
          </motion.p>
        </motion.div>

        <div
          className={`relative z-10 order-2 mx-auto aspect-square w-full max-w-[520px] md:mx-0 ${
            objectFirst ? "md:order-1" : "md:order-2"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[12%] left-1/2 h-12 w-[62%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(25,34,51,.18)_0%,rgba(99,129,206,.08)_42%,transparent_74%)] blur-lg"
          />
          <PhilosophyObject
            type={perspective.objectType}
            active={isInView}
          />
        </div>
      </div>
    </motion.article>
  );
}
