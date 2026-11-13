
"use client";

import dynamic from "next/dynamic";


import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Link,
  Globe2,
} from "lucide-react";

import { contactData } from "@/data/contact";

const ContactRobot = dynamic(
  () => import("./ContactRobot"),
  {
    ssr: false,
    loading: () => null,
  }
);

export default function ContactPage() {
  const reduceMotion = useReducedMotion();

  const initialAnimation = {
    opacity: 0,
    y: reduceMotion ? 0 : 30,
  };

  const visibleAnimation = {
    opacity: 1,
    y: 0,
  };

  return (
    <main
      id="contact"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#050505] text-white"
    >
      {/* BACKGROUND BLUE GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/[0.09] blur-[150px]" />
      </div>

      {/* CENTER 3D ROBOT */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-75 md:opacity-90">
        <ContactRobot />
      </div>

      {/* DARK OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-black/60" />

      {/* RADIAL GRADIENT */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,5,0.3)_55%,#050505_100%)]" />

      {/* GRID PATTERN */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* CENTER CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1500px] flex-col items-center justify-center px-5 py-28 text-center md:px-10">

        {/* SECTION LABEL */}
        <motion.div
          initial={initialAnimation}
          animate={visibleAnimation}
          transition={{
            duration: 0.7,
          }}
          className="mb-8 flex items-center justify-center gap-4"
        >
          <span className="h-px w-8 bg-[#3B82F6]" />

          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#93C5FD] md:text-xs">
            {contactData.eyebrow}
          </span>

          <span className="h-px w-8 bg-[#3B82F6]" />
        </motion.div>

        {/* SUBTITLE */}
        <motion.p
          initial={initialAnimation}
          animate={visibleAnimation}
          transition={{
            duration: 0.7,
            delay: 0.1,
          }}
          className="mb-7 text-[10px] uppercase tracking-[0.25em] text-white/55 md:text-xs"
        >
          {contactData.subtitle}
        </motion.p>

        {/* MAIN HEADING */}
        <motion.h1
          initial={initialAnimation}
          animate={visibleAnimation}
          transition={{
            duration: 0.9,
            delay: 0.2,
          }}
          className="max-w-[1100px] text-[clamp(3.2rem,8vw,8rem)] font-medium leading-[1.02] tracking-[-0.065em]"
        >
          {contactData.heading.first}
          <br />

          {contactData.heading.second}
          <br />

          <span className="bg-gradient-to-r from-white via-[#93C5FD] to-[#3B82F6] bg-clip-text text-transparent">
            {contactData.heading.highlight}
          </span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          initial={initialAnimation}
          animate={visibleAnimation}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="mt-9 max-w-[620px] text-sm leading-[1.9] text-white/70 md:text-base"
        >
          {contactData.description}
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={initialAnimation}
          animate={visibleAnimation}
          transition={{
            duration: 0.8,
            delay: 0.55,
          }}
          className="mt-11 flex flex-wrap items-center justify-center gap-5"
        >
          <motion.a
            href={
              contactData.email
                ? `mailto:${contactData.email}`
                : contactData.company.url
            }
            target={contactData.email ? undefined : "_blank"}
            rel={
              contactData.email
                ? undefined
                : "noopener noreferrer"
            }
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="group inline-flex items-center gap-5 rounded-full bg-[#3B82F6] px-8 py-4 text-sm font-medium text-white shadow-[0_0_40px_rgba(59,130,246,0.2)] transition-colors duration-300 hover:bg-[#2563EB]"
          >
            {contactData.email
              ? contactData.primaryButton
              : contactData.company.name}

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </motion.a>

          <a
            href={contactData.company.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            Explore Northrop

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        {/* BOTTOM CONTACT LINKS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.8,
          }}
          className="mt-20 flex flex-wrap items-center justify-center gap-7 border-t border-white/10 pt-7 md:gap-10"
        >
          {contactData.email && (
            <a
              href={`mailto:${contactData.email}`}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-white/55 transition-colors hover:text-[#93C5FD]"
            >
              <Mail size={16} />
              Email
            </a>
          )}

          {contactData.linkedin && (
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-white/55 transition-colors hover:text-[#93C5FD]"
            >
              <Link size={16} />
              LinkedIn
            </a>
          )}

          <a
            href={contactData.company.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-white/55 transition-colors hover:text-[#93C5FD]"
          >
            <Globe2 size={16} />
            Northrop Management
          </a>
        </motion.div>

        {/* FOOTER */}
        <div className="mt-10 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/35">
          <p>{contactData.footer}</p>
          <p>{contactData.copyright}</p>
        </div>
      </div>
    </main>
  );
}
