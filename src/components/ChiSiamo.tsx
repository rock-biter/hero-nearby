import { Heart, Lightbulb, Gift, type LucideIcon } from "lucide-react";

interface Station {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const stations: Station[] = [
  {
    icon: Heart,
    title: "IMPATTO REALE",
    description:
      "Developer che vogliono avere un impatto concreto sulla prossima generazione.",
    color: "text-primary",
  },
  {
    icon: Lightbulb,
    title: "DIVULGAZIONE",
    description:
      "Condividiamo tech knowledge in modo accessibile. No BS. Just code.",
    color: "text-secondary",
  },
  {
    icon: Gift,
    title: "NO PROFIT",
    description:
      "Zero profit. Zero costi. Solo passione per l'insegnamento e la tecnologia.",
    color: "text-accent",
  },
];

export const ChiSiamo = () => {
  return (
    <section
      id="chi-siamo"
      className="relative overflow-hidden py-24 px-4 bg-background"
    >
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section header - brutal style */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-4 mb-6">
            <div
              className="w-6 h-6 bg-primary border-4 border-black"
              style={{ imageRendering: "pixelated" }}
            />
            <h2
              className="font-display text-5xl md:text-7xl text-foreground uppercase tracking-tight font-black"
              style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.1)" }}
            >
              CHI SIAMO
            </h2>
          </div>
          <div className="h-2 bg-primary w-32 border-2 border-black" />
        </div>

        <p className="text-foreground text-xl md:text-2xl mb-16 max-w-5xl leading-relaxed font-bold">
          Siamo un'associazione di{" "}
          <span className="font-display text-secondary text-3xl bg-secondary/10 px-2 py-1 ">
            SVILUPPATORI
          </span>{" "}
          appassionati di tecnologia e innovazione.
          <br /> Crediamo nel potere del{" "}
          <span className="font-display text-3xl text-primary bg-primary/10 px-2 py-1 ">
            CODING
          </span>{" "}
          e dell'intelligenza artificiale per trasformare il futuro, e siamo qui
          per condividerlo con le nuove generazioni.
        </p>

        {/* Main content - brutal pixel style */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {stations.map((station, index) => (
            <div
              key={index}
              className="bg-background border-4 border-black p-6 hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              <div className="flex flex-col items-start gap-4 mb-4">
                <div className="flex items-center gap-4 justify-center">
                  <div className={station.color}>
                    <station.icon className="w-12 h-12" strokeWidth={3} />
                  </div>

                  <h3 className="font-display text-2xl md:text-4xl uppercase text-foreground font-black">
                    {station.title}
                  </h3>
                </div>
                <p className="text-foreground/90 leading-relaxed font-semibold">
                  {station.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-16 flex justify-center">
          <a
            href="/manifesto"
            className="font-display text-xl md:text-2xl uppercase bg-primary text-white px-8 py-4 border-4 border-black hover:translate-x-1 hover:translate-y-1 transition-transform font-black"
          >
            Leggi il nostro manifesto
          </a>
        </div>
      </div>
    </section>
  );
};
