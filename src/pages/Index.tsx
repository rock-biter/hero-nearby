import { ChiSiamo } from "@/components/ChiSiamo";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { SectionDivider } from "@/components/SectionDivider";
import { Seguici } from "@/components/Seguici";
import { Workshops } from "@/components/Workshops";

const Index = () => {
  return (
    <main className="min-h-screen relative">
      <Hero />
      <ChiSiamo />
      <SectionDivider className="bg-muted" />
      <Workshops />
      <SectionDivider className="bg-background" />
      <Seguici />
      <SectionDivider />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
