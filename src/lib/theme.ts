import { useCallback, useState } from "react";

export type Theme = "dark" | "light";

const KEY = "pantsWithMatt.theme";
const THEME_COLOR: Record<Theme, string> = { dark: "#1a2130", light: "#1e3557" };

function current(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/** Dark is the default; index.html applies a saved "light" choice before first paint. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);

  const toggle = useCallback(() => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Storage blocked: the choice lasts until the tab closes.
    }
    setTheme(next);
  }, []);

  return { theme, toggle };
}
