import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { SolutionsCatalogSection } from "@/components/sections/SolutionsCatalogSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { PosErpSection } from "@/components/sections/PosErpSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { InvestmentSection } from "@/components/sections/InvestmentSection";
import { GeneralFaqSection } from "@/components/sections/GeneralFaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#070A12] text-white">
      <Header />
      <HeroSection />
      <TrustSection />
      <SolutionsCatalogSection />
      <ProblemSection />
      <SolutionSection />
      <PosErpSection />
      <BenefitsSection />
      <ProcessSection />
      <AboutSection />
      <InvestmentSection />
      <GeneralFaqSection />
      <FinalCtaSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
