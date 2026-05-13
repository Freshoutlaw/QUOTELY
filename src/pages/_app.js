// Custom App with global styles, auth provider
// pages/_app.js
import { useState, useEffect, createContext } from "react";
import { SessionProvider } from "next-auth/react";
import "../styles/globals.css";
import "../pages/settings/index.css";
import "../pages/quotes/index.css";

export const ThemeContext = createContext();

export default function App({ Component, pageProps }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <SessionProvider session={pageProps.session}>
      <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
        <Component {...pageProps} />
      </ThemeContext.Provider>
    </SessionProvider>
  );
}