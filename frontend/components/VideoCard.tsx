import { Play, Eye, Music2 } from "lucide-react";
import type { VideoResult } from "../pages/types";

interface VideoCardProps {
  video: VideoResult;
  onPlay: (video: VideoResult) => void;
}

function formatViews(count: string): string {
  const n = parseInt(count, 10);
  if (isNaN(n)) return "—";
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).getFullYear().toString();
  } catch {
    return "";
  }
}

export default function VideoCard({ video, onPlay }: VideoCardProps) {
  return (
    <div
      className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}
      onClick={() => onPlay(video)}
    >
      <div className="relative overflow-hidden">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full aspect-video bg-gradient-to-br from-purple-900/40 to-pink-900/40 flex items-center justify-center">
            <Music2 size={32} className="text-purple-400/40" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #db2777)",
              boxShadow: "0 4px 20px rgba(124,58,237,0.5)",
            }}
          >
            <Play size={14} fill="white" />
            Play
          </div>
        </div>
        <div
          className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs text-white/80"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
        >
          <Eye size={10} />
          {formatViews(video.viewCount)}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 mb-1.5 group-hover:text-purple-300 transition-colors">
          {video.title}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-white/40 text-xs truncate flex-1">{video.channelTitle}</p>
          <span className="text-white/20 text-xs ml-2 shrink-0">{formatDate(video.publishedAt)}</span>
        </div>
      </div>

      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: "inset 0 0 0 1px rgba(139,92,246,0.3)" }}
      />
    </div>
  );
}
