"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Boxes,
  Plane,
  ShieldCheck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { companiesPageContent } from "@/data/companiesPage";

const websiteHref = "https://northropindia.com/";
const content = companiesPageContent.researchFoundationAbout;
const perspectiveLabels = [
  "Engineering capability",
  "Human protection",
  "Capability building",
  "Institutional thinking",
];
const perspectiveIcons = [Plane, ShieldCheck, Boxes, Building2];
const researchDomains = [
  {
    label: "AERIAL",
    title: "Unmanned Aerial Systems",
    description: "Autonomy and aerial research.",
    art: "drone",
  },
  {
    label: "PROPULSION",
    title: "Jet Propulsion",
    description: "Propulsion research and engineering.",
    art: "turbine",
  },
  {
    label: "PROTECTION",
    title: "Human Protection & Safety",
    description: "Protective systems and human safety.",
    art: "shield",
  },
] as const;

export default function NorthropResearchFoundationDetails() {
  const [selectedPerspective, setSelectedPerspective] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const selectedSection = content.sections[selectedPerspective];
  const SelectedIcon = perspectiveIcons[selectedPerspective];
  const purposeText =
    content.introduction[2].replace(
      "The Foundation exists for that gap, ",
      "",
    );
  const horizonTitle = content.sections[3].heading.replace(", not companies", "");

  return (
    <main className="min-h-screen bg-[#111319] px-3 py-3 text-[#1B202B] sm:px-4 sm:py-4">
      <article className="mx-auto max-w-[1440px] space-y-3">
        <section
          aria-labelledby="nrf-title"
          className="flex min-h-[calc(100svh-2rem)] flex-col overflow-hidden rounded-2xl bg-[#F4F5F7]"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#D9DDE4] px-4 py-4 sm:px-6 lg:px-8">
            <Link
              href="/companies"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#626B7B] transition-colors hover:text-[#7188D2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7188D2]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to companies
            </Link>
            <p className="pr-10 text-right text-[10px] font-medium uppercase tracking-[0.1em] text-[#7188D2] sm:pr-12 sm:text-xs">
              Northrop / Research
            </p>
          </div>

          <div className="grid flex-1 gap-5 p-4 sm:p-6 md:grid-cols-[0.95fr_1.05fr] md:items-stretch md:gap-6 md:p-6 lg:gap-8 lg:p-8">
            <div className="flex flex-col justify-center py-4 sm:px-2 md:py-8 md:pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#7188D2] sm:text-xs">
                — About NRF
              </p>
              <h1
                id="nrf-title"
                className="mt-4 max-w-[600px] text-[clamp(2rem,4.1vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.045em]"
              >
                Northrop{" "}
                <span className="text-[#7188D2]">Research Foundation.</span>
              </h1>
              <p className="mt-5 max-w-[560px] text-sm leading-6 text-[#687180] sm:text-base sm:leading-7">
                {content.subtitle}.
              </p>
              <a
                href={websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-md bg-[#191D28] px-4 text-xs font-medium text-white transition-colors hover:bg-[#2B3344] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7188D2]"
              >
                Visit Website
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="relative min-h-[300px] overflow-hidden rounded-[18px] border border-[#E6E7E9] bg-white p-3 sm:p-5 md:min-h-0">
              <TurbineArt idPrefix="hero-turbine" reduceMotion={reduceMotion} />
            </div>
          </div>

          <div className="grid grid-cols-3 items-center border-t border-[#D9DDE4] px-4 py-4 text-[10px] text-[#697180] sm:px-6 sm:text-sm lg:px-8">
            <p className="text-left">Research &amp; innovation</p>
            <p className="text-center">Long-term capability</p>
            <a
              href="#purpose"
              aria-label="Scroll to the purpose section"
              className="ml-auto flex size-9 items-center justify-center rounded-full bg-[#191D28] text-white transition-transform hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7188D2]"
            >
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          id="purpose"
          aria-labelledby="purpose-title"
          className="rounded-2xl bg-[#F5F6F8] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7188D2]">
            The purpose
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:gap-14">
            <h2
              id="purpose-title"
              className="max-w-[440px] text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.04em]"
            >
              Building capability.{" "}
              <span className="text-[#7188D2]">Not dependency.</span>
            </h2>
            <div className="space-y-4 text-sm leading-6 text-[#586273] sm:text-base sm:leading-7">
              <p>{content.introduction[0]}</p>
              <p>{content.introduction[1]}</p>
              <div className="border-t border-[#D9DDE4] pt-5">
                <h3 className="text-base font-semibold leading-6 text-[#202633] sm:text-lg">
                  The Foundation exists for that gap.
                </h3>
                <p className="mt-2">{purposeText}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="domains"
          aria-labelledby="domains-title"
          className="rounded-2xl bg-[#F4F5F7] px-5 py-10 sm:px-6 sm:py-12 lg:px-6 lg:py-12"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7188D2]">
            Research domains
          </p>
          <h2
            id="domains-title"
            className="mt-4 text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.04em]"
          >
            Three domains. <span className="text-[#7188D2]">One ambition.</span>
          </h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {researchDomains.map((domain) => (
              <article
                key={domain.title}
                className="group overflow-hidden rounded-xl border border-[#D7DCE5] bg-white transition-colors duration-300 hover:border-[#7188D2] motion-reduce:transition-none"
              >
                <div className="aspect-[1.12] overflow-hidden bg-[#F9FAFB]">
                  <div className="h-full w-full p-3 transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                    {domain.art === "drone" && (
                      <DroneArt reduceMotion={reduceMotion} />
                    )}
                    {domain.art === "turbine" && (
                      <TurbineArt
                        idPrefix="domain-turbine"
                        reduceMotion={reduceMotion}
                      />
                    )}
                    {domain.art === "shield" && (
                      <ShieldArt reduceMotion={reduceMotion} />
                    )}
                  </div>
                </div>
                <div className="px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#687180] sm:text-xs">
                    {domain.label}
                  </p>
                  <h3 className="mt-2 text-base font-semibold leading-6 text-[#222835] sm:text-lg">
                    {domain.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#687180]">
                    {domain.description}
                  </p>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="ml-auto mt-3 text-[#7188D2]"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="perspectives"
          aria-labelledby="perspectives-title"
          className="rounded-2xl bg-[#F4F5F7] px-5 py-10 sm:px-8 sm:py-12 lg:px-3 lg:py-12"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7188D2]">
            Our perspectives
          </p>
          <h2
            id="perspectives-title"
            className="mt-4 text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.04em]"
          >
            The problems <span className="text-[#7188D2]">worth solving.</span>
          </h2>

          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_1.02fr]">
            <div
              role="group"
              aria-label="Research perspectives"
              className="flex flex-col divide-y divide-[#D8DCE3]"
            >
              {perspectiveLabels.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={selectedPerspective === index}
                  onClick={() => setSelectedPerspective(index)}
                  className={`flex min-h-[72px] items-center gap-3 rounded-lg px-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7188D2] ${
                    selectedPerspective === index
                      ? "bg-[#E7ECF6] text-[#222835]"
                      : "text-[#526071] hover:bg-white/70"
                  }`}
                >
                  <span className="flex-1 text-sm font-medium sm:text-base">
                    {label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={15}
                    className="text-[#7188D2]"
                  />
                </button>
              ))}
            </div>

            <div
              aria-live="polite"
              className="min-h-[300px] rounded-xl bg-white p-5 sm:p-7"
            >
              <motion.div
                key={selectedPerspective}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.24 }}
              >
                <SelectedIcon
                  aria-hidden="true"
                  size={28}
                  strokeWidth={1.8}
                  className="text-[#7188D2]"
                />
                <h3 className="mt-5 text-lg font-semibold leading-7 text-[#222835] sm:text-xl">
                  {selectedSection.heading}
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-6 text-[#657083] sm:text-base sm:leading-7">
                  {selectedSection.paragraphs?.map((paragraph, index) => (
                    <p key={`${selectedSection.heading}-${index}`}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section
          id="research-horizon"
          aria-labelledby="horizon-title"
          className="rounded-2xl bg-[#10131B] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-8 lg:py-14"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#A9B9E8]">
            The research horizon
          </p>
          <div className="mt-7 grid items-center gap-6 md:grid-cols-[1fr_0.9fr] lg:gap-10">
            <div>
              <h2
                id="horizon-title"
                className="max-w-[580px] text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.04em]"
              >
                {horizonTitle.replace(" institutions", "")}{" "}
                <span className="text-[#A9B9E8]">institutions.</span>
              </h2>
              <p className="mt-4 max-w-[620px] text-sm leading-6 text-[#B9C0D0] sm:text-base sm:leading-7">
                {content.sections[3].paragraphs?.[0]}
              </p>
            </div>
            <div className="mx-auto w-full max-w-[400px]">
              <AtomArt reduceMotion={reduceMotion} />
            </div>
          </div>
          <p className="mt-8 text-center text-[10px] font-medium uppercase tracking-[0.24em] text-[#A9B9E8] sm:text-xs sm:tracking-[0.34em]">
            Long-term research
          </p>
          <div className="mt-8 grid grid-cols-3 border-t border-white/15 pt-5 text-center text-sm text-[#C2CBE0]">
            {["Research", "Capability", "Institution"].map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="research-cta-title"
          className="rounded-2xl bg-[#F4F5F7] px-5 py-10 sm:px-8 sm:py-12 lg:px-8 lg:py-14"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#687180]">
            Northrop Research Foundation
          </p>
          <h2
            id="research-cta-title"
            className="mt-4 border-b border-[#D8DCE3] pb-5 text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.04em]"
          >
            Research today.{" "}
            <span className="text-[#7188D2]">Capability tomorrow.</span>
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/companies"
              className="inline-flex items-center gap-2 text-sm text-[#657083] transition-colors hover:text-[#7188D2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7188D2]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              All companies
            </Link>
            <a
              href={websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-[#191D28] px-5 text-sm font-medium text-white transition-colors hover:bg-[#2B3344] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7188D2]"
            >
              Visit Website
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </article>
    </main>
  );
}

function TurbineArt({
  idPrefix,
  reduceMotion,
}: {
  idPrefix: string;
  reduceMotion: boolean;
}) {
  const bladeGradient = `${idPrefix}-blade`;
  const hubGradient = `${idPrefix}-hub`;

  return (
    <svg
      role="img"
      aria-label="Metallic jet turbine fan"
      viewBox="0 0 1000 1000"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={bladeGradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F5F6" />
          <stop offset="0.36" stopColor="#72767B" />
          <stop offset="0.68" stopColor="#25282C" />
          <stop offset="1" stopColor="#D8DBDE" />
        </linearGradient>
        <radialGradient id={hubGradient} cx="42%" cy="35%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.28" stopColor="#C9CDD1" />
          <stop offset="0.68" stopColor="#62676D" />
          <stop offset="1" stopColor="#25292E" />
        </radialGradient>
      </defs>
      <circle cx="500" cy="500" r="486" fill="#FBFBFC" />
      <circle
        cx="500"
        cy="500"
        r="358"
        fill="none"
        stroke="#D8DCE1"
        strokeWidth="8"
      />
      <motion.g
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: reduceMotion ? 0 : 18,
          ease: "linear",
          repeat: Infinity,
        }}
        style={{ transformBox: "view-box", transformOrigin: "center" }}
      >
        {Array.from({ length: 30 }, (_, index) => (
          <path
            key={index}
            d="M 500 488 C 452 448 409 385 355 303 C 339 279 321 250 302 219 C 389 254 455 325 490 410 C 506 449 516 474 500 488 Z"
            transform={`rotate(${index * 12} 500 500)`}
            fill={`url(#${bladeGradient})`}
            stroke="#464B51"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        ))}
        <circle cx="500" cy="500" r="154" fill={`url(#${hubGradient})`} />
        <circle
          cx="500"
          cy="500"
          r="102"
          fill="none"
          stroke="#E4E6E8"
          strokeWidth="12"
        />
        <circle cx="500" cy="500" r="54" fill={`url(#${hubGradient})`} />
        <circle cx="478" cy="477" r="16" fill="#FFFFFF" opacity="0.7" />
      </motion.g>
    </svg>
  );
}

function DroneArt({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg
      role="img"
      aria-label="Unmanned aerial system"
      viewBox="0 0 600 460"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="drone-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDFEFF" />
          <stop offset="0.55" stopColor="#D8DEE5" />
          <stop offset="1" stopColor="#9CA7B3" />
        </linearGradient>
        <linearGradient id="drone-arm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#737E8A" />
          <stop offset="1" stopColor="#303843" />
        </linearGradient>
      </defs>
      <ellipse cx="300" cy="365" rx="190" ry="28" fill="#DCE2E9" opacity="0.7" />
      <g fill="none" stroke="url(#drone-arm)" strokeLinecap="round" strokeWidth="18">
        <path d="M 300 230 L 150 115 M 300 230 L 450 115 M 300 230 L 150 340 M 300 230 L 450 340" />
      </g>
      {[
        [150, 115],
        [450, 115],
        [150, 340],
        [450, 340],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <motion.g
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: reduceMotion ? 0 : 1.6,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx="64"
              ry="15"
              fill="#D9DEE4"
              stroke="#68727E"
              strokeWidth="5"
            />
            <ellipse cx="0" cy="0" rx="8" ry="7" fill="#53606D" />
            <circle
              cx="0"
              cy="0"
              r="23"
              fill="none"
              stroke="#89939F"
              strokeWidth="5"
            />
          </motion.g>
        </g>
      ))}
      <path
        d="M 244 197 Q 300 171 356 197 L 379 235 L 352 267 Q 300 290 248 267 L 221 235 Z"
        fill="url(#drone-body)"
        stroke="#77828D"
        strokeWidth="5"
      />
      <path d="M 275 262 L 265 318 M 325 262 L 335 318" stroke="#5C6671" strokeWidth="8" />
      <path d="M 248 318 L 280 318 M 320 318 L 352 318" stroke="#5C6671" strokeWidth="8" strokeLinecap="round" />
      <circle cx="300" cy="235" r="16" fill="#4B5865" />
      <circle cx="300" cy="235" r="8" fill="#A9C9FF" />
    </svg>
  );
}

function ShieldArt({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg
      role="img"
      aria-label="Layered human protection shield"
      viewBox="0 0 500 460"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="shield-outer" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E7F5FF" />
          <stop offset="0.5" stopColor="#73BCEB" />
          <stop offset="1" stopColor="#183960" />
        </linearGradient>
        <linearGradient id="shield-inner" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#A7CEE5" />
        </linearGradient>
      </defs>
      <motion.g
        animate={reduceMotion ? undefined : { scale: [1, 1.025, 1] }}
        transition={{
          duration: reduceMotion ? 0 : 3.2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        style={{ transformBox: "view-box", transformOrigin: "center" }}
      >
        <path
          d="M 250 34 L 431 101 L 414 265 Q 392 360 250 425 Q 108 360 86 265 L 69 101 Z"
          fill="url(#shield-outer)"
          stroke="#314C6B"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path
          d="M 250 77 L 387 127 L 374 258 Q 355 328 250 379 Q 145 328 126 258 L 113 127 Z"
          fill="url(#shield-inner)"
          stroke="#F8FCFF"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M 250 130 L 331 159 L 324 247 Q 314 292 250 326 Q 186 292 176 247 L 169 159 Z"
          fill="#D5EBF8"
          stroke="#6F9FC1"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <circle cx="250" cy="226" r="32" fill="#FDFEFF" />
        <circle cx="250" cy="226" r="14" fill="#7188D2" />
      </motion.g>
    </svg>
  );
}

function AtomArt({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg
      role="img"
      aria-label="Atomic model representing long-term research"
      viewBox="0 0 480 360"
      className="h-full w-full"
    >
      <circle
        cx="240"
        cy="180"
        r="142"
        fill="none"
        stroke="#6381CE"
        strokeDasharray="3 12"
        strokeLinecap="round"
        strokeWidth="2"
        opacity="0.42"
      />
      <circle
        cx="240"
        cy="180"
        r="116"
        fill="none"
        stroke="#6381CE"
        strokeDasharray="3 12"
        strokeLinecap="round"
        strokeWidth="2"
        opacity="0.28"
      />
      {[
        { color: "#A9B9E8", width: 10, angle: -32, duration: 16 },
        { color: "#7188D2", width: 10, angle: 32, duration: 20 },
        { color: "#7D91C9", width: 8, angle: 90, duration: 24 },
      ].map((orbit, index) => (
        <motion.g
          key={orbit.angle}
          animate={
            reduceMotion
              ? undefined
              : { rotate: index === 1 ? -360 : 360 }
          }
          transition={{
            duration: reduceMotion ? 0 : orbit.duration,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{ transformBox: "view-box", transformOrigin: "center" }}
        >
          <ellipse
            cx="240"
            cy="180"
            rx="130"
            ry="56"
            fill="none"
            stroke={orbit.color}
            strokeWidth={orbit.width}
            transform={`rotate(${orbit.angle} 240 180)`}
            opacity={index === 2 ? 0.8 : 1}
          />
        </motion.g>
      ))}
      <circle cx="240" cy="180" r="40" fill="#8EA6E6" opacity="0.5" />
      <circle cx="240" cy="180" r="27" fill="#A9B9E8" />
      <circle cx="240" cy="180" r="12" fill="#F5F8FF" />
    </svg>
  );
}
