import FAQ from "@/components/home/FAQ";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function FAQPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black">
      <Navbar />
      <FAQ />
      <Footer />
    </main>
  );
}
