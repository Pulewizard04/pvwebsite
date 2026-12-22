import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioIntro from "@/components/portfolio/PortfolioIntro";
import ProjectGallery from "@/components/portfolio/ProjectGallery";
import PortfolioSocial from "@/components/portfolio/PortfolioSocial";
import { ReadingProgress } from "@/components/portfolio/Primitives";
import RecognitionCTA from "@/components/portfolio/RecognitionCTA";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function PortfolioPage() {
  return <main className="min-h-screen overflow-x-clip bg-black">
    <ReadingProgress />
    <Navbar />
    <PortfolioHero />
    <PortfolioIntro />
    <PortfolioSocial />
    <ProjectGallery />
    <RecognitionCTA />
    <Footer />
  </main>;
}


