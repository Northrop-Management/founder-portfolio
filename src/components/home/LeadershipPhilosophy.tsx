
"use client";

import { useState } from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";

import PhilosophyCard from "./PhilosophyCard";
import { philosophyData } from "@/data/philosophy";

export default function LeadershipPhilosophy() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeItem = philosophyData[activeIndex];

  return (
    <section
      id="leadership-philosophy"
      aria-labelledby="philosophy-heading"
      className="relative isolate overflow-hidden bg-[#050505] px-5 pt-8 pb-24 text-white md:px-10 md:pt-10 md:pb-32 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-[-15%] top-[15%] h-[600px] w-[600px] rounded-full bg-[#3B82F6]/[0.04] blur-[150px]" />

      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-14 lg:grid-cols-[35%_minmax(0,1fr)] lg:gap-12">

        {/* LEFT: Editorial heading */}
        <div className="lg:sticky lg:top-28">
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex items-center gap-4"
          >
            <span className="font-mono text-xs tracking-[0.2em] text-[#3B82F6]">
              07 / LEADERSHIP PHILOSOPHY
            </span>

            <span className="h-px w-10 bg-white/20" />
          </motion.div>

          <motion.h2
            id="philosophy-heading"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 45 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[520px] text-[clamp(3rem,4.6vw,5.8rem)] font-semibold leading-[1.03] tracking-[-0.065em]"
          >
            Five
            <br />
            Leadership
            <br />
            <span className="text-[#3B82F6]">
              Principles
            </span>
          </motion.h2>

          {/* Accent line */}
          <div className="mt-10 h-[2px] w-24 bg-gradient-to-r from-[#3B82F6] to-[#00D9FF]" />
        </div>

        {/* RIGHT: Numbered steps and selected principle */}
        <div className="min-w-0">
          <div className="mb-8 rounded-[26px] border border-white/10 bg-[#0B1120]/70 px-5 py-6 sm:px-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#A3A3A3] sm:text-xs">
                SELECT A PRINCIPLE
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#60A5FA] sm:text-xs">
                STEP {activeItem.number} / 05
              </span>
            </div>

            <div
              role="group"
              aria-label="Leadership philosophy steps"
              className="relative"
            >
              <div className="absolute left-[10%] right-[10%] top-1/2 h-px -translate-y-1/2 bg-white/15">
                <span
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#3B82F6] to-[#00D9FF] transition-[width] duration-500"
                  style={{
                    width: `${(activeIndex / (philosophyData.length - 1)) * 100}%`,
                  }}
                />
              </div>

              <div className="relative grid grid-cols-5">
                {philosophyData.map((item, index) => {
                  const active = index === activeIndex;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Show principle ${item.number}: ${item.title}`}
                      aria-current={active ? "step" : undefined}
                      aria-controls="philosophy-detail"
                      onClick={() => setActiveIndex(index)}
                      className="group flex min-h-12 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
                    >
                      <span
                        className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs transition-all duration-300 sm:h-12 sm:w-12 sm:text-sm ${
                          active
                            ? "border-[#60A5FA] bg-[#3B82F6] text-white shadow-[0_0_24px_rgba(59,130,246,0.4)]"
                            : "border-white/20 bg-[#0B1120] text-[#A3A3A3] group-hover:border-[#60A5FA]/60 group-hover:text-white"
                        }`}
                      >
                        {item.number}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div id="philosophy-detail">
            <PhilosophyCard
              key={activeItem.id}
              item={activeItem}
              index={activeIndex}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
