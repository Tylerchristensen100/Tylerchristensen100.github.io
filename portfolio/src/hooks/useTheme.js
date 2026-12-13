import { useCallback, useEffect, useState } from "react";

const isDarkNow = () => document.documentElement.classList.contains("dark");

/** Light/dark theme persisted in localStorage; the initial class is set in index.html. */
export function useTheme() {
  const [dark, setDark] = useState(isDarkNow);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggle = useCallback(() => {
    setDark((d) => {
      localStorage.setItem("theme", d ? "light" : "dark");
      return !d;
    });
  }, []);

  return { dark, toggle };
}
