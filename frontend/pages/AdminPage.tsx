import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Music2, Shield, ArrowLeft, Users, Loader2, Crown } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import backend from "~backend/client";

interface Member {
  id: number;
  username: string;
  isAdmin: boolean;
  createdAt: string;
}

export default function AdminPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    if (!user.isAdmin) { navigate("/"); return; }

    backend.auth.members()
      .then((data) => setMembers(data.members))
      .catch((err) => { console.error(err); setError("Gagal memuat daftar member."); })
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    } catch { return iso; }
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #0f0a1a 50%, #0a0f1a 100%)" }}
    >
      <nav
        className="sticky top-0 z-50 border-b border-white/5"
        style={{ background: "rgba(10,10,15,0.8)", backdropFilter: "blur(20px)" }}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-1.5 text-white/40 hover:text-white/80 transition-colors text-sm"
            >
              <ArrowLeft size={16} />
              Kembali
            </button>
            <span className="text-white/20">|</span>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Music2 size={14} className="text-white" />
              </div>
              <span className="text-white font-bold tracking-tight">
                UPI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">AI</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs" style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)" }}>
              <Shield size={12} className="text-purple-400" />
              <span className="text-purple-400 font-medium">Admin</span>
            </div>
            <button
              onClick={() => { logout(); navigate("/login"); }}
              className="text-white/40 hover:text-white/80 text-sm transition-colors"
            >
              Keluar
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <Users size={20} className="text-purple-400" />
            <h1 className="text-2xl font-bold text-white">Daftar Member</h1>
          </div>
          <p className="text-white/30 text-sm ml-8">Semua pengguna terdaftar di UPI AI</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={32} className="animate-spin text-purple-400" />
          </div>
        ) : (
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <div className="grid grid-cols-4 px-6 py-3 border-b border-white/5">
              <span className="text-white/30 text-xs uppercase tracking-wider">ID</span>
              <span className="text-white/30 text-xs uppercase tracking-wider">Username</span>
              <span className="text-white/30 text-xs uppercase tracking-wider">Role</span>
              <span className="text-white/30 text-xs uppercase tracking-wider">Bergabung</span>
            </div>

            {members.length === 0 ? (
              <div className="py-16 text-center text-white/20 text-sm">Tidak ada member.</div>
            ) : (
              members.map((m, i) => (
                <div
                  key={m.id}
                  className="grid grid-cols-4 px-6 py-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <span className="text-white/30 text-sm font-mono">#{m.id}</span>
                  <span className="text-white/80 text-sm font-medium">{m.username}</span>
                  <span>
                    {m.isAdmin ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)", color: "#a78bfa" }}>
                        <Crown size={10} />
                        Admin
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}>
                        Member
                      </span>
                    )}
                  </span>
                  <span className="text-white/40 text-sm">{formatDate(m.createdAt)}</span>
                </div>
              ))
            )}
          </div>
        )}

        <div className="mt-6 text-right">
          <span className="text-white/20 text-xs">{members.length} total member</span>
        </div>
      </main>
    </div>
  );
}
