import {
  Moon,
  Sun,
} from "lucide-react";
import {
  useEffect,
  useState,
} from "react";
import {
  applyTheme,
  getInitialTheme,
  saveTheme,
  type AppTheme,
} from "../theme";

function getCurrentTheme(): AppTheme {
  const currentTheme =
    document.documentElement.dataset.theme;

  if (
    currentTheme === "light" ||
    currentTheme === "dark"
  ) {
    return currentTheme;
  }

  return getInitialTheme();
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<AppTheme>(
    () => getCurrentTheme(),
  );

  const isDarkTheme = theme === "dark";

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  function handleToggleTheme() {
    const nextTheme: AppTheme = isDarkTheme
      ? "light"
      : "dark";

    setTheme(nextTheme);
    saveTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={handleToggleTheme}
      aria-label={
        isDarkTheme
          ? "Ativar tema claro"
          : "Ativar tema escuro"
      }
      aria-pressed={isDarkTheme}
      title={
        isDarkTheme
          ? "Ativar tema claro"
          : "Ativar tema escuro"
      }
      className="retro-icon-button"
    >
      {isDarkTheme ? (
        <Sun size={16} />
      ) : (
        <Moon size={16} />
      )}
    </button>
  );
}