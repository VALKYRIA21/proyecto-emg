import { useState, useEffect } from "react";

type Theme = "light" | "dark";

export const useTheme = () => {
  // Modo oscuro deshabilitado temporalmente: forzar light
  const [theme /*, setTheme */] = useState<Theme>("light");
  // const [theme, setTheme] = useState<Theme>(() => {
  //   const savedTheme = localStorage.getItem("theme");
  //   if (savedTheme === "light" || savedTheme === "dark") {
  //     return savedTheme;
  //   }
  //   return window.matchMedia("(prefers-color-scheme: dark)").matches
  //     ? "dark"
  //     : "light";
  // });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
  }, []);

  const toggleTheme = () => {
    // setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme };
};
