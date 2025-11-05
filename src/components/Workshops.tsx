import { Calendar, Clock } from "lucide-react";

export const Workshops = () => {
  const oneDayWorkshops = [
    {
      title: "AI: Cos'è e Come Funziona",
      description: "Introduzione all'intelligenza artificiale, i suoi pericoli e l'etica nell'uso dell'AI.",
    },
    {
      title: "Come Usare l'AI per Imparare",
      description: "Strumenti e tecniche per sfruttare l'AI come supporto nello studio e nell'apprendimento.",
    },
    {
      title: "Lavorare da Programmatore",
      description: "Strumenti, contratti, freelancing: tutto quello che serve sapere per iniziare.",
    },
    {
      title: "Il Programmatore nel 2025",
      description: "Come lavora un developer oggi: metodologie, team, tecnologie e prospettive future.",
    },
  ];

  const threeDayWorkshops = [
    {
      title: "AI Deep Dive",
      days: [
        "Giorno 1: Cos'è e come funziona - Pericoli e etica",
        "Giorno 2: Esempi pratici per studenti - Tools essenziali",
        "Giorno 3: AI nel lavoro - Coding con AI",
      ],
    },
    {
      title: "Creare un'App Mobile da Zero",
      days: [
        "Giorno 1: Introduzione e setup ambiente di sviluppo",
        "Giorno 2: Esempi pratici e best practices",
        "Giorno 3: Sviluppo di un'app completa",
      ],
    },
    {
      title: "Sviluppo Web con React",
      days: [
        "Giorno 1: Introduzione a React e setup",
        "Giorno 2: Componenti e gestione dello stato",
        "Giorno 3: Librerie e deployment",
      ],
    },
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-comic text-5xl md:text-6xl text-secondary uppercase mb-4 transform skew-x-3">
            Cosa Facciamo
          </h2>
          <div className="w-32 h-2 bg-accent mx-auto transform -rotate-1" />
        </div>

        {/* One Day Workshops */}
        <div className="mb-20">
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="bg-primary comic-shadow px-6 py-3 transform -rotate-2">
              <div className="flex items-center gap-2 text-primary-foreground">
                <Clock className="w-6 h-6" />
                <h3 className="font-comic text-3xl uppercase">Workshop di 1 Giorno</h3>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {oneDayWorkshops.map((workshop, index) => (
              <div
                key={index}
                className="comic-panel bg-card hover:scale-105 transition-transform"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-accent text-accent-foreground font-comic text-2xl w-10 h-10 flex items-center justify-center rounded-full comic-shadow flex-shrink-0">
                    {index + 1}
                  </div>
                  <h4 className="font-bold text-xl pt-1">{workshop.title}</h4>
                </div>
                <p className="text-muted-foreground ml-13">{workshop.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Three Day Workshops */}
        <div>
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="bg-secondary comic-shadow px-6 py-3 transform rotate-2">
              <div className="flex items-center gap-2 text-secondary-foreground">
                <Calendar className="w-6 h-6" />
                <h3 className="font-comic text-3xl uppercase">Workshop di 3 Giorni</h3>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {threeDayWorkshops.map((workshop, index) => (
              <div
                key={index}
                className="comic-panel bg-card hover:scale-105 transition-transform"
              >
                <div className="bg-secondary text-secondary-foreground font-comic text-xl px-4 py-2 mb-4 text-center transform -rotate-1">
                  {workshop.title}
                </div>
                <ul className="space-y-3">
                  {workshop.days.map((day, dayIndex) => (
                    <li key={dayIndex} className="flex items-start gap-2">
                      <div className="bg-accent w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold flex-shrink-0 mt-0.5">
                        {dayIndex + 1}
                      </div>
                      <span className="text-sm leading-tight">{day}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
