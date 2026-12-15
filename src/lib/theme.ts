const THEME_STORAGE_KEY = "theme";

/**
 * Inline script that applies the saved theme before first paint, so the page
 * never flashes the wrong colors. Dark is the default, set on <html>.
 */
export const THEME_INIT_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light")document.documentElement.dataset.theme="light"}catch{}`;

/** Switches between light and dark, and remembers the choice. */
export function toggleTheme(): void {
  const root = document.documentElement;
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;

  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (error) {
    // Storage can be blocked; the theme still applies for this visit.
    console.warn("Could not save theme preference", error);
  }
}
