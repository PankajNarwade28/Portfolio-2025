import { NavLink, useNavigate } from "react-router-dom";
import {
  Award,
  Code2,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Link2,
  Layers3,
  Trophy,
  UserRound,
} from "lucide-react";

const navItems = [
  { to: "/admin/my-about", label: "About", Icon: UserRound },
  { to: "/admin/my-projects", label: "Projects", Icon: FolderKanban },
  { to: "/admin/my-certificates", label: "Certificates", Icon: Award },
  { to: "/admin/my-skills", label: "Skills", Icon: Code2 },
  { to: "/admin/my-education", label: "Education", Icon: GraduationCap },
  { to: "/admin/my-achievements", label: "Achievements", Icon: Trophy },
  { to: "/admin/my-tech", label: "Tech Stack", Icon: Layers3 },
  { to: "/admin/my-links", label: "Social Links", Icon: Link2 },
];

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-full w-full flex-col bg-slate-950/90 px-2 py-4 text-white sm:px-3 lg:px-4 lg:py-5">
      <button
        type="button"
        onClick={() => navigate("/admin")}
        aria-label="Go to admin dashboard"
        className="mb-5 flex w-full items-center justify-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-2 text-left transition-colors hover:bg-white/[0.07] lg:justify-start lg:px-3"
      >
        <img
          src="../../assets/images/logo3.png"
          alt=""
          className="h-10 w-10 shrink-0 object-contain"
        />
        <span className="hidden min-w-0 lg:block">
          <span className="block truncate text-sm font-bold tracking-wide text-slate-100">
            PORTFOLIO CMS
          </span>
        </span>
      </button>

      <nav
        aria-label="Admin navigation"
        className="flex-1 space-y-1 overflow-y-auto pb-3"
      >
        {navItems.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            aria-label={label}
            className={({ isActive }) =>
              `group flex w-full items-center justify-center gap-3 rounded-xl border px-2 py-3 text-sm font-medium transition-all duration-200 lg:justify-start lg:px-3 ${
                isActive
                  ? "border-cyan-400/20 bg-cyan-400/10 text-cyan-200 shadow-inner shadow-cyan-950/30"
                  : "border-transparent text-slate-400 hover:border-white/5 hover:bg-white/[0.05] hover:text-slate-100"
              }`
            }
          >
            <Icon
              size={19}
              className="shrink-0 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="hidden flex-1 lg:inline">{label}</span>
          </NavLink>
        ))}
      </nav>

      <NavLink
        to="/"
        title="View Portfolio"
        aria-label="Back to Portfolio"
        className="group flex items-center justify-center gap-3 rounded-xl border border-blue-400/15 bg-blue-500/10 px-2 py-3 text-sm font-semibold text-blue-200 transition-all duration-200 hover:border-blue-400/30 hover:bg-blue-500/20 lg:justify-start lg:px-3"
      >
        <ExternalLink
          size={18}
          className="shrink-0 transition-transform duration-200 group-hover:rotate-12"
          aria-hidden="true"
        />
        <span className="hidden lg:inline">Back to Portfolio</span>
      </NavLink>
    </div>
  );
};

export default Sidebar;
