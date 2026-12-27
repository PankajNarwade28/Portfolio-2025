import { LogOut, LayoutDashboard, Moon, Sun } from "lucide-react";

const Navbar = ({ user, onLogout, theme, onToggleTheme }) => {
  const ThemeIcon = theme === "dark" ? Sun : Moon;
  const themeLabel = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;

  return (
    <nav className="admin-navbar flex min-h-16 items-center justify-between gap-2 border-b border-cyan-500/15 bg-slate-950/80 px-3 py-3 text-gray-100 shadow-lg shadow-black/10 backdrop-blur-xl sm:gap-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="relative group">
          <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-orange-500 to-cyan-500 opacity-25 blur transition duration-500 group-hover:opacity-50" />
          <div className="relative rounded-lg border border-white/10 bg-slate-900 p-1.5">
            <LayoutDashboard className="text-cyan-400" size={18} />
          </div>
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-base font-bold tracking-tight text-white sm:text-lg">
            Portfolio <span className="text-orange-400">.</span>
          </h1>
          <p className="hidden text-[10px] font-medium uppercase leading-none tracking-widest text-gray-500 sm:block">
            {user?.role || "Full Stack Dev"}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-4">
        <div className="flex max-w-[76px] items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-950/30 px-2.5 py-2 sm:max-w-none sm:px-4 sm:py-1.5">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="truncate text-[11px] font-semibold text-cyan-300 sm:text-sm">
            {user?.username || "Admin"}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={themeLabel}
          aria-pressed={theme === "light"}
          title={themeLabel}
          className="admin-theme-toggle inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-300 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <ThemeIcon size={18} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Logout"
          title="Logout"
          className="group inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-xl border border-orange-400/20 bg-gradient-to-r from-orange-600 to-red-600 px-2 text-sm font-bold text-white shadow-lg shadow-orange-900/20 transition-all duration-300 hover:from-orange-500 hover:to-red-500 active:scale-[0.98] sm:h-auto sm:px-4 sm:py-2"
        >
          <span className="hidden tracking-wider sm:inline">LOGOUT</span>
          <LogOut
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;