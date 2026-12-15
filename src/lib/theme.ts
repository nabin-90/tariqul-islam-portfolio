export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme";
export const DEFAULT_THEME: Theme = "light";

/**
 * Runs before hydration so the correct theme is painted on the first frame.
 * Kept dependency-free because it is injected as an inline script.
 */
export const themeInitScript = `(function(){try{var key=${JSON.stringify(THEME_STORAGE_KEY)};var stored=localStorage.getItem(key);var theme=(stored==="light"||stored==="dark")?stored:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;}catch(error){document.documentElement.dataset.theme=${JSON.stringify(DEFAULT_THEME)};document.documentElement.style.colorScheme=${JSON.stringify(DEFAULT_THEME)};}})();`;
