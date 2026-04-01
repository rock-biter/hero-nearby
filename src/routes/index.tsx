import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ChiSiamo } from "@/components/ChiSiamo";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { SectionDivider } from "@/components/SectionDivider";
import { SectionHeader } from "@/components/SectionHeader";
import { Seguici } from "@/components/Seguici";
import { VideoCard } from "@/components/VideoCard";
import { Workshops } from "@/components/Workshops";
import { seo } from "@/lib/seo";
import { fetchYouTubeVideos } from "@/lib/youtube";

const getVideos = createServerFn({ method: "GET" }).handler(async () => {
  return fetchYouTubeVideos();
});

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const videos = await getVideos();
      return { videos };
    } catch {
      return { videos: [] };
    }
  },
  head: () => ({
    ...seo({
      title: "Informatici di Quartiere | Coding e AI sul territorio",
      description:
        "Developers che portano coding e AI nelle scuole e nel territorio, gratuitamente. Workshop di 1 e 3 giorni per studenti.",
      canonical: "/",
    }),
  }),
  component: IndexPage,
});

function IndexPage() {
  const { videos } = Route.useLoaderData();

  return (
    <main id="main-content" className="min-h-screen relative">
      <Hero />
      <ChiSiamo />
      <SectionDivider
        bgTop="bg-background"
        bgBottom="bg-muted"
        characterId="sittingA"
        characterPosition={25}
      />
      <Workshops />
      <div className="hidden md:block">
        <SectionDivider
          bgTop="bg-muted"
          bgBottom="bg-background"
          characterId="redHairLaptop"
          characterPosition={75}
          characterOffsetY={-20}
        />
      </div>
      <div className="block md:hidden">
        <SectionDivider
          bgTop="bg-muted"
          bgBottom="bg-background"
          characterId="redHairLaptop"
          characterPosition={75}
          characterOffsetY={-14}
        />
      </div>
      <Seguici />
      <SectionDivider
        bgTop="bg-background"
        bgBottom="bg-background"
        characterId="sittingA"
        characterPosition={80}
      />

      {videos.length > 0 && (
        <section
          id="video"
          className="py-24 px-4 relative overflow-hidden bg-muted"
        >
          <div className="absolute inset-0 opacity-60 pointer-events-none">
            <div className="city-grid h-full w-full" />
          </div>
          <div className="container mx-auto max-w-7xl relative z-10">
            <div className="mb-12">
              <SectionHeader title="I NOSTRI VIDEO" color="bg-violet-500" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.slice(0, 3).map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="https://www.youtube.com/@informaticidiquartiere"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xl uppercase bg-primary text-white px-8 py-4 border-4 border-black shadow-[4px_4px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-black inline-block"
              >
                Vedi tutti
              </a>
            </div>
          </div>
        </section>
      )}

      <SectionDivider
        bgTop="bg-background"
        bgBottom="bg-background"
        characterId="redHoodieLaptop"
        characterPosition={10}
        characterOffsetY={-5}
      />
      <CTASection />
      <Footer />
    </main>
  );
}
