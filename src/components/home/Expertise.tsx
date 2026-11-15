
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { ArrowDownRight } from "lucide-react";

import ExpertiseRow from "./ExpertiseRow";
import { expertiseData } from "@/data/expertise";

export default function Expertise() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative isolate overflow-x-clip bg-[#050505] px-5 pt-24 pb-12 text-white md:px-10 md:pt-32 md:pb-16 lg:px-16"
    >
      {/* Very subtle background lighting */}
      <div className="pointer-events-none absolute left-0 top-0 h-[600px] w-[500px] rounded-full bg-[#3B82F6]/[0.035] blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-16 lg:grid-cols-[35%_minmax(0,1fr)] lg:gap-16 xl:gap-24">

        {/* LEFT: STICKY HEADING */}
        <div className="self-stretch">
          <div className="lg:sticky lg:top-28">

            {/* Section label */}
            <motion.div
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 flex items-center gap-4"
            >
              <span className="h-px w-9 bg-white/30" />

              <span className="font-mono text-xs tracking-[0.2em] text-[#3B82F6]">
                05 / THE EXPERTISE
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h2
              id="expertise-heading"
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 45,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-[480px] text-[clamp(2.8rem,4.3vw,5.2rem)] font-semibold leading-[1.02] tracking-[-0.065em]"
            >
              Navigating
              <br />
              Business
              <br />
              <span className="text-[#3B82F6]">
                Complexity.
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.15,
              }}
              className="mt-8 max-w-[360px] text-base leading-8 text-[#A3A3A3]"
            >
              Expertise shaped by hands-on engagements
              across financial institutions, corporate
              enterprises, infrastructure businesses,
              and the social sector — bringing
              independent judgment, financial
              discipline, and strategic clarity to
              complex decisions.
            </motion.p>

            {/* Scroll indicator */}
            <div className="mt-12 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/40">
              <ArrowDownRight
                size={18}
                className="text-[#00D9FF]"
              />
              Explore the expertise
            </div>

            {/* Decorative line */}
            <div className="mt-12 hidden h-px w-24 bg-gradient-to-r from-[#3B82F6] to-transparent lg:block" />
          </div>
        </div>

        {/* RIGHT: SCROLLING EXPERTISE ROWS */}
        <div className="min-w-0">
          {expertiseData.map((item) => (
            <ExpertiseRow
              key={item.id}
              item={item}
            />
          ))}

          {/* End marker */}
          <div className="flex items-center justify-between border-t border-white/15 pt-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">
              End of expertise
            </span>

            <span className="font-mono text-xs text-[#3B82F6]">
              06 / 06
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
