"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { companiesPageContent } from "@/data/companiesPage";

type Institution = (typeof companiesPageContent.institutions)[number];
const MotionLink = motion.create(Link);

export default function InstitutionSection({
  institution,
  index,
}: {
  institution: Institution;
  index: number;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const displayName = institution.displayName ?? institution.name;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group isolate relative flex h-full min-h-[360px] flex-col border border-[#D7DBE3] border-t-[3px] border-t-[#6381CE] bg-[#F3F4F7] p-7 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 md:min-h-[380px] md:p-9 lg:h-[400px] lg:min-h-0 xl:p-10"
    >
      <MotionLink
        href={institution.exploreHref}
        aria-label={`Learn more about ${displayName}`}
        className="absolute inset-0 z-10 rounded-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6381CE]"
      >
        <span className="sr-only">Learn More</span>
      </MotionLink>

      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7188D2]">
        {institution.number}
      </p>

      <CompanyLogo institution={institution} />

      <div className="mt-4">
        <h2 className="text-left text-[clamp(1.75rem,2.4vw,2.125rem)] font-medium leading-[1.14] tracking-[-0.035em] text-[#1C2028]">
          {displayName}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#687180]">
          {institution.description}
        </p>
      </div>

      <div className="pointer-events-none relative z-20 mt-auto flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-[#D4D8E0] pt-4">
        <span
          aria-hidden="true"
          className="group/link inline-flex items-center gap-1 text-xs font-medium text-[#222832]"
        >
          Learn More
          <ArrowUpRight
            size={13}
            className="text-[#6381CE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </span>

        <motion.a
          href={institution.websiteHref}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          className="group/link pointer-events-auto relative z-10 inline-flex items-center gap-1 text-xs font-medium text-[#6381CE] transition-colors hover:text-[#4F69AE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE]"
        >
          {institution.websiteLabel}
          <ArrowUpRight
            aria-hidden="true"
            size={13}
            className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
          />
        </motion.a>
      </div>
    </motion.article>
  );
}

function CompanyLogo({ institution }: { institution: Institution }) {
  const isFoundation = institution.id === "northrop-research-foundation";

  return (
    <div
      role="img"
      aria-label={`${institution.name} logo`}
      className={`relative mt-3 flex items-center justify-center overflow-hidden border border-[#D9DDE5] bg-white transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
        isFoundation
          ? "h-14 w-28 p-2"
          : "h-[64px] w-[220px] max-w-full p-1"
      }`}
    >
      <Image
        src={institution.logoSrc}
        alt=""
        fill
        sizes="112px"
        className={
          isFoundation
            ? "scale-[1.5] object-contain"
            : "object-contain p-1"
        }
      />
    </div>
  );
}
