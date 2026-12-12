(() => {
  const root = document.documentElement;
  const storageKey = "taskflow-theme";
  let dark = false;

  try {
    dark = localStorage.getItem(storageKey) === "dark";
  } catch {
    // Storage may be unavailable in a restricted browser.
  }

  root.dataset.theme = dark ? "dark" : "light";

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");
    button.setAttribute("aria-pressed", String(dark));
    button.hidden = false;

    button.addEventListener("click", () => {
      dark = !dark;
      root.dataset.theme = dark ? "dark" : "light";
      button.setAttribute("aria-pressed", String(dark));

      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // The toggle still applies to the current page.
      }
    });
  });
})();
