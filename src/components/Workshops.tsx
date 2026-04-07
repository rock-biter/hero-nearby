import { Calendar, Clock } from "lucide-react";

import ai from "@/assets/ai.webp";
import { useTranslation } from "@/i18n/context";
import { SECTION_IDS } from "@/lib/sections";
import { SectionHeader } from "./SectionHeader";

export const Workshops = () => {
  const { t } = useTranslation();

  return (
    <section
      id={SECTION_IDS.workshops}
      className="py-24 px-4 relative overflow-hidden bg-muted"
    >
      {/* City grid pattern */}
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <div className="city-grid h-full w-full" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-20">
          <SectionHeader
            title={t.workshops.sectionTitle}
            colorClass="bg-yellow-500"
          />
          <p className="text-foreground text-xl md:text-2xl max-w-5xl leading-relaxed font-bold">
            {t.workshops.introPrefix}{" "}
            <span className="font-display text-green-500 text-3xl bg-green-500/10 px-2 py-1">
              {t.workshops.introHighlight}
            </span>{" "}
            {t.workshops.introSuffix}
            <br />
            {t.workshops.depthPrefix}{" "}
            <span className="font-display text-3xl text-primary bg-primary/10 px-2 py-1 ">
              {t.workshops.depthHighlight}
            </span>
            .
          </p>
        </div>

        {/* Detailed workshop breakdown */}
        <div className="space-y-16">
          {/* One Day Workshops */}
          <div>
            <div className="inline-flex items-center gap-3 bg-accent text-foreground px-6 py-4 border-4 border-black mb-8">
              <Clock className="w-8 h-8" strokeWidth={3} />
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight font-black">
                {t.workshops.oneDayLabel}
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {t.workshops.oneDayWorkshops.map((workshop, index) => (
                <div
                  key={index}
                  className="bg-background border-4 border-black p-6"
                >
                  <p className="text-xl md:text-2xl mb-3 text-foreground font-black uppercase">
                    {workshop.title}
                  </p>
                  <p className="text-sm text-foreground/90 leading-relaxed font-semibold">
                    {workshop.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Three Day Workshop */}
          <div>
            <div className="inline-flex items-center gap-3 bg-accent text-foreground px-6 py-4 border-4 border-black mb-8">
              <Calendar className="w-8 h-8" strokeWidth={3} />
              <h3 className="font-display text-3xl md:text-4xl uppercase font-black">
                {t.workshops.threeDayLabel}
              </h3>
            </div>

            <div className="max-w-3xl">
              <div className="bg-background border-4 border-black p-6">
                <div className="flex items-center gap-2 mb-4">
                  <img
                    src={ai}
                    alt={`${t.workshops.threeDayTitle} logo`}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 object-contain bg-transparent"
                    style={{ imageRendering: "pixelated" }}
                  />
                  <h4 className="font-display text-2xl md:text-4xl uppercase text-foreground font-black">
                    {t.workshops.threeDayTitle}
                  </h4>
                </div>

                <p className="text-foreground/90 leading-relaxed font-semibold mb-6">
                  {t.workshops.threeDaySubtitle}
                </p>

                <div className="space-y-4">
                  {t.workshops.days.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className="border-l-4 border-black pl-4 py-2"
                    >
                      <div className="font-black text-foreground mb-1 uppercase">
                        {t.workshops.dayPrefix} {dayIndex + 1} — {day.label}
                      </div>
                      <p className="text-sm text-foreground/90 leading-relaxed font-semibold">
                        {day.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
