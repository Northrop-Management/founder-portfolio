"use client";

import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactData } from "@/data/contactData";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="min-h-[100svh] overflow-hidden bg-[#F8F8F6] text-[#17181D]"
    >
      <div className="mx-auto flex min-h-[100svh] max-w-[1320px] flex-col px-6 pb-5 pt-5 sm:px-8 lg:px-10">
        <header className="grid gap-5 sm:grid-cols-2 sm:items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[360px]"
          >
            <span
              aria-hidden="true"
              className="mb-3 block h-[2px] w-10"
              style={{ backgroundColor: contactData.accentColor }}
            />
            <p className="text-sm leading-6 text-[#687180] sm:text-base">
              {contactData.topStatements.left}
            </p>
          </motion.div>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: reduceMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[360px] text-sm leading-6 text-[#687180] sm:justify-self-end sm:pr-14 sm:text-base"
          >
            {contactData.topStatements.right}
          </motion.p>
        </header>

        <div className="grid flex-1 items-start gap-12 pb-12 pt-8 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:gap-10 md:pb-10 md:pt-10 lg:gap-16">
          <div className="min-w-0">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#7188D2]"
            >
              {contactData.eyebrow}
            </motion.p>

            <motion.h1
              id="contact-heading"
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
                },
              }}
              className="mt-6 text-[clamp(4.5rem,10.5vw,8rem)] font-black leading-[0.78] tracking-[0.04em]"
              style={{ fontFamily: 'Impact, "Arial Narrow", sans-serif' }}
            >
              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={{
                    hidden: { y: "110%" },
                    visible: {
                      y: 0,
                      transition: {
                        duration: reduceMotion ? 0 : 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="block"
                >
                  {contactData.heading.before}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={{
                    hidden: { y: "110%" },
                    visible: {
                      y: 0,
                      transition: {
                        duration: reduceMotion ? 0 : 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="block text-[#7188D2]"
                >
                  {contactData.heading.highlight}
                </motion.span>
              </span>
            </motion.h1>

            <ul className="mt-12 space-y-3 text-xs font-medium uppercase tracking-[0.08em] text-[#687180]">
              <li
                aria-hidden="true"
                className="mb-1 h-px w-8 bg-[#7188D2]"
              />
              {contactData.supportingWords.map((word, index) => (
                <motion.li
                  key={word}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: reduceMotion ? 0 : 0.2 + index * 0.07,
                  }}
                >
                  {word}
                </motion.li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </div>

        <div className="relative border-t border-[#D9DDE3]">
          <a
            href="#contact-form"
            aria-label="Jump to the contact form"
            className="absolute left-1/2 top-1/2 z-10 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#111111] text-white transition-transform hover:translate-y-[-45%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7188D2]"
          >
            <ArrowDown aria-hidden="true" size={18} />
          </a>
          <div className="h-5" />
        </div>
      </div>
    </section>
  );
}
