/* ===== Create toggletheme button and save to browser cache===== */

const button = document.getElementById("themeToggle") as HTMLButtonElement;

export function toggleTheme(): void {
const html = document.documentElement as HTMLElement;
const theme = html.getAttribute("data-theme") === "light" ? "dark" : "light";

  html.setAttribute("data-theme", theme);
  button.textContent = theme === "light" ? "☾" : "☀";
  localStorage.setItem("theme", theme);
}

/* ===== add click eventListener to toggletheme function ===== */

export function initializeTheme(): void {
  document.addEventListener("DOMContentLoaded", () => {
    button.textContent =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "☾"
        : "☀";
    button.addEventListener("click", toggleTheme);
  });
}
