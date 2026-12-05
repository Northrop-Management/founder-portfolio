import Navbar from "@/components/layout/Navbar";
import { philosophyPageContent } from "@/data/philosophy.data";

export default function PhilosophyHero() {
  return (
    <section
      aria-labelledby="philosophy-page-heading"
      className="relative isolate min-h-[360px] overflow-hidden bg-[#192233] px-5 pb-12 pt-9 text-white md:min-h-[410px] md:px-[5%] md:pb-16 md:pt-12"
    >
      <Navbar placement="philosophy" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(195,206,224,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(195,206,224,.055) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "linear-gradient(to bottom,black 0%,black 72%,transparent 100%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 760 480"
        fill="none"
        className="pointer-events-none absolute -bottom-[245px] left-[28%] h-[460px] w-[760px] opacity-20 md:left-[34%]"
      >
        <circle cx="380" cy="240" r="205" stroke="#A9C9FF" />
        <circle cx="380" cy="240" r="250" stroke="#A9C9FF" />
        <circle cx="380" cy="240" r="295" stroke="#A9C9FF" />
      </svg>
      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A9C9FF] md:text-xs">
          {philosophyPageContent.hero.label}
        </p>
        <h1
          id="philosophy-page-heading"
          className="mt-8 text-[clamp(4rem,12vw,10rem)] font-semibold leading-[0.86] tracking-[-0.065em]"
        >
          {philosophyPageContent.hero.title}
        </h1>
        <p className="mt-6 text-lg text-[#A9B9DE] md:text-2xl">
          {philosophyPageContent.hero.subtitle}
        </p>
      </div>
    </section>
  );
}
