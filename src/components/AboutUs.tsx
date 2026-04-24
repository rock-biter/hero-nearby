import { Link } from "@tanstack/react-router";
import divulgazioneImg from "@/assets/divulgazione.webp";
import impattoImg from "@/assets/impatto.webp";
import noprofitImg from "@/assets/noprofit.webp";
import { useTranslation } from "@/i18n/context";
import { localePath } from "@/i18n/utils";
import { SECTION_IDS } from "@/lib/sections";
import { SectionHeader } from "./SectionHeader";
import { Button } from "./ui/button";

const pillarImages = [impattoImg, divulgazioneImg, noprofitImg];

export const AboutUs = () => {
  const { locale, t } = useTranslation();

  return (
    <section
      id={SECTION_IDS.aboutUs}
      className="relative overflow-hidden py-24 px-4 bg-background"
    >
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="mb-16">
          <SectionHeader
            title={t.aboutUs.sectionTitle}
            colorClass="bg-primary"
          />
        </div>

        <p className="text-foreground text-xl md:text-2xl mb-16 max-w-5xl leading-relaxed font-bold">
          {t.aboutUs.introPrefix}{" "}
          <span className="font-display text-secondary text-3xl bg-secondary/10 px-2 py-1 ">
            {t.aboutUs.introHighlight}
          </span>
          {t.aboutUs.introSuffix}
          <br /> {t.aboutUs.impactPrefix}{" "}
          <span className="font-display text-3xl text-primary bg-primary/10 px-2 py-1 ">
            {t.aboutUs.impactHighlight}
          </span>{" "}
          {t.aboutUs.impactSuffix}
        </p>

        {/* Main content - brutal pixel style */}
        <div className="grid md:grid-cols-3 gap-8">
          {t.aboutUs.pillars.map((pillar, index) => (
            <div
              key={index}
              className="border-4 border-black bg-white  transition-transform"
            >
              <div className="overflow-hidden">
                <img
                  src={pillarImages[index]}
                  alt={pillar.title}
                  width={700}
                  height={361}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 md:h-56 object-cover"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="font-display text-2xl md:text-3xl uppercase font-black text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden mt-16  flex-col sm:flex-row justify-center gap-4">
          <Button variant="comic" size="comic" asChild>
            <Link to={localePath("/manifesto", locale)}>
              {t.aboutUs.ctaButton}
            </Link>
          </Button>
          <Button variant="comicBlue" size="comic" asChild>
            <Link to={localePath("/progress", locale)}>{t.nav.progress}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
