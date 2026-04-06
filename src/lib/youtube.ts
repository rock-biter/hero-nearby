import { XMLParser } from "fast-xml-parser";

export const YOUTUBE_CHANNEL_ID = "UCuvz8MOMj-teJwHErb2hf4g";
const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

export interface YouTubeVideo {
  id: string;
  title: string;
  link: string;
  thumbnail: string;
  published: string;
  description: string;
}

export async function fetchYouTubeVideos(): Promise<YouTubeVideo[]> {
  const response = await fetch(RSS_URL, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`YouTube RSS fetch failed: ${response.status}`);
  }

  const xml = await response.text();
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
  });
  const result = parser.parse(xml);

  const entries = result.feed?.entry ?? [];
  const items = Array.isArray(entries) ? entries : [entries];

  return items.flatMap((entry: Record<string, unknown>) => {
    const videoId = entry["yt:videoId"];
    const title = entry.title;
    if (typeof videoId !== "string" || !videoId || typeof title !== "string") {
      return [];
    }
    return {
      id: videoId,
      title,
      link: `https://www.youtube.com/watch?v=${videoId}`,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
      published: typeof entry.published === "string" ? entry.published : "",
      description:
        ((entry["media:group"] as Record<string, unknown>)?.[
          "media:description"
        ] as string) ?? "",
    };
  });
}
