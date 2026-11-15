
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import type { JourneyChapter } from "@/data/journey";

interface Props {
  chapter: JourneyChapter;
  index: number;
}

function ChapterVisual({
  chapter,
}: {
  chapter: JourneyChapter;
}) {
  if (chapter.visual === "foundation") {
    return (
      <div className="relative flex h-full items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

        <span className="relative text-[clamp(10rem,22vw,25rem)] font-black leading-none tracking-tighter text-white/[0.08]">
          01
        </span>

        <div className="absolute bottom-8 right-8 text-xs uppercase tracking-[0.3em] text-[#3B82F6]">
          The Beginning
        </div>
      </div>
    );
  }

  if (chapter.visual === "growth") {
    return (
      <div className="relative flex h-full items-center justify-center overflow-hidden">
        <div className="absolute h-72 w-72 rounded-full border border-[#3B82F6]/30" />
        <div className="absolute h-52 w-52 rounded-full border border-[#3B82F6]/50" />
        <div className="absolute h-32 w-32 rounded-full bg-[#3B82F6]/10 blur-2xl" />

        <div className="absolute left-[18%] top-[25%] h-2 w-2 rounded-full bg-[#3B82F6] shadow-[0_0_20px_#3B82F6]" />
        <div className="absolute bottom-[25%] right-[20%] h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_20px_#00D9FF]" />

        <span className="relative text-[clamp(9rem,20vw,22rem)] font-black leading-none text-white/[0.06]">
          02
        </span>
      </div>
    );
  }

  if (chapter.visual === "leadership") {
    return (
      <div className="relative flex h-full items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 400 400"
          className="h-full max-h-[420px] w-full max-w-[420px]"
          aria-hidden="true"
        >
          <g stroke="#00D9FF" strokeOpacity="0.35" fill="none">
            <path d="M200 60 L330 160 L280 330 L110 320 L70 150 Z" />
            <path d="M200 60 L200 210 L330 160" />
            <path d="M200 210 L280 330 M200 210 L110 320 M200 210 L70 150" />
          </g>

          {[
            [200, 60],
            [330, 160],
            [280, 330],
            [110, 320],
            [70, 150],
            [200, 210],
          ].map(([cx, cy], index) => (
            <circle
              key={index}
              cx={cx}
              cy={cy}
              r={index === 5 ? 9 : 5}
              fill="#00D9FF"
              opacity={index === 5 ? 1 : 0.6}
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      <div className="absolute h-80 w-80 rounded-full bg-[#3B82F6]/15 blur-[90px]" />

      <div className="relative text-center">
        <span className="block whitespace-nowrap text-[clamp(2rem,4vw,4rem)] font-bold tracking-[-0.08em] text-white/90">
          NORTHROP
        </span>

        <div className="mx-auto mt-4 h-[2px] w-24 bg-[#00D9FF]" />

        <p className="mt-6 text-[10px] uppercase tracking-[0.4em] text-[#A3A3A3]">
          Management
        </p>
      </div>
    </div>
  );
}

export default function JourneyCard({
  chapter,
  index,
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <article
      className="relative mx-auto flex min-h-[560px] w-full max-w-[1200px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0b1727]/95 shadow-[0_25px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/5 backdrop-blur-sm lg:min-h-[620px]"
      style={{
        backgroundColor: chapter.background,
      }}
    >
      {(chapter.visual === "foundation" ||
        chapter.visual === "growth" ||
        chapter.visual === "leadership" ||
        chapter.visual === "northrop") && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              chapter.visual === "foundation"
                ? "linear-gradient(90deg, rgba(5, 8, 14, 0.96) 0%, rgba(5, 8, 14, 0.8) 42%, rgba(5, 8, 14, 0.24) 100%), linear-gradient(0deg, rgba(5, 8, 14, 0.48), transparent 60%), url('/images/journey-foundation.png')"
                : chapter.visual === "growth"
                  ? "linear-gradient(90deg, rgba(5, 8, 14, 0.96) 0%, rgba(5, 8, 14, 0.82) 42%, rgba(5, 8, 14, 0.24) 100%), linear-gradient(0deg, rgba(5, 8, 14, 0.48), transparent 60%), url('/images/journey-growth.png')"
                  : chapter.visual === "leadership"
                    ? "linear-gradient(90deg, rgba(5, 8, 14, 0.96) 0%, rgba(5, 8, 14, 0.82) 42%, rgba(5, 8, 14, 0.24) 100%), linear-gradient(0deg, rgba(5, 8, 14, 0.48), transparent 60%), url('/images/journey-leadership.png')"
                    : "linear-gradient(90deg, rgba(5, 8, 14, 0.96) 0%, rgba(5, 8, 14, 0.82) 42%, rgba(5, 8, 14, 0.24) 100%), linear-gradient(0deg, rgba(5, 8, 14, 0.48), transparent 60%), url('/images/journey-northrop.png')",
          }}
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,0.18),transparent_32%),radial-gradient(circle_at_80%_30%,rgba(148,163,184,0.12),transparent_30%)]" />

      <div
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full opacity-20 blur-[120px]"
        style={{ backgroundColor: chapter.accent }}
      />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-7 py-6 md:px-10 lg:px-12">
        <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/55 md:text-xs">
          Professional Journey
        </span>

        <MoveUpRight size={18} className="text-white/50" />
      </div>

      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-6 px-7 py-10 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0.1 : 0.75,
            delay: index * 0.05,
          }}
          className="max-w-xl"
        >
          <p
            className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] md:text-xs"
            style={{ color: chapter.accent }}
          >
            {chapter.label}
          </p>

          <h3 className="text-4xl font-semibold leading-[0.95] tracking-[-0.06em] text-[#F5F5F5] md:text-5xl xl:text-[5rem]">
            {chapter.heading}
          </h3>

          <p
            className={`max-w-lg text-sm text-[#D1D5DB]/80 md:text-base ${
              chapter.visual === "northrop"
                ? "mt-5 leading-7"
                : "mt-7 leading-8"
            }`}
          >
            {chapter.description}
          </p>

          <div
            className={
              chapter.visual === "northrop"
                ? "mt-3 space-y-2"
                : "mt-8 space-y-3"
            }
          >
            {chapter.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 text-sm text-white/75"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: chapter.accent }}
                />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          {chapter.visual === "northrop" && (
            <a
              href="https://northropindia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-3 border-b border-[#00D9FF] pb-2 text-sm text-white transition-colors hover:text-[#00D9FF]"
            >
              Discover Northrop
              <ArrowUpRight size={17} />
            </a>
          )}
        </motion.div>

        <div className="relative hidden h-full min-h-[350px] lg:block">
          <ChapterVisual chapter={chapter} />
        </div>
      </div>
    </article>
  );
}
