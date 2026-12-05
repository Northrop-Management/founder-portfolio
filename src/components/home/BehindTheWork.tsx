"use client";

import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { behindTheWorkContent } from "@/data/engagements";

export default function BehindTheWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="behind-the-work-heading"
      className="w-full bg-[#F7F8F9] px-[5%] py-16 text-[#192233] md:py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[55%_45%] md:gap-0">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="md:pr-8 lg:pr-12"
        >
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-[#6381CE] md:text-sm">
            <span aria-hidden="true" className="h-px w-9 bg-[#6381CE]" />
            {behindTheWorkContent.label}
          </p>
          <h2
            id="behind-the-work-heading"
            className="mt-8 text-[clamp(2.5rem,4vw,3.5rem)] font-semibold leading-[1.15] tracking-[-0.025em]"
          >
            <span className="block">
              {behindTheWorkContent.firstStatement}
            </span>
            <span className="mt-7 block text-[#6381CE]">
              {behindTheWorkContent.secondStatement}
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="border-t border-[#C8D0DC] pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0 lg:pl-12"
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#6381CE] md:text-sm">
            {behindTheWorkContent.perspectiveLabel}
          </p>
          <div className="mt-6 space-y-5 text-[17px] leading-[1.8] text-[#344258] md:text-lg">
            {behindTheWorkContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.1 }}
        className="mt-12 flex items-center justify-between gap-6 border-t border-[#C8D0DC] pt-6 md:mt-14"
      >
        <p className="text-base font-semibold leading-7 text-[#192233] md:text-lg">
          {behindTheWorkContent.transition}
        </p>
        <a
          href={`#${behindTheWorkContent.nextSectionId}`}
          aria-label="Scroll to Lessons from Experience"
          className="flex size-14 shrink-0 items-center justify-center rounded-full border border-[#6381CE] text-[#6381CE] transition-colors hover:bg-[#6381CE] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE]"
        >
          <ArrowDown size={22} strokeWidth={1.5} />
        </a>
      </motion.div>
    </section>
  );
}
