
"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

interface Props {
  headings: string[];
}

export default function AnimatedHeading({
  headings,
}: Props) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (headings.length <= 1 || reduceMotion) return;

    const interval = setInterval(() => {
      setIndex((previous) => {
        return (previous + 1) % headings.length;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [headings.length, reduceMotion]);

  if (headings.length === 0) return null;

  return (
    <div className="relative flex min-h-[3.2em] items-center justify-center overflow-hidden sm:min-h-[2.2em] lg:min-h-[1.2em]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.h1
          key={index}
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 60,
            filter: reduceMotion ? "none" : "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            y: reduceMotion ? 0 : -60,
            filter: reduceMotion ? "none" : "blur(8px)",
          }}
          transition={{
            duration: reduceMotion ? 0.1 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full text-balance text-center text-[clamp(2.6rem,9vw,9.5rem)] font-black leading-[0.95] tracking-[-0.075em] text-white [text-shadow:0_2px_28px_rgba(255,255,255,0.16)]"
        >
          {headings[index]}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
}
