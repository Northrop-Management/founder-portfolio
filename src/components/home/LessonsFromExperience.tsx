"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { lessonsFromExperienceContent } from "@/data/lessons";

export default function LessonsFromExperience() {
  const [openLesson, setOpenLesson] = useState(
    lessonsFromExperienceContent.lessons[0].id,
  );
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="lessons-from-experience"
      aria-labelledby="lessons-from-experience-heading"
      className="relative isolate overflow-hidden bg-[#F7F8FA] px-[5%] py-20 text-[#192233] md:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,129,206,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(99,129,206,.055) 1px,transparent 1px)",
          backgroundSize: "54px 54px",
          maskImage:
            "linear-gradient(to bottom,black 0%,black 78%,transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_0%_0%,rgba(99,129,206,0.07),transparent_34%),radial-gradient(circle_at_100%_100%,rgba(99,129,206,0.07),transparent_34%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 500 340"
        fill="none"
        className="pointer-events-none absolute -left-2 -top-2 z-0 h-[340px] w-[500px] opacity-[0.16]"
      >
        <circle cx="-150" cy="-200" r="300" stroke="#6381CE" />
        <circle cx="-150" cy="-200" r="400" stroke="#6381CE" />
        <circle cx="-150" cy="-200" r="500" stroke="#6381CE" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 520 360"
        fill="none"
        className="pointer-events-none absolute -bottom-20 -right-20 z-0 h-[360px] w-[520px] opacity-[0.14]"
      >
        <circle cx="520" cy="360" r="250" stroke="#6381CE" />
        <circle cx="520" cy="360" r="340" stroke="#6381CE" />
        <circle cx="520" cy="360" r="430" stroke="#6381CE" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] top-6 z-0 size-14 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle,#6381CE 1px,transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative z-10 grid gap-10 lg:grid-cols-[35%_65%] lg:gap-0">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:border-r lg:border-[#C8D0DC] lg:pr-10 xl:pr-14"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6381CE] md:text-xs">
            {lessonsFromExperienceContent.label}
          </p>
          <h2
            id="lessons-from-experience-heading"
            className="mt-8 max-w-[420px] font-serif text-[clamp(2.8rem,3.6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            <span className="block">
              {lessonsFromExperienceContent.heading.first}
            </span>
            <span className="block text-[#6381CE]">
              {lessonsFromExperienceContent.heading.highlighted}
            </span>
          </h2>
          <span
            aria-hidden="true"
            className="mt-8 block h-px w-12 bg-[#6381CE]"
          />
          <p className="mt-6 max-w-[380px] text-sm leading-7 text-[#526071] md:text-base">
            {lessonsFromExperienceContent.description}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="border-t border-[#C8D0DC] pt-8 lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-14"
        >
          <div className="space-y-2">
            {lessonsFromExperienceContent.lessons.map((lesson) => {
              const open = openLesson === lesson.id;
              const panelId = `experience-lesson-${lesson.id}`;

              return (
                <div
                  key={lesson.id}
                  className={`${
                    open
                      ? "rounded-xl border border-[#DFE6F5] bg-[#F0F3FB]/90"
                      : "border-b border-[#DCE3F3]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenLesson(open ? "" : lesson.id)
                    }
                    className="grid min-h-14 w-full grid-cols-[28px_1px_1fr_22px] items-center gap-3 px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6381CE] md:gap-4 md:px-5"
                  >
                    <span className="text-sm font-semibold text-[#6381CE]">
                      {lesson.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-5 w-px bg-[#C8D0DC]"
                    />
                    <span className="text-sm font-semibold leading-6 text-[#192233] md:text-base">
                      {lesson.title}
                    </span>
                    {open ? (
                      <Minus
                        aria-hidden="true"
                        size={18}
                        className="text-[#6381CE]"
                      />
                    ) : (
                      <Plus
                        aria-hidden="true"
                        size={18}
                        className="text-[#6381CE]"
                      />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={panelId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: reduceMotion ? 0.01 : 0.3,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 pb-5 pl-[68px] pr-5 md:pl-[76px]">
                          <p className="text-sm leading-7 text-[#526071]">
                            {lesson.description}
                          </p>
                          {lesson.quote && (
                            <blockquote className="border-l-2 border-[#6381CE] pl-4 text-sm italic leading-6 text-[#5275C3]">
                              {lesson.quote}
                            </blockquote>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
