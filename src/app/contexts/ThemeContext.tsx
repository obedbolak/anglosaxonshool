// contexts/ThemeContext.tsx
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Theme, ThemeMode } from "../types/theme";
import { themes } from "../constants/theme";

interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  isDark: boolean;
  isLight: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeMode;
  storageKey?: string;
}

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "theme-preference",
}: ThemeProviderProps) {
  const [themeMode, setThemeMode] = useState<ThemeMode>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    setMounted(true);

    const stored = localStorage.getItem(storageKey) as ThemeMode;
    if (stored && (stored === "light" || stored === "dark")) {
      setThemeMode(stored);
    } else if (typeof window !== "undefined") {
      // Check system preference
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      setThemeMode(systemTheme);
    }
  }, [storageKey]);

  // Save to localStorage when theme changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem(storageKey, themeMode);
    }
  }, [themeMode, storageKey, mounted]);

  // Update CSS custom properties
  useEffect(() => {
    if (mounted) {
      const root = document.documentElement;
      const theme = themes[themeMode];

      // Apply theme colors as CSS custom properties
      Object.entries(theme.colors).forEach(([category, colors]) => {
        if (typeof colors === "object") {
          Object.entries(colors).forEach(([key, value]) => {
            if (typeof value === "string") {
              root.style.setProperty(`--color-${category}-${key}`, value);
            }
          });
        }
      });

      // Update data-theme attribute for CSS targeting
      root.setAttribute("data-theme", themeMode);
    }
  }, [themeMode, mounted]);

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
  };

  const value: ThemeContextType = {
    theme: themes[themeMode],
    themeMode,
    toggleTheme,
    setTheme,
    isDark: themeMode === "dark",
    isLight: themeMode === "light",
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <ThemeContext.Provider
        value={{
          theme: themes[defaultTheme],
          themeMode: defaultTheme,
          toggleTheme: () => {},
          setTheme: () => {},
          isDark: defaultTheme === "dark",
          isLight: defaultTheme === "light",
        }}
      >
        {children}
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
