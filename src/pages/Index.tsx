import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ChiSiamo } from "@/components/ChiSiamo";
import { Workshops } from "@/components/Workshops";
import { Gallery } from "@/components/Gallery";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <ChiSiamo />
      <Workshops />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
