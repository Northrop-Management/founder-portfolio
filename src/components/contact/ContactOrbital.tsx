"use client";

import { motion, useReducedMotion } from "motion/react";
import { contactData } from "@/data/contactData";

const orbits = Array.from({ length: 10 }, (_, index) => ({
  rx: 82 + index * 6,
  ry: 48 + index * 3.5,
}));

export default function ContactOrbital() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <div
      role="img"
      aria-label={contactData.illustrationLabel}
      className="relative mx-auto aspect-[360/250] w-full max-w-[360px]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 360 250"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <g fill="none" stroke="#8595C5" strokeWidth="1">
          {orbits.map(({ rx, ry }, index) => (
            <ellipse
              key={rx}
              cx="180"
              cy="125"
              rx={rx}
              ry={ry}
              opacity={0.28 + index * 0.035}
            />
          ))}
        </g>
        <circle cx="180" cy="125" r="13" fill="#7188D2" opacity="0.15" />
        <circle cx="180" cy="125" r="5" fill="#B5C2EB" />

        <motion.circle
          cx="304"
          cy="125"
          r="13"
          fill="#9EAFE4"
          opacity="0.24"
          animate={
            reduceMotion
              ? undefined
              : {
                  cx: [304, 180, 56, 180, 304],
                  cy: [125, 53, 125, 197, 125],
                }
          }
          transition={{
            duration: 12,
            ease: "linear",
            repeat: Infinity,
          }}
        />
        <motion.circle
          cx="304"
          cy="125"
          r="6"
          fill="#C5D1F3"
          animate={
            reduceMotion
              ? undefined
              : {
                  cx: [304, 180, 56, 180, 304],
                  cy: [125, 53, 125, 197, 125],
                }
          }
          transition={{
            duration: 12,
            ease: "linear",
            repeat: Infinity,
          }}
        />
      </svg>
    </div>
  );
}
