"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { contactData } from "@/data/contact";
import Navbar from "@/components/layout/Navbar";

const ContactRobot = dynamic(() => import("./ContactRobot"), { ssr:false, loading:()=>null });

export default function ContactPage() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref,{margin:"200px"});
  const reduceMotion = useReducedMotion();
  const reveal = (delay=0) => ({ initial:reduceMotion?false:{opacity:0,y:24}, animate:{opacity:1,y:0}, transition:{duration:.75,delay,ease:[.22,1,.36,1] as const} });

  return (
    <section ref={ref} id="contact" className="relative isolate min-h-[100svh] overflow-hidden bg-[#050505] text-white">
      <div className="absolute right-5 top-6 z-30 md:contents">
        <Navbar placement="contact" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(24,28,36,.28)_0%,rgba(5,5,5,.08)_42%,transparent_72%)]" />
      <div aria-hidden="true" className="absolute inset-0 z-[1] opacity-70" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)",backgroundSize:"76px 72px",maskImage:"radial-gradient(circle at center,black,transparent 78%)"}} />
      <div className="pointer-events-none absolute inset-0 z-[2] translate-y-8 opacity-30 md:translate-y-10 md:opacity-35">{visible&&<ContactRobot />}</div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col items-center justify-center px-5 py-16 text-center md:translate-y-10 md:px-10 md:py-20">
        <motion.div {...reveal(0)} className="mb-7 flex items-center gap-4"><span className="h-px w-7 bg-[#527FDF]" /><span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9BBDF3] md:text-xs">{contactData.eyebrow}</span><span className="h-px w-7 bg-[#527FDF]" /></motion.div>
        <motion.p {...reveal(.1)} className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#777777] md:text-xs">{contactData.subtitle}</motion.p>
        <motion.h2 {...reveal(.2)} className="max-w-[900px] text-balance text-[clamp(3rem,8.2vw,7rem)] font-semibold leading-[1] tracking-[-0.065em]">
          {contactData.heading.first}<br />{contactData.heading.second}<br /><span className="bg-gradient-to-r from-[#EAF2FF] to-[#527FDF] bg-clip-text text-transparent">{contactData.heading.highlight}</span>
        </motion.h2>
        <motion.p {...reveal(.38)} className="mt-8 max-w-[580px] text-sm leading-[1.9] text-[#A3A3A3] md:mt-9 md:text-base">{contactData.description}</motion.p>
        <motion.div {...reveal(.52)} className="mt-8 flex flex-wrap items-center justify-center gap-5 md:mt-10">
          <motion.a href={`mailto:${contactData.email}`} whileHover={reduceMotion?undefined:{y:-2}} className="group inline-flex min-h-12 items-center gap-5 rounded-full bg-[#527FDF] px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(82,127,223,.22)] transition-colors hover:bg-[#406CC9]">{contactData.primaryButton}<ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></motion.a>
          <a href={contactData.company.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#9CA3AF] transition-colors hover:text-white">{contactData.company.ctaLabel}<ArrowUpRight size={17} /></a>
        </motion.div>
      </div>
    </section>
  );
}
