"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

export interface Theme {
  id: string;
  name: string;
  primary: string;
  primaryLight: string;
  primaryDark: string;
  primary50: string;
  primary100: string;
  accent: string;
  accentLight: string;
}

export const themes: Theme[] = [
  {
    id: "indigo",
    name: "Indigo",
    primary: "#4F46E5",
    primaryLight: "#818CF8",
    primaryDark: "#3730A3",
    primary50: "#EEF2FF",
    primary100: "#C7D2FE",
    accent: "#F59E0B",
    accentLight: "#FDE68A",
  },
  {
    id: "rose",
    name: "Rose",
    primary: "#E11D48",
    primaryLight: "#FB7185",
    primaryDark: "#BE123C",
    primary50: "#FFF1F2",
    primary100: "#FECDD3",
    accent: "#7C3AED",
    accentLight: "#C4B5FD",
  },
  {
    id: "emerald",
    name: "Emerald",
    primary: "#059669",
    primaryLight: "#34D399",
    primaryDark: "#047857",
    primary50: "#ECFDF5",
    primary100: "#D1FAE5",
    accent: "#F59E0B",
    accentLight: "#FDE68A",
  },
  {
    id: "ocean",
    name: "Ocean",
    primary: "#0284C7",
    primaryLight: "#38BDF8",
    primaryDark: "#0369A1",
    primary50: "#F0F9FF",
    primary100: "#E0F2FE",
    accent: "#F97316",
    accentLight: "#FDBA74",
  },
  {
    id: "amber",
    name: "Amber",
    primary: "#D97706",
    primaryLight: "#FBBF24",
    primaryDark: "#B45309",
    primary50: "#FFFBEB",
    primary100: "#FEF3C7",
    accent: "#7C3AED",
    accentLight: "#C4B5FD",
  },
  {
    id: "slate",
    name: "Slate",
    primary: "#475569",
    primaryLight: "#94A3B8",
    primaryDark: "#334155",
    primary50: "#F8FAFC",
    primary100: "#E2E8F0",
    accent: "#E11D48",
    accentLight: "#FDA4AF",
  },
];

interface ThemeContextType {
  theme: Theme;
  setTheme: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: themes[0],
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.style.setProperty("--color-primary", theme.primary);
  root.style.setProperty("--color-primary-light", theme.primaryLight);
  root.style.setProperty("--color-primary-dark", theme.primaryDark);
  root.style.setProperty("--color-primary-50", theme.primary50);
  root.style.setProperty("--color-primary-100", theme.primary100);
  root.style.setProperty("--color-accent", theme.accent);
  root.style.setProperty("--color-accent-light", theme.accentLight);

  // Update meta theme-color
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme.primary);

  // Update CSS custom property for the body bg reference
  root.style.setProperty("--color-border", theme.primary50);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState("indigo");

  useEffect(() => {
    const saved = localStorage.getItem("theme-id");
    if (saved && themes.find((t) => t.id === saved)) {
      setThemeId(saved);
    }
  }, []);

  useEffect(() => {
    const theme = themes.find((t) => t.id === themeId) || themes[0];
    applyTheme(theme);
    localStorage.setItem("theme-id", themeId);
  }, [themeId]);

  const setTheme = useCallback((id: string) => {
    setThemeId(id);
  }, []);

  const theme = themes.find((t) => t.id === themeId) || themes[0];

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
