import { SearchX, Music2 } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="mt-20 flex flex-col items-center justify-center text-center">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center" style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)" }}>
          <Music2 size={32} className="text-purple-400/50" />
        </div>
        <div className="absolute -top-1 -right-1 w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(236,72,153,0.2)", border: "1px solid rgba(236,72,153,0.3)" }}>
          <SearchX size={14} className="text-pink-400/70" />
        </div>
      </div>
      <h3 className="text-white/50 font-semibold mb-1">No tracks found</h3>
      <p className="text-white/25 text-sm max-w-xs">
        Try a different title or lyrics phrase. Make sure your search is music-related.
      </p>
    </div>
  );
}
