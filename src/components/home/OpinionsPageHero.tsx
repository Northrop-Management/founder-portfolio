import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import { opinionIntroduction } from "@/data/opinions";

export default function OpinionsPageHero() {
  return (
    <section
      aria-labelledby="opinions-page-heading"
      className="relative isolate overflow-hidden bg-[#081528] text-white"
    >
      <Image
        src="/images/opinions-glass-panels.png"
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="opinions-hero-background object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#081528]/90 via-[#081528]/55 to-[#081528]/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081528]/35 via-transparent to-[#081528]/20"
      />

      <div className="absolute right-5 top-6 z-30 md:contents">
        <Navbar placement="opinions" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[min(92svh,820px)] w-full max-w-[1500px] items-center px-5 pb-16 pt-32 sm:px-10 md:px-12 md:pb-20 md:pt-28 lg:px-20">
        <div className="max-w-[720px]">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A9C9FF] md:text-xs">
            {opinionIntroduction.label}
          </p>
          <h1
            id="opinions-page-heading"
            className="mt-7 text-[clamp(3.5rem,7.2vw,6.25rem)] font-semibold leading-[0.92] tracking-[-0.06em]"
          >
            <span className="block">{opinionIntroduction.heading[0]}</span>
            <span className="block text-[#A9C9FF]">
              {opinionIntroduction.heading[1]}
            </span>
          </h1>
          <span
            aria-hidden="true"
            className="mt-8 block h-[2px] w-14 bg-[#A9C9FF]"
          />
          <p className="mt-7 max-w-[560px] text-base leading-[1.75] text-[#D4DDF0] md:text-lg">
            {opinionIntroduction.statement}
          </p>
        </div>
      </div>
    </section>
  );
}
