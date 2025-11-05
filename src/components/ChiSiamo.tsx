import { Heart, Lightbulb, Gift } from "lucide-react";
import { Button } from "./ui/button";

export const ChiSiamo = () => {
  const values = [
    {
      icon: Heart,
      title: "Impatto Reale",
      description: "Developer che vogliono avere un impatto concreto sulla prossima generazione di programmatori.",
      color: "bg-primary",
    },
    {
      icon: Lightbulb,
      title: "Divulgazione Tecnica",
      description: "Condividiamo conoscenza e esperienze del mondo tech in modo accessibile e pratico.",
      color: "bg-secondary",
    },
    {
      icon: Gift,
      title: "100% Gratuito",
      description: "No profit, no costi. Solo passione per l'insegnamento e la tecnologia.",
      color: "bg-accent",
    },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-comic text-5xl md:text-6xl text-primary uppercase mb-4 transform -skew-x-3">
            Chi Siamo
          </h2>
          <div className="w-32 h-2 bg-accent mx-auto transform rotate-1" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {values.map((value, index) => (
            <div
              key={index}
              className="comic-panel transform hover:-rotate-1 transition-all duration-300 hover:scale-105"
            >
              <div className={`${value.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 comic-shadow mx-auto`}>
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-comic text-2xl mb-3 uppercase text-center">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-center leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            className="comic-border comic-shadow hover:bg-primary hover:text-primary-foreground transition-all font-bold uppercase"
            asChild
          >
            <a href="#manifesto">Leggi il nostro manifesto</a>
          </Button>
        </div>
      </div>

      {/* Decorative halftone */}
      <div className="absolute top-0 right-0 w-64 h-64 halftone-bg opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 halftone-bg opacity-30 pointer-events-none" />
    </section>
  );
};
