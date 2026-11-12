
import JourneyHeading from "./JourneyHeading";
import JourneyStack from "./JourneyStack";

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative z-20 bg-[#050505] text-white"
    >
      {/* Oversized editorial introduction */}
      <JourneyHeading />

      {/* Scroll-stacking journey cards */}
      <JourneyStack />
    </section>
  );
}
