import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  isDarkMode: true,
  toggleTheme: () => {},
});

/**
 * Provides synchronized dark/light theme state persisted in localStorage.
 */
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") return true;
    const stored = localStorage.getItem("theme");
    if (stored === "light") return false;
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#070912");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
      if (themeColorMeta) themeColorMeta.setAttribute("content", "#f5f7fb");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
