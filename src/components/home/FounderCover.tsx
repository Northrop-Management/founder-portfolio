import Image from "next/image";
import { Roboto } from "next/font/google";
import { heroData } from "@/data/hero";

const roboto = Roboto({
  weight: "700",
  subsets: ["latin"],
});

export default function FounderCover() {
  return (
    <section
      aria-label="Founder introduction"
      className="relative z-10 flex min-h-[100svh] items-end overflow-hidden bg-[#101010] text-white md:items-center"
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
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.7)_0%,rgba(0,0,0,.16)_48%,rgba(0,0,0,.78)_100%),linear-gradient(0deg,rgba(0,0,0,.76)_0%,transparent_62%)]"
      />
      <div className="relative z-10 w-full max-w-[760px] px-6 pb-12 sm:px-8 md:translate-y-12 md:px-6 md:pb-0">
        <h2
          className={`${roboto.className} max-w-[640px] text-[clamp(2.5rem,6.4vw,6rem)] font-bold leading-[0.9] tracking-[-0.055em]`}
        >
          <span className="block">{heroData.cover.heading[0]}</span>
          <span className="block text-[#A9C9FF]">
            {heroData.cover.heading[1]}
          </span>
        </h2>
      </div>
    </section>
  );
}
