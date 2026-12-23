"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: "light", toggle: () => {} });

export const useTheme = () => useContext(ThemeContext);

/** Runs before paint (inlined in <head>) so the first frame is already in the right theme. */
export const themeInitScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;var e=document.documentElement;e.classList.toggle('dark',d);}catch(_){}})();`;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#0a0a0a" : "#fbfbfa");
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }, []);

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="pressable relative grid size-10 place-items-center rounded-full text-foreground hover:bg-card"
    >
      <Sun
        size={18}
        strokeWidth={1.75}
        aria-hidden
        className="absolute transition-[opacity,transform,filter] duration-200 ease-out"
        style={{ opacity: dark ? 1 : 0, transform: `scale(${dark ? 1 : 0.6})`, filter: `blur(${dark ? 0 : 2}px)` }}
      />
      <Moon
        size={18}
        strokeWidth={1.75}
        aria-hidden
        className="absolute transition-[opacity,transform,filter] duration-200 ease-out"
        style={{ opacity: dark ? 0 : 1, transform: `scale(${dark ? 0.6 : 1})`, filter: `blur(${dark ? 2 : 0}px)` }}
      />
    </button>
  );
}
