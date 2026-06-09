import { useState } from "react";
import backend from "~backend/client";
import type { VideoResult } from "./types";
import Navbar from "../components/Navbar";
import VideoCard from "../components/VideoCard";
import SearchBar from "../components/SearchBar";
import HeroSection from "../components/HeroSection";
import EmptyState from "../components/EmptyState";
import LoadingGrid from "../components/LoadingGrid";
import PlayerModal from "../components/PlayerModal";
import MiniPlayer from "../components/MiniPlayer";

const BG = "url('https://clear-brown-h77lcxne.edgeone.app/images.jpeg')";

export default function MusicSearchPage() {
  const [results, setResults] = useState<VideoResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoResult | null>(null);
  const [miniMode, setMiniMode] = useState(false);

  const handleSearch = async (query: string, type: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setSearched(true);
    try {
      const data = await backend.music.search({ query, type });
      setResults(data.results);
    } catch (e: any) {
      setError("Gagal memuat hasil musik. Coba lagi.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = (video: VideoResult) => {
    setActiveVideo(video);
    setMiniMode(false);
  };

  const handleMinimize = () => {
    setMiniMode(true);
  };

  const handleExpand = () => {
    setMiniMode(false);
  };

  const handleStop = () => {
    setActiveVideo(null);
    setMiniMode(false);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: BG,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8" style={{ paddingBottom: activeVideo ? "80px" : undefined }}>
        <HeroSection />
        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="mt-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-center">
            {error}
          </div>
        )}

        {loading && <LoadingGrid />}

        {!loading && searched && results.length === 0 && !error && (
          <EmptyState />
        )}

        {!loading && results.length > 0 && (
          <div className="mt-10">
            <p className="text-sm text-purple-400/70 mb-4 tracking-widest uppercase">
              {results.length} tracks found
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {results.map((video) => (
                <VideoCard key={video.videoId} video={video} onPlay={handlePlay} />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="mt-20 py-8 text-center border-t border-white/5" style={{ marginBottom: activeVideo ? "64px" : undefined }}>
        <p className="text-white/20 text-sm">
          UPI AI — Created by{" "}
          <span className="text-purple-400/60">Muhammad Lutpiyana Abdul Aziz</span>
        </p>
      </footer>

      {activeVideo && !miniMode && (
        <PlayerModal
          videoId={activeVideo.videoId}
          title={activeVideo.title}
          onClose={handleStop}
          onMinimize={handleMinimize}
        />
      )}

      {activeVideo && miniMode && (
        <MiniPlayer
          videoId={activeVideo.videoId}
          title={activeVideo.title}
          onExpand={handleExpand}
          onClose={handleStop}
        />
      )}
    </div>
  );
}
