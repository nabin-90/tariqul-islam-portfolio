import { DEFAULT_THEME, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

const listeners = new Set<() => void>();

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

let currentTheme: Theme = DEFAULT_THEME;

// Mirror the inline script's decision before React hydrates.
if (typeof document !== "undefined") {
  const applied = document.documentElement.dataset.theme ?? null;
  currentTheme = isTheme(applied) ? applied : (readStoredTheme() ?? systemTheme());
}

export function getThemeSnapshot(): Theme {
  return currentTheme;
}

export function getServerThemeSnapshot(): Theme {
  return DEFAULT_THEME;
}

export function subscribeToTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function applyTheme(theme: Theme, persist: boolean): void {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies).
    }
  }

  listeners.forEach((listener) => listener());
}

export function hasStoredTheme(): boolean {
  return readStoredTheme() !== null;
}

export function applySystemTheme(): void {
  applyTheme(systemTheme(), false);
}
