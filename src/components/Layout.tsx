import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { useFoldLog } from "../lib/foldLog";
import { useTheme } from "../lib/theme";

export default function Layout() {
  const { pathname } = useLocation();
  const { total } = useFoldLog();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Pants with Matt, home">
          <img src="/favicon.svg" alt="" width="32" height="32" />
          <span>
            Pants <em>with</em> Matt
          </span>
        </Link>
        <div className="topbar-right">
          <span className="tally" title="Pairs folded in this browser">
            <strong>{total}</strong> {total === 1 ? "pair" : "pairs"} folded
          </span>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" />
                <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
              </svg>
            )}
          </button>
        </div>
      </header>
      <main className="page">
        <Outlet />
      </main>
      <footer className="footer">
        <p>Smooth, fold, tuck, repeat. Made with a steady crease by Matt.</p>
      </footer>
    </div>
  );
}
