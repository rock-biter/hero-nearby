import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

interface Workshop {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  seats: number;
}

const SecondWorkshops = () => {
  const workshops: Workshop[] = [
    {
      id: 1,
      title: "Tecniche Avanzate di Analisi",
      date: "15 Marzo 2025",
      time: "14:00 - 18:00",
      location: "Sala Blu - Centro Congressi",
      description: "Approfondisci metodologie innovative per l'analisi di sistemi complessi e la gestione di grandi volumi di informazioni.",
      category: "Avanzato",
      seats: 25
    },
    {
      id: 2,
      title: "Fondamenti di Progettazione Creativa",
      date: "22 Marzo 2025",
      time: "10:00 - 13:00",
      location: "Spazio Innovation Hub",
      description: "Esplora i principi base della progettazione moderna e impara a trasformare concetti astratti in soluzioni concrete.",
      category: "Principiante",
      seats: 30
    },
    {
      id: 3,
      title: "Strategie di Ottimizzazione",
      date: "5 Aprile 2025",
      time: "15:00 - 19:00",
      location: "Laboratorio Alpha",
      description: "Scopri come migliorare l'efficienza dei tuoi processi attraverso tecniche consolidate e strumenti all'avanguardia.",
      category: "Intermedio",
      seats: 20
    },
    {
      id: 4,
      title: "Workshop Collaborativo Intensivo",
      date: "12 Aprile 2025",
      time: "09:00 - 17:00",
      location: "Campus Digitale",
      description: "Una giornata completa dedicata alla collaborazione pratica su progetti reali, con sessioni interattive e feedback personalizzato.",
      category: "Tutti i livelli",
      seats: 40
    },
    {
      id: 5,
      title: "Metodologie Agili in Pratica",
      date: "20 Aprile 2025",
      time: "14:30 - 17:30",
      location: "Coworking Centrale",
      description: "Implementa approcci flessibili e iterativi per gestire progetti complessi con maggiore efficacia e adattabilità.",
      category: "Intermedio",
      seats: 28
    },
    {
      id: 6,
      title: "Innovazione e Pensiero Laterale",
      date: "3 Maggio 2025",
      time: "10:30 - 14:30",
      location: "Creative Space",
      description: "Sviluppa competenze nel problem solving creativo e nell'identificazione di soluzioni non convenzionali.",
      category: "Avanzato",
      seats: 22
    }
  ];

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      "Principiante": "bg-green-100 text-green-800",
      "Intermedio": "bg-blue-100 text-blue-800",
      "Avanzato": "bg-purple-100 text-purple-800",
      "Tutti i livelli": "bg-orange-100 text-orange-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Prossimi Eventi Formativi
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Partecipa ai nostri incontri pratici per ampliare le tue competenze e connetterti con professionisti del settore.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workshops.map((workshop) => (
            <div
              key={workshop.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(workshop.category)}`}>
                    {workshop.category}
                  </span>
                  <span className="text-sm text-gray-500 font-medium">
                    {workshop.seats} posti
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {workshop.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {workshop.description}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-700">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    <span className="text-sm">{workshop.date}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Clock className="w-4 h-4 mr-2 text-primary" />
                    <span className="text-sm">{workshop.time}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <MapPin className="w-4 h-4 mr-2 text-primary" />
                    <span className="text-sm">{workshop.location}</span>
                  </div>
                </div>

                <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center group">
                  Iscriviti Ora
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300">
            Visualizza Tutti gli Eventi
          </button>
        </div>
      </div>
    </section>
  );
};

export default SecondWorkshops;
