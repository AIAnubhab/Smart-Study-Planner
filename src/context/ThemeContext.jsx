// src/context/ThemeContext.jsx

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ThemeContext = createContext(null);

const STORAGE_KEY = "smart-study-theme";

const themes = {
  dark: {
    name: "dark",
    background: "#030712",
    card: "#0f172a",
    text: "#ffffff",
  },

  light: {
    name: "light",
    background: "#f8fafc",
    card: "#ffffff",
    text: "#0f172a",
  },
};

export function ThemeProvider({ children }) {
  const getInitialTheme = () => {
    if (typeof window === "undefined") {
      return "dark";
    }

    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme) {
      return savedTheme;
    }

    const prefersDark =
      window.matchMedia &&
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

    return prefersDark ? "dark" : "light";
  };

  const [theme, setTheme] = useState(getInitialTheme);

  const darkMode = theme === "dark";

  // Apply theme classes + variables
  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("light", "dark");
    root.classList.add(theme);

    document.body.style.backgroundColor =
      themes[theme].background;

    document.body.style.color =
      themes[theme].text;

    localStorage.setItem(STORAGE_KEY, theme);

    // Smooth transitions
    root.style.setProperty(
      "--transition-theme",
      "all 0.35s ease"
    );
  }, [theme]);

  // Auto sync system theme
  useEffect(() => {
    const mediaQuery =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

    const handleChange = (e) => {
      const savedTheme =
        localStorage.getItem(STORAGE_KEY);

      // Only auto update if user never manually selected
      if (!savedTheme) {
        setTheme(e.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "dark" ? "light" : "dark"
    );
  };

  const setDarkTheme = () => {
    setTheme("dark");
  };

  const setLightTheme = () => {
    setTheme("light");
  };

  const value = useMemo(
    () => ({
      theme,
      darkMode,
      toggleTheme,
      setDarkTheme,
      setLightTheme,
      colors: themes[theme],
    }),
    [theme, darkMode]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        className={`min-h-screen transition-all duration-300 ${
          darkMode
            ? "bg-[#030712] text-white"
            : "bg-slate-100 text-slate-900"
        }`}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}