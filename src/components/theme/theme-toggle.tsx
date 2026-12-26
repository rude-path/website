"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { THEME_KEY } from "./theme-script";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const apply = (theme: Theme) => { document.documentElement.dataset.theme = theme; };

function hasSavedTheme(): boolean {
  try { return localStorage.getItem(THEME_KEY) !== null; } catch { return false; }
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, (): Theme => "light");

  // Пока пользователь не выбрал тему сам, следуем за системой.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => { if (!hasSavedTheme()) apply(media.matches ? "dark" : "light"); };
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function toggle() {
    const next: Theme = getTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch { /* приватный режим */ }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && "startViewTransition" in document) {
      document.startViewTransition(() => flushSync(() => apply(next)));
    } else apply(next);
  }

  const knob = "relative z-10 grid size-8 place-items-center rounded-full transition-colors";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Тёмная тема"
      title="Переключить тему"
      onClick={toggle}
      className="relative flex shrink-0 rounded-full border border-line bg-surface p-1"
    >
      <span aria-hidden className="absolute top-1 left-1 size-8 rounded-full bg-accent transition-transform duration-300 dark-knob" />
      <span className={`${knob} theme-sun`}><Sun aria-hidden className="size-4" /></span>
      <span className={`${knob} theme-moon`}><Moon aria-hidden className="size-4" /></span>
    </button>
  );
}
