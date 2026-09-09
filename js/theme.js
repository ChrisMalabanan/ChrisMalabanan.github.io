(function () {
  const modeToggle = document.getElementById("modeToggle");
  if (!modeToggle) return;

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);

    document.querySelectorAll(".navbar").forEach((nav) => {
      nav.classList.toggle("navbar-dark", isDark);
      nav.classList.toggle("navbar-light", !isDark);
    });

    modeToggle.textContent = isDark ? "Light" : "Dark";
    modeToggle.classList.toggle("btn-outline-dark", !isDark);
    modeToggle.classList.toggle("btn-outline-light", isDark);
  }

  applyTheme(localStorage.getItem("theme") || "light");

  modeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  });
})();
