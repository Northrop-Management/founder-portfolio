"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  engagementCategories,
  engagementPageContent,
} from "@/data/engagements";

export default function SelectedEngagements() {
  const [activeCategory, setActiveCategory] = useState(
    engagementCategories[0].id,
  );
  const reduceMotion = useReducedMotion();
  const selected =
    engagementCategories.find((category) => category.id === activeCategory) ??
    engagementCategories[0];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative isolate overflow-hidden bg-[#EEF3F9] px-5 py-[72px] text-[#142238] md:px-12 md:py-20 lg:px-20"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        animate={
          reduceMotion
            ? {}
            : {
                backgroundPosition: [
                  "0px 0px,0px 0px,0px 0px",
                  "0px 0px,36px 36px,-36px 36px",
                  "0px 0px,0px 0px,0px 0px",
                ],
              }
        }
        transition={{ duration: 36, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 0%,rgba(82,127,223,.12),transparent 54%),linear-gradient(rgba(82,127,223,.075) 1px,transparent 1px),linear-gradient(90deg,rgba(82,127,223,.075) 1px,transparent 1px)",
          backgroundSize: "100% 100%,72px 72px,72px 72px",
          maskImage:
            "linear-gradient(to bottom,black 0%,black 68%,transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-[28%] h-[360px] w-[360px] rounded-full bg-[#E7EEF7] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[850px] text-center"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#527FDF] md:text-xs">
            {engagementPageContent.label}
          </p>
          <h2
            id="projects-heading"
            className="mt-4 text-[clamp(2.5rem,4.8vw,4.2rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-[#142238]"
          >
            {engagementPageContent.heading}{" "}
            <span className="text-[#527FDF]">
              {engagementPageContent.highlightedHeading}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-base leading-7 text-[#526071] md:text-[17px]">
            {engagementPageContent.description}
          </p>
        </motion.header>

        <div
          role="group"
          aria-label="Engagement categories"
          className="-mx-5 mt-7 flex overflow-x-auto px-5 md:mx-0 md:justify-center md:px-0"
        >
          {engagementCategories.map((category) => {
            const active = category.id === activeCategory;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category.id)}
                className={`relative isolate min-h-11 shrink-0 rounded-[4px] px-5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527FDF] md:px-6 ${
                  active
                    ? "text-white"
                    : "text-[#64748B] hover:text-[#142238]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-category-underline"
                    className="absolute inset-0 -z-10 rounded-[4px] bg-[#182238]"
                    transition={{ duration: 0.3 }}
                  />
                )}
                {category.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.id}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pt-6"
          >
            <div className="mb-5">
              <h3 className="text-lg font-semibold text-[#142238]">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#64748B]">
                {selected.description}
              </p>
            </div>
            <motion.div layout className="grid grid-cols-1 overflow-hidden rounded-[4px] border border-[#D8E1EC] sm:grid-cols-2 lg:grid-cols-3">
              {selected.companies.map((company, index) => {
                const shortName = company.name.split(/[\s–—]/, 1)[0];
                const tabletLastRowStart =
                  Math.floor((selected.companies.length - 1) / 2) * 2;
                const desktopLastRowStart =
                  Math.floor((selected.companies.length - 1) / 3) * 3;

                return (
                  <motion.article
                    key={company.id}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reduceMotion ? undefined : { y: -3 }}
                    transition={{
                      layout: { duration: 0.3 },
                      opacity: { duration: 0.35, delay: index * 0.045 },
                      y: { duration: 0.35, delay: index * 0.045 },
                    }}
                    className={`group relative flex min-h-[148px] flex-col items-center justify-center overflow-hidden border-b border-[#D8E1EC] bg-[#F9FBFD] px-6 py-6 text-center transition-colors duration-200 hover:bg-white max-sm:border-r-0 sm:border-r sm:last:border-b-0 lg:border-r ${index === selected.companies.length - 1 ? "border-b-0" : ""} ${index >= tabletLastRowStart ? "sm:border-b-0" : ""} ${index >= desktopLastRowStart ? "lg:border-b-0" : ""} ${index % 2 === 1 ? "sm:border-r-0" : ""} ${index % 3 === 2 ? "lg:border-r-0" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-[2px] w-0 bg-[#527FDF] transition-[width] duration-300 group-hover:w-full"
                    />
                    <p className="max-w-full text-[clamp(1.4rem,2.2vw,1.8rem)] font-semibold uppercase leading-tight tracking-[-0.04em] text-[#142238]">
                      {shortName}
                    </p>
                    <h4 className="mt-2 max-w-[320px] text-[13px] leading-5 text-[#526071] md:text-sm">
                      {company.name}
                    </h4>
                  </motion.article>
                );
              })}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 text-center text-[13px] leading-6 text-[#64748B]">
          {engagementPageContent.disclaimer}
        </p>
      </div>
    </section>
  );
}
