import Navbar from "@/components/layout/Navbar";
import { companiesPageContent } from "@/data/companiesPage";

export default function CompaniesPageHero() {
  return (
    <section
      aria-labelledby="companies-page-heading"
      className="relative isolate overflow-hidden bg-[#1B2437] px-[5%] pb-12 pt-12 text-white md:pb-14 md:pt-14 lg:pb-16"
    >
      <Navbar placement="companies" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-1/2 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(169,201,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(169,201,255,.08) 1px,transparent 1px)",
          backgroundSize: "47px 47px",
          maskImage:
            "linear-gradient(to right,transparent 0%,black 18%,black 100%)",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A9C9FF] md:text-xs">
          {companiesPageContent.hero.label}
        </p>
        <h1
          id="companies-page-heading"
          className="mt-7 text-[clamp(3.5rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]"
        >
          {companiesPageContent.hero.heading}
        </h1>
        <p className="mt-7 text-sm leading-6 text-[#D4DDF0] md:text-base">
          {companiesPageContent.hero.tagline}
        </p>
      </div>
    </section>
  );
}
