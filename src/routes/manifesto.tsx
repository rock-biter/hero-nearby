import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { MapView } from "@/components/Map";
import { Navigation } from "@/components/Navigation";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/manifesto")({
  head: () => ({
    ...seo({
      title: "Il nostro Manifesto | Informatici di Quartiere",
      description:
        "I principi e valori che guidano la nostra mission di educazione digitale sul territorio.",
      canonical: "/manifesto",
    }),
  }),
  component: ManifestoPage,
});

function ManifestoPage() {
  return (
    <main id="main-content" className="min-h-screen relative">
      {/* Hero Section */}
      <section
        id="manifesto-hero"
        className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden to-muted bg-[#cfebfb]"
      >
        <Navigation />

        {/* Map background */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center pointer-events-none overflow-hidden opacity-100">
          <MapView />
        </div>

        {/* Title */}
        <div className="-mt-24">
          <h1 className="font-display text-4xl md:text-6xl lg:text-9xl text-black uppercase leading-none relative z-10 px-4 text-center">
            MANIFESTO
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative py-16 md:py-24 px-4 bg-background">
        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Intro */}
          <div className="mb-12">
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Siamo developers, sistemisti, nerd e curiosi di tecnologia.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed">
              Viviamo ogni giorno immersi nel digitale, ma crediamo che il suo
              vero valore nasca quando tocca la vita reale delle persone. Le
              competenze non devono restare chiuse nella nostra bolla: devono
              servire a qualcosa di concreto.
            </p>
          </div>

          {/* Il problema */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-foreground uppercase tracking-tight font-black mb-6">
              Il problema
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              La tecnologia va sempre più veloce. Ma mentre tutto si trasforma,
              molti restano indietro.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Gli studenti imparano tecnologie vecchie di dieci o vent'anni. Una
              persona non riesce a capire se un video sia vero o falso. Gli
              anziani usano strumenti che non comprendono. Le associazioni che
              aiutano il territorio non hanno le competenze per farlo anche
              online.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              E chi potrebbe aiutarle — noi developers — lavora per aziende
              lontane, su progetti di cui spesso ignora l'impatto. Quando
              condividiamo quello che impariamo, lo facciamo all'interno della
              nostra bolla tech.
            </p>
          </div>

          {/* La nostra missione */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-black uppercase tracking-tight font-black mb-6">
              La nostra missione
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Vogliamo colmare questa distanza.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Portare i developers nei quartieri, nel mondo reale. Creare ponti
              tra chi costruisce la tecnologia e chi ne subisce gli effetti
              senza comprenderla.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Lo facciamo attraverso workshop nelle scuole, nei comuni e nelle
              associazioni locali — con i primi pilot già avviati. Portiamo
              professionisti che lavorano davvero con l'intelligenza artificiale
              a parlare con studenti, insegnanti e cittadini. Aiutiamo chiunque
              a capire, scegliere e usare la tecnologia in modo consapevole.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed">
              Siamo un'associazione no-profit del terzo settore. Il nostro
              obiettivo è costruire un modello in cui chi porta formazione nelle
              scuole e negli enti venga compensato per il lavoro svolto: non
              volontariato puro, ma impatto sostenibile.
            </p>
          </div>

          {/* I nostri principi */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-black uppercase tracking-tight font-black mb-8">
              I nostri principi
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground uppercase font-black mb-2">
                  Accessibilità prima di tutto
                </h3>
                <p className="text-foreground text-lg md:text-xl leading-relaxed">
                  Parliamo chiaro. Spieghiamo con esempi, non con termini
                  tecnici. Il successo si misura in comprensione, non in
                  complessità.
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground uppercase font-black mb-2">
                  Impatto locale, visione globale
                </h3>
                <p className="text-foreground text-lg md:text-xl leading-relaxed">
                  Lavoriamo con persone e territori reali, ma condividiamo
                  online tutto ciò che impariamo, perché altri possano
                  replicarlo.
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground uppercase font-black mb-2">
                  Nessuno escluso
                </h3>
                <p className="text-foreground text-lg md:text-xl leading-relaxed">
                  Non importa età, origine o livello di alfabetizzazione
                  digitale. Chi vuole capire merita qualcuno che lo aiuti a
                  farlo.
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground uppercase font-black mb-2">
                  Tecnologia con etica
                </h3>
                <p className="text-foreground text-lg md:text-xl leading-relaxed">
                  Raccontiamo la tecnologia nella sua interezza: potenzialità e
                  rischi, promesse e conseguenze.
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground uppercase font-black mb-2">
                  Competenze condivise
                </h3>
                <p className="text-foreground text-lg md:text-xl leading-relaxed">
                  Nessun esperto solitario. Persone che imparano insieme e
                  mettono in comune quello che sanno — con ruoli chiari e
                  responsabilità concrete.
                </p>
              </div>
            </div>
          </div>

          {/* Unisciti a noi */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-black uppercase tracking-tight font-black mb-6">
              Unisciti a noi
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Se lavori nella scuola, in un comune o in un'associazione e cerchi
              qualcuno che ti aiuti a capire la tecnologia che sta cambiando il
              mondo, siamo qui per questo.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed">
              Se sei un developer che vuole dare un senso diverso alle proprie
              competenze, se credi che spiegare sia importante quanto costruire,
              questa è la tua comunità.
            </p>
          </div>

          {/* Back to home button */}
          <div className="mt-16 flex justify-center">
            <Link
              to="/"
              className="font-display text-xl md:text-2xl uppercase bg-primary text-white px-8 py-4 border-4 border-black hover:translate-x-1 hover:translate-y-1 transition-transform font-black"
            >
              Torna alla home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
