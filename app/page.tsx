import Navbar from "@/components/sections/Navbar/Navbar";
import HeroSection from "@/components/sections/Hero/HeroSection";
import SocialProof from "@/components/sections/SocialProof/SocialProof";
import OfertaSection from "@/components/sections/Oferta/OfertaSection";
import MetamorfozySection from "@/components/sections/Metamorfozy/MetamorfozySection";
import ProcessSection from "@/components/sections/Process/ProcessSection";
import OpinieSection from "@/components/sections/Opinie/OpinieSection";
import FAQSection from "@/components/sections/FAQ/FAQSection";
import KontaktSection from "@/components/sections/Kontakt/KontaktSection";
import Footer from "@/components/sections/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <SocialProof />
        <OfertaSection />
        <MetamorfozySection />
        <ProcessSection />
        <OpinieSection />
        <FAQSection />
        <KontaktSection />
        <Footer />
      </main>
    </>
  );
}
