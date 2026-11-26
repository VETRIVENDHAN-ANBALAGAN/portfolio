import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { TypewriterReveal } from "@/components/scroll/TypewriterReveal";
import { DarkProofSlide } from "@/components/scroll/DarkProofSlide";
import { ShowcaseMarquee } from "@/components/showcase/ShowcaseMarquee";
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

      {/* ── SCROLL 3: Dark cinematic proof moment ── */}
      <DarkProofSlide />

      {/* ── Light sections resume ── */}

      {/* SHOWCASE REEL */}
      <div id="showcase" className="bg-white">
        <ShowcaseMarquee />
      </div>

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

      {/* SECTION 07 — WITTY FAQ & COFFEE MACHII CAMEO */}
      <FAQSection />

      {/* SECTION 08 — CONTACT */}
      <ContactSection />

      {/* SECTION 09 — FOOTER & KINETIC WORDMARK */}
      <Footer />
    </main>
  );
}
