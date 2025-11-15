import { Calendar, Clock, Sparkles, Smartphone, Globe } from "lucide-react";

import ai from "@/assets/ai.png";
import app from "@/assets/mobile.png";
import react from "@/assets/react.png";

export const Workshops = () => {
  const oneDayWorkshops = [
    {
      title: "AI: Cos'è e Come Funziona",
      description:
        "Introduzione all'intelligenza artificiale, i suoi pericoli e l'etica nell'uso dell'AI.",
      line: "metro-line-purple",
    },
    {
      title: "Imparare con l'AI",
      description:
        "Strumenti e tecniche per sfruttare l'AI come supporto nello studio e nell'apprendimento.",
      line: "metro-line-blue",
    },
    {
      title: "Lavorare da Programmatore",
      description:
        "Strumenti, contratti, freelancing: tutto quello che serve sapere per iniziare.",
      line: "metro-line-orange",
    },
    {
      title: "Il Programmatore nel 2025",
      description:
        "Come lavora un developer oggi: metodologie, team, tecnologie e prospettive future.",
      line: "metro-line-green",
    },
  ];

  const threeDayWorkshops = [
    {
      title: "AI da zero",
      logo: ai,
      icon: Sparkles,
      line: "metro-line-purple",
      days: [
        "Cos'è e come funziona - Pericoli e etica",
        "Esempi pratici per studenti - Tools essenziali",
        "AI nel lavoro - Coding con AI",
      ],
    },
    {
      title: "Creare un'App Mobile",
      logo: app,
      icon: Smartphone,
      line: "metro-line-orange",
      days: [
        "Introduzione e setup ambiente di sviluppo",
        "Esempi pratici e best practices",
        "Sviluppo di un'app completa",
      ],
    },
    {
      title: "Sviluppo Web con React",
      logo: react,
      icon: Globe,
      line: "metro-line-blue",
      days: [
        "Introduzione a React e setup",
        "Componenti e gestione dello stato",
        "Librerie e deployment",
      ],
    },
  ];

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
              className="font-display text-5xl md:text-7xl text-foreground uppercase tracking-tight font-black"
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
            di approfondimento su AI e mondo della programmazione, ma anche
            workshop su{" "}
            <span className="font-display text-3xl text-primary bg-primary/10 px-2 py-1 ">
              3 GIORNATE
            </span>{" "}
            in cui andare a fondo e mettere in pratica quello che si impara.
          </p>
        </div>

        {/* Detailed workshop breakdown */}
        <div className="space-y-16">
          {/* One Day Workshops - Express Line */}
          <div>
            <div className="inline-flex items-center gap-3 bg-accent text-foreground px-6 py-4 border-4 border-black mb-8">
              <Clock className="w-8 h-8" strokeWidth={3} />
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight font-black">
                WORKSHOP DI UN GIORNO
              </h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {oneDayWorkshops.map((workshop, index) => (
                <div
                  key={index}
                  className="bg-background border-4 border-black p-6 hover:translate-x-1 hover:translate-y-1 transition-transform"
                >
                  <h4 className="font-display text-xl md:text-2xl mb-3 text-foreground font-black uppercase">
                    {workshop.title}
                  </h4>
                  <p className="text-sm text-foreground/90 leading-relaxed font-semibold">
                    {workshop.description}
                  </p>
                  <div className="mt-4 pt-4 border-t-2 border-black flex items-center gap-2">
                    <Clock
                      className="w-4 h-4 text-foreground"
                      strokeWidth={3}
                    />
                    <span className="text-xs text-foreground font-bold">
                      1 giornata
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-3 bg-primary text-white px-6 py-4 border-4 border-black mb-8">
              <Calendar className="w-8 h-8" strokeWidth={3} />
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight font-black">
                WORKSHOP DI 3 GIORNATE
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {threeDayWorkshops.map((workshop, index) => (
                <div
                  key={index}
                  className="bg-background border-4 border-black p-6 hover:translate-x-1 hover:translate-y-1 transition-transform"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <img
                      src={workshop.logo}
                      alt={`${workshop.title} logo`}
                      className="w-8 h-8 object-contain   bg-transparent"
                      style={{ imageRendering: "pixelated" }}
                    />
                    <h4 className="font-display text-2xl md:text-4xl uppercase text-foreground font-black">
                      {workshop.title}
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {workshop.days.map((day, dayIndex) => (
                      <div
                        key={dayIndex}
                        className="border-l-4 border-black pl-4 py-2"
                      >
                        <div className="font-black text-sm text-foreground mb-1 uppercase">
                          Giorno {dayIndex + 1}
                        </div>
                        <p className="text-sm text-foreground/90 leading-relaxed font-semibold">
                          {day}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
