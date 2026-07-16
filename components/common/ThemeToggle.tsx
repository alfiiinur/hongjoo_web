"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle dark mode"
      className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
    >
      {isDark ? (
        // Sun icon
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 4.354a.75.75 0 0 1 .75.75V7a.75.75 0 0 1-1.5 0V5.104a.75.75 0 0 1 .75-.75ZM12 17a.75.75 0 0 1 .75.75V19.896a.75.75 0 0 1-1.5 0V17.75A.75.75 0 0 1 12 17ZM4.354 12a.75.75 0 0 1 .75-.75H7a.75.75 0 0 1 0 1.5H5.104a.75.75 0 0 1-.75-.75ZM17 12a.75.75 0 0 1 .75-.75h2.146a.75.75 0 0 1 0 1.5H17.75A.75.75 0 0 1 17 12ZM6.697 7.757a.75.75 0 0 1 1.06 0l1.061 1.06a.75.75 0 0 1-1.06 1.061L6.697 8.818a.75.75 0 0 1 0-1.06ZM15.121 15.182a.75.75 0 0 1 1.061 0l1.06 1.06a.75.75 0 1 1-1.06 1.061l-1.061-1.06a.75.75 0 0 1 0-1.061ZM6.697 16.243a.75.75 0 0 1 0-1.061l1.06-1.06a.75.75 0 1 1 1.061 1.06l-1.06 1.061a.75.75 0 0 1-1.061 0ZM15.182 8.879a.75.75 0 0 1 0-1.061l1.06-1.061a.75.75 0 1 1 1.061 1.06l-1.06 1.062a.75.75 0 0 1-1.061 0ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
        </svg>
      ) : (
        // Moon icon
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z" />
        </svg>
      )}
    </button>
  );
}
