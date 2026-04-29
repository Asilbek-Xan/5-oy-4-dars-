const toggleBtn = document.getElementById("themeToggle");
const html = document.documentElement;
const label = document.getElementById("theme-label");
const icon = document.getElementById("theme-icon");

const moonPath = '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>';
const sunPath = '<path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 5a7 7 0 1 0 0 14A7 7 0 0 0 12 5z"/>';

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  label.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  icon.innerHTML = theme === "dark" ? moonPath : sunPath;
}

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

toggleBtn.addEventListener("click", () => {
  const isDark = html.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});
