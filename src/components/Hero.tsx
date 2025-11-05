import heroImage from "@/assets/hero-comic.png";
import { Button } from "./ui/button";
import { ArrowDown } from "lucide-react";

export const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with halftone effect */}
      <div className="absolute inset-0 halftone-bg pointer-events-none" />
      
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Amichevoli Developer di Quartiere - Developers teaching coding in schools"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="comic-panel bg-card/95 max-w-4xl mx-auto transform -rotate-1 hover:rotate-0 transition-transform duration-300">
          <h1 className="font-comic text-5xl md:text-7xl lg:text-8xl text-primary mb-6 uppercase tracking-wider transform -skew-y-1">
            Amichevoli Developer
            <br />
            di Quartiere
          </h1>
          <p className="text-xl md:text-2xl text-foreground font-semibold mb-8 max-w-2xl mx-auto">
            Portiamo coding e AI nelle scuole. Gratis. Perché il futuro si costruisce insieme.
          </p>
          <Button
            onClick={scrollToContact}
            size="lg"
            className="comic-shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xl px-8 py-6 uppercase transform hover:scale-105 transition-all"
          >
            Scopri di più
            <ArrowDown className="ml-2 animate-bounce" />
          </Button>
        </div>
      </div>

      {/* Action lines decoration */}
      <div className="absolute inset-0 action-lines pointer-events-none opacity-20" />
    </section>
  );
};
