
"use client";

import type { ComponentProps } from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  Building2,
  Microscope,
  Scale,
} from "lucide-react";
import { companies } from "@/data/professionalNetwork";

const companyIcons = [
  Building2,
  Microscope,
  Scale,
] as const;

export default function ProfessionalNetwork() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 55,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="professional-network"
      aria-labelledby="network-heading"
      className="relative isolate overflow-hidden
        bg-[#050505] px-5 pt-12 pb-12 text-white
        md:px-10 md:pt-16 md:pb-16 lg:px-16"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          left-1/2 top-0 h-[550px] w-[800px]
          -translate-x-1/2 rounded-full
          bg-[#3B82F6]/[0.045] blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1450px]">

        {/* CENTERED HEADING */}
        <div className="mx-auto mb-20 max-w-[950px] text-center">

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-7 flex items-center
              justify-center gap-4"
          >
            <span className="h-px w-10 bg-[#3B82F6]/60" />

            <span
              className="font-mono text-[11px]
                uppercase tracking-[0.22em]
                text-[#60A5FA]"
            >
              06 / THE PROFESSIONAL NETWORK
            </span>

            <span className="h-px w-10 bg-[#3B82F6]/60" />
          </motion.div>

          <motion.h2
            id="network-heading"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 35 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-[clamp(2.5rem,5vw,5.5rem)]
              font-semibold leading-[1.08]
              tracking-[-0.06em]"
          >
            Three Entities.
            <span className="mt-2 block text-[#3B82F6]">
              One Institutional Vision.
            </span>
          </motion.h2>

          <motion.p
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="mx-auto mt-8 max-w-[700px]
              text-base leading-8 text-[#A3A3A3]
              md:text-lg"
          >
            Three distinct entities connected by
            a broader institutional vision,
            reflecting a commitment to professional
            excellence, independent thinking,
            and long-term value creation.
          </motion.p>
        </div>

        {/* THREE BORDERLESS COMPANY CARDS */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="grid grid-cols-1 gap-7
            md:grid-cols-3 lg:gap-10"
        >
          {companies.map((company, index) => (
            <CompanyCard
              key={company.id}
              company={company}
              index={index}
              variants={cardVariants}
              reduceMotion={Boolean(reduceMotion)}
            />
          ))}
        </motion.div>

        {/* BOTTOM EDITORIAL STATEMENT */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="mx-auto mt-20 max-w-[760px]
            text-center"
        >
          <p
            className="text-sm leading-7
              tracking-wide text-white/45"
          >
            Distinct in structure. Connected through
            a shared commitment to building
            institutions with lasting purpose.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

// Individual company card

interface CompanyCardProps {
  company: (typeof companies)[number];
  index: number;
  variants: NonNullable<
    ComponentProps<typeof motion.article>["variants"]
  >;
  reduceMotion: boolean;
}

function CompanyCard({
  company,
  index,
  variants,
  reduceMotion,
}: CompanyCardProps) {
  const CompanyIcon = companyIcons[index];

  return (
    <motion.article
      variants={reduceMotion ? undefined : variants}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -10 }
      }
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
      className="group relative flex min-h-[430px]
        flex-col items-center overflow-hidden
        rounded-[22px] bg-[#0B1120]/65
        px-7 py-12 text-center
        md:px-6 lg:px-10"
    >
      {/* Hover background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -top-32 left-1/2 h-[320px] w-[320px]
          -translate-x-1/2 rounded-full
          bg-[#3B82F6]/0 blur-[90px]
          transition-colors duration-700
          group-hover:bg-[#3B82F6]/[0.12]"
      />

      {/* Large subtle background number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute
          right-5 top-5 font-mono text-[80px]
          font-bold leading-none text-white/[0.025]"
      >
        0{index + 1}
      </span>

      {/* LOGO AREA */}
      <div
        aria-hidden="true"
        className="relative z-10 mb-10 flex
          h-[115px] w-full items-center
          justify-center"
      >
        <div
          className="flex h-20 w-20 items-center
            justify-center rounded-2xl border
            border-[#60A5FA]/20 bg-[#3B82F6]/10
            text-[#60A5FA] shadow-[0_0_40px_rgba(59,130,246,0.12)]
            transition-all duration-500
            group-hover:scale-105 group-hover:border-[#60A5FA]/50
            group-hover:bg-[#3B82F6]/15"
        >
          <CompanyIcon
            aria-hidden="true"
            size={40}
            strokeWidth={1.5}
          />
        </div>
      </div>

      {/* COMPANY CATEGORY */}
      <span
        className="relative z-10 mb-4 font-mono
          text-[10px] uppercase tracking-[0.2em]
          text-[#60A5FA]"
      >
        {company.category}
      </span>

      {/* COMPANY NAME */}
      <h3
        className="relative z-10 max-w-[300px]
          text-[clamp(1.35rem,2vw,1.8rem)]
          font-semibold leading-[1.3]
          tracking-[-0.035em] text-white"
      >
        {company.name}
      </h3>

      {/* DESCRIPTION */}
      <p
        className="relative z-10 mt-6 max-w-[320px]
          text-sm leading-7 text-[#A3A3A3]"
      >
        {company.description}
      </p>

      {/* Decorative bottom line */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-auto pt-10"
      >
        <div
          className="mx-auto h-px w-12 bg-[#3B82F6]/40
            transition-all duration-700
            group-hover:w-24
            group-hover:bg-[#00D9FF]"
        />
      </div>
    </motion.article>
  );
}
