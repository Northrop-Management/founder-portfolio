"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ChevronDown } from "lucide-react";
import { aboutData } from "@/data/about";
import { expertiseData } from "@/data/expertise";

export default function AboutExpertise() {
  const [openExpertise, setOpenExpertise] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="about-expertise-heading"
      className="bg-[#FAFAF8] px-6 py-20 text-[#142238] md:px-12 md:py-24 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#527FDF]">
            {aboutData.expertiseEyebrow}
          </p>
          <h2
            id="about-expertise-heading"
            className="mt-5 max-w-sm text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.05em]"
          >
            {aboutData.expertiseHeading[0]}{" "}
            {aboutData.expertiseHeading[1]}
            <br />
            <span className="text-[#527FDF]">
              {aboutData.expertiseHeading[2]}
            </span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#64748B]">
            {aboutData.expertiseDescription}
          </p>
        </div>

        <div className="border-t border-[#DCE3ED]">
          {expertiseData.map((item, index) => {
            const open = openExpertise === index;
            const panelId = `about-expertise-${item.id}`;

            return (
              <div
                key={item.id}
                className={`relative border-b border-[#DCE3ED] ${
                  open ? "bg-[#EDF2F8]/70" : ""
                }`}
              >
                {open && (
                  <motion.span
                    layoutId="about-expertise-line"
                    className="absolute bottom-0 left-0 h-[2px] w-full bg-[#527FDF]"
                  />
                )}
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenExpertise(open ? -1 : index)}
                  className="grid min-h-[72px] w-full grid-cols-[40px_1fr_28px] items-center gap-3 px-3 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#527FDF] md:grid-cols-[52px_1fr_28px]"
                >
                  <span className="font-mono text-[11px] text-[#527FDF]">
                    {item.number}
                  </span>
                  <span className="text-base font-semibold leading-6 text-[#142238] md:text-lg">
                    {item.title}
                  </span>
                  <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                  >
                    <ChevronDown size={18} className="text-[#64748B]" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={panelId}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0.01 : 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-5 px-3 pb-6 pl-[56px] md:pl-[68px]">
                        <p className="max-w-2xl text-sm leading-7 text-[#64748B] md:text-base">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.areas.map((area) => (
                            <span
                              key={area}
                              className="border-l-2 border-[#527FDF]/50 pl-2 text-xs text-[#526071]"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
