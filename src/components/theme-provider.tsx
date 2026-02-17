"use client";

import { useEffect } from "react";
import { useConfigStore } from "@/store/configStore";

const THEME_COOKIE = "theme";
const COOKIE_MAX_AGE = 31536000; // 1 year

function setThemeCookie(theme: "light" | "dark" | "system") {
  if (typeof document === "undefined") return;
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=${COOKIE_MAX_AGE}`;
}

function getResolvedTheme(theme: "light" | "dark" | "system"): "light" | "dark" {
  if (theme === "system") {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return theme;
}

function applyTheme(theme: "light" | "dark" | "system") {
  const resolved = getResolvedTheme(theme);
  const root = document.documentElement;
  if (resolved === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

const VALID_THEMES = ["light", "dark", "system"] as const;

function getThemeFromCookie(): "light" | "dark" | "system" | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp(`${THEME_COOKIE}=([^;]+)`));
  const value = m?.[1]?.trim();
  if (value && VALID_THEMES.includes(value as (typeof VALID_THEMES)[number])) {
    return value as "light" | "dark" | "system";
  }
  return null;
}

export function ThemeProvider({
  children,
  initialTheme,
}: {
  children: React.ReactNode;
  initialTheme?: "light" | "dark" | "system";
}) {
  const theme = useConfigStore((s) => s.theme);
  const setTheme = useConfigStore((s) => s.setTheme);

  useEffect(() => {
    if (initialTheme) {
      setTheme(initialTheme);
    } else {
      const cookieTheme = getThemeFromCookie();
      if (cookieTheme) setTheme(cookieTheme);
    }
  }, [initialTheme, setTheme]);

  useEffect(() => {
    applyTheme(theme);
    setThemeCookie(theme);
  }, [theme]);

  useEffect(() => {
    if (theme !== "system") return;
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => applyTheme("system");
    m.addEventListener("change", listener);
    return () => m.removeEventListener("change", listener);
  }, [theme]);

  return <>{children}</>;
}
