
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { engagementCategories } from "@/data/engagements";

export default function SelectedEngagements() {
  const [activeCategory, setActiveCategory] =
    useState(engagementCategories[0].id);

  const reduceMotion = useReducedMotion();

  const selectedCategory =
    engagementCategories.find(
      (category) => category.id === activeCategory
    ) ?? engagementCategories[0];

  return (
    <section
      id="selected-engagements"
      aria-labelledby="engagements-heading"
      className="relative isolate overflow-hidden
        bg-[#050505] px-5 pt-12 pb-8 text-white
        md:px-10 md:pt-16 md:pb-10 lg:px-16"
    >
      {/* SUBTLE BACKGROUND GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          left-1/2 top-0 h-[500px] w-[800px]
          -translate-x-1/2 rounded-full
          bg-[#3B82F6]/[0.045] blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1450px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 35 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-12 max-w-[950px]"
        >
          {/* SECTION LABEL */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#3B82F6]" />

            <span
              className="font-mono text-[11px]
                uppercase tracking-[0.2em]
                text-[#60A5FA]"
            >
              07 / SELECTED ENGAGEMENTS
            </span>
          </div>

          {/* MAIN HEADING */}
          <h2
            id="engagements-heading"
            className="text-[clamp(2.4rem,5vw,5.2rem)]
              font-semibold leading-[1.08]
              tracking-[-0.055em]"
          >
            Across Institutions.
            <span className="block text-[#3B82F6]">
              Beyond Expectations.
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p
            className="mt-7 max-w-[780px]
              text-base leading-8 text-[#A3A3A3]
              md:text-lg"
          >
            Selected professional engagements across
            financial institutions, corporate
            enterprises, infrastructure organizations,
            and the social sector — reflecting
            experience built through institutional
            roles, independent advisory work,
            and Northrop Management.
          </p>
        </motion.div>

        {/* CATEGORY NAVIGATION */}
        <div
          className="border-t border-white/10
            py-9"
        >
          <div className="mb-6 flex items-center justify-between">
            <span
              className="font-mono text-[11px]
                uppercase tracking-[0.2em]
                text-[#60A5FA]"
            >
              Category Navigation
            </span>

            <span
              className="font-mono text-xs
                text-white/35"
            >
              {String(
                engagementCategories.findIndex(
                  (category) =>
                    category.id === activeCategory
                ) + 1
              ).padStart(2, "0")}
              {" / "}
              {String(
                engagementCategories.length
              ).padStart(2, "0")}
            </span>
          </div>

          {/* CATEGORY BUTTONS */}
          <div
            role="group"
            aria-label="Engagement categories"
            className="flex flex-wrap gap-3"
          >
            {engagementCategories.map((category) => {
              const isActive =
                category.id === activeCategory;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    setActiveCategory(category.id)
                  }
                  className={`relative overflow-hidden
                    rounded-full px-5 py-3
                    text-sm font-medium
                    transition-colors duration-300
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#00D9FF]
                    ${
                      isActive
                        ? "text-white"
                        : "bg-[#111827] text-white/70 hover:bg-[#1E293B] hover:text-white"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="engagement-active-tab"
                      className="absolute inset-0
                        rounded-full bg-[#3B82F6]"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 320,
                              damping: 30,
                            }
                      }
                    />
                  )}

                  <span className="relative z-10">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SELECTED ORGANIZATIONS */}
        <div className="border-t border-white/10 pt-10">

          <div className="mb-8">
            <span
              className="font-mono text-[11px]
                uppercase tracking-[0.2em]
                text-[#60A5FA]"
            >
              Selected Organizations
            </span>
          </div>

          {/* DYNAMIC CONTENT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -12 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.35,
              }}
            >
              {/* CATEGORY HEADING */}
              <div className="mb-9 max-w-[800px]">
                <h3
                  className="text-2xl font-semibold
                    tracking-[-0.03em]
                    md:text-3xl"
                >
                  {selectedCategory.title}
                </h3>

                <p
                  className="mt-3 text-sm leading-7
                    text-[#A3A3A3] md:text-base"
                >
                  {selectedCategory.description}
                </p>
              </div>

              {/* COMPANY GRID */}
              <div
                className="grid grid-cols-1
                  gap-3 sm:grid-cols-2 lg:gap-4"
              >
                {selectedCategory.companies.map(
                  (company, index) => (
                    <motion.article
                      key={company.id}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 16 }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: reduceMotion
                          ? 0
                          : 0.45,
                        delay: reduceMotion
                          ? 0
                          : index * 0.055,
                      }}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { y: -4 }
                      }
                      className="group relative flex
                        min-h-[105px] flex-col
                        justify-center overflow-hidden
                        rounded-[18px]
                        bg-[#0B1120]
                        px-6 py-6
                        transition-colors duration-300
                        hover:bg-[#111C33]
                        md:px-8"
                    >
                      {/* HOVER GLOW */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none
                          absolute -right-12 -top-16
                          h-40 w-40 rounded-full
                          bg-[#3B82F6]/0
                          blur-[65px]
                          transition-colors duration-500
                          group-hover:bg-[#3B82F6]/15"
                      />

                      <div className="relative z-10">
                        <h4
                          className="text-base
                            font-medium leading-snug
                            tracking-[-0.015em]
                            text-white
                            transition-colors
                            duration-300
                            group-hover:text-[#A5F3FC]
                            md:text-lg"
                        >
                          {company.name}
                        </h4>

                        {company.detail && (
                          <p
                            className="mt-2 text-sm
                              leading-6 text-[#94A3B8]"
                          >
                            {company.detail}
                          </p>
                        )}
                      </div>

                      {/* DECORATIVE BOTTOM LINE */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0
                          left-6 h-px w-0
                          bg-[#00D9FF]
                          transition-all duration-500
                          group-hover:w-[calc(100%-3rem)]"
                      />
                    </motion.article>
                  )
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DISCLOSURE */}
        <p
          className="mt-12 max-w-[1050px]
            border-t border-white/10 pt-7
            text-xs leading-6 text-white/40"
        >
          The organizations referenced represent
          selected professional engagements
          undertaken by Ashish Chaudhary through
          employment, freelance consulting,
          independent advisory roles, and
          Northrop Management Private Limited.
          Their inclusion does not imply that
          every organization is a direct client
          of Northrop Management.
        </p>
      </div>
    </section>
  );
}
