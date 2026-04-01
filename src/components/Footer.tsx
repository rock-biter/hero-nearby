import { Link } from "@tanstack/react-router";
import logoImage from "/logo.jpeg";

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
            <a
              href="https://www.youtube.com/@informaticidiquartiere"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-primary transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/informaticidiquartiere"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@informaticidiquartiere"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-primary transition-colors"
              aria-label="TikTok"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>
            <a
              href="https://informaticidiquartiere.substack.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-primary transition-colors"
              aria-label="Substack"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
              </svg>
            </a>
            <a
              href="https://t.me/informaticidiquartiere"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-primary transition-colors"
              aria-label="Telegram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
          </div>

          {/* Bottom copyright */}
          <div className="pt-8 border-t border-white/20">
            <p className="text-sm text-white/60">
              © {new Date().getFullYear()} Informatici di Quartiere. Con
              passione per l'educazione tech.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
