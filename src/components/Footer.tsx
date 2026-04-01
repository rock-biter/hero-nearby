import { Link } from "@tanstack/react-router";
import { socialLinks } from "@/lib/social";
import logoImage from "/logo.webp";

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

          <img
            src={logoImage}
            alt="Informatici di Quartiere"
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="h-16 md:h-20 mx-auto mb-2 object-contain"
          />
          <p className="text-white/80 mb-8 text-lg">
            Portiamo le competenze digitali dove servono, per un impatto
            concreto sul territorio.
          </p>

          {/* Navigation links - metro stops style */}
          <div className="flex justify-center gap-4 md:gap-8 flex-wrap mb-8">
            <Link
              to="/"
              hash="home"
              className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
              Home
            </Link>
            <Link
              to="/"
              hash="chi-siamo"
              className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
              Chi Siamo
            </Link>
            <Link
              to="/"
              hash="workshop"
              className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
              Workshop
            </Link>
            <Link
              to="/"
              hash="video"
              className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
              Video
            </Link>
            <Link
              to="/"
              hash="contatti"
              className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium group"
            >
              <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
              Contatti
            </Link>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-5 mb-8">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <span className="w-6 h-6 block">{social.icon}</span>
              </a>
            ))}
          </div>

          {/* Bottom copyright */}
          <div className="pt-8 border-t border-white/20">
            <p className="text-sm text-white/80">
              © {new Date().getFullYear()} Informatici di Quartiere. Con
              passione per l'educazione tech.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
