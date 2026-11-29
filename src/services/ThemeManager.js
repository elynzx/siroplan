const STORAGE_KEY = "siro_active_theme";
const DEFAULT_THEME = "fairy";
const AVAILABLE_THEMES = ["fairy", "matcha", "warm-calm", "slate", "dark"];

export class ThemeManager {
  constructor() {
    this.themes = AVAILABLE_THEMES;
    this.activeTheme = DEFAULT_THEME;
  }

  getThemes() {
    return this.themes;
  }

  getActiveTheme() {
    return this.activeTheme;
  }

  applyTheme(themeName) {
    const html = document.documentElement;
    if (!html) return;

    const validTheme = this.themes.includes(themeName)
      ? themeName
      : DEFAULT_THEME;

    this.activeTheme = validTheme;
    html.setAttribute("data-theme", validTheme);
    this.saveToLocalStorage();
  }

  loadFromLocalStorage() {
    try {
      const storedTheme = localStorage.getItem(STORAGE_KEY);
      if (storedTheme && this.themes.includes(storedTheme)) {
        this.activeTheme = storedTheme;
      } else {
        const currentAttr = document.documentElement
          ? document.documentElement.getAttribute("data-theme")
          : null;
        this.activeTheme =
          currentAttr && this.themes.includes(currentAttr)
            ? currentAttr
            : DEFAULT_THEME;
      }
    } catch (error) {
      this.activeTheme = DEFAULT_THEME;
    }

    if (document.documentElement) {
      document.documentElement.setAttribute("data-theme", this.activeTheme);
    }
  }

  saveToLocalStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, this.activeTheme);
    } catch (error) {
    }
  }
}