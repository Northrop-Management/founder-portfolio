
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { journeyData } from "@/data/journey";

export default function JourneyHeading() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="sticky top-0 z-0 flex min-h-[65svh] flex-col items-center justify-center overflow-hidden px-4 py-12 text-center md:min-h-[85svh] md:py-16">

      {/* Small section label */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-[11px] uppercase tracking-[0.35em] text-[#A3A3A3]"
      >
        {journeyData.eyebrow}
      </motion.p>

      {/* Oversized heading */}
      <div className="relative w-full">
        <motion.h2
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 90,
            filter: reduceMotion ? "none" : "blur(12px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: reduceMotion ? 0.1 : 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-extrabold leading-[0.83] tracking-[-0.09em] text-[#F5F5F5]"
        >
          <span className="block text-[clamp(4rem,16vw,17rem)]">
            THE
          </span>

          <span className="mt-2 block text-[clamp(2.8rem,12vw,13rem)]">
            JOURNEY
            <span className="text-[#3B82F6]">.</span>
          </span>
        </motion.h2>
      </div>

      {/* Supporting content */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="mt-12 max-w-xl"
      >
        <p className="text-base font-medium text-[#F5F5F5] md:text-lg">
          {journeyData.subtitle}
        </p>

        <p className="mt-4 text-sm leading-7 text-[#A3A3A3] md:text-base">
          {journeyData.description}
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/40">
        Scroll to explore
        <span className="text-[#3B82F6]">↓</span>
      </div>
    </div>
  );
}
