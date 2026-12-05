
import Hero from "@/components/home/Hero";
import FounderCover from "@/components/home/FounderCover";

export default function HomePage() {
  return (
    <main className="relative isolate bg-[#050505]">
      <div className="sticky top-0 z-0 h-[100svh]">
        <Hero />
      </div>
      <FounderCover />
    </main>
  );
}
