
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowDown, Menu, X } from "lucide-react";

import AnimatedHeading from "./AnimatedHeading";
import PortraitParallax from "./PortraitParallax";
import { heroData } from "@/data/hero";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigationItems = [
    { href: "#about", label: "About" },
    { href: "#impact", label: "Impact" },
    { href: "#expertise", label: "Expertise" },
    { href: "#professional-network", label: "Northrop Story" },
    { href: "#selected-engagements", label: "Selected Engagements" },
    { href: "#leadership-philosophy", label: "Leadership Philosophy" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black text-white">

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

      {/* Navbar */}
      <header
        className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 md:py-7 lg:px-20"
        onKeyDown={(event) => {
          if (event.key === "Escape") setMenuOpen(false);
        }}
      >
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 bg-[#3B82F6]" />

          <span className="text-sm font-semibold tracking-[0.08em]">
            {heroData.brand}
          </span>
        </div>

        <a
          href="#contact"
          className="inline-flex min-h-10 items-center rounded-full border border-[#60A5FA]/50 bg-[#3B82F6]/15 px-5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-[#60A5FA] hover:bg-[#3B82F6]/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
        >
          Connect
        </a>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/80 transition-colors hover:border-[#60A5FA] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Main navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0.1 : 0.2 }}
              className="absolute right-6 top-[calc(100%-0.5rem)] z-40 max-h-[calc(100svh-7rem)] w-[min(20rem,calc(100vw-3rem))] overflow-y-auto rounded-2xl border border-white/10 bg-[#080B12]/95 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl md:hidden"
            >
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-4 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.06] hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#60A5FA]"
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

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
