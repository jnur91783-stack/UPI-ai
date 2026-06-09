import { api, APIError } from "encore.dev/api";
import { Query } from "encore.dev/api";

interface SearchParams {
  query: Query<string>;
  type: Query<string>;
}

interface VideoResult {
  videoId: string;
  title: string;
  channelTitle: string;
  thumbnail: string;
  publishedAt: string;
  viewCount: string;
}

interface SearchResponse {
  results: VideoResult[];
}

const YT_API_KEY = "AIzaSyDQ8_h0rQgkNQK1SuLLomlcDL3dFhMMwNY";

export const search = api<SearchParams, SearchResponse>(
  { expose: true, method: "GET", path: "/music/search" },
  async ({ query, type }) => {
    if (!query || query.trim() === "") {
      throw APIError.invalidArgument("Query is required");
    }

    const searchQuery = type === "lyrics"
      ? `${query} lyrics`
      : query;

    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=12&q=${encodeURIComponent(searchQuery)}&key=${YT_API_KEY}`;

    const searchRes = await fetch(searchUrl);
    if (!searchRes.ok) {
      throw APIError.internal("Failed to fetch from YouTube API");
    }

    const searchData = await searchRes.json() as { items?: any[] };
    const items = searchData.items ?? [];

    if (items.length === 0) {
      return { results: [] };
    }

    const videoIds = items.map((item: any) => item.id.videoId).filter(Boolean).join(",");

    const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${YT_API_KEY}`;
    const statsRes = await fetch(statsUrl);
    const statsData = (statsRes.ok ? await statsRes.json() : { items: [] }) as { items?: any[] };

    const statsMap: Record<string, string> = {};
    for (const v of statsData.items ?? []) {
      statsMap[v.id] = v.statistics?.viewCount ?? "0";
    }

    const results: VideoResult[] = items
      .filter((item: any) => item.id?.videoId)
      .map((item: any) => ({
        videoId: item.id.videoId,
        title: item.snippet.title,
        channelTitle: item.snippet.channelTitle,
        thumbnail:
          item.snippet.thumbnails?.high?.url ??
          item.snippet.thumbnails?.medium?.url ??
          item.snippet.thumbnails?.default?.url ??
          "",
        publishedAt: item.snippet.publishedAt,
        viewCount: statsMap[item.id.videoId] ?? "0",
      }));

    return { results };
  }
);
