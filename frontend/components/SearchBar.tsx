import { useState } from "react";
import { Search, Music, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  onSearch: (query: string, type: string) => void;
  loading: boolean;
}

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"title" | "lyrics">("title");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, type);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div
        className="flex rounded-xl p-1 mb-4 gap-1"
        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <button
          type="button"
          onClick={() => setType("title")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
            type === "title"
              ? "bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/20"
              : "text-white/40 hover:text-white/70"
          }`}
        >
          <Music size={15} />
          Search by Title
        </button>
        <button
          type="button"
          onClick={() => setType("lyrics")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
            type === "lyrics"
              ? "bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-500/20"
              : "text-white/40 hover:text-white/70"
          }`}
        >
          <FileText size={15} />
          Search by Lyrics
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              type === "title"
                ? "Enter song title or artist..."
                : "Enter song lyrics or phrase..."
            }
            className="pl-10 h-12 rounded-xl text-white placeholder:text-white/30"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            disabled={loading}
          />
        </div>
        <Button
          type="submit"
          disabled={loading || !query.trim()}
          className="h-12 px-6 rounded-xl font-semibold text-white cursor-pointer"
          style={{
            background:
              type === "title"
                ? "linear-gradient(135deg, #7c3aed, #6d28d9)"
                : "linear-gradient(135deg, #db2777, #be185d)",
            boxShadow:
              type === "title"
                ? "0 4px 20px rgba(124,58,237,0.4)"
                : "0 4px 20px rgba(219,39,119,0.4)",
          }}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Searching
            </span>
          ) : (
            "Search"
          )}
        </Button>
      </form>
    </div>
  );
}
