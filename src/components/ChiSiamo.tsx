import impattoImg from "@/assets/impatto.jpg";
import divulgazioneImg from "@/assets/divulgazione.jpg";
import noprofitImg from "@/assets/noprofit.jpg";
import { Button } from "./ui/button";

interface Station {
  image: string;
  title: string;
  description: string;
}

const stations: Station[] = [
  {
    image: impattoImg,
    title: "IMPATTO REALE",
    description:
      "Competenze tecnologiche concrete portate nel territorio e nelle comunità locali.",
  },
  {
    image: divulgazioneImg,
    title: "DIVULGAZIONE",
    description:
      "Spieghiamo la tecnologia in modo accessibile a tutti, senza paroloni tecnici.",
  },
  {
    image: noprofitImg,
    title: "NO PROFIT",
    description:
      "Tutto quello che entra finanzia le attività e la crescita del progetto.",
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
        <div className="grid md:grid-cols-3 gap-8">
          {stations.map((station, index) => (
            <div
              key={index}
              className="border-4 border-black bg-white  transition-transform"
            >
              <div className="overflow-hidden">
                <img
                  src={station.image}
                  alt={station.title}
                  className="w-full h-48 md:h-56 object-cover"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="font-display text-2xl md:text-3xl uppercase font-black text-foreground">
                  {station.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                  {station.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-16 flex justify-center">
          <Button variant="comic" size="comic" asChild>
            <a href="/manifesto">Leggi il nostro manifesto</a>
          </Button>
        </div>
      </div>
    </section>
  );
};
