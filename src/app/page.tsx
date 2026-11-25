import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { IntroSection } from "@/components/intro/IntroSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { WorkSection } from "@/components/work/WorkSection";
import { ProcessSection } from "@/components/process/ProcessSection";
import { TeamSection } from "@/components/team/TeamSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#171717] relative selection:bg-[#F26A32] selection:text-white">
      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* SECTION 01 — HERO */}
      <HeroSection />

      {/* SECTION 02 — INTRODUCTION */}
      <IntroSection />

      {/* SECTION 03 — SERVICES */}
      <ServicesSection />

      {/* SECTION 04 — SELECTED WORK */}
      <WorkSection />

      {/* SECTION 05 — OUR PROCESS */}
      <ProcessSection />

      {/* SECTION 06 — THE TEAM */}
      <TeamSection />

      {/* SECTION 07 — CONTACT */}
      <ContactSection />

      {/* SECTION 08 — FOOTER */}
      <Footer />
    </main>
  );
}
