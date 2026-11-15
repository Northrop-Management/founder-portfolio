
"use client";

import { useState } from "react";
import {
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
          className="mb-4 max-w-[950px]"
        >
          {/* SECTION LABEL */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#3B82F6]" />

            <span
              className="font-mono text-[11px]
                uppercase tracking-[0.2em]
                text-[#60A5FA]"
            >
              06 / SELECTED ENGAGEMENTS
            </span>
          </div>

          <h2 id="engagements-heading" className="sr-only">
            Selected Engagements
          </h2>
        </motion.div>

        {/* SELECTED ORGANIZATIONS */}
        <div className="pt-4">
          {/* DYNAMIC CONTENT */}
          <div>
              {/* CATEGORY HEADING */}
              <div className="mb-9 max-w-[800px]">
                <h2
                  id="selected-category-heading"
                  className="text-3xl font-semibold
                    tracking-[-0.03em]
                    md:text-7xl"
                >
                  {selectedCategory.title}
                </h2>

                {/* CATEGORY NAVIGATION */}
                <div className="mt-3 py-2">
                  <div className="mb-3">
                    <span
                      className="font-mono text-[11px]
                        uppercase tracking-[0.2em]
                        text-[#60A5FA]"
                    >
                      Category Navigation
                    </span>
                  </div>

                  <div className="w-fit max-w-full">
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
                            className={`relative
                              rounded-full px-5 py-3
                              text-sm font-medium
                              transition-colors duration-300
                              focus-visible:outline
                              focus-visible:outline-2
                              focus-visible:outline-offset-4
                              focus-visible:outline-[#00D9FF]
                              ${
                                isActive
                                  ? "bg-[#3B82F6] text-white"
                                  : "bg-[#111827] text-white/70 hover:bg-[#1E293B] hover:text-white"
                              }`}
                          >
                            {category.label}
                          </button>
                        );
                      })}
                    </div>

                    <div
                      aria-hidden="true"
                      className="mt-6 h-px w-full bg-white/10"
                    />
                  </div>
                </div>

                <p
                  className="mt-5 text-sm leading-7
                    text-[#A3A3A3] md:text-base"
                >
                  {selectedCategory.description}
                </p>
              </div>

              {/* COMPANY GRID */}
              <div
                id="engagement-organizations"
                className="grid grid-cols-1
                  gap-3 sm:grid-cols-2 lg:gap-4"
              >
                {selectedCategory.companies.map(
                  (company) => (
                    <article
                      key={company.id}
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
                    </article>
                  )
                )}
              </div>
          </div>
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
