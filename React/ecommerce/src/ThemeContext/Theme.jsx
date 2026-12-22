import React, { createContext, useState } from "react";

export const ThemeContext = createContext(null);

const Theme = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    if (localStorage.getItem("Theme")) {
      return localStorage.getItem("Theme");
    } else {
      return "light";
    }
  });

  function toggleTheme() {
    setTheme((prevTheme) => {
      if (prevTheme === "light") {
        localStorage.setItem("Theme", "dark");
        return "dark";
      } else {
        localStorage.setItem("Theme", "light");
        return "light";
      }
    });
  }

  function isLightTheme() {
    return theme === "light";
  }
  return (
    <ThemeContext.Provider value={{ isLightTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default Theme;
