"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ContactBackground() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_52%,rgba(82,127,223,0.12),transparent_40%)]" />
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                backgroundPosition: ["0px 0px,14px 14px", "84px 42px,-56px 70px"],
                opacity: [0.12, 0.2, 0.12],
              }
        }
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgb(55 69 105 / 24%) 1px, transparent 1.5px), radial-gradient(circle, rgb(59 92 190 / 32%) 1px, transparent 1.5px)",
          backgroundPosition: "0px 0px, 14px 14px",
          backgroundSize: "28px 28px, 42px 42px",
          maskImage: "radial-gradient(ellipse at center, transparent 5%, black 76%)",
        }}
      />
    </div>
  );
}
