import { projectsClosingContent } from "@/data/projectsClosing";

export default function ProjectsClosingPerspective() {
  return (
    <section
      aria-labelledby="projects-closing-perspective-heading"
      className="w-full bg-[#1B2437] px-6 py-8 text-center text-white md:px-10 md:py-9"
    >
      <div className="mx-auto max-w-[980px]">
        <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#A9C9FF] md:text-xs">
          {projectsClosingContent.label}
        </p>
        <p className="mt-4 text-sm leading-6 text-[#C0C9D9] md:text-base">
          {projectsClosingContent.introduction}
        </p>
        <h2
          id="projects-closing-perspective-heading"
          className="mt-3 text-[clamp(1.5rem,4vw,2.4rem)] font-bold leading-[1.15] tracking-[-0.025em]"
        >
          {projectsClosingContent.heading.map((line) => (
            <span
              key={line.text}
              className={`block ${line.highlighted ? "text-[#9EAFE5]" : ""}`}
            >
              {line.text}
            </span>
          ))}
        </h2>
        <span
          aria-hidden="true"
          className="mx-auto mt-5 block h-px w-20 bg-[#9EAFE5]"
        />
        <p className="mt-4 text-xs leading-5 text-[#D4DDF0] md:text-sm">
          {projectsClosingContent.closing}
        </p>
      </div>
    </section>
  );
}
