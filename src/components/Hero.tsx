import { useTranslation } from "@/i18n/context";
import { HERO_BG } from "@/lib/colors";
import { SECTION_IDS } from "@/lib/sections";
import heroVideo from "../assets/hero9.mp4";
import { Navigation } from "./Navigation";

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section
      id={SECTION_IDS.home}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden to-muted bg-[#cfebfb] border-b-4 border-black"
    >
      <Navigation />

      {/* Video background — hidden when user prefers reduced motion */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/poster.webp"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none motion-reduce:hidden"
        style={{ backgroundColor: HERO_BG }}
        // @ts-expect-error - fetchPriority for LCP element
        fetchPriority="high"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      {/* Static poster fallback for reduced motion */}
      <img
        src="/poster.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none hidden motion-reduce:block"
      />

      {/* badges */}
      <div className="">
        <h1 className="font-pixel text-balance text-2xl md:text-3xl lg:text-4xl text-black leading-none relative z-10 px-4 text-center tracking-tight">
          {" "}
          {t.hero.title}
        </h1>
        <p className="mt-2 text-balance md:mt-4 text-lg md:text-3xl  text-black  leading-none relative z-10 px-4 text-center pb-8 uppercase">
          {t.hero.tagline}
        </p>
        {/* Animated Pixel Arrow */}
        <a
          href={`#${SECTION_IDS.aboutUs}`}
          aria-label={t.hero.scrollAriaLabel}
          className="flex justify-center mt-8 md:mt-8 animate-bounce "
        >
          <div className="relative w-16 h-16 md:w-24 md:h-24 p-8">
            {/* Pixel Arrow Down */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-0">
                {/* Arrow shaft */}
                <div className="w-2 h-4 md:w-3  bg-white"></div>
                {/* Arrow head - pixel style */}
                <div className="flex flex-col items-center">
                  <div className="w-6 h-2 md:w-7 md:h-2 bg-white"></div>
                  <div className="w-4 h-2 md:w-5 md:h-2 bg-white"></div>
                  <div className="w-2 h-2 md:w-3 md:h-2 bg-white"></div>
                </div>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
};
