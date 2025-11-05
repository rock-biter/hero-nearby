import { Heart, Lightbulb, Gift } from "lucide-react";

export const ChiSiamo = () => {
  return (
    <section id="chi-siamo" className="relative overflow-hidden  py-24 px-4">
      {/* Halftone pattern overlay */}
      <div className="absolute inset-0 top-8 w-72 h-64 halftone-yellow pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Editorial-style header */}
        <div className="mb-16">
          <h2 className="font-comic text-6xl md:text-8xl text-black uppercase mb-6 leading-tight transform -skew-x-2">
            CHI SIAMO
          </h2>
          <div className="h-3 bg-black w-48 transform -rotate-1" />
        </div>
        <p className="text-black text-xl md:text-2xl py-8 pb-16">
          Siamo un'associazione di{" "}
          <span className="font-comic text-blue-600 text-3xl">
            sviluppatori
          </span>{" "}
          appassionati di tecnologia e innovazione. Crediamo nel potere del{" "}
          <span className="font-comic text-3xl text-[#E91E63]">coding</span> e
          dell'intelligenza artificiale per trasformare il futuro, e siamo qui
          per condividerlo con le nuove generazioni.
        </p>

        {/* Main content grid - editorial style */}
        <div className="grid md:grid-cols-3 gap-12 items-start">
          <div className=" text-black comic-border comic-shadow p-6 border-black transform -rotate-1">
            <div className="flex items-start gap-4">
              <Heart className="w-12 h-12 flex-shrink-0 text-red-500" />
              <div>
                <h3 className="font-comic tracking-wide text-3xl uppercase mb-2">
                  IMPATTO REALE
                </h3>
                <p className="text-lg">
                  Developer che vogliono avere un impatto concreto sulla
                  prossima generazione.
                </p>
              </div>
            </div>
          </div>

          {/* Value 2 - Blue */}
          <div className=" text-black comic-border comic-shadow p-6 border-black transform rotate-1">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-12 h-12 flex-shrink-0 text-blue-500" />
              <div>
                <h3 className="font-comic text-3xl tracking-wide uppercase mb-2">
                  DIVULGAZIONE
                </h3>
                <p className="text-lg">
                  Condividiamo tech knowledge in modo accessibile. No BS. Just
                  code.
                </p>
              </div>
            </div>
          </div>

          {/* Value 3 - Black */}
          <div className=" text-black comic-border comic-shadow p-6 border-black transform -rotate-1">
            <div className="flex items-start gap-4">
              <Gift className="w-12 h-12 flex-shrink-0 text-green-500" />
              <div>
                <h3 className="font-comic text-3xl tracking-wide uppercase mb-2">
                  NO PROFIT
                </h3>
                <p className="text-lg">
                  Zero profit. Zero costi. Solo passione per l'insegnamento e la
                  tecnologia.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom tagline
        <div className="mt-16 text-center">
          <p className="font-comic text-4xl md:text-5xl text-black uppercase transform skew-x-2">
            Join our movement. Seriously.
          </p>
        </div> */}
      </div>
    </section>
  );
};
