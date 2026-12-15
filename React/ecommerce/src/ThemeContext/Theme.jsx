import React, { createContext, useState } from "react";

export const ThemeContext = createContext(null);

const Theme = ({ children }) => {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prevTheme) => {
      return prevTheme === "light" ? "dark" : "light";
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
