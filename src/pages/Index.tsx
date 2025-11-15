import { ChiSiamo } from "@/components/ChiSiamo";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Workshops } from "@/components/Workshops";

const Index = () => {
  return (
    <main className="min-h-screen relative">
      <Hero />
      <ChiSiamo />
      <Workshops />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
