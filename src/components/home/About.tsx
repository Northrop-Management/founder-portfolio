"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { aboutData } from "@/data/about";
import { heroData } from "@/data/hero";

const supportingWords = ["LEADERSHIP", "PERSPECTIVE", "IMPACT"];

export default function About() {
  const reduceMotion = Boolean(useReducedMotion());
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const designation = heroData.label
    .replace(" · ", ", ")
    .toLowerCase();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="min-h-[100svh] bg-[#F8F8F6] px-5 py-8 text-[#151515] sm:px-8 md:px-12 md:py-10 lg:px-16"
    >
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col">
        <header className="grid gap-5 border-b border-[#D9DDE3] pb-6 sm:grid-cols-2 sm:items-end">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[360px] text-sm leading-6 text-[#555D6B] sm:text-base"
          >
            A perspective shaped by experience, guided by integrity.
          </motion.p>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 0.65,
              delay: reduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[400px] text-sm leading-6 text-[#555D6B] sm:justify-self-end sm:text-right sm:text-base"
          >
            Building institutions that create lasting value through responsible
            ambition.
          </motion.p>
        </header>

        <div className="mt-9 grid flex-1 items-center gap-x-8 gap-y-10 md:grid-cols-2 md:gap-x-10 lg:mt-10 lg:grid-cols-[minmax(0,25fr)_minmax(0,35fr)_minmax(0,40fr)] lg:gap-x-8 xl:gap-x-10">
          <div className="order-1 flex flex-col justify-center md:col-span-2 lg:col-span-1">
            <p className="mb-5 text-[11px] font-semibold tracking-[0.22em] text-[#607FC5]">
              THE INDIVIDUAL
            </p>
            <motion.h2
              id="about-heading"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.65 }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
                },
              }}
              className="text-[clamp(4.5rem,31vw,5.5rem)] font-bold leading-[0.95] tracking-[0.015em] text-[#151515] lg:text-[clamp(4.5rem,7.2vw,7.25rem)]"
              style={{
                fontFamily: '"Arial Narrow", "Roboto Condensed", sans-serif',
                fontStretch: "condensed",
              }}
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={{
                    hidden: { y: "110%" },
                    visible: {
                      y: 0,
                      transition: {
                        duration: reduceMotion ? 0 : 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="block"
                >
                  ABOUT
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={{
                    hidden: { y: "110%" },
                    visible: {
                      y: 0,
                      transition: {
                        duration: reduceMotion ? 0 : 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="block text-[#607FC5]"
                >
                  ME.
                </motion.span>
              </span>
            </motion.h2>

            <ul className="mt-6 flex flex-col gap-y-3 text-[10px] font-medium tracking-[0.17em] text-[#555D6B]">
              {supportingWords.map((word, index) => (
                <motion.li
                  key={word}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{
                    duration: 0.45,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  className="flex items-center gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-4 bg-[#607FC5]"
                  />
                  {word}
                </motion.li>
              ))}
            </ul>
          </div>

          <figure className="order-2 mx-auto w-full max-w-[410px] md:col-span-1 lg:col-span-1">
            <div ref={portraitRef} className="relative aspect-[3/4]">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 border border-[#D9DDE3]"
              />
              <motion.div
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={{
                  hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: reduceMotion ? 0 : 0.75,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                className="absolute inset-0"
              >
                <motion.div
                  variants={{
                    hidden: {
                      clipPath: reduceMotion ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
                    },
                    visible: {
                      clipPath: "inset(0 0 0% 0)",
                      transition: {
                        duration: reduceMotion ? 0 : 0.9,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="absolute inset-0 overflow-hidden border border-[#D9DDE3] bg-[#E3E4E4]"
                >
                  <motion.div
                    style={{ y: reduceMotion ? 0 : portraitY }}
                    className="absolute inset-[-2%]"
                  >
                    <Image
                      src={aboutData.image}
                      alt="Ashish Chaudhary, founder of Northrop Management"
                      fill
                      loading="eager"
                      sizes="(max-width: 767px) 90vw, (max-width: 1023px) 42vw, 32vw"
                      className="object-cover grayscale"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
            <figcaption className="mt-5">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.16em] text-[#607FC5]">
                {aboutData.portraitCaption}
              </p>
              <p className="text-xl font-semibold tracking-[-0.03em]">
                {heroData.brand}
              </p>
              <p className="mt-1 text-[10px] font-medium capitalize tracking-[0.12em] text-[#555D6B]">
                {designation}
              </p>
            </figcaption>
          </figure>

          <div className="order-3 md:col-span-1 lg:col-span-1">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#607FC5]">
              PROFILE &amp; VISION
            </p>
            <h3 className="mb-5 text-[clamp(2rem,3.3vw,3rem)] font-semibold leading-[1.05] tracking-[-0.055em]">
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {aboutData.heading}
              </motion.span>
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.6,
                  delay: reduceMotion ? 0 : 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block text-[#607FC5]"
              >
                {aboutData.highlightedHeading}
              </motion.span>
            </h3>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm leading-6 text-[#555D6B]"
            >
              {aboutData.introduction}
            </motion.p>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.55,
                delay: reduceMotion ? 0 : 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 text-sm leading-6 text-[#555D6B]"
            >
              {aboutData.description}
            </motion.p>

            <motion.a
              href={aboutData.ctaHref}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative mt-7 inline-flex min-h-12 items-center justify-between gap-10 border border-[#151515] px-5 py-3 text-sm font-medium transition-colors hover:border-[#607FC5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#607FC5]"
            >
              <span>{aboutData.ctaLabel}</span>
              <ArrowUpRight
                aria-hidden="true"
                size={17}
                className="text-[#607FC5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-px -top-px h-3 w-3 border-l border-t border-[#607FC5] transition-all duration-300 group-hover:h-full group-hover:w-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -top-px h-3 w-3 border-r border-t border-[#607FC5] transition-all duration-300 group-hover:h-full group-hover:w-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[#607FC5] transition-all duration-300 group-hover:h-full group-hover:w-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[#607FC5] transition-all duration-300 group-hover:h-full group-hover:w-full"
              />
            </motion.a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#D9DDE3]">
          <motion.div
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-px origin-left bg-[#607FC5]"
          />
          <div className="grid sm:grid-cols-2 sm:divide-x sm:divide-[#D9DDE3]">
            {aboutData.floatingCards.map((item, index) => (
              <motion.div
                key={item.label}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className={`flex items-center gap-5 py-5 sm:px-6 ${
                  index === 0 ? "sm:pl-0" : ""
                }`}
              >
                <span className="font-mono text-xs text-[#607FC5]">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-[9px] font-semibold tracking-[0.18em] text-[#555D6B]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-base font-medium tracking-[-0.02em]">
                    {item.value}.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
