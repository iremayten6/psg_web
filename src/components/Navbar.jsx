import { Brain, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-200/70 bg-white/80 backdrop-blur-xl transition dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/30">
            <Brain size={24} />
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
              AUTO-PSG+EventNet
            </h1>

            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Klinik Karar Destek Sistemi
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
          >
            Özellikler
          </a>

          <a
            href="#modules"
            className="font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
          >
            Modüller
          </a>

          <a
            href="#innovations"
            className="font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
          >
            Yenilikler
          </a>

          <a
            href="#contact"
            className="font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
          >
            İletişim
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-yellow-300 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}
          </button>

          <a
            href="#contact"
            className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            İletişime Geç
          </a>
        </div>
      </div>
    </header>
  );
}