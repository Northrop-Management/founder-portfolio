import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import InstitutionDetailsDialog from "@/components/home/InstitutionDetailsDialog";
import { companiesPageContent } from "@/data/companiesPage";

type Institution = (typeof companiesPageContent.institutions)[number];

export default function InstitutionSection({
  institution,
  reversed,
  isLast,
}: {
  institution: Institution;
  reversed: boolean;
  isLast: boolean;
}) {
  const visualFirst = !reversed;

  return (
    <article
      className={`grid items-center gap-8 py-8 md:min-h-[640px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12 md:py-12 lg:gap-16 lg:py-14 ${
        isLast ? "" : "border-b border-[#C8D0DC]"
      }`}
    >
      <BrandVisual
        institution={institution}
        className={
          visualFirst
            ? "order-1 md:order-1"
            : "order-2 md:order-2"
        }
      />
      <div
        className={
          visualFirst
            ? "order-2 md:order-2"
            : "order-1 md:order-1"
        }
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6381CE]">
          {institution.number}
        </p>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6381CE]">
          {institution.category}
        </p>
        <h3 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.035em]">
          {institution.name}
        </h3>
        <span
          aria-hidden="true"
          className="mt-4 block h-[2px] w-14 bg-[#6381CE]"
        />
        <p className="mt-5 text-sm leading-7 text-[#526071] md:text-base">
          {institution.description}
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-[#435168]">
          {institution.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#6381CE]"
              />
              {highlight}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2">
          <InstitutionDetailsDialog
            content={
              institution.id === "northrop-management"
                ? companiesPageContent.northropManagementAbout
                : companiesPageContent.researchFoundationAbout
            }
            variant={institution.visualTheme === "dark" ? "solid" : "outline"}
            buttonLabel={institution.actionLabel}
          />
          <a
            href={institution.websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-11 shrink-0 items-center gap-2 border border-[#1B2437] px-5 py-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE] ${
              institution.visualTheme === "light"
                ? "bg-[#1B2437] text-white hover:bg-[#2B3852]"
                : "text-[#1B2437] hover:bg-[#E9EDF5]"
            }`}
          >
            {institution.websiteLabel}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function BrandVisual({
  institution,
  className,
}: {
  institution: Institution;
  className: string;
}) {
  const isManagement = institution.id === "northrop-management";
  const isFoundation = institution.id === "northrop-research-foundation";

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[1.31/1] w-full overflow-hidden rounded-sm ${className}`}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,129,206,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(99,129,206,.08) 1px,transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      {isManagement && (
        <>
          <div
            className="absolute inset-0 bg-no-repeat bg-center mix-blend-multiply"
            style={{
              backgroundImage:
                "url('/images/northrop-management-pattern.jpeg')",
              backgroundSize: "auto 80%",
            }}
          />
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-[#1B2437]">
            <p className="text-[clamp(1.75rem,3vw,2.5rem)] font-black leading-none tracking-[-0.04em]">
              {institution.visualTitle}
            </p>
            <p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.28em]">
              {institution.visualSubtitle}
            </p>
          </div>
        </>
      )}
      {isFoundation && (
        <Image
          src="/images/northrop-research-foundation.jpeg"
          alt=""
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 48vw"
          className="z-10 object-contain p-[12%] mix-blend-multiply"
        />
      )}
    </div>
  );
}
