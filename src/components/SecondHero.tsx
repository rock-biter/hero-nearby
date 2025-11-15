import MetroMap from "./MetroMap";

const SecondHero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
      {/* Metro Map Background */}
      <div className="absolute inset-0 opacity-30">
        <MetroMap />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Esplora Nuove Dimensioni
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            Un viaggio attraverso l'innovazione e la creatività. Scopri come trasformare le tue idee in realtà attraverso strumenti all'avanguardia e metodologie consolidate.
          </p>
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
            Scopri di Più
          </button>
        </div>
      </div>
    </section>
  );
};

export default SecondHero;
