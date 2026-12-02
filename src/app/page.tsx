import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { TypewriterReveal } from "@/components/scroll/TypewriterReveal";
import { IntroSection } from "@/components/intro/IntroSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { WorkSection } from "@/components/work/WorkSection";
import { ProcessSection } from "@/components/process/ProcessSection";
import { TeamSection } from "@/components/team/TeamSection";
import { FAQSection } from "@/components/faq/FAQSection";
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

      {/* ── SCROLL 1: Cinematic full-bleed Hero ── */}
      <HeroSection />

      {/* ── SCROLL 2: Scroll-locked typographic promise reveal ── */}
      <TypewriterReveal />

      {/* ── SCROLL 3: Interactive 3D Concave Works Carousel ── */}
      <WorkSection />

      {/* ── Light sections resume ── */}

      {/* SECTION 04 — INTRODUCTION */}
      <IntroSection />

      {/* SECTION 05 — SERVICES */}
      <ServicesSection />

      {/* SECTION 06 — OUR PROCESS */}
      <ProcessSection />

      {/* SECTION 07 — MEET THE MACHIIS */}
      <TeamSection />

      {/* SECTION 08 — FAQ & COFFEE MACHII CAMEO */}
      <FAQSection />

      {/* SECTION 09 — CONTACT */}
      <ContactSection />

      {/* SECTION 10 — FOOTER & KINETIC WORDMARK */}
      <Footer />
    </main>
  );
}
