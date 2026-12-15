// libs
import { useState } from "react";

// constants
import THEMES from "../constants/themes";

const STORAGE_KEY = "theme";

export default function useTheme() {
  const [theme, setTheme] = useState(
    localStorage.getItem(STORAGE_KEY) ?? THEMES.auto,
  );

  const isLightTheme = theme === THEMES.light;
  const isDarkTheme = theme === THEMES.dark;
  const isAutoTheme = theme === THEMES.auto;

  const setLight = () => {
    setTheme(THEMES.light);
    if (!isAutoTheme) {
      localStorage.setItem(STORAGE_KEY, THEMES.light);
    }
  };

  const setDark = () => {
    setTheme(THEMES.dark);
    if (!isAutoTheme) {
      localStorage.setItem(STORAGE_KEY, THEMES.dark);
    }
  };

  const setAuto = () => {
    setTheme(THEMES.auto);
  };

  return {
    isLightTheme,
    isDarkTheme,
    isAutoTheme,
    setLight,
    setDark,
    setAuto,
  };
}
