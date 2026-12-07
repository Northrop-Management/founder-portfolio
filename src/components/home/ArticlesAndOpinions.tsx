import { disagreementNote } from "@/data/opinions";
import OpinionsPerspectiveExperience from "@/components/home/OpinionsPerspectiveExperience";

function DisagreementNote() {
  return (
    <section
      aria-labelledby="disagreement-heading"
      className="bg-[#F7F8FA] px-5 py-20 md:px-12 md:py-24 lg:px-20"
    >
      <div className="mx-auto max-w-[1040px] border-l-[3px] border-[#607BB6] pl-6 sm:pl-8 md:pl-12">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1 -top-4 text-5xl font-medium leading-none text-[#DCE3EF] md:right-0 md:text-6xl"
          >
            “
          </span>
          <p
            id="disagreement-heading"
            className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#607BB6]"
          >
            A Note on Disagreement
          </p>
          <div className="mt-7 max-w-[800px] space-y-4 text-base leading-[1.8] text-[#667085] md:text-[17px]">
            {disagreementNote.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-8 max-w-[900px] text-[clamp(1.35rem,2.2vw,2rem)] font-medium leading-[1.35] tracking-[-0.025em] text-[#171E2F]">
            {disagreementNote.closing}
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default function ArticlesAndOpinions() {
  return (
    <>
      <OpinionsPerspectiveExperience />
      <DisagreementNote />
    </>
  );
}
