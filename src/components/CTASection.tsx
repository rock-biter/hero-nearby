import { Button } from "./ui/button";
import { GraduationCap, Code2, Mail } from "lucide-react";

export const CTASection = () => {
  return (
    <section id="contatti" className="py-24 px-4 relative overflow-hidden ">
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-4 mb-6">
            <div
              className="w-6 h-6 bg-red-600/90 border-4 border-black"
              style={{ imageRendering: "pixelated" }}
            />
            <h2
              className="font-pixel text-2xl md:text-4xl text-black uppercase tracking-tight font-black"
              style={{ textShadow: "6px 6px 0px rgba(0,0,0,0.1)" }}
            >
              CONTATTACI
            </h2>
          </div>
          <div className="h-2 bg-red-600/90  w-32 border-2 border-black" />
        </div>

        {/* Contact cards - two separate cards */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 gap-8">
            {/* Schools/Teachers Card */}
            <div className="bg-white border-8 border-black p-8 md:p-10 space-y-6">
              <div className="inline-flex items-center gap-3  text-black ">
                <GraduationCap
                  className="w-7 h-7 md:w-10 md:h-10"
                  strokeWidth={3}
                />
                <h3 className="font-display text-2xl md:text-5xl uppercase tracking-tight font-black">
                  PER SCUOLE, COMUNI E ASSOCIAZIONI
                </h3>
              </div>

              <p className="text-lg font-bold text-foreground">
                Professori, presidi, amministratori, referenti di associazioni:
                contattateci per portare i workshop nel vostro contesto.
                <br />
                <br />
                Sei uno studente? Scrivici per portarci nella tua scuola.
              </p>

              <Button
                className="bg-red-600/90 hover:translate-x-1 hover:translate-y-1 text-white font-display text-xl px-8 py-6 border-4 border-black w-fit transition-all uppercase font-black"
                size="lg"
                asChild
              >
                <a
                  href="mailto:informaticidiquartiere@gmail.com"
                  className="flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" strokeWidth={3} />
                  Contattaci
                </a>
              </Button>
            </div>

            {/* Developers Card */}
            <div className="bg-white border-8 border-black p-8 md:p-10 space-y-6">
              <div className="inline-flex items-center gap-3  text-black ">
                <Code2 className="w-7 h-7 md:w-10 md:h-10" strokeWidth={3} />
                <div>
                  <h3 className="font-display text-2xl md:text-5xl uppercase tracking-tight font-black">
                    UNISCITI A NOI
                  </h3>
                  <p className="text-sm md:text-base font-semibold text-foreground/70 mt-1">
                    Developer, sistemisti e professionisti tech
                  </p>
                </div>
              </div>
              <p className="text-lg font-bold text-foreground">
                Vuoi avere un impatto reale con le tue competenze? Unisciti a
                noi.
              </p>
              <Button
                className="bg-black hover:translate-x-1 hover:translate-y-1 text-white font-display text-xl px-8 py-6 border-4 border-black w-fit transition-all uppercase font-black"
                size="lg"
                asChild
              >
                <a
                  href="mailto:informaticidiquartiere@gmail.com"
                  className="flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" strokeWidth={3} />
                  Unisciti a noi
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
