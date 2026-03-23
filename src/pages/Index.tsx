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
      <SectionDivider
        bgTop="bg-background"
        bgBottom="bg-muted"
        characterId="sittingA"
        characterPosition={25}
      />
      <Workshops />
      <div className="hidden md:block">
        <SectionDivider
          bgTop="bg-muted"
          bgBottom="bg-background"
          characterId="redHairLaptop"
          characterPosition={75}
          characterOffsetY={-20}
        />
      </div>
      <div className="block md:hidden">
        <SectionDivider
          bgTop="bg-muted"
          bgBottom="bg-background"
          characterId="redHairLaptop"
          characterPosition={75}
          characterOffsetY={-14}
        />
      </div>
      <Seguici />
      <SectionDivider
        bgTop="bg-background"
        bgBottom="bg-background"
        characterId="redHoodieLaptop"
        characterPosition={10}
        characterOffsetY={-5}
      />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
