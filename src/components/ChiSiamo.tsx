import { Heart, Lightbulb, Gift, type LucideIcon } from "lucide-react";

interface Station {
  icon: LucideIcon;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
}

const stations: Station[] = [
  {
    icon: Heart,
    title: "IMPATTO REALE",
    description:
      "Competenze tecnologiche concrete portate nel territorio e nelle comunità locali.",
    bgColor: "bg-primary",
    textColor: "text-white",
  },
  {
    icon: Lightbulb,
    title: "DIVULGAZIONE",
    description:
      "Spieghiamo la tecnologia in modo accessibile a tutti, senza paroloni tecnici.",
    bgColor: "bg-secondary",
    textColor: "text-white",
  },
  {
    icon: Gift,
    title: "NO PROFIT",
    description:
      "Tutto quello che entra finanzia le attività e la crescita del progetto.",
    bgColor: "bg-accent",
    textColor: "text-black",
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
              className="font-pixel text-2xl md:text-4xl text-foreground uppercase tracking-tight font-black"
              style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.1)" }}
            >
              CHI SIAMO
            </h2>
          </div>
          <div className="h-2 bg-primary w-32 border-2 border-black" />
        </div>

        <p className="text-foreground text-xl md:text-2xl mb-16 max-w-5xl leading-relaxed font-bold">
          Siamo un'associazione no-profit di{" "}
          <span className="font-display text-secondary text-3xl bg-secondary/10 px-2 py-1 ">
            DEVELOPERS
          </span>
          , sistemisti e professionisti tech.
          <br /> Portiamo le competenze digitali fuori dalla nostra bolla per un{" "}
          <span className="font-display text-3xl text-primary bg-primary/10 px-2 py-1 ">
            IMPATTO
          </span>{" "}
          concreto sul territorio.
        </p>

        {/* Main content - brutal pixel style */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {stations.map((station, index) => (
            <div
              key={index}
              className={`${station.bgColor} ${station.textColor} border-4 border-black p-6 hover:translate-x-1 hover:translate-y-1 transition-transform`}
            >
              <div className="flex flex-col items-center gap-4">
                <station.icon className="w-16 h-16" strokeWidth={3} />
                <h3 className="font-display text-2xl md:text-4xl uppercase font-black text-center">
                  {station.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-center">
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
