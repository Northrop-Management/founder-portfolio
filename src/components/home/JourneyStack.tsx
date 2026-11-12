
import JourneyCard from "./JourneyCard";
import { journeyData } from "@/data/journey";

export default function JourneyStack() {
  return (
    <div className="journey-stack relative z-10 mx-auto w-full max-w-[1200px] px-4 pb-32 md:px-8 lg:px-12">
      {journeyData.chapters.map((chapter, index) => (
        <div
          key={chapter.id}
          className="journey-stack-panel"
          style={{
            zIndex: index + 1,
            ["--stack-index" as string]: index,
          }}
        >
          <div className="mb-5 flex items-center justify-between px-2 text-[10px] uppercase tracking-[0.25em] text-white/40">
            <span>
              Chapter {chapter.number} / {chapter.label}
            </span>

            <span className="hidden sm:block">
              Professional Journey
            </span>
          </div>

          <JourneyCard chapter={chapter} index={index} />
        </div>
      ))}
    </div>
  );
}
