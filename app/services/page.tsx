import Approach from "@/components/services/Approach";
import Audience from "@/components/services/Audience";
import Engagements from "@/components/services/Engagements";
import ProcessSteps from "@/components/services/ProcessSteps";
import ReadingProgress from "@/components/services/ReadingProgress";
import ServiceChapters from "@/components/services/ServiceChapters";
import ServicesCTA from "@/components/services/ServicesCTA";
import ServicesHero from "@/components/services/ServicesHero";
import Toolkit from "@/components/services/Toolkit";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-black">
      <ReadingProgress />
      <Navbar />
      <ServicesHero />
      <Audience />
      <Approach />
      <ServiceChapters />
      <Engagements />
      <ProcessSteps />
      <Toolkit />
      <ServicesCTA />
      <Footer />
    </main>
  );
}
