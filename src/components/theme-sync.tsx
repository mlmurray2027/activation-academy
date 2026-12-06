"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ThemeSync() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const gym = path === "/eliminator" || path.startsWith("/eliminator/");
    if (!gym) {
      root.classList.add("dark");
      root.classList.remove("oe-contrast");
      return;
    }
    const theme = localStorage.getItem("oe-theme") || "light";
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("oe-contrast", theme === "contrast");
  }, [path]);
  return null;
}
