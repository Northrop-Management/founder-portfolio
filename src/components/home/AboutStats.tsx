import { aboutData } from "@/data/about";

export default function AboutStats() {
  return (
    <section
      aria-labelledby="about-stats-heading"
      className="bg-[#EAF0F8] px-6 py-12 text-[#182238] md:px-12 md:py-16 lg:px-16"
    >
      <div className="mx-auto max-w-[1500px]">
        <p
          id="about-stats-heading"
          className="mb-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#527FDF] md:text-xs"
        >
          {aboutData.metricsHeading}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {aboutData.metrics.map((metric, index) => {
            return (
              <div
                key={metric.index}
                className={`min-w-0 px-4 py-6 md:px-6 lg:px-8 ${
                  index < 3
                    ? "border-b border-[#C8D4E5] sm:border-b-0 lg:border-b-0"
                    : ""
                } ${
                  index === 0 || index === 2
                    ? "sm:border-r sm:border-[#C8D4E5]"
                    : ""
                } ${
                  index < 3
                    ? "lg:border-r lg:border-[#C8D4E5]"
                    : "lg:border-r-0"
                } ${
                  index < 2
                    ? "sm:border-b sm:border-[#C8D4E5]"
                    : ""
                }`}
              >
                <p className="text-[clamp(2rem,3.5vw,4rem)] font-semibold leading-none tracking-[-0.055em]">
                  {metric.numeric}
                </p>
                <p className="mt-4 max-w-[14rem] text-sm leading-6 text-[#64748B] md:text-base">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
