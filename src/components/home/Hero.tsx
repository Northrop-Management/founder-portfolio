
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

import AnimatedHeading from "./AnimatedHeading";
import PortraitParallax from "./PortraitParallax";
import { heroData } from "@/data/hero";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black text-white">
      <header className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 md:py-7 lg:px-20">
        <Link
          href="/"
          className="flex items-center gap-3 text-sm font-semibold tracking-[0.04em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
        >
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-[#3B82F6]" />
          {heroData.brand}
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-10 items-center rounded-full border border-[#60A5FA]/50 bg-[#3B82F6]/15 px-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#60A5FA] hover:bg-[#3B82F6]/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
        >
          Connect
        </Link>
      </header>

      {/* Founder portrait */}
      <PortraitParallax image={heroData.portrait} />

      {/* Dark overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black via-transparent to-black/30" />

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : {
                backgroundPosition: [
                  "0px 0px, 14px 14px",
                  "112px 56px, -70px 98px",
                ],
                opacity: [0.35, 0.58, 0.35],
              }
        }
        transition={{
          duration: 36,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundImage:
            "radial-gradient(circle, rgb(255 255 255 / 62%) 1px, transparent 1.5px), radial-gradient(circle, rgb(59 130 246 / 72%) 1px, transparent 1.5px)",
          backgroundPosition: "0px 0px, 14px 14px",
          backgroundSize: "28px 28px, 42px 42px",
          maskImage:
            "radial-gradient(ellipse at center, transparent 8%, black 78%)",
          opacity: 0.35,
        }}
        className="pointer-events-none absolute inset-0 z-[2]"
      />

      {/* Main hero */}
      <div className="pointer-events-none relative z-20 flex flex-1 flex-col items-center justify-center px-5 text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 text-xs font-semibold uppercase tracking-[0.3em] text-white/90"
        >
          {heroData.label}
        </motion.p>

        {/* Animated heading */}
        <div className="w-full max-w-[1500px]">
          <AnimatedHeading headings={heroData.headings} />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="mt-8 max-w-xl text-sm font-medium leading-7 text-[#3B82F6] md:text-base"
        >
          {heroData.description}
        </motion.p>

      </div>

      {/* Bottom scroll indicator */}
      <div className="relative z-20 flex items-center justify-between px-6 pb-8 md:px-12 lg:px-20">

        <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
          Leadership · Perspective · Impact
        </p>

        <motion.div
          animate={
            reduceMotion ? {} : { y: [0, 6, 0] }
          }
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60"
        >
          Scroll
          <ArrowDown size={15} />
        </motion.div>

      </div>
    </section>
  );
}
