
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Journey from "@/components/home/Journey";
import Impact from "@/components/home/Impact";

export default function HomePage() {
  return (
    <main className="relative bg-[#050505]">

      <div className="sticky top-0 z-0 h-[100svh]">
        <Hero />
      </div>

      <div className="relative z-10">
        <About />
        <Journey />
        <Impact />
      </div>

    </main>
  );
}
