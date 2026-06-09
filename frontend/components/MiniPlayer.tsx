import { X, Maximize2, Music2 } from "lucide-react";

interface MiniPlayerProps {
  videoId: string;
  title: string;
  onExpand: () => void;
  onClose: () => void;
}

export default function MiniPlayer({ videoId, title, onExpand, onClose }: MiniPlayerProps) {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex items-center gap-3 px-4 py-3"
      style={{
        background: "rgba(10,5,20,0.92)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(139,92,246,0.3)",
        boxShadow: "0 -4px 30px rgba(139,92,246,0.2)",
      }}
    >
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        style={{ width: 0, height: 0, opacity: 0, position: "absolute", pointerEvents: "none" }}
        title="background-audio"
      />

      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: "linear-gradient(135deg, #7c3aed, #db2777)" }}
      >
        <Music2 size={18} className="text-white animate-pulse" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium truncate">{title}</p>
        <p className="text-purple-400/60 text-xs">Sedang diputar di latar belakang</p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={onExpand}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
          title="Buka player"
        >
          <Maximize2 size={15} />
        </button>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
          title="Hentikan musik"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
