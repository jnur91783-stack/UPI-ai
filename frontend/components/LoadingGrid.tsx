export default function LoadingGrid() {
  return (
    <div className="mt-10">
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-1 rounded-full bg-gradient-to-t from-purple-500 to-pink-500"
              style={{
                height: `${16 + i * 6}px`,
                animation: `pulse 1s ease-in-out ${i * 0.1}s infinite alternate`,
              }}
            />
          ))}
        </div>
        <span className="text-white/40 text-sm">Searching music...</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden animate-pulse"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="aspect-video bg-white/5" />
            <div className="p-4 space-y-2">
              <div className="h-3 bg-white/5 rounded-full w-full" />
              <div className="h-3 bg-white/5 rounded-full w-3/4" />
              <div className="h-2.5 bg-white/5 rounded-full w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
