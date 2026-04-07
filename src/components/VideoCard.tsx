import { format } from "date-fns";
import { ExternalLink } from "lucide-react";
import { LOCALE_CONFIG } from "@/i18n/config";
import { useTranslation } from "@/i18n/context";
import type { YouTubeVideo } from "@/lib/youtube";

export function VideoCard({ video }: { video: YouTubeVideo }) {
  const { locale } = useTranslation();
  const dateLocale = LOCALE_CONFIG[locale].dateFnsLocale;

  const publishedDate = video.published
    ? format(new Date(video.published), "d MMMM yyyy", { locale: dateLocale })
    : "";

  return (
    <a
      href={video.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-white border-4 border-black hover:shadow-[4px_4px_0px_black] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all block"
    >
      <div className="aspect-video overflow-hidden border-b-4 border-black">
        <img
          src={video.thumbnail}
          alt={video.title}
          width={480}
          height={360}
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4 md:p-6">
        <h3 className="font-display text-lg md:text-xl uppercase font-black leading-tight mb-2 line-clamp-2">
          {video.title}
        </h3>
        <div className="flex items-center justify-between">
          {publishedDate && (
            <span className="text-sm text-foreground/80">{publishedDate}</span>
          )}
          <ExternalLink className="w-4 h-4 text-foreground/70 group-hover:text-primary transition-colors" />
        </div>
      </div>
    </a>
  );
}
