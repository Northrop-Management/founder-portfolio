import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type {
  CompanyCopyBlock,
  InstitutionDetailsContent,
} from "@/data/companiesPage";

export default function InstitutionDetailsPage({
  content,
  websiteHref,
}: {
  content: InstitutionDetailsContent;
  websiteHref: string;
}) {
  const titleId = `${content.id}-page-title`;

  return (
    <main className="min-h-screen bg-[#F7F8FA] px-[5%] pb-20 pt-24 text-[#142238] md:pt-28">
      <article
        aria-labelledby={titleId}
        className="mx-auto max-w-[860px]"
      >
        <Link
          href="/companies"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#526071] transition-colors hover:text-[#6381CE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to companies
        </Link>

        <header className="mt-10 border-b border-[#D5DBE5] pb-8 md:mt-14 md:pb-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#6381CE] md:text-xs">
            {content.eyebrow}
          </p>
          <h1
            id={titleId}
            className="mt-4 max-w-[760px] text-[clamp(4.5rem,7.2vw,7.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          >
            {content.title}
          </h1>
          <p className="mt-4 text-base font-medium leading-7 text-[#5275C3] md:text-lg">
            {content.subtitle}
          </p>
          <div className="mt-7 space-y-4 text-sm leading-7 text-[#435168] md:text-base md:leading-8">
            {content.introduction.map((paragraph, index) => (
              <CopyParagraph key={`introduction-${index}`} content={paragraph} />
            ))}
          </div>
        </header>

        <div className="space-y-10 pt-8 md:space-y-12 md:pt-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold leading-snug tracking-[-0.02em] md:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs && (
                <div className="mt-4 space-y-4 text-sm leading-7 text-[#435168] md:text-base md:leading-8">
                  {section.paragraphs.map((paragraph, index) => (
                    <CopyParagraph
                      key={`${section.heading}-${index}`}
                      content={paragraph}
                    />
                  ))}
                </div>
              )}
              {section.items && (
                <div className="mt-5 space-y-7">
                  {section.items.map((item) => (
                    <div key={item.heading}>
                      <h3 className="text-base font-semibold leading-7 md:text-lg">
                        {item.heading}
                      </h3>
                      <div className="mt-2 space-y-3 text-sm leading-7 text-[#435168] md:text-base md:leading-8">
                        {item.paragraphs.map((paragraph, index) => (
                          <CopyParagraph
                            key={`${item.heading}-${index}`}
                            content={paragraph}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#D5DBE5] pt-6">
          <Link
            href="/companies"
            className="text-xs font-medium text-[#526071] transition-colors hover:text-[#6381CE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE]"
          >
            <span className="inline-flex items-center gap-1.5">
              <ArrowLeft size={13} aria-hidden="true" />
              All companies
            </span>
          </Link>
          <a
            href={websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-[2px] bg-[#142238] px-4 text-xs font-medium text-white transition-colors hover:bg-[#263A5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE]"
          >
            Visit Website
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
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
      <strong className="font-semibold text-[#142238]">
        {content.emphasized}
      </strong>
      {content.after}
    </p>
  );
}
