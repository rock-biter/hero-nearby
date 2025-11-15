import { Navigation } from "@/components/Navigation";
import { Map } from "@/components/Map";
import { Footer } from "@/components/Footer";

const Manifesto = () => {
  return (
    <main className="min-h-screen relative">
      {/* Hero Section */}
      <section
        id="manifesto-hero"
        className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden to-muted bg-[#cfebfb]"
      >
        <Navigation />

        {/* Map background */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center pointer-events-none overflow-hidden opacity-100">
          <Map />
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
          {/* Manifesto */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-foreground uppercase tracking-tight font-black mb-6">
              Manifesto
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Siamo programmatori, sistemisti, nerd e curiosi di tecnologia.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Viviamo ogni giorno immersi nel digitale, ma crediamo che il suo
              vero valore nasca quando tocca la vita reale delle persone.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Le competenze non devono restare chiuse nella nostra bolla: devono
              servire a qualcosa di concreto, devono migliorare il mondo intorno
              a noi.
            </p>
          </div>

          {/* Il problema */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-foreground uppercase tracking-tight font-black mb-6">
              Il problema
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              La tecnologia va sempre più veloce, soprattutto ora con la
              rivoluzione portata dall'intelligenza artificiale.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Ma mentre tutto si trasforma, molti restano indietro.
            </p>
            <ul className="list-none space-y-3 ml-4">
              <li className="text-foreground text-lg md:text-xl leading-relaxed">
                <span className="text-primary font-bold">→</span> Gli studenti
                imparano tecnologie vecchie di dieci o vent'anni.
              </li>
              <li className="text-foreground text-lg md:text-xl leading-relaxed">
                <span className="text-primary font-bold">→</span> Una persona si
                trova a vedere un video senza capire se sia vero o fake.
              </li>
              <li className="text-foreground text-lg md:text-xl leading-relaxed">
                <span className="text-primary font-bold">→</span> Gli anziani
                sono costretti a usare strumenti che non capiscono.
              </li>
              <li className="text-foreground text-lg md:text-xl leading-relaxed">
                <span className="text-primary font-bold">→</span> Le
                associazioni che aiutano concretamente il territorio non hanno
                le risorse o le competenze per farlo anche online.
              </li>
            </ul>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mt-4">
              E chi potrebbe aiutarle, noi sviluppatori, nella maggior parte dei
              casi lavora per aziende lontane, su progetti di cui spesso ignora
              l'impatto.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mt-4">
              E anche quando condividiamo quello che impariamo, lo facciamo
              all'interno della nostra bolla tech.
            </p>
          </div>

          {/* La nostra missione */}
          <div className="mb-12 ">
            <h2 className="font-display text-3xl md:text-5xl text-black uppercase tracking-tight font-black mb-6">
              La nostra missione
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Vogliamo cambiare questa distanza.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Vogliamo riportare i programmatori nei quartieri, nel mondo reale.
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              Creare ponti tra chi costruisce la tecnologia e chi ne subisce gli
              effetti senza comprenderla.
            </p>
            <ul className="list-none space-y-3 ml-4">
              <li className="text-foreground text-lg md:text-xl leading-relaxed">
                <span className="text-primary font-bold">→</span> Portare nelle
                scuole persone che lavorano davvero con l'intelligenza
                artificiale.
              </li>
              <li className="text-foreground text-lg md:text-xl leading-relaxed">
                <span className="text-primary font-bold">→</span> Aiutare le
                comunità a difendersi dai video falsi, dalle truffe vocali,
                dall'ignoranza digitale.
              </li>
              <li className="text-foreground text-lg md:text-xl leading-relaxed">
                <span className="text-primary font-bold">→</span> Far sì che
                chiunque possa capire, scegliere e usare la tecnologia in modo
                consapevole.
              </li>
            </ul>
          </div>

          {/* Come lo facciamo */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-foreground uppercase tracking-tight font-black mb-6">
              Come lo facciamo
            </h2>

            <div className="mb-8">
              <h3 className="font-display text-2xl md:text-3xl text-black uppercase font-black mb-4">
                Per i nostri soci
              </h3>
              <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
                Creiamo un luogo dove sviluppatori e professionisti del digitale
                possano crescere insieme, studiare nuove tecnologie, scambiarsi
                competenze e costruire progetti utili.
              </p>
              <p className="text-foreground text-lg md:text-xl leading-relaxed">
                Li aiutiamo a superare la burocrazia necessaria per collaborare
                con enti pubblici, a lavorare in team, a trasformare la
                conoscenza in impatto concreto.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="font-display text-2xl md:text-3xl text-black uppercase font-black mb-4">
                Per la comunità
              </h3>
              <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
                Portiamo la competenza digitale dove serve: nelle scuole, nei
                comuni, nelle associazioni, tra artigiani e piccoli
                imprenditori.
              </p>
              <ul className="list-none space-y-3 ml-4">
                <li className="text-foreground text-lg md:text-xl leading-relaxed">
                  <span className="text-secondary font-bold">→</span>{" "}
                  Organizziamo workshop accessibili sull'intelligenza
                  artificiale e le tecnologie emergenti.
                </li>
                <li className="text-foreground text-lg md:text-xl leading-relaxed">
                  <span className="text-secondary font-bold">→</span> Formiamo
                  insegnanti che vogliono aggiornare la didattica.
                </li>
                <li className="text-foreground text-lg md:text-xl leading-relaxed">
                  <span className="text-secondary font-bold">→</span> Offriamo
                  supporto pratico a chi vuole usare il digitale per lavorare
                  meglio o comunicare in modo più efficace.
                </li>
                <li className="text-foreground text-lg md:text-xl leading-relaxed">
                  <span className="text-secondary font-bold">→</span> Creiamo
                  eventi pubblici per parlare insieme di tecnologia e futuro.
                </li>
              </ul>
            </div>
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
                  digitale. Chi vuole capire, merita qualcuno che lo aiuti a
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
                  Community-driven
                </h3>
                <p className="text-foreground text-lg md:text-xl leading-relaxed">
                  Nessun guru, nessuna gerarchia. Solo persone che imparano
                  insieme e mettono in comune quello che sanno.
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
            <a
              href="/"
              className="font-display text-xl md:text-2xl uppercase bg-primary text-white px-8 py-4 border-4 border-black hover:translate-x-1 hover:translate-y-1 transition-transform font-black"
            >
              Torna alla home
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Manifesto;
