import CTA from "@/components/home/CTA";
import FAQ from "@/components/home/FAQ";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Hero from "@/components/home/Hero";
import SocialReels from "@/components/home/SocialReels";
import Brands from "@/components/home/Brands";
import ServicesDive from "@/components/home/ServicesDive";
import SocialProof from "@/components/home/SocialProof";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    // overflow-x-clip (not hidden) keeps the sticky service chapters working.
    <main className="min-h-screen overflow-x-clip bg-black">
      <Navbar />
      <Hero />
      <ServicesDive />
      <SocialReels />
      <Brands />
      <SocialProof />
      <FeaturedProjects />
      <section className="project-scroll-exit bg-white px-5 py-16 text-black sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-4 border-t border-black/15 pt-6 sm:grid-cols-[.5fr_1.5fr]">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/45">[ A little about me ]</p>
          <p className="max-w-3xl text-xl leading-relaxed sm:text-2xl">I&apos;m Precious Joshua, an independent creative based in Malawi, building thoughtful brands and digital experiences for people with ambitious ideas.</p>
        </div>
      </section>
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
