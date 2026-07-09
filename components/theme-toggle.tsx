"use client";

export default function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";

    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Cambiar entre modo claro y oscuro"
      className="theme-toggle-button rounded-full border border-border bg-surface text-foreground transition-transform hover:-translate-y-0.5"
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-knob theme-toggle-light">
          <span className="theme-toggle-icon theme-toggle-icon-moon">☾</span>
        </span>
        <span className="theme-toggle-knob theme-toggle-dark">
          <span className="theme-toggle-icon theme-toggle-icon-sun">☀</span>
        </span>
      </span>
    </button>
  );
}