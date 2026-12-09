"use client";

import Image from "next/image";
import Link from "next/link";
import { Roboto } from "next/font/google";
import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  Feather,
  Layers,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { heroData } from "@/data/hero";

const roboto = Roboto({
  weight: "700",
  subsets: ["latin"],
});

export default function FounderCover() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Founder introduction"
      className="founder-cover-backdrop relative z-10 isolate flex min-h-[100svh] flex-col overflow-hidden text-white md:flex-row"
    >
      <Image
        src={heroData.cover.image}
        alt="Ashish Chaudhary speaking at a lectern"
        fill
        sizes="(min-width: 768px) 64vw, 100vw"
        priority
        className="founder-cover-photo z-0 hidden object-cover object-[58%_100%] md:!left-[18%] md:!w-[64%] md:object-[55%_100%] md:block"
      />
      <div
        aria-hidden="true"
        className="founder-cover-atmosphere pointer-events-none absolute inset-0 z-[1]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 756"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-[2] hidden h-full w-full md:block"
      >
        <defs>
          <linearGradient id="home-top-surface" x1="1440" y1="0" x2="960" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#183C65" stopOpacity=".35" />
            <stop offset="1" stopColor="#10213A" stopOpacity=".08" />
          </linearGradient>
          <linearGradient id="home-top-edge" x1="1440" y1="0" x2="960" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#96BFF5" stopOpacity=".58" />
            <stop offset="1" stopColor="#96BFF5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-top-mask-gradient" x1="1440" y1="0" x2="960" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity=".9" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-bottom-surface" x1="0" y1="470" x2="240" y2="670" gradientUnits="userSpaceOnUse">
            <stop stopColor="#183C65" stopOpacity=".24" />
            <stop offset="1" stopColor="#10213A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-bottom-edge" x1="0" y1="470" x2="240" y2="670" gradientUnits="userSpaceOnUse">
            <stop stopColor="#96BFF5" stopOpacity=".44" />
            <stop offset="1" stopColor="#96BFF5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-bottom-mask-gradient" x1="0" y1="470" x2="240" y2="670" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity=".7" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <filter id="home-cover-curve-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <mask id="home-top-curve-mask" maskUnits="userSpaceOnUse" x="920" y="-60" width="580" height="470">
            <rect x="920" y="-60" width="580" height="470" fill="url(#home-top-mask-gradient)" />
          </mask>
          <mask id="home-bottom-curve-mask" maskUnits="userSpaceOnUse" x="-50" y="430" width="340" height="320">
            <rect x="-50" y="430" width="340" height="320" fill="url(#home-bottom-mask-gradient)" />
          </mask>
        </defs>
        <path
          d="M1470 -48 C1330 -18 1215 25 1130 82 C1060 128 1018 198 975 314 L1014 331 C1060 230 1095 166 1165 116 C1250 54 1350 18 1470 8 Z"
          fill="url(#home-top-surface)"
          mask="url(#home-top-curve-mask)"
        />
        <path
          d="M1470 -48 C1330 -18 1215 25 1130 82 C1060 128 1018 198 975 314"
          fill="none"
          stroke="url(#home-top-edge)"
          strokeWidth="10"
          opacity=".42"
          filter="url(#home-cover-curve-glow)"
          mask="url(#home-top-curve-mask)"
        />
        <path
          d="M1470 -48 C1330 -18 1215 25 1130 82 C1060 128 1018 198 975 314"
          fill="none"
          stroke="url(#home-top-edge)"
          strokeWidth="1.5"
          mask="url(#home-top-curve-mask)"
        />
        <path
          d="M-50 448 C24 490 96 574 214 632 L214 692 C99 628 20 549 -50 505 Z"
          fill="url(#home-bottom-surface)"
          mask="url(#home-bottom-curve-mask)"
        />
        <path
          d="M-50 448 C24 490 96 574 214 632"
          fill="none"
          stroke="url(#home-bottom-edge)"
          strokeWidth="9"
          opacity=".35"
          filter="url(#home-cover-curve-glow)"
          mask="url(#home-bottom-curve-mask)"
        />
        <path
          d="M-50 448 C24 490 96 574 214 632"
          fill="none"
          stroke="url(#home-bottom-edge)"
          strokeWidth="1.5"
          mask="url(#home-bottom-curve-mask)"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 390 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full md:hidden"
      >
        <defs>
          <linearGradient id="home-mobile-top-fill" x1="390" y1="0" x2="330" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="#183C65" stopOpacity=".4" />
            <stop offset="1" stopColor="#10243D" stopOpacity=".04" />
          </linearGradient>
          <linearGradient id="home-mobile-top-edge" x1="390" y1="0" x2="330" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="#96BFF5" stopOpacity=".5" />
            <stop offset="1" stopColor="#96BFF5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-mobile-top-mask-fill" x1="390" y1="0" x2="330" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity=".82" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-mobile-bottom-fill" x1="0" y1="600" x2="220" y2="820" gradientUnits="userSpaceOnUse">
            <stop stopColor="#183C65" stopOpacity=".28" />
            <stop offset="1" stopColor="#10243D" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-mobile-bottom-edge" x1="0" y1="600" x2="220" y2="820" gradientUnits="userSpaceOnUse">
            <stop stopColor="#96BFF5" stopOpacity=".36" />
            <stop offset="1" stopColor="#96BFF5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="home-mobile-bottom-mask-fill" x1="0" y1="600" x2="220" y2="820" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity=".62" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="home-mobile-top-mask" maskUnits="userSpaceOnUse" x="300" y="-50" width="130" height="330">
            <rect x="300" y="-50" width="130" height="330" fill="url(#home-mobile-top-mask-fill)" />
          </mask>
          <mask id="home-mobile-bottom-mask" maskUnits="userSpaceOnUse" x="-40" y="560" width="300" height="340">
            <rect x="-40" y="560" width="300" height="340" fill="url(#home-mobile-bottom-mask-fill)" />
          </mask>
          <filter id="home-mobile-curve-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <path
          d="M420 -55 C393 4 378 65 364 125 C354 170 342 207 326 244 L348 253 C369 184 379 145 390 108 C405 48 419 -4 442 -38 Z"
          fill="url(#home-mobile-top-fill)"
          mask="url(#home-mobile-top-mask)"
        />
        <path
          d="M420 -55 C393 4 378 65 364 125 C354 170 342 207 326 244"
          fill="none"
          stroke="url(#home-mobile-top-edge)"
          strokeWidth="8"
          opacity=".3"
          filter="url(#home-mobile-curve-glow)"
          mask="url(#home-mobile-top-mask)"
        />
        <path
          d="M420 -55 C393 4 378 65 364 125 C354 170 342 207 326 244"
          fill="none"
          stroke="url(#home-mobile-top-edge)"
          strokeWidth="1.2"
          mask="url(#home-mobile-top-mask)"
        />
        <path
          d="M-45 578 C26 629 102 722 220 786 L220 852 C104 786 22 693 -45 638 Z"
          fill="url(#home-mobile-bottom-fill)"
          mask="url(#home-mobile-bottom-mask)"
        />
        <path
          d="M-45 578 C26 629 102 722 220 786"
          fill="none"
          stroke="url(#home-mobile-bottom-edge)"
          strokeWidth="8"
          opacity=".28"
          filter="url(#home-mobile-curve-glow)"
          mask="url(#home-mobile-bottom-mask)"
        />
        <path
          d="M-45 578 C26 629 102 722 220 786"
          fill="none"
          stroke="url(#home-mobile-bottom-edge)"
          strokeWidth="1.2"
          mask="url(#home-mobile-bottom-mask)"
        />
      </svg>

      <div className="relative z-10 flex w-full flex-1 flex-col md:min-h-[100svh]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="px-5 pt-5 md:px-[4%] md:pt-7"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 whitespace-nowrap text-base font-bold tracking-[0.01em] text-white sm:text-lg md:gap-3 md:text-xl md:sm:text-[27px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
          >
            <span aria-hidden="true" className="hidden size-2.5 bg-[#60A5FA] md:inline-block" />
            <span className="md:hidden">
              ASHISH CHAUDHARY<span aria-hidden="true" className="text-[#60A5FA]">.</span>
            </span>
            <span className="hidden md:inline">{heroData.brand}</span>
          </Link>
        </motion.header>

        <div className="flex flex-col px-5 pb-0 pt-7 md:flex-1 md:flex-row md:items-center md:px-0 md:pb-[11.25rem] md:pr-[22rem] md:pt-0 lg:pr-[26rem]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: reduceMotion ? 0 : 0.12 }}
            className="w-full max-w-[760px] md:pl-[6.5%]"
          >
            <h2
              className={`${roboto.className} max-w-[640px] text-[clamp(28px,7.5vw,40px)] font-bold leading-[1.1] tracking-[-0.055em] md:text-[clamp(2.5rem,4.9vw,4.5rem)] md:leading-[1]`}
            >
              <span className="block">{heroData.cover.heading[0]}</span>
              <span className="block text-[#96BFF5]">
                {heroData.cover.heading[1]}
              </span>
            </h2>
            <span aria-hidden="true" className="mt-[14px] block h-[3px] w-[40px] rounded-full bg-gradient-to-r from-[#96BFF5] to-[#60A5FA] shadow-[0_0_10px_rgba(96,165,250,.35)] md:mt-5 md:w-[70px]" />
            <p className="mt-3 max-w-[500px] text-[14px] leading-[1.5] text-[#C4CCD8] md:mt-5 md:text-lg md:leading-[1.6]">
              Building ventures, advancing ideas and creating institutions for long-term impact.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 md:mt-7">
              <Link
                href="/projects"
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-[#A9CFFF] to-[#80BFFF] px-5 text-sm font-semibold text-[#050910] shadow-[0_8px_24px_rgba(56,169,255,.16)] transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(56,169,255,.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80BFFF] md:h-[52px] md:gap-3 md:px-8 md:text-base"
              >
                Explore My Work
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none md:size-5" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="founder-cover-mobile-portrait relative z-[2] mx-auto mt-3 min-h-[clamp(260px,34svh,320px)] w-full max-w-[420px] flex-1 md:hidden">
          <Image
            src={heroData.cover.image}
            alt="Ashish Chaudhary speaking at a lectern"
            fill
            sizes="(max-width: 420px) 100vw, 420px"
            priority
            className="founder-cover-mobile-photo object-cover object-[55%_100%]"
          />
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: reduceMotion ? 0 : 0.35 }}
          className="founder-cover-impact-strip relative z-20 mt-auto grid min-h-0 grid-cols-3 border-t border-[#60A5FA]/40 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:min-h-[130px]"
        >
          {[
            { icon: Layers, title: "Build Ventures", copy: "From ideas to enduring institutions.", mobileCopy: "Ideas into institutions." },
            { icon: ChartNoAxesColumnIncreasing, title: "Advance Ideas", copy: "Research, technology and policy for real impact.", mobileCopy: "Research and innovation." },
            { icon: Feather, title: "Create Lasting Impact", copy: "Through businesses, institutions and public good.", mobileCopy: "Meaningful public good." },
          ].map(({ icon: Icon, title, copy, mobileCopy }, index) => (
            <div
              key={title}
              className={`flex flex-col items-start gap-1 px-[10px] py-5 md:flex-row md:items-center md:gap-6 md:px-[11%] md:py-4 ${index > 0 ? "border-l border-white/10" : ""}`}
            >
              <Icon size={30} strokeWidth={1.6} className="mb-1 size-[21px] shrink-0 text-[#80BFFF] md:mb-0 md:size-[30px]" aria-hidden="true" />
              <div>
                <p className="text-[12px] font-bold leading-[1.3] text-white md:text-lg">{title}</p>
                <p className="mt-1 text-[11px] leading-[1.4] text-[#C4CCD8] md:text-sm md:leading-5">
                  <span className="md:hidden">{mobileCopy}</span>
                  <span className="hidden md:inline">{copy}</span>
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
