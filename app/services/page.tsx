import Deliverables from "@/components/services/Deliverables";
import Philosophy from "@/components/services/Philosophy";
import ProcessJourney from "@/components/services/ProcessJourney";
import ServicesCTA from "@/components/services/ServicesCTA";
import ServicesGallery from "@/components/services/ServicesGallery";
import ServicesHero from "@/components/services/ServicesHero";
import { ProjectProof, StudioPulse } from "@/components/services/StudioHighlights";
import ReadingProgress from "@/components/services/ReadingProgress";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function ServicesPage() {
  return <main className="min-h-screen overflow-x-clip bg-black">
    <ReadingProgress />
    <Navbar />
    <ServicesHero />
    <Philosophy />
    <StudioPulse />
    <ServicesGallery />
    <ProcessJourney />
    <ProjectProof />
    <Deliverables />
    <ServicesCTA />
    <Footer />
  </main>;
}
