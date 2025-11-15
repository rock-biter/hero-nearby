import { Users, Target, Lightbulb, Heart } from "lucide-react";

const SecondChiSiamo = () => {
  const features = [
    {
      icon: <Users className="w-12 h-12 text-primary" />,
      title: "Comunità Dinamica",
      description: "Un gruppo di professionisti appassionati che condividono esperienze e conoscenze per crescere insieme."
    },
    {
      icon: <Target className="w-12 h-12 text-secondary" />,
      title: "Obiettivi Chiari",
      description: "Focalizzazione su risultati misurabili e percorsi strutturati per raggiungere traguardi significativi."
    },
    {
      icon: <Lightbulb className="w-12 h-12 text-accent" />,
      title: "Innovazione Continua",
      description: "Esplorazione costante di nuove metodologie e approcci per rimanere all'avanguardia."
    },
    {
      icon: <Heart className="w-12 h-12 text-primary" />,
      title: "Passione Autentica",
      description: "Dedizione genuina per ciò che facciamo e per le persone con cui collaboriamo ogni giorno."
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            La Nostra Essenza
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Siamo un collettivo di menti curiose e creative, unite dalla voglia di fare la differenza attraverso l'eccellenza e la collaborazione.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
              Perché Scegliere Noi
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Offriamo un ambiente stimolante dove le idee prendono forma e i progetti diventano realtà. Con un approccio pratico e orientato ai risultati, creiamo valore tangibile per tutti i partecipanti.
            </p>
            <ul className="text-left inline-block text-gray-700 space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Metodologie testate e validate sul campo
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-secondary rounded-full mr-3"></span>
                Network professionale in continua espansione
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                Supporto costante e risorse sempre disponibili
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Eventi regolari e opportunità di crescita
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondChiSiamo;
