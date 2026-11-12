
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

interface Props {
  image: string;
}

export default function PortraitParallax({
  image,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const reduceMotion = useReducedMotion();

  const springX = useSpring(mouseX, {
    stiffness: 45,
    damping: 20,
  });

  const springY = useSpring(mouseY, {
    stiffness: 45,
    damping: 20,
  });

  useEffect(() => {
    const section = containerRef.current?.parentElement;

    if (!section || reduceMotion) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const rect = section.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      mouseX.set(-x * 40);
      mouseY.set(-y * 30);
    };

    const handleLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    section.addEventListener("pointermove", handleMove);
    section.addEventListener("pointerleave", handleLeave);

    return () => {
      section.removeEventListener("pointermove", handleMove);
      section.removeEventListener("pointerleave", handleLeave);
    };
  }, [mouseX, mouseY, reduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{
          x: reduceMotion ? 0 : springX,
          y: reduceMotion ? 0 : springY,
        }}
        initial={{
          opacity: 0,
          scale: reduceMotion ? 1 : 1.08,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: reduceMotion ? 0.1 : 1.4,
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="group relative h-[75%] w-[95%] max-w-[850px] pointer-events-auto md:h-[90%]">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 95vw, 850px"
            className="object-contain object-center grayscale transition-[filter] duration-700 ease-out group-hover:brightness-125 group-hover:contrast-110 motion-reduce:transition-none"
          />
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 motion-reduce:transition-none [background:radial-gradient(ellipse_25%_36%_at_36%_48%,rgba(255,255,255,0.22),transparent_78%),radial-gradient(ellipse_25%_36%_at_64%_48%,rgba(255,255,255,0.16),transparent_78%),radial-gradient(ellipse_38%_45%_at_50%_43%,rgba(255,255,255,0.08),transparent_78%)] [mix-blend-mode:screen]" />
        </div>
      </motion.div>
    </div>
  );
}
