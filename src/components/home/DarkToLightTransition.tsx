"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function DarkToLightTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const background = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    ["#08090C", "#F0F1F3", "#FAFAF8"],
  );
  const opacity = useTransform(scrollYProgress, [0.15, 0.75], [0, 1]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{ background: reduceMotion ? "#FAFAF8" : background }}
      className="relative z-20 h-[180px] md:h-[220px]"
    >
      <motion.div
        style={{ opacity: reduceMotion ? 1 : opacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#527FDF]/30 to-transparent"
      />
    </motion.div>
  );
}
