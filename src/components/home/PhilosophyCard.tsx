
"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";

import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import { ArrowUpRight } from "lucide-react";
import type { PhilosophyItem } from "@/data/philosophy";

const Philosophy3D = dynamic(
  () => import("./Philosophy3D"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full" />
    ),
  }
);

interface Props {
  item: PhilosophyItem;
  index: number;
}

export default function PhilosophyCard({
  item,
  index,
}: Props) {
  const cardRef = useRef<HTMLElement>(null);
  const cardVisible = useInView(cardRef, { amount: 0.1 });
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      ref={cardRef}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 55 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.75,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => setActive(true)}
      onHoverEnd={() => setActive(false)}
      className="group relative flex min-h-[400px] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#0B1120] transition-[border-color,box-shadow] duration-500 hover:border-[#3B82F6]/60 hover:shadow-[0_0_60px_rgba(59,130,246,0.12)] md:flex-row"
    >
      {/* Ambient blue glow */}
      <div className="pointer-events-none absolute -right-20 top-12 h-[280px] w-[280px] rounded-full bg-[#3B82F6]/10 blur-[90px] transition-opacity duration-500 group-hover:opacity-100" />

      {/* Top header */}
      <div className="relative z-20 flex items-center justify-between px-6 pt-6 md:absolute md:left-0 md:right-0 md:top-0 md:px-8 md:pt-7">
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#60A5FA] sm:text-xs sm:tracking-[0.2em]">
          {item.number} / {item.category}
        </span>

        {/* Decorative arrow */}
        <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/[0.04] md:h-11 md:w-11">
          <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 group-hover:translate-y-0" />

          <ArrowUpRight
            size={19}
            className="relative z-10 text-white transition-colors duration-500 group-hover:text-black"
          />
        </span>
      </div>

      {/* Interactive 3D object */}
      <div className="relative z-10 h-[210px] w-full sm:h-[230px] md:h-auto md:min-h-[400px] md:w-[42%] md:flex-none">
        {cardVisible && (
          <Philosophy3D
            type={item.object}
            active={active}
          />
        )}
      </div>

      {/* Text */}
      <div className="relative z-20 mt-auto px-6 pb-7 md:flex md:flex-1 md:flex-col md:justify-center md:px-8 md:pb-8 md:pt-16">
        <h3 className="max-w-[400px] text-[clamp(1.55rem,2.3vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.045em] text-[#F5F5F5]">
          {item.title}
        </h3>

        <p className="mt-4 max-w-[440px] text-sm leading-7 text-[#A3A3A3]">
          {item.description}
        </p>
      </div>

      {/* Bottom animated line */}
      <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#3B82F6] to-[#00D9FF] transition-[width] duration-700 group-hover:w-full" />
    </motion.article>
  );
}
