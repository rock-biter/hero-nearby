import { Mail } from "lucide-react";
import { socialLinks } from "@/lib/social";
import { PixelCharacter } from "./characters/PixelCharacter";
import { characters } from "./characters/spriteData";
import { SectionHeader } from "./SectionHeader";
import { Button } from "./ui/button";

export const Seguici = () => {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="mb-16">
          <SectionHeader title="SEGUICI" color="bg-green-700" />
        </div>

        <p className="text-foreground text-xl md:text-2xl mb-16 max-w-5xl leading-relaxed font-bold">
          Qua é dove ci puoi seguire per tutti gli aggiornamenti sul progetto e
          le varie attivitá che facciamo
        </p>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Newsletter Card */}
          <div className="bg-white border-4 border-black p-8 md:p-10 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3 text-black">
              <Mail className="w-7 h-7 md:w-10 md:h-10" strokeWidth={3} />
              <h3 className="font-display text-2xl md:text-4xl uppercase tracking-tight font-black">
                Newsletter
              </h3>
            </div>
            <p className="text-lg font-bold text-foreground">
              Aggiornamenti sul progetto, riflessioni sul digitale. Iscriviti
              per riceverli via email o leggili direttamente online.
            </p>
            <Button
              variant="comicGreen"
              size="comic"
              className="mt-auto"
              asChild
            >
              <a
                href="https://informaticidiquartiere.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail className="w-5 h-5" strokeWidth={3} />
                Iscriviti
              </a>
            </Button>
          </div>

          {/* YouTube Card */}
          <div className="bg-white relative border-4 border-black p-8 md:p-10 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3 text-black">
              <span className="w-7 h-7 md:w-10 md:h-10">
                {socialLinks.find((s) => s.label === "YouTube")?.icon}
              </span>
              <h3 className="font-display text-2xl md:text-4xl uppercase tracking-tight font-black">
                YouTube
              </h3>
            </div>
            <p className="text-lg font-bold text-foreground">
              Video dal territorio, workshop, riflessioni sul digitale.
            </p>
            <Button
              variant="comicGreen"
              size="comic"
              className="mt-auto"
              asChild
            >
              <a
                href="https://www.youtube.com/@informaticidiquartiere"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vai al canale
              </a>
            </Button>
            <div
              className="absolute z-10 hidden md:block"
              style={{
                right: `0`,
                bottom: "0",
                transform: `translate(-10%, calc(-${characters.blondeLaptop.seatLine}% + ${25}px))`,
              }}
            >
              <PixelCharacter characterId="blondeLaptop" flipped={false} />
            </div>
            <div
              className="absolute z-10 block md:hidden"
              style={{
                right: `0`,
                bottom: "0",
                transform: `translate(-10%, calc(-${characters.blondeLaptop.seatLine}% + ${21}px))`,
              }}
            >
              <PixelCharacter characterId="blondeLaptop" flipped={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
