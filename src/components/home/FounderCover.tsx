import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import { heroData } from "@/data/hero";

export default function FounderCover() {
  return (
    <section
      aria-label="Founder introduction"
      className="relative z-10 flex min-h-[100svh] items-end overflow-hidden bg-[#101010] text-white"
    >
      <Image
        src={heroData.cover.image}
        alt="Ashish Chaudhary speaking at a lectern"
        fill
        sizes="100vw"
        className="object-cover object-[center_38%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.55)_0%,rgba(0,0,0,.16)_48%,rgba(0,0,0,.72)_100%),linear-gradient(0deg,rgba(0,0,0,.76)_0%,transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg,rgba(0,0,0,.42) 0,rgba(0,0,0,.42) 2px,transparent 2px,transparent 72px)",
        }}
      />

      <Navbar placement="section" />

      <div className="relative z-10 max-w-3xl px-6 pb-12 sm:px-10 md:px-16 md:pb-16">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A9C9FF] md:text-xs">
          {heroData.cover.eyebrow}
        </p>
        <h2 className="mt-4 text-balance text-[clamp(2.4rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
          {heroData.cover.heading[0]}
          <br />
          <span className="text-[#A9C9FF]">{heroData.cover.heading[1]}</span>
        </h2>
      </div>
    </section>
  );
}
