import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { MapView } from "@/components/Map";
import { Navigation } from "@/components/Navigation";
import { useTranslation } from "@/i18n/context";
import { translations } from "@/i18n/translations";
import { localePath, resolveLocale } from "@/i18n/utils";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/manifesto")({
  head: ({ params }) => {
    const locale = resolveLocale(params.locale);
    const t = translations[locale];
    return {
      ...seo({
        title: t.seo.manifestoTitle,
        description: t.seo.manifestoDescription,
        canonical: localePath("/manifesto", locale),
        locale,
      }),
    };
  },
  component: ManifestoPage,
});

function ManifestoPage() {
  const { locale, t } = useTranslation();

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
            {t.manifesto.heroTitle}
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative py-16 md:py-24 px-4 bg-background">
        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Intro */}
          <div className="mb-12">
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.intro1}
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed">
              {t.manifesto.intro2}
            </p>
          </div>

          {/* Il problema */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-foreground uppercase tracking-tight font-black mb-6">
              {t.manifesto.problemTitle}
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.problem1}
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.problem2}
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.problem3}
            </p>
          </div>

          {/* La nostra missione */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-black uppercase tracking-tight font-black mb-6">
              {t.manifesto.missionTitle}
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.mission1}
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.mission2}
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.mission3}
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed">
              {t.manifesto.mission4}
            </p>
          </div>

          {/* I nostri principi */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-black uppercase tracking-tight font-black mb-8">
              {t.manifesto.principlesTitle}
            </h2>

            <div className="space-y-6">
              {t.manifesto.principles.map((principle, index) => (
                <div key={index}>
                  <h3 className="font-display text-xl md:text-2xl text-foreground uppercase font-black mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-foreground text-lg md:text-xl leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Unisciti a noi */}
          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-black uppercase tracking-tight font-black mb-6">
              {t.manifesto.joinTitle}
            </h2>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-4">
              {t.manifesto.join1}
            </p>
            <p className="text-foreground text-lg md:text-xl leading-relaxed">
              {t.manifesto.join2}
            </p>
          </div>

          {/* Back to home button */}
          <div className="mt-16 flex justify-center">
            <Link
              to={localePath("/", locale)}
              className="font-display text-xl md:text-2xl uppercase bg-primary text-white px-8 py-4 border-4 border-black hover:translate-x-1 hover:translate-y-1 transition-transform font-black"
            >
              {t.manifesto.backToHome}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
