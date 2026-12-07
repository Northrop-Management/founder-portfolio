import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Brain,
  Database,
  Landmark,
  Server,
  TrendingUp,
  Workflow,
} from "lucide-react";
import type {
  CompanyCopyBlock,
  InstitutionDetailsContent,
} from "@/data/companiesPage";

const capabilityIcons = [
  Landmark,
  Database,
  Brain,
  Workflow,
  TrendingUp,
  Server,
];

const approachPillars = ["Expertise", "Technology", "Execution"];

export default function NorthropManagementDetails({
  content,
  websiteHref,
}: {
  content: InstitutionDetailsContent;
  websiteHref: string;
}) {
  const [transformation, capabilities, approach, ambition] = content.sections;
  const titlePrefix = content.title.replace("better solutions.", "").trimEnd();

  return (
    <main className="min-h-screen bg-[#111319] px-3 py-3 text-[#1B202B] sm:px-4 sm:py-4">
      <article className="mx-auto max-w-[1440px] space-y-3">
        <section
          aria-labelledby="northrop-title"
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
              01 / Northrop Management
            </p>
          </div>

          <div className="grid flex-1 gap-5 p-4 sm:p-6 md:grid-cols-[0.95fr_1.05fr] md:items-stretch md:gap-6 md:p-6 lg:gap-8 lg:p-8">
            <div className="flex flex-col justify-center py-4 sm:px-2 md:py-8 md:pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#7188D2] sm:text-xs">
                Expertise. Technology. Execution.
              </p>
              <h1
                id="northrop-title"
                className="mt-4 max-w-[620px] text-[clamp(2rem,4.1vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.045em]"
              >
                {titlePrefix}{" "}
                <span className="text-[#7188D2]">better solutions.</span>
              </h1>
              <p className="mt-5 max-w-[580px] text-sm leading-6 text-[#687180] sm:text-base sm:leading-7">
                {content.subtitle}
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

            <div className="relative min-h-[300px] overflow-hidden rounded-[18px] bg-[#DDE4EF] md:min-h-0">
              <Image
                src="/images/opinions-glass-panels.png"
                alt="Abstract glass forms representing technology and connected systems"
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-[62%_50%] saturate-[0.72] brightness-[1.18]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#E9EFF8]/45"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 border-t border-[#D9DDE4] px-4 py-4 text-[11px] text-[#697180] sm:px-6 sm:text-sm lg:px-8">
            {["Professional expertise", "Intelligent technology", "Execution"].map(
              (label) => (
                <p key={label} className="text-center first:text-left last:text-right">
                  {label}
                </p>
              ),
            )}
          </div>
        </section>

        <section
          id="conviction"
          aria-labelledby="conviction-title"
          className="rounded-2xl bg-[#F5F6F8] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#687180]">
            01 / The conviction
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:gap-14">
            <h2
              id="conviction-title"
              className="max-w-[460px] text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.04em]"
            >
              Professional services,{" "}
              <span className="text-[#7188D2]">reimagined.</span>
            </h2>
            <div className="space-y-4 text-sm leading-6 text-[#586273] sm:text-base sm:leading-7">
              <CopyParagraph content={content.introduction[0]} />
              <CopyParagraph content={content.introduction[1]} />
              <div className="border-t border-[#D9DDE4] pt-5">
                <h3 className="text-base font-semibold leading-6 text-[#202633] sm:text-lg">
                  {getPlainText(content.introduction[2])}
                </h3>
                <div className="mt-2 space-y-3">
                  <CopyParagraph content={content.introduction[3]} />
                  <CopyParagraph content={content.introduction[4]} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="transformation"
          aria-labelledby="transformation-title"
          className="rounded-2xl bg-[#F4F5F7] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7188D2]">
            02 / The transformation
          </p>
          <h2
            id="transformation-title"
            className="mt-4 text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.04em]"
          >
            What we are trying to <span className="text-[#7188D2]">change.</span>
          </h2>

          <div className="mt-7 border-t border-[#D8DCE3]">
            {transformation.items?.map((item, index) => (
              <details
                key={item.heading}
                open={index === 0}
                className="group border-b border-[#D8DCE3]"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7188D2] sm:gap-5 sm:py-6">
                  <span className="text-lg font-semibold text-[#7188D2] sm:text-xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-sm font-semibold leading-6 text-[#222835] sm:text-base">
                    {item.heading.replace(/^\d+\.\s*/, "")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xl font-light text-[#7188D2] sm:text-2xl"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <div className="space-y-3 pb-6 pl-10 text-sm leading-6 text-[#626D7E] sm:pl-[3.25rem] sm:text-base sm:leading-7">
                  {item.paragraphs.map((paragraph, paragraphIndex) => (
                    <CopyParagraph
                      key={`${item.heading}-${paragraphIndex}`}
                      content={paragraph}
                    />
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section
          id="capabilities"
          aria-labelledby="capabilities-title"
          className="rounded-2xl bg-[#F4F5F7] px-5 py-10 sm:px-8 sm:py-12 lg:px-6 lg:py-12"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7188D2]">
            03 / Our capabilities
          </p>
          <h2
            id="capabilities-title"
            className="mt-4 text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.04em]"
          >
            Expertise across <span className="text-[#7188D2]">disciplines.</span>
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {capabilities.items?.map((item, index) => {
              const Icon = capabilityIcons[index] ?? Landmark;

              return (
                <article
                  key={item.heading}
                  className="group flex min-h-[188px] flex-col border border-[#D7DCE5] bg-white p-4 transition-colors hover:border-[#A9B8E3] sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      aria-hidden="true"
                      size={23}
                      strokeWidth={1.8}
                      className="text-[#7188D2]"
                    />
                    <span className="text-sm text-[#737B87]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-medium leading-6 text-[#222835]">
                    {item.heading}
                  </h3>
                  <div className="mt-2 text-sm leading-6 text-[#687180]">
                    <CopyParagraph content={item.paragraphs[0]} />
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="ml-auto mt-3 text-[#7188D2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="approach"
          aria-labelledby="approach-title"
          className="rounded-2xl bg-[#11141C] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-14 lg:py-14"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#A9B9E8]">
            04 / Our approach
          </p>
          <h2
            id="approach-title"
            className="mt-4 text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.04em]"
          >
            Human judgment.{" "}
            <span className="text-[#A9B9E8]">Technological leverage.</span>
          </h2>
          <p className="mt-4 max-w-[900px] text-sm leading-6 text-[#B9C0D0] sm:text-base sm:leading-7">
            We do not believe technology should replace professional judgement.
            The opportunity lies in bringing the two together.
          </p>

          <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-0 lg:mt-14">
            {approachPillars.map((pillar, index) => (
              <div
                key={pillar}
                className="relative flex size-[min(68vw,250px)] shrink-0 items-center justify-center rounded-full border-[3px] border-[#9DADD8] p-4 sm:size-[min(29vw,280px)] sm:-mr-7 last:sm:mr-0"
              >
                <div className="absolute inset-3 rounded-full border border-[#3A4257]" />
                <div className="relative text-center">
                  <p className="text-2xl text-[#A9B9E8]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 text-xl font-medium text-white sm:text-2xl">
                    {pillar}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-9 text-center text-sm font-medium tracking-[0.3em] text-[#A9B9E8] sm:text-base sm:tracking-[0.38em]">
            INTEGRATED APPROACH
          </p>

          {approach.paragraphs && approach.paragraphs.length > 2 && (
            <details className="mx-auto mt-8 max-w-[900px] border-t border-white/15 pt-5 text-sm leading-6 text-[#B9C0D0]">
              <summary className="cursor-pointer font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9B9E8]">
                How we bring these capabilities together
              </summary>
              <div className="mt-4 space-y-3">
                {approach.paragraphs.slice(2).map((paragraph, index) => (
                  <CopyParagraph
                    key={`approach-detail-${index}`}
                    content={paragraph}
                  />
                ))}
              </div>
            </details>
          )}
        </section>

        <section
          id="ambition"
          aria-labelledby="ambition-title"
          className="rounded-2xl bg-[#F4F5F7] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#687180]">
            05 / The larger ambition
          </p>
          <div className="mt-5 grid gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:gap-14">
            <h2
              id="ambition-title"
              className="max-w-[560px] text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.04em]"
            >
              Building a new-age Indian{" "}
              <span className="text-[#7188D2]">institution.</span>
            </h2>
            <div className="space-y-4 text-sm leading-6 text-[#586273] sm:text-base sm:leading-7">
              {ambition.paragraphs?.slice(0, 3).map((paragraph, index) => (
                <CopyParagraph
                  key={`ambition-${index}`}
                  content={paragraph}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-[#D8DCE3] pt-6">
            <p className="border-l-[3px] border-[#7188D2] pl-4 text-lg font-semibold text-[#222835] sm:text-xl">
              That is the Northrop we are building.
            </p>
            {ambition.paragraphs?.[3] && (
              <div className="mt-4 text-sm leading-6 text-[#586273] sm:text-base sm:leading-7">
                <CopyParagraph content={ambition.paragraphs[3]} />
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8DCE3] pt-6">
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

function CopyParagraph({ content }: { content: CompanyCopyBlock }) {
  if (typeof content === "string") {
    return <p>{content}</p>;
  }

  return (
    <p>
      {content.before}
      <strong className="font-semibold text-[#222835]">
        {content.emphasized}
      </strong>
      {content.after}
    </p>
  );
}

function getPlainText(content: CompanyCopyBlock) {
  if (typeof content === "string") {
    return content;
  }

  return `${content.before ?? ""}${content.emphasized}${content.after ?? ""}`;
}
