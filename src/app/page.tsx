
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Journey from "@/components/home/Journey";
import Impact from "@/components/home/Impact";
import Expertise from "@/components/home/Expertise";
import ProfessionalNetwork from "@/components/home/ProfessionalNetwork";
import SelectedEngagements from "@/components/home/SelectedEngagements";
import LeadershipPhilosophy from "@/components/home/LeadershipPhilosophy";
import ContactPage from "@/components/home/ContactPage";

export default function HomePage() {
  return (
    <main className="relative bg-[#050505]">

      {/* 01 - Hero Section */}
      <div className="sticky top-0 z-0 h-[100svh]">
        <Hero />
      </div>

      {/* Main Homepage Content */}
      <div className="relative z-10">

        {/* 02 - About Section */}
        <About />

        {/* 03 - Professional Journey */}
        <Journey />

        {/* 04 - The Impact */}
        <Impact />

        {/* 05 - The Expertise */}
        <Expertise />

        {/* 06 - The Northrop Story */}
        <ProfessionalNetwork />

        {/* 07 - Selected Engagements */}
        <SelectedEngagements />

        {/* 08 - Leadership Philosophy */}
        <LeadershipPhilosophy />

        {/* 09 - The Conversation / Contact */}
        <ContactPage />

      </div>

    </main>
  );
}
