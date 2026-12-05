import Navbar from "@/components/layout/Navbar";
import { engagementHeroContent } from "@/data/engagements";

export default function ProjectsPageHero() {
  return (
    <section
      aria-labelledby="selected-engagements-heading"
      className="relative overflow-hidden bg-[#1B2437] px-6 pb-10 pt-12 text-white md:px-10 lg:px-16"
    >
      <Navbar placement="projects" />
      <div className="mx-auto w-full max-w-[1500px]">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A9C9FF] md:text-xs">
          {engagementHeroContent.label}
        </p>
        <h1
          id="selected-engagements-heading"
          className="mt-5 max-w-full text-[clamp(2.5rem,8.5vw,8rem)] font-semibold leading-[0.86] tracking-[-0.05em] md:max-w-[68vw]"
        >
          <span className="block">{engagementHeroContent.heading.first}</span>
          <span className="block">{engagementHeroContent.heading.second}</span>
        </h1>
        <p className="mt-10 text-sm leading-6 text-[#D4DDF0] md:text-base">
          {engagementHeroContent.tagline}
        </p>
      </div>
    </section>
  );
}
