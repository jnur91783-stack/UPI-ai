import { Headphones, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="text-center py-14 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>
      <div className="relative">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles size={14} className="text-purple-400 animate-pulse" />
          <span className="text-purple-400 text-xs tracking-[0.3em] uppercase font-medium">
            AI Music Discovery
          </span>
          <Sparkles size={14} className="text-pink-400 animate-pulse" />
        </div>
        <h1 className="text-6xl sm:text-7xl font-black mb-4 tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-violet-400">
            UPI AI
          </span>
        </h1>
        <p className="text-white/40 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
          Discover music by title or lyrics. Powered by AI &amp; YouTube.
        </p>
        <div className="flex items-center justify-center gap-1 mt-4">
          <Headphones size={12} className="text-white/20" />
          <p className="text-white/20 text-xs">
            by Muhammad Lutpiyana Abdul Aziz
          </p>
        </div>
      </div>
    </div>
  );
}
