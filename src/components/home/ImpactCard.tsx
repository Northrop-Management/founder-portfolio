
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ImpactItem } from "@/data/impact";

const Impact3D = dynamic(() => import("./Impact3D"), {
  ssr: false,
});

function AnimatedNumber({
  item,
}: {
  item: ImpactItem;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible || !item.numeric) return;

    const target = Number(item.number);

    if (reduceMotion) {
      return;
    }

    let frame = 0;
    const duration = 1600;
    let start: number | null = null;

    const animate = (time: number) => {
      if (start === null) start = time;

      const progress = Math.min(
        (time - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * target));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [visible, item.number, item.numeric, reduceMotion]);

  if (!item.numeric) {
    return <span>{item.number}</span>;
  }

  return (
    <span ref={ref}>
      {item.id === "balance-sheets" && "$"}
      {visible && reduceMotion
        ? item.number
        : count}
      {item.suffix}
    </span>
  );
}

export default function ImpactCard({
  item,
  index,
}: {
  item: ImpactItem;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const cardVisible = useInView(cardRef, { amount: 0.1 });
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      ref={cardRef}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 55,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative min-h-[390px] overflow-hidden rounded-[26px] border border-white/10 bg-[#0B0F17] transition-[border-color,box-shadow] duration-500 hover:border-[#3B82F6]/60 hover:shadow-[0_0_65px_rgba(59,130,246,0.10)] md:min-h-[460px]"
    >
      {/* Background blue glow */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-[#3B82F6]/10 blur-[100px] transition-opacity duration-500 group-hover:opacity-100" />

      {/* Text */}
      <div className="relative z-20 flex items-start justify-between p-7 md:p-10">
        <div className="max-w-[75%]">
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#3B82F6]">
            0{index + 1} / THE IMPACT
          </p>

          <h3 className="text-[clamp(2.5rem,4.5vw,4.8rem)] font-bold leading-none tracking-[-0.07em] text-white">
            <AnimatedNumber item={item} />
          </h3>

          <p className="mt-4 text-base font-medium text-white md:text-xl">
            {item.title}
          </p>

          <p className="mt-3 max-w-xs text-sm leading-6 text-[#A3A3A3]">
            {item.description}
          </p>
        </div>

        {/* Arrow button */}
        <a
          href="#contact"
          aria-label={`Discuss ${item.title}`}
          className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#20232A] transition-colors duration-500 hover:border-white"
        >
          {/* White sliding background */}
          <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />

          <ArrowUpRight
            size={23}
            className="relative z-10 text-white transition-colors duration-500 group-hover:text-black"
          />
        </a>
      </div>

      {/* Interactive 3D object */}
      {cardVisible && (
        <div className="absolute bottom-0 right-0 z-10 h-[58%] w-[75%] md:h-[65%]">
          <Impact3D type={item.object} active={hovered} />
        </div>
      )}

      {/* Bottom accent */}
      <div className="absolute bottom-7 left-7 z-20 flex items-center gap-3 md:left-10">
        <span className="h-[1px] w-8 bg-[#3B82F6]" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
          Northrop Management
        </span>
      </div>
    </motion.article>
  );
}
