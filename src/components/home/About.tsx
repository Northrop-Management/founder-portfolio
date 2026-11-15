
"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { aboutData } from "@/data/about";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-20 min-h-screen overflow-hidden rounded-t-[28px] border-t border-white/10 bg-black px-5 pt-20 pb-12 text-white shadow-[0_-25px_90px_rgba(0,0,0,0.65)] md:px-12 md:py-28 lg:px-20"
    >
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? {} : {
          backgroundPosition: ["0px 0px", "10px 10px"],
          opacity: [0.55, 0.85, 0.55],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundImage: "radial-gradient(circle, rgb(59 130 246 / 95%) 1.3px, transparent 1.8px)",
          backgroundSize: "18px 18px",
        }}
        className="pointer-events-none absolute left-5 top-6 z-0 h-24 w-24 md:left-10 md:top-10 md:h-28 md:w-28"
      />
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? {} : {
          backgroundPosition: ["0px 0px", "-10px 10px"],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundImage: "radial-gradient(circle, rgb(59 130 246 / 90%) 1.3px, transparent 1.8px)",
          backgroundSize: "18px 18px",
        }}
        className="pointer-events-none absolute right-5 top-6 z-0 h-24 w-24 md:right-10 md:top-10 md:h-28 md:w-28"
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-xs font-medium uppercase tracking-[0.3em] text-[#00D9FF]"
        >
          {aboutData.label}
        </motion.p>

        {/* Main two-column layout */}
        <div className="grid grid-cols-1 items-center gap-12 md:gap-16 lg:grid-cols-2">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="max-w-xl text-[clamp(1.75rem,8vw,3rem)] font-semibold leading-[1.1] tracking-tight md:text-5xl xl:text-6xl">
              {aboutData.heading}
              <span className="block text-[#3B82F6]">
                {aboutData.highlightedHeading}
              </span>
            </h2>

            <p className="mt-8 max-w-lg text-lg leading-8 text-[#F5F5F5]">
              {aboutData.introduction}
            </p>

            <p className="mt-5 max-w-lg text-sm leading-8 text-[#A3A3A3]">
              {aboutData.description}
            </p>


            <a
              href="#professional-network"
              className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#3B82F6]/50 bg-[#3B82F6]/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#60A5FA] hover:bg-[#3B82F6]/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
            >
              Explore Northrop
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>

          </motion.div>

          {/* Right founder portrait */}
          <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[420px] md:min-h-[560px] lg:min-h-[680px]">
            <motion.div
              aria-hidden="true"
              animate={reduceMotion ? {} : { opacity: [0.45, 0.85, 0.45], scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute z-0 h-[260px] w-[260px] rounded-full bg-[#3B82F6]/25 blur-[85px] sm:h-[320px] sm:w-[320px] md:h-[500px] md:w-[500px] md:blur-[100px]"
            />

            {/* Rotating outer ring */}
            <motion.div
              animate={
                reduceMotion ? {} : { rotate: 360 }
              }
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute z-30 h-[250px] w-[250px] rounded-full border border-dashed border-[#3B82F6]/55 sm:h-[300px] sm:w-[300px] md:h-[500px] md:w-[500px]"
            >
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D9FF] shadow-[0_0_20px_#00D9FF]" />
            </motion.div>

            {/* Rotating inner ring */}
            <motion.div
              animate={
                reduceMotion ? {} : { rotate: -360 }
              }
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute z-30 h-[225px] w-[225px] rounded-full border border-[#3B82F6]/50 shadow-[0_0_30px_rgba(59,130,246,0.18)] sm:h-[270px] sm:w-[270px] md:h-[455px] md:w-[455px]"
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-[#3B82F6] shadow-[0_0_20px_#3B82F6]" />
            </motion.div>

            <div className="pointer-events-none absolute z-20 h-[205px] w-[205px] rounded-full border border-[#3B82F6]/35 bg-[radial-gradient(circle_at_35%_30%,rgba(59,130,246,0.2),rgba(4,12,25,0.12)_62%,transparent_100%)] shadow-[inset_0_0_55px_rgba(59,130,246,0.12)] sm:h-[245px] sm:w-[245px] md:h-[410px] md:w-[410px]" />

            {/* Founder image */}
            <motion.div
              initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-20 h-[205px] w-[205px] -translate-y-4 overflow-hidden rounded-full sm:h-[245px] sm:w-[245px] md:h-[410px] md:w-[410px] md:-translate-y-8"
            >
              <Image
                src={aboutData.image}
                alt="Founder of Northrop Management"
                fill
                sizes="(max-width: 639px) 205px, (max-width: 767px) 245px, 410px"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Floating card top */}
            <motion.div
              animate={
                reduceMotion ? {} : { y: [0, -10, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 top-10 z-40 hidden rounded-xl border border-white/10 bg-black/60 p-4 shadow-xl backdrop-blur-xl md:block"
            >
              <p className="text-[10px] uppercase tracking-widest text-[#00D9FF]">
                {aboutData.floatingCards[0].label}
              </p>

              <p className="mt-2 text-sm font-medium">
                {aboutData.floatingCards[0].value}
              </p>
            </motion.div>

            {/* Floating card bottom */}
            <motion.div
              animate={
                reduceMotion ? {} : { y: [0, 10, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-12 left-0 z-40 hidden rounded-xl border border-white/10 bg-black/60 p-4 shadow-xl backdrop-blur-xl md:block"
            >
              <p className="text-[10px] uppercase tracking-widest text-[#00D9FF]">
                {aboutData.floatingCards[1].label}
              </p>

              <p className="mt-2 text-sm font-medium">
                {aboutData.floatingCards[1].value}
              </p>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
