export type AppTheme = "light" | "dark";

const THEME_STORAGE_KEY = "mia-dev-theme";

function isAppTheme(value: string | null): value is AppTheme {
  return value === "light" || value === "dark";
}

export function getInitialTheme(): AppTheme {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    const storedTheme = window.localStorage.getItem(
      THEME_STORAGE_KEY,
    );

    if (isAppTheme(storedTheme)) {
      return storedTheme;
    }
  } catch {
    // Continua usando a preferência do sistema.
  }

  const prefersDarkTheme = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;

  return prefersDarkTheme ? "dark" : "light";
}

export function applyTheme(theme: AppTheme): void {
  const root = document.documentElement;

  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}

export function saveTheme(theme: AppTheme): void {
  try {
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      theme,
    );
  } catch {
    // O tema continua funcionando mesmo sem localStorage.
  }
}