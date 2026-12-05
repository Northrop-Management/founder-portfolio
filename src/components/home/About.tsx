"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { aboutData } from "@/data/about";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-20 overflow-hidden bg-[#FAFAF8] px-6 py-24 text-[#142238] md:px-10 md:py-28 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(rgba(82,127,223,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(82,127,223,.06) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "linear-gradient(to bottom,transparent,black 12%,transparent 58%)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px]">
        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? {} : { opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-0 top-0 z-0 hidden h-[76px] w-[76px] sm:block md:h-[92px] md:w-[92px]"
          style={{
            backgroundImage:
              "radial-gradient(circle,#182238 1.35px,transparent 1.6px)",
            backgroundSize: "11px 11px",
            maskImage:
              "linear-gradient(135deg,black 0%,black 58%,transparent 100%)",
          }}
        />

        {/* Level 1: portrait and content */}
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* Left: portrait */}
          <div className="relative flex min-h-[380px] items-center justify-center pt-10 md:min-h-[500px] md:pt-12 lg:min-h-[520px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[-18px] inset-y-[-6px] z-0 opacity-90"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(82,127,223,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(82,127,223,.16) 1px,transparent 1px),linear-gradient(135deg,rgba(229,237,247,.88),rgba(250,250,248,.5))",
                backgroundSize: "28px 28px,28px 28px,100% 100%",
                maskImage:
                  "linear-gradient(90deg,black 0%,black 78%,transparent 100%)",
              }}
            />
            <p className="absolute left-0 top-0 z-10 text-[9px] font-medium uppercase tracking-[0.3em] text-[#7184A3]">
              {aboutData.portraitCaption}
            </p>
            <div
              aria-hidden="true"
              className="absolute h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,#DCE7F5_0%,#E8EFF8_58%,rgba(250,250,248,0)_73%)] md:h-[430px] md:w-[430px] lg:h-[450px] lg:w-[450px]"
            />
            <div
              aria-hidden="true"
              className="absolute h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(82,127,223,.13),transparent_68%)] blur-xl md:h-[430px] md:w-[430px]"
            />

            <motion.div
              aria-hidden="true"
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="absolute z-10 h-[270px] w-[270px] rounded-full border border-dashed border-[#527FDF]/45 md:h-[410px] md:w-[410px]"
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#527FDF] shadow-[0_0_10px_rgba(82,127,223,.45)]" />
              <span className="absolute bottom-[12%] right-[10%] h-1.5 w-1.5 rounded-full bg-[#527FDF]/70" />
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={reduceMotion ? {} : { rotate: -360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute z-10 h-[250px] w-[250px] rounded-full border border-[#527FDF]/35 md:h-[380px] md:w-[380px]"
            />

            <motion.div
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 h-[238px] w-[238px] overflow-hidden rounded-full border border-white shadow-[0_24px_55px_rgba(20,34,56,.14)] md:h-[350px] md:w-[350px]"
            >
              <Image
                src={aboutData.image}
                alt="Ashish Chaudhary"
                fill
                sizes="(max-width: 767px) 238px, 350px"
                className="object-cover"
              />
            </motion.div>

            {aboutData.floatingCards.map((card, index) => (
              <motion.div
                key={card.label}
                animate={
                  reduceMotion
                    ? {}
                    : { y: index === 0 ? [0, -6, 0] : [0, 6, 0] }
                }
                transition={{
                  duration: index === 0 ? 5.5 : 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute z-30 w-[148px] rounded-md px-3 py-3 shadow-[0_12px_30px_rgba(20,34,56,.12)] md:w-[190px] md:px-4 md:py-3 ${
                  index === 0
                    ? "right-[-2px] top-12 border border-[#DCE3ED] border-t-2 border-t-[#527FDF] bg-white md:right-2 md:top-14"
                    : "bottom-7 left-[-2px] border border-[#142238] bg-[#182238] md:bottom-10 md:left-0"
                }`}
              >
                <p
                  className={`text-[8px] font-semibold uppercase tracking-[0.16em] md:text-[9px] ${
                    index === 0 ? "text-[#527FDF]" : "text-[#BFD0F2]"
                  }`}
                >
                  {card.label}
                </p>
                <p
                  className={`mt-1 text-[11px] font-semibold md:mt-2 md:text-sm ${
                    index === 0 ? "text-[#142238]" : "text-white"
                  }`}
                >
                  {card.value}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right: content */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[650px]"
          >
            <motion.p
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#527FDF]"
            >
              <span aria-hidden="true" className="h-px w-9 bg-[#527FDF]" />
              {aboutData.label}
            </motion.p>

            <motion.h2
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="text-[clamp(2.2rem,6.8vw,3rem)] font-semibold leading-[1.04] tracking-[-0.045em] lg:text-[clamp(2.75rem,4vw,3.5rem)]"
            >
              <span className="block text-[#142238] lg:whitespace-nowrap">{aboutData.heading}</span>
              <span className="block text-[#527FDF] lg:whitespace-nowrap">{aboutData.highlightedHeading}</span>
            </motion.h2>

            <motion.span
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="relative mt-4 block h-px w-full origin-left bg-[#DCE3ED]"
            >
              <motion.span
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="absolute left-0 top-0 h-px w-9 origin-left bg-[#527FDF]"
              />
            </motion.span>

            <motion.p
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-4 max-w-[560px] text-base font-medium leading-[1.65] text-[#344258]"
            >
              {aboutData.introduction}
            </motion.p>

            <motion.p
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.23 }}
              className="mt-3 max-w-[560px] text-sm leading-[1.65] text-[#64748B]"
            >
              {aboutData.description}
            </motion.p>

            <motion.a
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.31 }}
              href={aboutData.ctaHref}
              className="mt-5 inline-flex min-h-11 items-center gap-7 rounded-[4px] bg-[#182238] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_rgba(20,34,56,.12)] transition-colors hover:bg-[#263653] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527FDF]"
            >
              {aboutData.ctaLabel}
              <ArrowUpRight size={17} className="text-[#BFD0F2]" />
            </motion.a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
