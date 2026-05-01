// src/layouts/AuthLayout.jsx
import React from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { Sun, Moon } from "lucide-react";

function AuthLayout({ children }) {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900/90 md:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500 text-sm font-semibold text-white">
            SP
          </div>
          <span className="text-sm font-semibold">Study Planner</span>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {darkMode ? (
            <>
              <Moon className="h-3 w-3" /> Dark
            </>
          ) : (
            <>
              <Sun className="h-3 w-3" /> Light
            </>
          )}
        </button>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-8 md:px-8">
        <div className="w-full max-w-5xl">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;