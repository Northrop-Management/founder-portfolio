
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { ArrowUpRight } from "lucide-react";
import type { ExpertiseItem } from "@/data/expertise";

interface Props {
  item: ExpertiseItem;
}

export default function ExpertiseRow({ item }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 35 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative border-t border-white/15 py-9 transition-colors duration-500 hover:border-[#3B82F6]/60 md:py-12"
    >
      {/* Subtle hover background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3B82F6]/[0.07] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Main row */}
      <div className="relative grid gap-6 md:grid-cols-[50px_minmax(0,1fr)_36px] md:gap-5 xl:grid-cols-[55px_minmax(0,1fr)_36px]">

        {/* Number */}
        <span className="font-mono text-xs tracking-[0.15em] text-white/40 transition-colors duration-300 group-hover:text-[#00D9FF]">
          {item.number}
        </span>

        {/* Content */}
        <div className="min-w-0">
          <h3 className="max-w-[650px] text-[clamp(1.45rem,2.3vw,2.3rem)] font-medium leading-[1.15] tracking-[-0.045em] text-[#F5F5F5] transition-colors duration-300 group-hover:text-white">
            {item.title}
          </h3>

          <p className="mt-5 max-w-[590px] text-sm leading-7 text-[#A3A3A3] md:text-base md:leading-8">
            {item.description}
          </p>

          {/* Supporting areas */}
          <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {item.areas.map((area) => (
              <div
                key={area}
                className="flex items-start gap-3"
              >
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]" />

                <span className="text-xs leading-6 text-white/55 transition-colors duration-300 group-hover:text-white/75 md:text-sm">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative arrow */}
        <div className="flex items-start justify-end">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-[#3B82F6]/50 group-hover:bg-[#3B82F6] group-hover:text-white">
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>

      {/* Animated bottom line */}
      <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#3B82F6] to-[#00D9FF] transition-[width] duration-700 ease-out group-hover:w-full" />
    </motion.article>
  );
}
