export const Footer = () => {
  return (
    <footer className="py-16 px-4 bg-foreground text-white relative overflow-hidden">
      {/* City grid pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="city-grid h-full w-full" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center">
          {/* Metro line indicator */}
          <div className="flex justify-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <div className="w-3 h-3 rounded-full bg-accent" />
            <div
              className="w-3 h-3 rounded-full"
              style={{ background: "hsl(var(--green))" }}
            />
          </div>

          <h3 className="font-display text-3xl md:text-4xl mb-2 uppercase tracking-tight">
            Developers di Quartiere
          </h3>
          <p className="text-white/80 mb-8 text-lg">
            Portiamo l'educazione tech direttamente nelle scuole e nella
            comunità.
          </p>

          {/* Navigation links - metro stops style */}
          <div className="flex justify-center gap-4 md:gap-8 flex-wrap mb-8">
            <a
              href="#home"
              className="inline-flex items-center gap-2 hover:text-primary transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
              Home
            </a>
            <a
              href="#chi-siamo"
              className="inline-flex items-center gap-2 hover:text-secondary transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-secondary/50 group-hover:bg-secondary transition-colors" />
              Chi Siamo
            </a>
            <a
              href="#workshop"
              className="inline-flex items-center gap-2 hover:text-accent transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-accent/50 group-hover:bg-accent transition-colors" />
              Workshop
            </a>
            <a
              href="#contatti"
              className="inline-flex items-center gap-2 group transition-colors font-medium"
              style={{ color: "inherit" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "hsl(var(--green))")
              }
              onMouseLeave={(e) => (e.currentTarget.style.color = "inherit")}
            >
              <div
                className="w-2 h-2 rounded-full transition-colors"
                style={{ background: "hsl(var(--green) / 0.5)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "hsl(var(--green))")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "hsl(var(--green) / 0.5)")
                }
              />
              Contatti
            </a>
          </div>

          {/* Bottom copyright */}
          <div className="pt-8 border-t border-white/20">
            <p className="text-sm text-white/60">
              © {new Date().getFullYear()} Developers di Quartiere. Con passione
              per l'educazione tech.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
