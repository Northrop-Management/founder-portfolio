
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type PointerEvent,
} from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import { companies } from "@/data/professionalNetwork";

const companyIconUrl =
  "https://northropindia.com/favicon.png";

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
              03 / THE PROFESSIONAL NETWORK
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
          {companies.map((company) => (
            <CompanyCard
              key={company.id}
              company={company}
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
  variants: NonNullable<
    ComponentProps<typeof motion.article>["variants"]
  >;
  reduceMotion: boolean;
}

function CompanyCard({
  company,
  variants,
  reduceMotion,
}: CompanyCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pointer, setPointer] = useState({
    x: 50,
    y: 50,
    tiltX: 0,
    tiltY: 0,
    active: false,
  });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    setPointer({
      x: px * 100,
      y: py * 100,
      tiltX: (py - 0.5) * 16,
      tiltY: (0.5 - px) * 16,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setPointer({
      x: 50,
      y: 50,
      tiltX: 0,
      tiltY: 0,
      active: false,
    });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDialogOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDialogOpen && dialog.open) {
      dialog.close();
    }
  }, [isDialogOpen]);

  return (
    <motion.article
      variants={reduceMotion ? undefined : variants}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[320px]"
    >
      <div
        className="group relative flex h-full min-h-[320px]
        flex-col items-center overflow-hidden
        rounded-[22px] border border-white/5
        bg-[#0B1120]/65 px-7 py-6 text-center
        shadow-[0_12px_30px_rgba(15,23,42,0.18)] md:px-6 lg:px-10"
        style={{
          transform: `perspective(1200px) rotateX(${pointer.tiltX}deg) rotateY(${pointer.tiltY}deg) scale(${pointer.active ? 1.015 : 1})`,
          transition:
            "transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 400ms cubic-bezier(0.25, 0.8, 0.25, 1)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-50%]"
          style={{
            background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(255,255,255,0.28), transparent 36%)`,
            opacity: pointer.active ? 1 : 0,
            transform: `translate(${(50 - pointer.x) * 0.22}%, ${(50 - pointer.y) * 0.22}%)`,
            transition:
              "transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1), opacity 400ms ease",
          }}
        />

        <button
          type="button"
          onClick={() => setIsDialogOpen(true)}
          aria-label={`View details for ${company.name}`}
          aria-haspopup="dialog"
          className="absolute inset-0 z-10 cursor-pointer
            rounded-[22px] focus-visible:outline
            focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-[#60A5FA]"
        />

        <div className="pointer-events-none relative z-20 flex w-full flex-1 flex-col items-center text-center">
          {/* LOGO AREA */}
          <div
            aria-hidden="true"
            className="relative z-10 mb-5 flex
          h-[80px] w-full items-center
          justify-center"
          >
            <div
              className="flex h-16 w-16 items-center
            justify-center rounded-2xl border
            border-[#60A5FA]/20 bg-[#3B82F6]/10
            text-[#60A5FA] shadow-[0_0_40px_rgba(59,130,246,0.12)]
            transition-all duration-500
            group-hover:border-[#60A5FA]/50
            group-hover:bg-[#3B82F6]/15"
            >
              <img
                src={companyIconUrl}
                alt=""
                aria-hidden="true"
                className="h-8 w-8 object-contain"
                loading="lazy"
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
          min-h-[2.6em] font-semibold leading-[1.3]
          tracking-[-0.035em] text-white"
          >
            {company.name}
          </h3>

          {/* DESCRIPTION */}
          <p
            className="relative z-10 mt-4 min-h-[4.5rem]
          max-w-[320px]
          text-sm leading-6 text-[#A3A3A3]"
          >
            {company.description}
          </p>

          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="pointer-events-auto relative z-10 mt-7 inline-flex items-center
          justify-center rounded-full border border-[#60A5FA]/30
          bg-[#3B82F6]/10 px-4 py-2 text-[10px] font-medium
          uppercase tracking-[0.2em] text-[#DCEBFF]
          transition-all duration-300 hover:border-[#60A5FA]/60
          hover:bg-[#3B82F6]/20 hover:text-white
          focus-visible:outline focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#60A5FA]"
          >
            View Details
          </button>

          {/* Decorative bottom line */}
          <div
            aria-hidden="true"
            className="relative z-10 mt-auto pt-6"
          >
            <div
              className="mx-auto h-px w-12 bg-[#3B82F6]/40
            transition-all duration-700
            group-hover:w-24
            group-hover:bg-[#00D9FF]"
            />
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={`company-dialog-title-${company.id}`}
        onClose={() => setIsDialogOpen(false)}
        onCancel={(event) => {
          event.preventDefault();
          setIsDialogOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setIsDialogOpen(false);
          }
        }}
        className="m-auto max-h-[85vh] w-[min(92vw,48rem)]
          overflow-y-auto rounded-[24px] border
          border-white/10 bg-[#0B1120] p-0 text-white
          shadow-[0_30px_120px_rgba(0,0,0,0.65)]
          backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-6 sm:p-9">
          <button
            type="button"
            onClick={() => setIsDialogOpen(false)}
            aria-label="Close dialog"
            className="absolute right-5 top-5 flex h-10 w-10
              items-center justify-center rounded-full
              border border-white/10 text-xl text-white/70
              transition-colors hover:border-[#60A5FA]/50
              hover:text-white focus-visible:outline
              focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
          >
            &times;
          </button>

          <p className="mb-3 pr-12 font-mono text-[10px]
            uppercase tracking-[0.2em] text-[#60A5FA]">
            {company.category}
          </p>

          <h2
            id={`company-dialog-title-${company.id}`}
            className="pr-10 text-2xl font-semibold
              leading-tight tracking-[-0.04em] sm:text-3xl"
          >
            {company.details.title}
          </h2>

          {company.details.subtitle && (
            <p className="mt-3 text-lg font-medium text-[#93C5FD]">
              {company.details.subtitle}
            </p>
          )}

          {company.details.byline && (
            <p className="mt-2 text-sm italic text-white/50">
              {company.details.byline}
            </p>
          )}

          <div className="mt-6 space-y-4 text-sm leading-7 text-[#C2CAD6]">
            {company.details.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {company.details.sectionTitle && company.details.items && (
            <div className="mt-7">
              <h3 className="mb-3 font-semibold text-white">
                {company.details.sectionTitle}
              </h3>
              <ul className="space-y-2.5">
                {company.details.items.map((item) => (
                  <li
                    key={item.label}
                    className="flex gap-3 text-sm leading-6 text-[#C2CAD6]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1.5 w-1.5 shrink-0
                        rounded-full bg-[#60A5FA]"
                    />
                    <span>
                      <strong className="font-medium text-white">
                        {item.label}
                      </strong>
                      {item.description && ` – ${item.description}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {company.details.vision && (
            <p className="mt-7 border-l-2 border-[#3B82F6]
              pl-4 text-sm leading-7 text-[#C2CAD6]">
              <strong className="font-semibold text-white">Vision: </strong>
              {company.details.vision}
            </p>
          )}

          <a
            href="https://northropindia.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center
              rounded-full bg-[#3B82F6] px-5 py-3 text-xs
              font-medium uppercase tracking-[0.15em]
              text-white transition-colors hover:bg-[#2563EB]
              focus-visible:outline focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#60A5FA]"
          >
            {company.details.ctaLabel ?? "Visit Website"}
          </a>
        </div>
      </dialog>
    </motion.article>
  );
}
