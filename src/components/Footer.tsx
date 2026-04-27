import { Link } from "@tanstack/react-router";
import { useTranslation } from "@/i18n/context";
import { localePath } from "@/i18n/utils";
import { SECTION_IDS } from "@/lib/sections";
import { socialLinks } from "@/lib/social";
import logoImage from "/logo.webp";

export const Footer = ({ showGame = true }: { showGame?: boolean } = {}) => {
  const { locale, t } = useTranslation();
  const homePath = localePath("/", locale);
  const gamePath = localePath("/game", locale);
  const progressPath = localePath("/progress", locale);

  const footerLinks = [
    { label: t.footer.home, type: "section" as const, hash: SECTION_IDS.home },
    {
      label: t.footer.aboutUs,
      type: "section" as const,
      hash: SECTION_IDS.aboutUs,
    },
    {
      label: t.footer.workshops,
      type: "section" as const,
      hash: SECTION_IDS.workshops,
    },
    {
      label: t.footer.progress,
      type: "page" as const,
      to: progressPath,
    },
    { label: t.footer.videos, type: "section" as const, hash: SECTION_IDS.videos },
    {
      label: t.footer.contact,
      type: "section" as const,
      hash: SECTION_IDS.contact,
    },
  ];

  return (
    <footer className="pt-16 px-4 bg-foreground text-white relative overflow-hidden">
      {/* City grid pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="city-grid h-full w-full" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center">
          <img
            src={logoImage}
            alt="Informatici di Quartiere"
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="h-16 md:h-20 mx-auto mb-2 object-contain"
          />
          <p className="text-white/80 mb-8 text-lg">{t.footer.description}</p>

          {/* Navigation links - metro stops style */}
          <div className="flex justify-center gap-4 md:gap-8 flex-wrap mb-8">
            {footerLinks.map((link) => (
              link.type === "section" ? (
                <Link
                  key={link.hash}
                  to={homePath}
                  hash={link.hash}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium group"
                >
                  <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium group"
                >
                  <div className="w-2 h-2 rounded-full bg-white/50 group-hover:bg-white transition-colors" />
                  {link.label}
                </Link>
              )
            ))}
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
          <div className="py-8 border-t border-white/20">
            <p className="text-sm text-white/80">
              © {new Date().getFullYear()} {t.footer.copyright}
            </p>
          </div>
        </div>
      </div>
      {showGame && (
        <div
          style={{ backgroundImage: "url('/game-background.avif')" }}
          className="bg-cover bg-center h-[580px] md:h-[780px] relative -mx-4"
        >
          <Link
            to={gamePath}
            aria-label={t.footer.playGame}
            className="mx-auto absolute top-[72%] md:top-[72%] left-[60%] -translate-x-1/2 -translate-y-1/2 mb-8 block w-32 md:w-44 aspect-769/324 bg-contain bg-center bg-no-repeat transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-foreground"
            style={{
              backgroundImage: "url('/game/ui/play.png')",
              imageRendering: "pixelated",
            }}
          />
        </div>
      )}
    </footer>
  );
};
