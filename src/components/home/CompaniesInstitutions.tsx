import InstitutionSection from "@/components/home/InstitutionSection";
import { companiesPageContent } from "@/data/companiesPage";

export default function CompaniesInstitutions() {
  return (
    <section className="bg-[#F8F8F6] px-[4.2%] text-[#1B2437]">
      <div className="mx-auto max-w-[1450px] pt-9 md:pt-11">
        <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#6381CE] md:text-xs">
          <span aria-hidden="true" className="h-px w-8 bg-[#6381CE]" />
          {companiesPageContent.introduction.label}
        </p>
        <div className="mt-7 grid gap-7 md:grid-cols-[55%_45%] md:gap-0">
          <h2 className="text-[clamp(2.25rem,4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.04em]">
            <span className="block">
              {companiesPageContent.introduction.heading.first}
            </span>
            <span className="block text-[#6381CE]">
              {companiesPageContent.introduction.heading.highlighted}
            </span>
          </h2>
          <div className="space-y-4 border-t border-[#C8D0DC] pt-5 text-sm leading-6 text-[#526071] md:border-l md:border-t-0 md:pl-8 md:pt-1 lg:pl-10">
            {companiesPageContent.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-[#C8D0DC]" />
      </div>

      <div className="mx-auto max-w-[1450px] pb-10 md:pb-14">
        {companiesPageContent.institutions.map((institution, index) => (
          <InstitutionSection
            key={institution.id}
            institution={institution}
            reversed={index === 1}
            isLast={index === companiesPageContent.institutions.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
