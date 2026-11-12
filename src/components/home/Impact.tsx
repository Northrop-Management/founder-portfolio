
import ImpactCard from "./ImpactCard";
import { impactData } from "@/data/impact";

export default function Impact() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-[#050505] px-5 py-24 text-white md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section heading */}
        <div className="mb-14 md:mb-20">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.35em] text-[#3B82F6]">
            04 / PROVEN EXPERIENCE
          </p>

          <h2 className="text-[clamp(3.5rem,9vw,9rem)] font-bold leading-[0.9] tracking-[-0.08em] text-[#F5F5F5]">
            THE IMPACT
            <span className="text-[#3B82F6]">.</span>
          </h2>

          <div className="mt-8 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center">
            <p className="text-lg text-white/80 md:text-2xl">
              Numbers Behind the Experience
            </p>

            <p className="max-w-sm text-sm leading-7 text-[#A3A3A3]">
              A record shaped by financial responsibility,
              advisory experience, and complex business decisions.
            </p>
          </div>
        </div>

        {/* Four cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
          {impactData.map((item, index) => (
            <ImpactCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
