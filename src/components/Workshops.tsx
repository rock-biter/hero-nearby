import { Calendar, Clock, Sparkles } from "lucide-react";

import ai from "@/assets/ai.png";

export const Workshops = () => {
  const oneDayWorkshops = [
    {
      title: "L'AI spiegata semplice",
      description:
        "Cos'è davvero l'intelligenza artificiale, come funziona e dove la incontriamo ogni giorno. Un workshop pratico per capire senza bisogno di sapere programmare.",
    },
    {
      title: "Studiare e lavorare con l'AI",
      description:
        "Strumenti e tecniche per usare l'AI come supporto nello studio e nel lavoro. Come sfruttarla senza perdere la capacità di pensare con la propria testa.",
    },
    {
      title: "Come sta cambiando il mondo",
      description:
        "Deepfake, automazione, notizie false, nuovi lavori. Un'ora per capire cosa sta succedendo davvero e come orientarsi.",
    },
  ];

  const threeDayWorkshop = {
    title: "Intelligenza Artificiale da Zero",
    logo: ai,
    icon: Sparkles,
    subtitle:
      "Un percorso formativo intensivo per chi vuole capire l'AI dall'interno, non solo usarla. Nessun prerequisito richiesto.",
    days: [
      {
        label: "Capire",
        description:
          "Cos'è davvero l'intelligenza artificiale, cosa può e cosa non può fare. Sfatiamo i miti, esploriamo i casi reali.",
      },
      {
        label: "Sperimentare",
        description:
          "Mani sulla tastiera. Prompt engineering, tools AI applicati allo studio e al lavoro, esempi pratici su casi concreti.",
      },
      {
        label: "Costruire",
        description:
          "Un piccolo progetto reale con il supporto dell'AI. Come un developer usa l'AI oggi per lavorare meglio e più velocemente.",
      },
    ],
  };

  return (
    <section
      id="workshop"
      className="py-24 px-4 relative overflow-hidden bg-muted"
    >
      {/* City grid pattern */}
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <div className="city-grid h-full w-full" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-4 mb-6">
            <div
              className="w-6 h-6 bg-primary border-4 border-black"
              style={{ imageRendering: "pixelated" }}
            />
            <h2
              className="font-pixel text-2xl md:text-4xl text-foreground uppercase tracking-tight font-black"
              style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.1)" }}
            >
              I WORKSHOP
            </h2>
          </div>
          <div className="h-2 bg-primary w-32 border-2 border-black mb-8" />
          <p className="text-foreground text-xl md:text-2xl max-w-5xl leading-relaxed font-bold">
            Proponiamo{" "}
            <span className="font-display text-green-500 text-3xl bg-green-500/10 px-2 py-1">
              SINGOLE GIORNATE
            </span>{" "}
            su AI e tecnologia per scuole, comuni e associazioni. Per chi vuole
            andare più a fondo, un percorso strutturato di{" "}
            <span className="font-display text-3xl text-primary bg-primary/10 px-2 py-1 ">
              3 GIORNI
            </span>
            .
          </p>
        </div>

        {/* Detailed workshop breakdown */}
        <div className="space-y-16">
          {/* One Day Workshops */}
          <div>
            <div className="inline-flex items-center gap-3 bg-accent text-foreground px-6 py-4 border-4 border-black mb-8">
              <Clock className="w-8 h-8" strokeWidth={3} />
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight font-black">
                1 GIORNO
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {oneDayWorkshops.map((workshop, index) => (
                <div
                  key={index}
                  className="bg-background border-4 border-black p-6 hover:translate-x-1 hover:translate-y-1 transition-transform"
                >
                  <p className="text-xl md:text-2xl mb-3 text-foreground font-black uppercase">
                    {workshop.title}
                  </p>
                  <p className="text-sm text-foreground/90 leading-relaxed font-semibold">
                    {workshop.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Three Day Workshop */}
          <div>
            <div className="inline-flex items-center gap-3 bg-red-600/90 text-white px-6 py-4 border-4 border-black mb-8">
              <Calendar className="w-8 h-8" strokeWidth={3} />
              <h3 className="font-display text-3xl md:text-4xl uppercase font-black">
                PERCORSO 3 GIORNI
              </h3>
            </div>

            <div className="max-w-3xl">
              <div className="bg-background border-4 border-black p-6 hover:translate-x-1 hover:translate-y-1 transition-transform">
                <div className="flex items-center gap-2 mb-4">
                  <img
                    src={threeDayWorkshop.logo}
                    alt={`${threeDayWorkshop.title} logo`}
                    className="w-8 h-8 object-contain bg-transparent"
                    style={{ imageRendering: "pixelated" }}
                  />
                  <h4 className="font-display text-2xl md:text-4xl uppercase text-foreground font-black">
                    {threeDayWorkshop.title}
                  </h4>
                </div>

                <p className="text-foreground/90 leading-relaxed font-semibold mb-6">
                  {threeDayWorkshop.subtitle}
                </p>

                <div className="space-y-4">
                  {threeDayWorkshop.days.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className="border-l-4 border-black pl-4 py-2"
                    >
                      <div className="font-black text-foreground mb-1 uppercase">
                        Giorno {dayIndex + 1} — {day.label}
                      </div>
                      <p className="text-sm text-foreground/90 leading-relaxed font-semibold">
                        {day.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
