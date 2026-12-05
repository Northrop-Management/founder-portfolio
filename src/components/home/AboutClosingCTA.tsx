import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { aboutData } from "@/data/about";

export default function AboutClosingCTA() {
  return (
    <section className="w-full bg-[#1B2437] px-6 py-10 text-white md:px-12 md:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-8 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#A9C9FF] md:text-xs">
            {aboutData.closing.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(2.3rem,4.5vw,4rem)] font-semibold leading-tight tracking-[-0.05em]">
            {aboutData.closing.heading}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#C0C9D9] md:text-lg">
            {aboutData.closing.description}
          </p>
        </div>
        <Link
          href={aboutData.closing.href}
          className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 self-start rounded-md bg-[#F0F3F9] px-5 py-3 text-sm font-semibold text-[#182238] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9C9FF] md:text-base lg:self-center"
        >
          {aboutData.closing.buttonLabel}
          <ArrowUpRight size={18} className="text-[#527FDF]" />
        </Link>
      </div>
    </section>
  );
}
