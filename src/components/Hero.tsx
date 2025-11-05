import heroImage from "@/assets/hero-comic4.png";
import logoImage from "@/assets/logo.png";
import { Button } from "./ui/button";
import { ArrowDown } from "lucide-react";
import { Navigation } from "./Navigation";

export const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <Navigation />
      {/* Diagonal action lines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-1 h-full bg-white transform -rotate-45 origin-top" />
        <div className="absolute top-0 right-1/4 w-1 h-full bg-white transform rotate-45 origin-top" />
        <div className="absolute top-0 left-1/2 w-2 h-full bg-white/50 transform -rotate-12 origin-top" />
      </div>

      <div className="relative w-full">
        {/* Hero Image - positioned in background */}
        <div className="absolute w-full top-4 md:top-0 md:bottom-0 left-0 right-0 h-full z-0 opacity-60 flex items-center justify-center overflow-hidden">
          <img
            src={heroImage}
            alt="Amichevoli Developer di Quartiere - Developers teaching coding in schools"
            className="min-w-full min-h-[70%] md:w-full md:h-auto object-cover md:object-contain mix-blend-multiply  md:scale-110"
          />
        </div>

        {/* Black transparent overlay */}
        <div className="absolute inset-0 z-[1] bg-black/10" />

        {/* Content */}
        <div className="relative z-10  mx-auto md:px-4 text-center py-32 pt-48">
          <div className="mx-auto">
            {/* Logo with comic burst style */}
            <div className="max-w-3xl mx-auto transform rotate-6 flex justify-center">
              <img
                src={logoImage}
                alt="ADQ - Amichevoli Developer di Quartiere"
                className="w-[90%] md:w-[80%] h-auto rotate-[-20deg]"
              />
            </div>

            {/* Single line title with red trapezoid behind - RAW Magazine style */}
            <div className="relative  w-full">
              {/* Main title text - single line, italic, slanted */}
              <h1
                className="relative inline-block font-comic text-3xl  xl:text-7xl text-white uppercase tracking-wide md:tracking-tight italic px-8 pt-0 py-6 md:-mt-12"
                style={{
                  textShadow: "4px 4px 0px rgba(0, 0, 0, 1)",
                  rotate: "-2deg",
                  letterSpacing: "0.09em",
                }}
              >
                {/* Red trapezoid shape behind text - positioned relative to text */}
                <span
                  className="absolute left-1/2 -translate-x-1/2 top-10 md:top-16 -translate-y-1/2 w-[90%] md:w-full h-[80%] bg-gradient-to-r from-red-600 to-red-700 -z-10"
                  style={{
                    clipPath: "polygon(2% 0%, 98% 0%, 100% 100%, 0% 100%)",
                    transform: "translateX(-50%) translateY(-50%)",
                  }}
                />
                AMICHEVOLI DEVELOPERS DI QUARTIERE
              </h1>
            </div>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="comic-border comic-shadow-lg bg-accent hover:bg-accent/90 text-black font-comic text-xl md:text-3xl md:px-12 py-4 md:py-8 uppercase transform hover:scale-105 transition-all border-black mt-4 md:mt-12 flex items-center justify-center mx-auto"
            >
              Scopri di più
              <ArrowDown className="ml-3 w-8 h-8" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
