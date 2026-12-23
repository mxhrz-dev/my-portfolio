
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    body.classList.add("dark-mode");
}

function updateThemeButton() {
    if (body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
        themeToggle.setAttribute("aria-pressed", "true");
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        themeToggle.setAttribute("aria-pressed", "false");
    }
}

updateThemeButton();

themeToggle.addEventListener("click", function () {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        localStorage.setItem("portfolio-theme", "light");
    }

    updateThemeButton();
});
