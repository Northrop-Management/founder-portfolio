import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { companiesPageContent } from "@/data/companiesPage";

export default function CompaniesClosingCTA() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#1B2437] px-6 py-9 text-white md:px-12 md:py-10 lg:px-16">
      <svg
        aria-hidden="true"
        viewBox="0 0 600 320"
        fill="none"
        className="pointer-events-none absolute -right-[100px] top-0 h-[320px] w-[600px] opacity-20"
      >
        <circle cx="600" cy="280" r="280" stroke="#A9C9FF" />
        <circle cx="600" cy="280" r="310" stroke="#A9C9FF" />
        <circle cx="600" cy="280" r="340" stroke="#A9C9FF" />
      </svg>
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col gap-7 md:px-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-8">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#A9C9FF] md:text-xs">
            {companiesPageContent.closing.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
            <span className="block">
              {companiesPageContent.closing.heading.first}
            </span>
            <span className="block text-[#9EAFE5]">
              {companiesPageContent.closing.heading.highlighted}
            </span>
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#C0C9D9] md:text-base">
            {companiesPageContent.closing.description}
          </p>
        </div>
        <Link
          href={companiesPageContent.closing.href}
          className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 self-start rounded-sm bg-[#F0F3F9] px-5 py-3 text-sm font-semibold text-[#182238] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9C9FF] lg:self-center"
        >
          {companiesPageContent.closing.buttonLabel}
          <span className="inline-flex size-4 items-center justify-center bg-[#A9C9FF] text-[#182238]">
            <ArrowUpRight size={12} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}
