import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { philosophyPageContent } from "@/data/philosophy.data";

export default function PhilosophyClosingCTA() {
  return (
    <section
      aria-labelledby="philosophy-closing-heading"
      className="relative isolate overflow-hidden bg-[#192233] px-5 py-14 text-white md:px-[5%] md:py-16 lg:py-20"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 640 360"
        fill="none"
        className="pointer-events-none absolute -right-24 -top-20 h-[380px] w-[620px] opacity-20"
      >
        <circle cx="640" cy="360" r="230" stroke="#A9C9FF" />
        <circle cx="640" cy="360" r="270" stroke="#A9C9FF" />
        <circle cx="640" cy="360" r="310" stroke="#A9C9FF" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(195,206,224,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(195,206,224,.05) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#A9C9FF] md:text-xs">
            {philosophyPageContent.closing.eyebrow}
          </p>
          <h2
            id="philosophy-closing-heading"
            className="mt-5 text-[clamp(2rem,4.8vw,4rem)] font-semibold leading-[1.08] tracking-[-0.045em]"
          >
            {philosophyPageContent.closing.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-5 text-sm leading-6 text-[#C3CEE0] md:text-base">
            {philosophyPageContent.closing.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {philosophyPageContent.closing.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#F7F8FA] px-5 py-3 text-sm font-semibold text-[#192233] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9C9FF]"
            >
              {link.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
