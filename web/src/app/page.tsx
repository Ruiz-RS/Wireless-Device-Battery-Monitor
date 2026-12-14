import { BrandsStrip } from "@/components/BrandsStrip";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BrandsStrip />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
