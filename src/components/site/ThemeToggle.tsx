"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

const CYCLE: Theme[] = ["dark", "light"];

function applyTheme(t: Theme) {
  document.documentElement.setAttribute("data-theme", t);
}

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = localStorage.getItem("mv-studio-theme") as Theme | null;
    const t: Theme = stored === "light" ? "light" : "dark";
    setTheme(t);
    applyTheme(t);
  }, []);

  const toggle = () => {
    setTheme(prev => {
      const next = CYCLE[(CYCLE.indexOf(prev) + 1) % CYCLE.length];
      localStorage.setItem("mv-studio-theme", next);
      applyTheme(next);
      return next;
    });
  };

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={theme === "dark" ? "Switch to light" : "Switch to dark"}
      style={{
        display: "grid",
        placeItems: "center",
        width: 32,
        height: 32,
        borderRadius: 9999,
        border: "1px solid rgba(248,250,252,0.14)",
        background: "rgba(248,250,252,0.05)",
        color: "rgba(248,250,252,0.6)",
        cursor: "pointer",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = "rgba(248,250,252,0.1)";
        (e.currentTarget as HTMLButtonElement).style.color = "rgba(248,250,252,1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = "rgba(248,250,252,0.05)";
        (e.currentTarget as HTMLButtonElement).style.color = "rgba(248,250,252,0.6)";
      }}
    >
      {theme === "dark" ? <Moon size={15} /> : <Sun size={15} />}
    </button>
  );
};
