import { X, Minimize2 } from "lucide-react";
import { useEffect } from "react";

interface PlayerModalProps {
  videoId: string;
  title: string;
  onClose: () => void;
  onMinimize: () => void;
}

export default function PlayerModal({ videoId, title, onClose, onMinimize }: PlayerModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onMinimize();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onMinimize]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        backgroundImage: "url('https://clear-brown-h77lcxne.edgeone.app/images.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backdropFilter: "blur(6px)",
      }}
      onClick={onMinimize}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.6)" }}
      />

      <div
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden"
        style={{
          background: "rgba(10,5,20,0.88)",
          border: "1px solid rgba(139,92,246,0.35)",
          boxShadow: "0 0 60px rgba(139,92,246,0.3)",
          backdropFilter: "blur(20px)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
          <p className="text-white/80 text-sm font-medium truncate pr-4">{title}</p>
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={onMinimize}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
              title="Putar di latar belakang"
            >
              <Minimize2 size={15} />
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
              title="Hentikan"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="px-4 py-3 text-center" style={{ background: "rgba(139,92,246,0.08)" }}>
          <p className="text-lg font-extrabold tracking-wide" style={{
            background: "linear-gradient(90deg, #a78bfa, #f472b6, #60a5fa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            🎵 Pemutaran Musik Gratis
          </p>
          <p className="text-white/70 text-sm mt-0.5">
            Makasih ke <span className="font-bold text-purple-300">Muhammad Lutpiyana Abdul Aziz</span>
          </p>
          <p className="text-white/50 text-xs mt-0.5">
            Support bisa langsung ke <span className="font-semibold text-pink-400">DANA 083194537338</span> — Makasih! 🙏
          </p>
        </div>

        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
            style={{ border: "none" }}
          />
        </div>

        <div className="flex flex-col items-center py-3 gap-1" style={{ background: "rgba(0,0,0,0.3)" }}>
          <img
            src="https://api2.epub.to/static/downloads/40b799e7-8d72-450d-b58c-b92f2450b560/100.webp"
            alt="gift"
            className="h-20 object-contain"
            style={{ filter: "drop-shadow(0 0 12px rgba(167,139,250,0.6))" }}
          />
          <button
            onClick={onMinimize}
            className="text-xs text-purple-400/70 hover:text-purple-300 transition-colors mt-1"
          >
            ▼ Pindah ke latar belakang
          </button>
        </div>
      </div>
    </div>
  );
}
