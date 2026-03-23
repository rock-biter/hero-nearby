import { Mail } from "lucide-react";
import { Button } from "./ui/button";

export const Seguici = () => {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-4 mb-6">
            <div
              className="w-6 h-6 bg-secondary border-4 border-black"
              style={{ imageRendering: "pixelated" }}
            />
            <h2
              className="font-pixel text-2xl md:text-4xl text-foreground uppercase tracking-tight font-black"
              style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.1)" }}
            >
              SEGUICI
            </h2>
          </div>
          <div className="h-2 bg-secondary w-32 border-2 border-black" />
        </div>

        <p className="text-foreground text-xl md:text-2xl mb-16 max-w-5xl leading-relaxed font-bold">
          Raccontiamo il progetto in tempo reale — cosa facciamo, cosa
          impariamo, dove andiamo.
        </p>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Newsletter Card */}
          <div className="bg-white border-4 border-black p-8 md:p-10 flex flex-col gap-6 hover:translate-x-1 hover:translate-y-1 transition-transform">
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
              className="mt-auto bg-black hover:translate-x-1 hover:translate-y-1 text-white font-display text-xl px-8 py-6 border-4 border-black w-fit transition-all uppercase font-black"
              size="lg"
              asChild
            >
              <a
                href="https://informaticidiquartiere.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" strokeWidth={3} />
                Iscriviti
              </a>
            </Button>
          </div>

          {/* YouTube Card */}
          <div className="bg-white border-4 border-black p-8 md:p-10 flex flex-col gap-6 hover:translate-x-1 hover:translate-y-1 transition-transform">
            <div className="inline-flex items-center gap-3 text-black">
              <svg
                className="w-7 h-7 md:w-10 md:h-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <h3 className="font-display text-2xl md:text-4xl uppercase tracking-tight font-black">
                YouTube
              </h3>
            </div>
            <p className="text-lg font-bold text-foreground">
              Video dal territorio, workshop, riflessioni sul digitale.
            </p>
            <Button
              className="mt-auto bg-red-600/90 hover:translate-x-1 hover:translate-y-1 text-white font-display text-xl px-8 py-6 border-4 border-black w-fit transition-all uppercase font-black"
              size="lg"
              asChild
            >
              <a
                href="https://www.youtube.com/@informaticidiquartiere"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                Vai al canale
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
