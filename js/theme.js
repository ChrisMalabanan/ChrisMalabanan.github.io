const toggle = document.querySelector("#modeToggle");
function setTheme(dark) {
  document.body.classList.toggle("dark-mode", dark);
  toggle.textContent = dark ? "Light" : "Dark";
  toggle.setAttribute("aria-label", "Switch to " + toggle.textContent + " mode");
}
setTheme(localStorage.getItem("portfolio-blue-theme") === "dark");
toggle.onclick = () => {
  const dark = !document.body.classList.contains("dark-mode");
  setTheme(dark);
  localStorage.setItem("portfolio-blue-theme", dark ? "dark" : "light");
};
