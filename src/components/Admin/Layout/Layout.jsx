import Navbar from "./Navbar/Navbar";
import Sidebar from "./Sidebar/Sidebar";
import Snowfall from "react-snowfall";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useTheme } from "../../ThemeProvider/ThemeProvider";
import AdminCursorGrid from "./AdminCursorGrid";
import "../Admin.css";

const SIDEBAR_WIDTH = "w-16 sm:w-20 lg:w-64";

const Layout = ({ user, onLogout }) => {
  const location = useLocation();
  const contentRef = useRef(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    contentRef.current?.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [location.pathname]);

  return (
    <div
      className={`admin-shell relative isolate flex w-full overflow-hidden ${
        theme === "light" ? "admin-light" : ""
      }`}
      data-theme={theme}
    >
      <aside
        className={`${SIDEBAR_WIDTH} z-40 h-full flex-shrink-0 border-r border-slate-800/80`}
      >
        <Sidebar />
      </aside>

      <div className="relative z-30 flex h-full min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40">
          <Navbar
            user={user}
            onLogout={onLogout}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        </header>

        <main
          ref={contentRef}
          className="admin-content flex-1 overflow-y-auto p-4 sm:p-6"
        >
          <Outlet />
        </main>
      </div>

      <Snowfall
        snowflakeCount={20}
        color={theme === "dark" ? "#dee4fd" : "#64748b"}
        className="!fixed inset-0 pointer-events-none z-50"
      />
      <AdminCursorGrid theme={theme} />
    </div>
  );
};

export default Layout;