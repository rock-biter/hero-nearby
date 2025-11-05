import { Calendar, Clock, Sparkles, Smartphone, Globe } from "lucide-react";

import ai from "@/assets/ai.png";
import app from "@/assets/app.png";
import react from "@/assets/react.png";
export const Workshops = () => {
  const oneDayWorkshops = [
    {
      title: "AI: Cos'è e Come Funziona",
      description:
        "Introduzione all'intelligenza artificiale, i suoi pericoli e l'etica nell'uso dell'AI.",
    },
    {
      title: "Come Usare l'AI per Imparare",
      description:
        "Strumenti e tecniche per sfruttare l'AI come supporto nello studio e nell'apprendimento.",
    },
    {
      title: "Lavorare da Programmatore",
      description:
        "Strumenti, contratti, freelancing: tutto quello che serve sapere per iniziare.",
    },
    {
      title: "Il Programmatore nel 2025",
      description:
        "Come lavora un developer oggi: metodologie, team, tecnologie e prospettive future.",
    },
  ];

  const threeDayWorkshops = [
    {
      title: "AI Deep Dive",
      logo: ai,
      icon: Sparkles,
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
      days: [
        "Introduzione a React e setup",
        "Componenti e gestione dello stato",
        "Librerie e deployment",
      ],
    },
  ];

  return (
    <section id="workshop" className="py-24 px-4  relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-comic text-6xl md:text-8xl text-black uppercase mb-6 transform tracking-wide">
            I WORKSHOP
          </h2>
          <p className="text-black/80 text-xl md:text-2xl max-w-3xl mx-auto">
            Proponiamo{" "}
            <span className="font-comic text-green-500 text-3xl">
              singole giornate
            </span>{" "}
            di approfondimento su AI e mondo della programmazione, ma anche
            corsi su{" "}
            <span className="font-comic text-3xl text-[#E91E63]">
              3 giornate
            </span>{" "}
            in cui andare a fondo e mettere in pratica quello che si impara.
          </p>
        </div>

        {/* Detailed workshop breakdown */}
        <div className="space-y-12">
          {/* One Day Workshops */}
          <div>
            <div className="bg-accent comic-border comic-shadow px-6 py-4 mb-8 transform -rotate-1 inline-block border-black">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-black" />
                <h3 className="font-comic text-3xl md:text-4xl tracking-wide uppercase text-black">
                  1-GIORNO
                </h3>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6 md:gap-8">
              {oneDayWorkshops.map((workshop, index) => (
                <div
                  key={index}
                  className="bg-white h-full comic-border comic-shadow p-6 transform hover:rotate-1 transition-all border-black"
                >
                  <div className="flex items-start gap-4">
                    <div>
                      <h4 className=" tracking-wide text-xl md:text-2xl mb-2">
                        {workshop.title}
                      </h4>
                      <p className="text-base text-gray-700">
                        {workshop.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Three Day Workshops */}
          <div>
            <div className="bg-[#E91E63] comic-border comic-shadow px-6 py-4 mb-8 transform rotate-1 inline-block border-black">
              <div className="flex items-center gap-3">
                <Calendar className="w-8 h-8 text-white" />
                <h3 className="font-comic text-3xl md:text-4xl tracking-wide uppercase text-white">
                  3-GIORNI
                </h3>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 md:gap-6">
              {threeDayWorkshops.map((workshop, index) => (
                <div
                  key={index}
                  className="bg-white comic-border comic-shadow transform hover:-rotate-1 transition-all border-black"
                >
                  <div className=" text-black px-6 py-4 flex flex-col items-start gap-3">
                    <img
                      src={workshop.logo}
                      alt={`${workshop.title} logo`}
                      className="w-32 h-32 object-contain"
                    />
                    <h4 className="font-comic text-4xl uppercase tracking-wide">
                      {workshop.title}
                    </h4>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3">
                      {workshop.days.map((day, dayIndex) => (
                        <li key={dayIndex} className="flex items-start gap-3">
                          <div className=" text-black w-fit h-8 px-2 flex items-center justify-center font-bold flex-shrink-0">
                            Giorno {dayIndex + 1}
                          </div>
                          <span className="text-sm pt-1">{day}</span>
                        </li>
                      ))}
                    </ul>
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
