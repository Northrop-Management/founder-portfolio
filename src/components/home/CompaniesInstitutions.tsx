"use client";

import { motion, useReducedMotion } from "motion/react";
import InstitutionSection from "@/components/home/InstitutionSection";
import { companiesPageContent } from "@/data/companiesPage";

export default function CompaniesInstitutions() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="companies-heading"
      className="relative min-h-[100svh] overflow-hidden bg-[#FCFCFB] px-5 py-6 text-[#1C2028] sm:px-7 md:px-10 md:py-7"
    >
      <div className="relative mx-auto w-full max-w-[1320px]">
        <header className="flex items-center justify-between gap-4 pr-10 sm:pr-12">
          <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#6381CE] sm:text-xs">
            <span aria-hidden="true" className="size-3 bg-[#6381CE]" />
            {companiesPageContent.introduction.label}
          </p>
          <p className="text-[10px] font-normal uppercase tracking-normal text-[#62666D] sm:text-sm">
            {companiesPageContent.introduction.selectedLabel}
          </p>
        </header>

        <motion.h1
          id="companies-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-5 text-[clamp(2rem,3.8vw,3.5rem)] font-medium leading-tight tracking-[-0.04em]"
        >
          {companiesPageContent.introduction.heading.first}{" "}
          <span className="text-[#6381CE]">
            {companiesPageContent.introduction.heading.highlighted}
          </span>
        </motion.h1>

        <div className="relative mt-1">
          <motion.p
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute left-1/2 top-[5.5rem] z-0 -translate-x-1/2 whitespace-nowrap text-[clamp(4rem,20vw,17rem)] font-bold leading-[0.82] tracking-[-0.075em] text-[#E9EBF0] select-none"
          >
            IMPACT
          </motion.p>
          <div className="relative z-10 grid auto-rows-fr items-stretch gap-5 pt-24 md:grid-cols-2 md:gap-10 md:pt-[9.75rem] md:pb-[4.75rem]">
            {companiesPageContent.institutions.map((institution, index) => (
              <div
                key={institution.id}
                className={index === 1 ? "md:translate-y-[4.75rem]" : ""}
              >
                <InstitutionSection
                  institution={institution}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
