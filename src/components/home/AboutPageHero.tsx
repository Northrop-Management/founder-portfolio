import { aboutData } from "@/data/about";
import Navbar from "@/components/layout/Navbar";

export default function AboutPageHero() {
  return (
    <section className="relative overflow-hidden bg-[#182238] px-6 py-20 text-white md:px-12 md:py-28 lg:px-20">
      <Navbar placement="about-hero" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(169,201,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(169,201,255,.08) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#A9C9FF] md:text-xs">
          {aboutData.pageHero.label}
        </p>
        <h1 className="mt-7 text-[clamp(3.5rem,15vw,12rem)] font-semibold leading-[0.82] tracking-[-0.045em]">
          {aboutData.pageHero.heading}
        </h1>
      </div>
    </section>
  );
}
