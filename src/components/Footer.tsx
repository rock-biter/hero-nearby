export const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t-4 border-foreground bg-card">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <h3 className="font-comic text-3xl text-primary mb-4 uppercase">
            Amichevoli Developer di Quartiere
          </h3>
          <p className="text-muted-foreground mb-6">
            Coding e AI nelle scuole. 100% gratuito, 100% no profit.
          </p>
          <div className="flex justify-center gap-6 flex-wrap text-sm">
            <a href="#manifesto" className="hover:text-primary transition-colors font-semibold">
              Manifesto
            </a>
            <a href="#chi-siamo" className="hover:text-primary transition-colors font-semibold">
              Chi Siamo
            </a>
            <a href="#workshop" className="hover:text-primary transition-colors font-semibold">
              Workshop
            </a>
            <a href="#contatti" className="hover:text-primary transition-colors font-semibold">
              Contatti
            </a>
          </div>
          <div className="mt-8 pt-8 border-t-2 border-muted">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Amichevoli Developer di Quartiere. Con ❤️ per l'educazione tech.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
