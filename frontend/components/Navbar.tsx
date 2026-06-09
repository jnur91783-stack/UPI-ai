import { useNavigate } from "react-router-dom";
import { Music2, Shield, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b border-white/5"
      style={{ background: "rgba(10,10,15,0.8)", backdropFilter: "blur(20px)" }}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Music2 size={18} className="text-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            UPI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">AI</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          {user?.isAdmin && (
            <button
              onClick={() => navigate("/admin")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:opacity-80"
              style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", color: "#a78bfa" }}
            >
              <Shield size={12} />
              Admin Panel
            </button>
          )}
          {user && (
            <>
              <span className="text-white/40 text-sm hidden sm:block">
                Halo, <span className="text-white/70 font-medium">{user.username}</span>
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-white/40 hover:text-white/80 transition-colors text-sm"
              >
                <LogOut size={15} />
                <span className="hidden sm:block">Keluar</span>
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
